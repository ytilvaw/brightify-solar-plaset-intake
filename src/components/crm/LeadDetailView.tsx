import { useCallback, useEffect, useState } from 'react'

import {
  channelLabels,
  leadChannels,
  leadStatuses,
  statusLabels,
  type LeadDetail,
  type LeadStatus,
} from '../../lib/crm/types'
import { crm } from './api'
import { Field, Modal, Panel, Tag, btnGhost, btnPrimary, defaultFollowupInput, inputCls, localInputToIso, relativeDue } from './ui'

const activityColor: Record<string, string> = {
  quote_sent: 'bg-[#1a7a3c]',
  email_out: 'bg-[#1d4ed8]',
  email_in: 'bg-[#1d4ed8]',
  followup_done: 'bg-[#1d4ed8]',
  status_change: 'bg-[#9a5b00]',
}

export default function LeadDetailView(props: { id: string; onBack: () => void; onChanged: () => void }) {
  const { id, onBack, onChanged } = props
  const [detail, setDetail] = useState<LeadDetail | null>(null)
  const [error, setError] = useState('')
  const [busy, setBusy] = useState(false)
  const [note, setNote] = useState('')
  const [noteType, setNoteType] = useState<'note' | 'call'>('note')
  const [dialog, setDialog] = useState<'closed' | 'pending' | 'followup' | 'edit' | null>(null)

  const load = useCallback(async () => {
    try {
      setDetail(await crm.lead(id))
    } catch (e) {
      setError(e instanceof Error ? e.message : 'Failed to load lead.')
    }
  }, [id])

  useEffect(() => {
    void load()
  }, [load])

  async function run(action: () => Promise<unknown>) {
    setBusy(true)
    setError('')
    try {
      await action()
      await load()
      onChanged()
      setDialog(null)
    } catch (e) {
      setError(e instanceof Error ? e.message : 'Something went wrong.')
    } finally {
      setBusy(false)
    }
  }

  if (!detail) {
    return <p className="text-[#666674]">{error || 'Loading…'}</p>
  }
  const { lead, activities, followups } = detail
  const openFollowups = followups.filter((f) => f.status === 'open')
  const next = openFollowups[0]
  const due = relativeDue(next?.dueAt)

  function pickStatus(status: LeadStatus) {
    if (status === lead.status) return
    if (status === 'closed' || status === 'pending') setDialog(status)
    else void run(() => crm.setStatus(id, { status }))
  }

  return (
    <div>
      <button className="mb-1 text-sm text-[#666674]" onClick={onBack}>
        ← Back
      </button>
      <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
        <div>
          <h1 className="text-2xl font-bold tracking-tight">{lead.name || lead.email || lead.phone}</h1>
          {lead.company && <p className="text-sm text-[#666674]">{lead.company}</p>}
        </div>
        <div className="flex flex-wrap gap-1.5">
          {leadStatuses.map((status) => (
            <button
              key={status}
              disabled={busy}
              onClick={() => pickStatus(status)}
              className={`rounded-full border px-3 py-1.5 text-xs font-semibold ${
                lead.status === status
                  ? 'border-[#f3a43a] bg-[#f3a43a] text-white'
                  : 'border-[#e7e7ea] bg-white text-[#666674] hover:border-[#d0d0d8]'
              }`}
            >
              {status === 'closed' && lead.status === 'closed' && lead.outcome
                ? `Closed · ${lead.outcome}`
                : statusLabels[status]}
            </button>
          ))}
        </div>
      </div>
      {error && <p className="mb-4 rounded-xl bg-[#fde8e8] px-4 py-2 text-sm text-[#b42318]">{error}</p>}

      <div className="grid gap-4 lg:grid-cols-[320px_1fr]">
        <div className="space-y-4">
          <Panel title="Contact">
            {[
              ['Phone', lead.phone ? <a className="text-[#1d4ed8]" href={`tel:${lead.phone}`}>{lead.phone}</a> : '—'],
              ['Email', lead.email ? <a className="break-all text-[#1d4ed8]" href={`mailto:${lead.email}`}>{lead.email}</a> : '—'],
              ['Channel', <Tag tone="blue">{channelLabels[lead.channel]}</Tag>],
              ['Type', lead.requesterType || '—'],
              ['Site', lead.siteAddress || '—'],
            ].map(([label, value]) => (
              <div key={String(label)} className="flex justify-between gap-4 border-b border-[#f1f1f4] py-2 text-sm last:border-0">
                <span className="text-[#666674]">{label}</span>
                <span className="text-right">{value}</span>
              </div>
            ))}
            <button className={`${btnGhost} mt-3 w-full`} onClick={() => setDialog('edit')}>
              Edit details
            </button>
          </Panel>

          <Panel title="Next follow-up">
            {next ? (
              <>
                <p className={`text-base font-extrabold ${due?.overdue ? 'text-[#b42318]' : ''}`}>
                  {due?.label} · {new Date(next.dueAt).toLocaleString([], { dateStyle: 'medium', timeStyle: 'short' })}
                </p>
                <p className="mt-1 text-sm text-[#666674]">
                  {next.channel} {next.note && `· ${next.note}`}
                </p>
                <div className="mt-3 flex gap-2">
                  <button className={btnPrimary} disabled={busy} onClick={() => run(() => crm.completeFollowup(next.id))}>
                    Mark done
                  </button>
                  <button
                    className={btnGhost}
                    disabled={busy}
                    onClick={() => run(() => crm.snoozeFollowup(next.id, localInputToIso(defaultFollowupInput(1))))}
                  >
                    Snooze 1d
                  </button>
                </div>
              </>
            ) : (
              <p className="text-sm text-[#b42318]">
                {lead.status === 'closed' ? 'Closed.' : 'No follow-up scheduled. This lead can get lost.'}
              </p>
            )}
            {lead.status !== 'closed' && (
              <button className={`${btnGhost} mt-3 w-full`} onClick={() => setDialog('followup')}>
                + Schedule follow-up
              </button>
            )}
          </Panel>

          {lead.summary && (
            <Panel title="Original request">
              <p className="whitespace-pre-wrap text-sm leading-6 text-[#666674]">{lead.summary}</p>
            </Panel>
          )}
        </div>

        <Panel title="Activity">
          <form
            className="mb-5 space-y-2"
            onSubmit={(event) => {
              event.preventDefault()
              void run(async () => {
                await crm.logActivity(id, { type: noteType, body: note })
                setNote('')
              })
            }}
          >
            <textarea
              className={`${inputCls} min-h-20`}
              placeholder={noteType === 'call' ? 'What was discussed on the call?' : 'Add a note…'}
              value={note}
              onChange={(event) => setNote(event.target.value)}
            />
            <div className="flex items-center gap-2">
              <button className={btnPrimary} disabled={busy || !note.trim()} type="submit">
                {noteType === 'call' ? 'Log call' : 'Add note'}
              </button>
              <button
                className={btnGhost}
                type="button"
                onClick={() => setNoteType(noteType === 'note' ? 'call' : 'note')}
              >
                Switch to {noteType === 'note' ? 'call log' : 'note'}
              </button>
            </div>
          </form>

          <ol className="ml-1.5 border-l-2 border-[#e7e7ea] pl-5">
            {activities.map((activity) => (
              <li key={activity.id} className="relative mb-4">
                <span
                  className={`absolute -left-[27px] top-1.5 h-2.5 w-2.5 rounded-full border-2 border-white ${
                    activityColor[activity.type] ?? 'bg-[#f3a43a]'
                  }`}
                />
                <p className="whitespace-pre-wrap text-sm font-semibold">{activity.body}</p>
                <p className="text-xs text-[#666674]">
                  {activity.type.replace('_', ' ')} · {new Date(activity.createdAt).toLocaleString()}
                </p>
              </li>
            ))}
          </ol>
        </Panel>
      </div>

      {dialog === 'closed' && (
        <CloseDialog busy={busy} onCancel={() => setDialog(null)} onSubmit={(data) => run(() => crm.setStatus(id, { status: 'closed', ...data }))} />
      )}
      {dialog === 'pending' && (
        <Modal title="Mark as pending" onClose={() => setDialog(null)}>
          <PendingForm busy={busy} onSubmit={(checkBackAt) => run(() => crm.setStatus(id, { status: 'pending', checkBackAt }))} />
        </Modal>
      )}
      {dialog === 'followup' && (
        <Modal title="Schedule follow-up" onClose={() => setDialog(null)}>
          <FollowupForm busy={busy} onSubmit={(data) => run(() => crm.scheduleFollowup(id, data))} />
        </Modal>
      )}
      {dialog === 'edit' && (
        <Modal title="Edit lead" onClose={() => setDialog(null)}>
          <EditForm detail={detail} busy={busy} onSubmit={(data) => run(() => crm.updateLead(id, data))} />
        </Modal>
      )}
    </div>
  )
}

