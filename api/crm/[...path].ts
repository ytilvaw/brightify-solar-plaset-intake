import { z } from 'zod'

import {
  clearSessionCookie,
  createSessionCookie,
  getCrmKey,
  isAuthorizedCrmRequest,
  isValidKey,
} from '../../src/lib/crm/auth'
import { crmConfigured } from '../../src/lib/crm/db'
import {
  CrmError,
  completeFollowup,
  createLead,
  getLead,
  getSummary,
  listDueFollowups,
  listLeads,
  logActivity,
  scheduleFollowup,
  setStatus,
  snoozeFollowup,
  updateLead,
} from '../../src/lib/crm/leads'

function json(data: unknown, status = 200, headers: Record<string, string> = {}) {
  return Response.json(data, { status, headers: { 'cache-control': 'no-store', ...headers } })
}

async function body(request: Request) {
  try {
    return await request.json()
  } catch {
    return {}
  }
}

async function route(request: Request) {
  const url = new URL(request.url)
  const segments = url.pathname.replace(/^\/api\/crm\/?/, '').split('/').filter(Boolean)
  const method = request.method
  const [resource, id, action] = segments

  if (resource === 'login' && method === 'POST') {
    if (!getCrmKey()) return json({ error: 'CRM_ACCESS_KEY is not configured.' }, 503)
    const { key } = (await body(request)) as { key?: string }
    if (!key || !isValidKey(key)) return json({ error: 'Incorrect access key.' }, 401)
    return json({ ok: true }, 200, { 'set-cookie': createSessionCookie(request) })
  }
  if (resource === 'logout' && method === 'POST') {
    return json({ ok: true }, 200, { 'set-cookie': clearSessionCookie() })
  }

  if (!isAuthorizedCrmRequest(request)) return json({ error: 'Unauthorized' }, 401)
  if (!crmConfigured()) return json({ error: 'DATABASE_URL is not configured.' }, 503)

  if (resource === 'me' && method === 'GET') return json({ ok: true })
  if (resource === 'summary' && method === 'GET') return json(await getSummary())

  if (resource === 'leads') {
    if (!id) {
      if (method === 'GET') {
        const leads = await listLeads({
          status: url.searchParams.get('status') ?? undefined,
          q: url.searchParams.get('q') ?? undefined,
        })
        return json({ leads })
      }
      if (method === 'POST') return json(await createLead(await body(request)), 201)
    } else if (!action) {
      if (method === 'GET') return json(await getLead(id))
      if (method === 'PATCH') return json({ lead: await updateLead(id, await body(request)) })
    } else if (method === 'POST') {
      if (action === 'status') return json({ lead: await setStatus(id, await body(request)) })
      if (action === 'activities') return json({ activity: await logActivity(id, await body(request)) }, 201)
      if (action === 'followups') return json({ followup: await scheduleFollowup(id, await body(request)) }, 201)
    }
  }

  if (resource === 'followups') {
    if (!id && method === 'GET') return json({ followups: await listDueFollowups() })
    if (id && action === 'done' && method === 'POST') {
      const { note } = (await body(request)) as { note?: string }
      return json({ followup: await completeFollowup(id, note) })
    }
    if (id && action === 'snooze' && method === 'POST') {
      const { dueAt } = (await body(request)) as { dueAt?: string }
      return json({ followup: await snoozeFollowup(id, dueAt ?? '') })
    }
  }

  return json({ error: 'Not found' }, 404)
}

async function handler(request: Request) {
  try {
    return await route(request)
  } catch (error) {
    if (error instanceof CrmError) return json({ error: error.message }, error.status)
    if (error instanceof z.ZodError) return json({ error: error.issues[0]?.message ?? 'Invalid request.' }, 400)
    console.error('crm api error', error)
    return json({ error: 'Something went wrong.' }, 500)
  }
}

export const GET = handler
export const POST = handler
export const PATCH = handler
