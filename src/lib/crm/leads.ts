import { z } from 'zod'

import { ensureSchema, getSql } from './db'
import {
  activityTypes,
  followupChannels,
  leadChannels,
  leadOutcomes,
  leadStatuses,
  type Activity,
  type CrmSummary,
  type Followup,
  type Lead,
  type LeadDetail,
  type LeadStatus,
  statusLabels,
} from './types'

type Row = Record<string, any>

export class CrmError extends Error {
  constructor(
    message: string,
    public status = 400,
  ) {
    super(message)
  }
}

export function normalizePhone(value: string) {
  const digits = value.replace(/\D/g, '')
  return digits.length === 11 && digits.startsWith('1') ? digits.slice(1) : digits
}

const iso = (value: unknown) => (value ? new Date(value as string).toISOString() : '')

function toLead(row: Row): Lead {
  return {
    id: row.id,
    name: row.name,
    company: row.company,
    phone: row.phone,
    email: row.email,
    channel: row.channel,
    requesterType: row.requester_type,
    siteAddress: row.site_address,
    summary: row.summary,
    status: row.status,
    outcome: row.outcome,
    lostReason: row.lost_reason,
    valueEstimate: row.value_estimate == null ? null : Number(row.value_estimate),
    sourceRef: row.source_ref,
    createdAt: iso(row.created_at),
    updatedAt: iso(row.updated_at),
    ...('next_followup_at' in row
      ? { nextFollowupAt: row.next_followup_at ? iso(row.next_followup_at) : null }
      : {}),
  }
}

function toActivity(row: Row): Activity {
  return {
    id: row.id,
    leadId: row.lead_id,
    type: row.type,
    body: row.body,
    meta: row.meta ?? {},
    createdAt: iso(row.created_at),
  }
}

function toFollowup(row: Row): Followup {
  return {
    id: row.id,
    leadId: row.lead_id,
    ...(row.lead_name != null ? { leadName: row.lead_name } : {}),
    dueAt: iso(row.due_at),
    channel: row.channel,
    note: row.note,
    status: row.status,
    doneAt: row.done_at ? iso(row.done_at) : null,
  }
}

export const createLeadSchema = z.object({
  name: z.string().trim().max(200).default(''),
  company: z.string().trim().max(200).default(''),
  phone: z.string().trim().max(40).default(''),
  email: z
    .string()
    .trim()
    .max(320)
    .default('')
    .refine((v) => v === '' || z.string().email().safeParse(v).success, 'Invalid email address.'),
  channel: z.enum(leadChannels).default('other'),
  requesterType: z.string().trim().max(40).default(''),
  siteAddress: z.string().trim().max(300).default(''),
  summary: z.string().trim().max(4000).default(''),
  valueEstimate: z.number().nonnegative().nullable().optional(),
  sourceRef: z.string().trim().max(200).default(''),
})
export type CreateLeadInput = z.input<typeof createLeadSchema>

export const updateLeadSchema = createLeadSchema.omit({ sourceRef: true }).partial()

export async function addActivity(
  leadId: string,
  type: (typeof activityTypes)[number],
  body: string,
  meta: Record<string, unknown> = {},
) {
  const sql = getSql()
  const rows = (await sql`
    INSERT INTO activities (lead_id, type, body, meta)
    VALUES (${leadId}, ${type}, ${body}, ${JSON.stringify(meta)}::jsonb)
    RETURNING *`) as Row[]
  await sql`UPDATE leads SET updated_at = now() WHERE id = ${leadId}`
  return toActivity(rows[0])
}

const defaultFirstResponseHours = 1