function CloseDialog(props: {
  busy: boolean
  onCancel: () => void
  onSubmit: (data: { outcome: 'won' | 'lost'; lostReason?: string }) => void
}) {
  const [outcome, setOutcome] = useState<'won' | 'lost'>('won')
  const [reason, setReason] = useState('')
  return (
    <Modal title="Close lead" onClose={props.onCancel}>
      <div className="space-y-3">
        <div className="flex gap-2">
          {(['won', 'lost'] as const).map((value) => (
            <button
              key={value}
              onClick={() => setOutcome(value)}
              className={`flex-1 rounded-xl border px-4 py-3 text-sm font-bold capitalize ${
                outcome === value ? 'border-[#f3a43a] bg-[#fdf1dc]' : 'border-[#e7e7ea]'
              }`}
            >
              {value}
            </button>
          ))}
        </div>
        {outcome === 'lost' && (
          <Field label="Reason (optional)">
            <input className={inputCls} value={reason} onChange={(e) => setReason(e.target.value)} placeholder="Price, went elsewhere, no response…" />
          </Field>
        )}
        <button className={btnPrimary} disabled={props.busy} onClick={() => props.onSubmit({ outcome, lostReason: reason })}>
          Close lead
        </button>
      </div>
    </Modal>
  )
}

function PendingForm(props: { busy: boolean; onSubmit: (checkBackAt: string) => void }) {
  const [when, setWhen] = useState(defaultFollowupInput(7))
  return (
    <div className="space-y-3">
      <Field label="Check back on">
        <input className={inputCls} type="datetime-local" value={when} onChange={(e) => setWhen(e.target.value)} />
      </Field>
      <button className={btnPrimary} disabled={props.busy || !when} onClick={() => props.onSubmit(localInputToIso(when))}>
        Mark pending
      </button>
    </div>
  )
}

