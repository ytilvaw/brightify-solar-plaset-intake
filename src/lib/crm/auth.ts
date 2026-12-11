import { createHmac, timingSafeEqual } from 'node:crypto'

const cookieName = 'crm_session'
const sessionDays = 14

function secureEqual(a: string, b: string) {
  const left = Buffer.from(a)
  const right = Buffer.from(b)
  return left.length === right.length && timingSafeEqual(left, right)
}

/** CRM_ACCESS_KEY wins; ADMIN_ACCESS_KEY is a fallback so the CRM works on day one. */
export function getCrmKey() {
  return (process.env.CRM_ACCESS_KEY ?? process.env.ADMIN_ACCESS_KEY ?? '').trim()
}

export function getMcpToken() {
  return (process.env.CRM_MCP_TOKEN ?? '').trim()
}

function sign(payload: string, key: string) {
  return createHmac('sha256', key).update(`crm:${payload}`).digest('hex')
}

export function isValidKey(candidate: string) {
  const key = getCrmKey()
  return Boolean(key) && secureEqual(candidate.trim(), key)
}

export function createSessionCookie(request: Request) {
  const expires = Date.now() + sessionDays * 86400_000
  const value = `${expires}.${sign(String(expires), getCrmKey())}`
  const secure = new URL(request.url).protocol === 'https:' ? '; Secure' : ''
  return `${cookieName}=${value}; Path=/; HttpOnly; SameSite=Strict; Max-Age=${sessionDays * 86400}${secure}`
}

export function clearSessionCookie() {
  return `${cookieName}=; Path=/; HttpOnly; SameSite=Strict; Max-Age=0`
}

function readCookie(request: Request, name: string) {
  const header = request.headers.get('cookie') ?? ''
  for (const part of header.split(';')) {
    const [k, ...rest] = part.trim().split('=')
    if (k === name) return rest.join('=')
  }
  return ''
}

export function isAuthorizedCrmRequest(request: Request) {
  const key = getCrmKey()
  if (!key) return false

  const bearer = request.headers.get('authorization')
  if (bearer?.startsWith('Bearer ') && secureEqual(bearer.slice(7).trim(), key)) return true

  const [expires, signature] = readCookie(request, cookieName).split('.')
  if (!expires || !signature || Number(expires) < Date.now()) return false
  return secureEqual(signature, sign(expires, key))
}

export function isAuthorizedMcpRequest(request: Request) {
  const token = getMcpToken()
  const bearer = request.headers.get('authorization')
  return Boolean(token) && Boolean(bearer?.startsWith('Bearer ')) && secureEqual(bearer!.slice(7).trim(), token)
}
