// Shared CRM constants and types (used by the frontend, API routes and MCP server).

export const leadStatuses = ['new', 'in_progress', 'quote_sent', 'pending', 'closed'] as const
export type LeadStatus = (typeof leadStatuses)[number]

export const statusLabels: Record<LeadStatus, string> = {
  new: 'New',
  in_progress: 'Under progress',
  quote_sent: 'Quote sent',
  pending: 'Pending',
  closed: 'Closed',
}

export const leadOutcomes = ['won', 'lost'] as const
export type LeadOutcome = (typeof leadOutcomes)[number]

export const leadChannels = [
  'web_form',
  'roof_tool',
  'email',
  'phone',
  'whatsapp',
  'referral',
  'store',
  'other',
] as const
export type LeadChannel = (typeof leadChannels)[number]

export const channelLabels: Record<LeadChannel, string> = {
  web_form: 'Website form',
  roof_tool: 'Roof tool',
  email: 'Email',
  phone: 'Phone call',
  whatsapp: 'WhatsApp',
  referral: 'Referral',
  store: 'Store order',
  other: 'Other',
}

export const activityTypes = [
  'created',
  'note',
  'call',
  'email_in',
  'email_out',
  'status_change',
  'quote_sent',
  'followup_done',
] as const
export type ActivityType = (typeof activityTypes)[number]

export const followupChannels = ['email', 'call', 'whatsapp', 'sms', 'other'] as const
export type FollowupChannel = (typeof followupChannels)[number]

export interface Lead {
  id: string
  name: string
  company: string
  phone: string
  email: string
  channel: LeadChannel
  requesterType: string
  siteAddress: string
  summary: string
  status: LeadStatus
  outcome: LeadOutcome | null
  lostReason: string
  valueEstimate: number | null
  sourceRef: string
  createdAt: string
  updatedAt: string
  // Present on list responses
  nextFollowupAt?: string | null
}

export interface Activity {
  id: string
  leadId: string
  type: ActivityType
  body: string
  meta: Record<string, unknown>
  createdAt: string
}

export interface Followup {
  id: string
  leadId: string
  leadName?: string
  dueAt: string
  channel: FollowupChannel
  note: string
  status: 'open' | 'done' | 'snoozed'
  doneAt: string | null
}

export interface LeadDetail {
  lead: Lead
  activities: Activity[]
  followups: Followup[]
}

export interface CrmSummary {
  openLeads: number
  followupsDue: number
  byStatus: Record<LeadStatus, number>
  wonThisMonth: number
}