/** Creates a lead, or appends to an existing one when phone/email/source already match. */
export async function createLead(input: CreateLeadInput) {
  await ensureSchema()
  const data = createLeadSchema.parse(input)
  if (!data.name && !data.phone && !data.email) {
    throw new CrmError('Provide at least a name, phone number or email.')
  }
  const sql = getSql()
  const phoneNorm = normalizePhone(data.phone)
  const emailLower = data.email.toLowerCase()

  const existing = (await sql`
    SELECT * FROM leads
    WHERE (${data.sourceRef} <> '' AND source_ref = ${data.sourceRef})
       OR (${phoneNorm} <> '' AND phone_norm = ${phoneNorm})
       OR (${emailLower} <> '' AND email_lower = ${emailLower})
    ORDER BY updated_at DESC LIMIT 1`) as Row[]

  if (existing[0]) {
    const lead = toLead(existing[0])
    if (data.sourceRef && existing[0].source_ref === data.sourceRef) {
      return { lead, deduped: true as const }
    }
    await addActivity(
      lead.id,
      'note',
      `New enquiry received again via ${data.channel}${data.summary ? `: ${data.summary}` : ''}`,
      { dedupe: true, channel: data.channel },
    )
    if (lead.status === 'closed') {
      await sql`UPDATE leads SET status = 'new', outcome = NULL, lost_reason = '' WHERE id = ${lead.id}`
      await addActivity(lead.id, 'status_change', 'Reopened: customer enquired again', {
        status: 'new',
      })
    }
    const pending = (await sql`
      SELECT 1 FROM followups WHERE lead_id = ${lead.id} AND status = 'open'
        AND due_at <= now() + interval '1 hour' LIMIT 1`) as Row[]
    if (!pending[0]) {
      await scheduleFollowup(lead.id, { dueAt: new Date().toISOString(), channel: 'email', note: 'Repeat enquiry: respond' })
    }
    return { lead: (await getLead(lead.id)).lead, deduped: true as const }
  }

  const rows = (await sql`
    INSERT INTO leads (name, company, phone, phone_norm, email, email_lower, channel,
      requester_type, site_address, summary, value_estimate, source_ref)
    VALUES (${data.name}, ${data.company}, ${data.phone}, ${phoneNorm}, ${data.email},
      ${emailLower}, ${data.channel}, ${data.requesterType}, ${data.siteAddress},
      ${data.summary}, ${data.valueEstimate ?? null}, ${data.sourceRef})
    RETURNING *`) as Row[]
  const lead = toLead(rows[0])
  await addActivity(lead.id, 'created', `Lead created via ${data.channel}`, { channel: data.channel })
  await scheduleFollowup(lead.id, {
    dueAt: new Date(Date.now() + defaultFirstResponseHours * 3600_000).toISOString(),
    channel: data.phone ? 'call' : 'email',
    note: 'First response',
  })
  return { lead, deduped: false as const }
}

export async function listLeads(filter: { status?: string; q?: string; limit?: number } = {}) {
  await ensureSchema()
  const sql = getSql()
  const status = leadStatuses.includes(filter.status as LeadStatus) ? (filter.status as string) : ''
  const q = `%${(filter.q ?? '').trim().toLowerCase()}%`
  const phoneDigits = normalizePhone(filter.q ?? '')
  const phoneQ = phoneDigits ? `%${phoneDigits}%` : ''
  const limit = Math.min(Math.max(filter.limit ?? 300, 1), 500)
  const rows = (await sql`
    SELECT l.*, (SELECT min(f.due_at) FROM followups f WHERE f.lead_id = l.id AND f.status = 'open') AS next_followup_at
    FROM leads l
    WHERE (${status} = '' OR l.status = ${status})
      AND (${q} = '%%' OR lower(l.name) LIKE ${q} OR lower(l.company) LIKE ${q}
           OR l.email_lower LIKE ${q} OR (${phoneQ} <> '' AND l.phone_norm LIKE ${phoneQ}) OR lower(l.site_address) LIKE ${q})
    ORDER BY l.updated_at DESC
    LIMIT ${limit}`) as Row[]
  return rows.map(toLead)
}

