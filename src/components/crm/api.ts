import type { CrmSummary, Followup, Lead, LeadDetail, LeadStatus } from '../../lib/crm/types'

export class ApiError extends Error {
  constructor(
    message: string,
    public status: number,
  ) {
    super(message)
  }
}

async function call<T>(path: string, init?: RequestInit & { json?: unknown }): Promise<T> {
  const response = await fetch(`/api/crm/${path}`, {
    ...init,
    credentials: 'same-origin',
    headers: init?.json === undefined ? undefined : { 'content-type': 'application/json' },
    body: init?.json === undefined ? undefined : JSON.stringify(init.json),
  })
  const data = await response.json().catch(() => ({}))
  if (!response.ok) throw new ApiError(data.error ?? 'Request failed.', response.status)
  return data as T
}

export const crm = {
  login: (key: string) => call<{ ok: true }>('login', { method: 'POST', json: { key } }),
  logout: () => call<{ ok: true }>('logout', { method: 'POST' }),
  me: () => call<{ ok: true }>('me'),
  summary: () => call<CrmSummary>('summary'),
  leads: (q = '') => call<{ leads: Lead[] }>(`leads?q=${encodeURIComponent(q)}`),
  lead: (id: string) => call<LeadDetail>(`leads/${id}`),
  createLead: (data: Record<string, unknown>) =>
    call<{ lead: Lead; deduped: boolean }>('leads', { method: 'POST', json: data }),
  updateLead: (id: string, data: Record<string, unknown>) =>
    call<{ lead: Lead }>(`leads/${id}`, { method: 'PATCH', json: data }),
  setStatus: (
    id: string,
    data: { status: LeadStatus; outcome?: 'won' | 'lost'; lostReason?: string; checkBackAt?: string },
  ) => call<{ lead: Lead }>(`leads/${id}/status`, { method: 'POST', json: data }),
  logActivity: (id: string, data: { type: string; body: string }) =>
    call(`leads/${id}/activities`, { method: 'POST', json: data }),
  scheduleFollowup: (id: string, data: { dueAt: string; channel: string; note: string }) =>
    call(`leads/${id}/followups`, { method: 'POST', json: data }),
  followupsDue: () => call<{ followups: Followup[] }>('followups'),
  completeFollowup: (id: string) => call(`followups/${id}/done`, { method: 'POST', json: {} }),
  snoozeFollowup: (id: string, dueAt: string) =>
    call(`followups/${id}/snooze`, { method: 'POST', json: { dueAt } }),
}