function FollowupForm(props: {
  busy: boolean
  onSubmit: (data: { dueAt: string; channel: string; note: string }) => void
}) {
  const [when, setWhen] = useState(defaultFollowupInput(1))
  const [channel, setChannel] = useState('email')
  const [note, setNote] = useState('')
  return (
    <div className="space-y-3">
      <Field label="When">
        <input className={inputCls} type="datetime-local" value={when} onChange={(e) => setWhen(e.target.value)} />
      </Field>
      <Field label="How">
        <select className={inputCls} value={channel} onChange={(e) => setChannel(e.target.value)}>
          {['email', 'call', 'whatsapp', 'sms', 'other'].map((c) => (
            <option key={c}>{c}</option>
          ))}
        </select>
      </Field>
      <Field label="Note">
        <input className={inputCls} value={note} onChange={(e) => setNote(e.target.value)} placeholder="e.g. Ask about roof photos" />
      </Field>
      <button className={btnPrimary} disabled={props.busy || !when} onClick={() => props.onSubmit({ dueAt: localInputToIso(when), channel, note })}>
        Schedule
      </button>
    </div>
  )
}

function EditForm(props: { detail: LeadDetail; busy: boolean; onSubmit: (data: Record<string, string>) => void }) {
  const { lead } = props.detail
  const [form, setForm] = useState({
    name: lead.name,
    company: lead.company,
    phone: lead.phone,
    email: lead.email,
    channel: lead.channel as string,
    siteAddress: lead.siteAddress,
    summary: lead.summary,
  })
  const set = (key: keyof typeof form) => (e: { target: { value: string } }) =>
    setForm({ ...form, [key]: e.target.value })
  return (
    <div className="space-y-3">
      <Field label="Name"><input className={inputCls} value={form.name} onChange={set('name')} /></Field>
      <Field label="Company"><input className={inputCls} value={form.company} onChange={set('company')} /></Field>
      <div className="grid grid-cols-2 gap-3">
        <Field label="Phone"><input className={inputCls} value={form.phone} onChange={set('phone')} /></Field>
        <Field label="Email"><input className={inputCls} value={form.email} onChange={set('email')} /></Field>
      </div>
      <Field label="Channel">
        <select className={inputCls} value={form.channel} onChange={set('channel')}>
          {leadChannels.map((c) => (
            <option key={c} value={c}>{channelLabels[c]}</option>
          ))}
        </select>
      </Field>
      <Field label="Site address"><input className={inputCls} value={form.siteAddress} onChange={set('siteAddress')} /></Field>
      <Field label="Summary"><textarea className={`${inputCls} min-h-20`} value={form.summary} onChange={set('summary')} /></Field>
      <button className={btnPrimary} disabled={props.busy} onClick={() => props.onSubmit(form)}>Save</button>
    </div>
  )
}