export async function getLead(id: string): Promise<LeadDetail> {
  await ensureSchema()
  assertUuid(id)
  const sql = getSql()
  const rows = (await sql`SELECT * FROM leads WHERE id = ${id}`) as Row[]
  if (!rows[0]) throw new CrmError('Lead not found.', 404)
  const [activities, followups] = await Promise.all([
    sql`SELECT * FROM activities WHERE lead_id = ${id} ORDER BY created_at DESC LIMIT 200`,
    sql`SELECT * FROM followups WHERE lead_id = ${id} ORDER BY due_at ASC`,
  ])
  return {
    lead: toLead(rows[0]),
    activities: (activities as Row[]).map(toActivity),
    followups: (followups as Row[]).map(toFollowup),
  }
}

function assertUuid(id: string) {
  if (!/^[0-9a-f-]{36}$/i.test(id)) throw new CrmError('Lead not found.', 404)
}

export async function updateLead(id: string, input: unknown) {
  await ensureSchema()
  assertUuid(id)
  const data = updateLeadSchema.parse(input)
  const current = (await getLead(id)).lead
  const next = { ...current, ...data }
  const sql = getSql()
  await sql`
    UPDATE leads SET name = ${next.name}, company = ${next.company}, phone = ${next.phone},
      phone_norm = ${normalizePhone(next.phone)}, email = ${next.email},
      email_lower = ${next.email.toLowerCase()}, channel = ${next.channel},
      requester_type = ${next.requesterType}, site_address = ${next.siteAddress},
      summary = ${next.summary}, value_estimate = ${next.valueEstimate ?? null}, updated_at = now()
    WHERE id = ${id}`
  return (await getLead(id)).lead
}

export const setStatusSchema = z.object({
  status: z.enum(leadStatuses),
  outcome: z.enum(leadOutcomes).optional(),
  lostReason: z.string().trim().max(500).optional(),
  checkBackAt: z.string().datetime({ offset: true }).optional(),
  note: z.string().trim().max(1000).optional(),
})

export async function setStatus(id: string, input: unknown) {
  await ensureSchema()
  assertUuid(id)
  const data = setStatusSchema.parse(input)
  const { lead } = await getLead(id)
  if (data.status === 'closed' && !data.outcome) {
    throw new CrmError('Closing a lead needs an outcome: won or lost.')
  }
  if (data.status === 'pending' && !data.checkBackAt) {
    throw new CrmError('Pending leads need a check-back date so they do not get lost.')
  }
  const closing = data.status === 'closed'
  const sql = getSql()
  await sql`
    UPDATE leads SET status = ${data.status},
      outcome = ${closing ? data.outcome! : null},
      lost_reason = ${closing && data.outcome === 'lost' ? (data.lostReason ?? '') : ''},
      updated_at = now()
    WHERE id = ${id}`
  const label = closing ? `Closed (${data.outcome})` : statusLabels[data.status]
  await addActivity(id, 'status_change', `${statusLabels[lead.status]} → ${label}${data.note ? `. ${data.note}` : ''}`, {
    from: lead.status,
    status: data.status,
    outcome: data.outcome ?? null,
  })
  if (closing) {
    await sql`UPDATE followups SET status = 'done', done_at = now() WHERE lead_id = ${id} AND status = 'open'`
  }
  if (data.status === 'pending' && data.checkBackAt) {
    await scheduleFollowup(id, { dueAt: data.checkBackAt, channel: 'email', note: 'Pending: check back' })
  }
  return (await getLead(id)).lead
}

export const noteSchema = z.object({
  type: z.enum(['note', 'call', 'email_in', 'email_out']).default('note'),
  body: z.string().trim().min(1, 'Write something first.').max(4000),
})

export async function logActivity(id: string, input: unknown) {
  await ensureSchema()
  assertUuid(id)
  const data = noteSchema.parse(input)
  await getLead(id)
  const activity = await addActivity(id, data.type, data.body)
  const sql = getSql()
  // First real interaction moves a brand-new lead into progress.
  if (data.type !== 'note') {
    await sql`UPDATE leads SET status = 'in_progress' WHERE id = ${id} AND status = 'new'`
  }
  return activity
}

export const followupSchema = z.object({
  dueAt: z.string().datetime({ offset: true }),
  channel: z.enum(followupChannels).default('email'),
  note: z.string().trim().max(500).default(''),
})

export async function scheduleFollowup(leadId: string, input: unknown) {
  await ensureSchema()
  assertUuid(leadId)
  const data = followupSchema.parse(input)
  const sql = getSql()
  const rows = (await sql`
    INSERT INTO followups (lead_id, due_at, channel, note)
    VALUES (${leadId}, ${data.dueAt}, ${data.channel}, ${data.note}) RETURNING *`) as Row[]
  return toFollowup(rows[0])
}

export async function completeFollowup(id: string, note = '') {
  await ensureSchema()
  assertUuid(id)
  const sql = getSql()
  const rows = (await sql`
    UPDATE followups SET status = 'done', done_at = now() WHERE id = ${id} RETURNING *`) as Row[]
  if (!rows[0]) throw new CrmError('Follow-up not found.', 404)
  await addActivity(rows[0].lead_id, 'followup_done', note || rows[0].note || 'Follow-up done')
  return toFollowup(rows[0])
}

export async function snoozeFollowup(id: string, dueAt: string) {
  await ensureSchema()
  assertUuid(id)
  const when = z.string().datetime({ offset: true }).parse(dueAt)
  const rows = (await getSql()`
    UPDATE followups SET due_at = ${when}, status = 'open' WHERE id = ${id} RETURNING *`) as Row[]
  if (!rows[0]) throw new CrmError('Follow-up not found.', 404)
  return toFollowup(rows[0])
}

/** Open follow-ups due now or earlier (overdue + due today), most overdue first. */
export async function listDueFollowups(untilIso?: string) {
  await ensureSchema()
  const until = untilIso ?? endOfToday().toISOString()
  const rows = (await getSql()`
    SELECT f.*, l.name AS lead_name FROM followups f JOIN leads l ON l.id = f.lead_id
    WHERE f.status = 'open' AND l.status <> 'closed' AND f.due_at <= ${until}
    ORDER BY f.due_at ASC`) as Row[]
  return rows.map(toFollowup)
}

function endOfToday() {
  const d = new Date()
  d.setHours(23, 59, 59, 999)
  return d
}

export async function getSummary(): Promise<CrmSummary> {
  await ensureSchema()
  const sql = getSql()
  const [counts, due, won] = await Promise.all([
    sql`SELECT status, count(*)::int AS n FROM leads GROUP BY status`,
    sql`SELECT count(*)::int AS n FROM followups f JOIN leads l ON l.id = f.lead_id
        WHERE f.status = 'open' AND l.status <> 'closed' AND f.due_at <= ${endOfToday().toISOString()}`,
    sql`SELECT count(*)::int AS n FROM leads WHERE outcome = 'won' AND updated_at >= date_trunc('month', now())`,
  ])
  const byStatus = Object.fromEntries(leadStatuses.map((s) => [s, 0])) as Record<LeadStatus, number>
  for (const row of counts as Row[]) byStatus[row.status as LeadStatus] = row.n
  return {
    openLeads: leadStatuses.filter((s) => s !== 'closed').reduce((sum, s) => sum + byStatus[s], 0),
    followupsDue: (due as Row[])[0]?.n ?? 0,
    byStatus,
    wonThisMonth: (won as Row[])[0]?.n ?? 0,
  }
}

/** Best-effort capture used by public forms: never throws, no-ops without a database. */
export async function captureLead(input: CreateLeadInput) {
  if (!process.env.DATABASE_URL) return null
  try {
    return await createLead(input)
  } catch (error) {
    console.error('crm capture failed', error)
    return null
  }
}
