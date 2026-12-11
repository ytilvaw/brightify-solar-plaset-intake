import { useCallback, useEffect, useState } from 'react'

import {
  channelLabels,
  leadChannels,
  leadStatuses,
  statusLabels,
  type CrmSummary,
  type Followup,
  type Lead,
} from '../../lib/crm/types'
import './crm.css'
import { ApiError, crm } from './api'
import LeadDetailView from './LeadDetailView'
import { Field, Modal, Panel, Tag, btnGhost, btnPrimary, inputCls, localInputToIso, defaultFollowupInput, relativeDue } from './ui'

type View = { name: 'pipeline' } | { name: 'leads' } | { name: 'today' } | { name: 'lead'; id: string }

function parsePath(): View {
  const [, , a, b] = window.location.pathname.split('/')
  if (a === 'lead' && b) return { name: 'lead', id: b }
  if (a === 'leads') return { name: 'leads' }
  if (a === 'today') return { name: 'today' }
  return { name: 'pipeline' }
}

function pathFor(view: View) {
  return view.name === 'pipeline' ? '/crm' : view.name === 'lead' ? `/crm/lead/${view.id}` : `/crm/${view.name}`
}

function LoginGate(props: { onDone: () => void }) {
  const [key, setKey] = useState('')
  const [error, setError] = useState('')
  return (
    <main className="crm-root mx-auto mt-24 max-w-md px-4">
      <Panel className="p-8">
        <h1 className="text-2xl font-bold tracking-tight">Brightify CRM</h1>
        <p className="mt-2 text-sm text-[#666674]">Enter the CRM access key to continue.</p>
        <form
          className="mt-5 space-y-3"
          onSubmit={async (event) => {
            event.preventDefault()
            try {
              await crm.login(key)
              props.onDone()
            } catch (e) {
              setError(e instanceof Error ? e.message : 'Login failed.')
            }
          }}
        >
          <input className={inputCls} type="password" autoFocus value={key} onChange={(e) => setKey(e.target.value)} placeholder="Access key" />
          {error && <p className="text-sm text-[#b42318]">{error}</p>}
          <button className={btnPrimary} type="submit">Sign in</button>
        </form>
      </Panel>
    </main>
  )
}

function NewLeadModal(props: { onClose: () => void; onCreated: (lead: Lead) => void }) {
  const [form, setForm] = useState({
    name: '', phone: '', email: '', company: '', channel: 'phone', siteAddress: '', summary: '',
  })
  const [error, setError] = useState('')
  const [busy, setBusy] = useState(false)
  const set = (key: keyof typeof form) => (e: { target: { value: string } }) => setForm({ ...form, [key]: e.target.value })
  return (
    <Modal title="New lead" onClose={props.onClose}>
      <form
        className="space-y-3"
        onSubmit={async (event) => {
          event.preventDefault()
          setBusy(true)
          setError('')
          try {
            const { lead } = await crm.createLead(form)
            props.onCreated(lead)
          } catch (e) {
            setError(e instanceof Error ? e.message : 'Could not create lead.')
            setBusy(false)
          }
        }}
      >
        <Field label="Name"><input className={inputCls} autoFocus value={form.name} onChange={set('name')} /></Field>
        <div className="grid grid-cols-2 gap-3">
          <Field label="Phone"><input className={inputCls} value={form.phone} onChange={set('phone')} /></Field>
          <Field label="Email"><input className={inputCls} type="email" value={form.email} onChange={set('email')} /></Field>
        </div>
        <Field label="Channel">
          <select className={inputCls} value={form.channel} onChange={set('channel')}>
            {leadChannels.map((c) => (<option key={c} value={c}>{channelLabels[c]}</option>))}
          </select>
        </Field>
        <Field label="Company (optional)"><input className={inputCls} value={form.company} onChange={set('company')} /></Field>
        <Field label="Site address (optional)"><input className={inputCls} value={form.siteAddress} onChange={set('siteAddress')} /></Field>
        <Field label="What do they need?"><textarea className={`${inputCls} min-h-20`} value={form.summary} onChange={set('summary')} /></Field>
        {error && <p className="text-sm text-[#b42318]">{error}</p>}
        <button className={btnPrimary} disabled={busy} type="submit">Create lead</button>
      </form>
    </Modal>
  )
}

function LeadCard(props: { lead: Lead; onOpen: () => void }) {
  const { lead } = props
  const due = relativeDue(lead.nextFollowupAt)
  return (
    <button onClick={props.onOpen} className="mb-2.5 block w-full rounded-2xl border border-[#e7e7ea] bg-white p-3 text-left shadow-[0_4px_14px_rgba(15,23,42,0.04)] transition hover:border-[#d0d0d8]">
      <b className="block truncate text-sm">{lead.name || lead.email || lead.phone}</b>
      <span className="mt-0.5 block truncate text-xs text-[#666674]">{lead.summary || lead.siteAddress || '—'}</span>
      <div className="mt-2 flex flex-wrap gap-1">
        <Tag tone="blue">{channelLabels[lead.channel]}</Tag>
        {lead.status !== 'closed' && !lead.nextFollowupAt && <Tag tone="red">No follow-up</Tag>}
        {lead.status !== 'closed' && due && <Tag tone={due.overdue ? 'red' : 'amber'}>{due.label}</Tag>}
        {lead.status === 'closed' && <Tag tone={lead.outcome === 'won' ? 'green' : 'gray'}>{lead.outcome}</Tag>}
      </div>
    </button>
  )
}

function Pipeline(props: { leads: Lead[]; open: (id: string) => void }) {
  return (
    <div className="grid gap-3 md:grid-cols-5">
      {leadStatuses.map((status) => {
        const items = props.leads.filter((l) => l.status === status)
        return (
          <div key={status}>
            <h3 className="mb-2.5 flex justify-between text-xs font-bold uppercase tracking-[0.12em] text-[#666674]">
              {statusLabels[status]} <span>{items.length}</span>
            </h3>
            {items.map((lead) => (<LeadCard key={lead.id} lead={lead} onOpen={() => props.open(lead.id)} />))}
          </div>
        )
      })}
    </div>
  )
}

function LeadsTable(props: { leads: Lead[]; open: (id: string) => void }) {
  return (
    <Panel className="overflow-x-auto p-0">
      <table className="w-full text-sm">
        <thead>
          <tr className="border-b border-[#e7e7ea] text-left text-[11px] uppercase tracking-[0.1em] text-[#666674]">
            {['Name', 'Phone', 'Email', 'Channel', 'Status', 'Next follow-up'].map((h) => (<th key={h} className="px-4 py-3">{h}</th>))}
          </tr>
        </thead>
        <tbody>
          {props.leads.map((lead) => {
            const due = relativeDue(lead.nextFollowupAt)
            return (
              <tr key={lead.id} className="cursor-pointer border-b border-[#f1f1f4] hover:bg-[#fafafa]" onClick={() => props.open(lead.id)}>
                <td className="px-4 py-3 font-semibold">{lead.name || '—'}</td>
                <td className="px-4 py-3">{lead.phone || '—'}</td>
                <td className="px-4 py-3">{lead.email || '—'}</td>
                <td className="px-4 py-3">{channelLabels[lead.channel]}</td>
                <td className="px-4 py-3">{statusLabels[lead.status]}{lead.outcome ? ` · ${lead.outcome}` : ''}</td>
                <td className="px-4 py-3">{lead.status === 'closed' ? '—' : due ? <Tag tone={due.overdue ? 'red' : 'amber'}>{due.label}</Tag> : <Tag tone="red">None</Tag>}</td>
              </tr>
            )
          })}
        </tbody>
      </table>
      {props.leads.length === 0 && <p className="p-6 text-sm text-[#666674]">No leads yet.</p>}
    </Panel>
  )
}

function Today(props: { open: (id: string) => void; onChanged: () => void }) {
  const [items, setItems] = useState<Followup[] | null>(null)
  const load = useCallback(async () => setItems((await crm.followupsDue()).followups), [])
  useEffect(() => { void load() }, [load])
  if (!items) return <p className="text-[#666674]">Loading…</p>
  const overdue = items.filter((f) => relativeDue(f.dueAt)?.overdue)
  const today = items.filter((f) => !relativeDue(f.dueAt)?.overdue)
  const act = async (fn: () => Promise<unknown>) => { await fn(); await load(); props.onChanged() }
  const section = (title: string, list: Followup[], tone: string) => (
    <Panel title={`${title} · ${list.length}`} className={tone}>
      {list.length === 0 && <p className="text-sm text-[#666674]">Nothing here.</p>}
      {list.map((f) => {
        const due = relativeDue(f.dueAt)
        return (
          <div key={f.id} className="flex flex-wrap items-center justify-between gap-3 border-b border-[#f1f1f4] py-3 last:border-0">
            <button className="text-left" onClick={() => props.open(f.leadId)}>
              <b className="block text-sm">{f.leadName || 'Lead'}</b>
              <span className="text-xs text-[#666674]">{f.channel}{f.note && ` · ${f.note}`}</span>
            </button>
            <div className="flex items-center gap-2">
              <Tag tone={due?.overdue ? 'red' : 'amber'}>{due?.label}</Tag>
              <button className={btnPrimary} onClick={() => act(() => crm.completeFollowup(f.id))}>Done</button>
              <button className={btnGhost} onClick={() => act(() => crm.snoozeFollowup(f.id, localInputToIso(defaultFollowupInput(1))))}>Snooze 1d</button>
            </div>
          </div>
        )
      })}
    </Panel>
  )
  return (
    <div className="space-y-4">
      {section('Overdue', overdue, 'border-[#f5c2c0]')}
      {section('Due today', today, '')}
    </div>
  )
}

export default function CrmApp() {
  const [authed, setAuthed] = useState<boolean | null>(null)
  const [view, setView] = useState<View>(parsePath)
  const [leads, setLeads] = useState<Lead[]>([])
  const [summary, setSummary] = useState<CrmSummary | null>(null)
  const [query, setQuery] = useState('')
  const [error, setError] = useState('')
  const [showNew, setShowNew] = useState(false)

  useEffect(() => {
    document.title = 'Brightify CRM'
    const robots = document.createElement('meta')
    robots.name = 'robots'
    robots.content = 'noindex, nofollow'
    document.head.appendChild(robots)
    const onPop = () => setView(parsePath())
    window.addEventListener('popstate', onPop)
    return () => { window.removeEventListener('popstate', onPop); robots.remove() }
  }, [])

  const refresh = useCallback(async () => {
    try {
      const [{ leads }, summary] = await Promise.all([crm.leads(query), crm.summary()])
      setLeads(leads)
      setSummary(summary)
      setError('')
      setAuthed(true)
    } catch (e) {
      if (e instanceof ApiError && e.status === 401) setAuthed(false)
      else { setError(e instanceof Error ? e.message : 'Failed to load.'); setAuthed((a) => a ?? true) }
    }
  }, [query])

  useEffect(() => {
    const timer = setTimeout(() => void refresh(), query ? 250 : 0)
    return () => clearTimeout(timer)
  }, [refresh, query])

  const go = (next: View) => { window.history.pushState({}, '', pathFor(next)); setView(next) }

  if (authed === null) return <p className="p-8 text-[#666674]">Loading…</p>
  if (authed === false) return <LoginGate onDone={() => void refresh()} />

  const nav: [string, View, string?][] = [
    ['Pipeline', { name: 'pipeline' }],
    ['Today', { name: 'today' }, summary?.followupsDue ? String(summary.followupsDue) : undefined],
    ['All leads', { name: 'leads' }],
  ]
  const tiles: [string, string | number][] = [
    ['Open leads', summary?.openLeads ?? '–'],
    ['Follow-ups due', summary?.followupsDue ?? '–'],
    ['Quote sent', summary?.byStatus.quote_sent ?? '–'],
    ['Won this month', summary?.wonThisMonth ?? '–'],
  ]

  return (
    <div className="crm-root flex min-h-screen flex-col bg-[#fafafa] md:flex-row">
      <aside className="flex shrink-0 items-center gap-1 overflow-x-auto border-b border-[#e7e7ea] bg-white p-3 md:w-56 md:flex-col md:items-stretch md:border-b-0 md:border-r md:p-4">
        <div className="mr-3 px-2 text-lg font-extrabold md:mb-5">Brightify <span className="text-[#f3a43a]">CRM</span></div>
        {nav.map(([label, target, badge]) => (
          <button key={label} onClick={() => go(target)} className={`flex items-center justify-between rounded-xl px-3 py-2 text-sm font-semibold ${view.name === target.name ? 'bg-[#f3a43a]/15 text-[#9a5b00]' : 'text-[#666674]'}`}>
            {label}{badge && <span className="ml-2 rounded-full bg-[#fde8e8] px-2 text-xs text-[#b42318]">{badge}</span>}
          </button>
        ))}
        <button className="ml-auto rounded-xl px-3 py-2 text-left text-sm text-[#666674] md:ml-0 md:mt-auto" onClick={async () => { await crm.logout(); setAuthed(false) }}>Sign out</button>
      </aside>

      <main className="min-w-0 flex-1 p-4 md:p-7">
        {view.name === 'lead' ? (
          <LeadDetailView id={view.id} onBack={() => go({ name: 'pipeline' })} onChanged={() => void refresh()} />
        ) : (
          <>
            <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
              <h1 className="text-2xl font-bold tracking-tight">{view.name === 'today' ? 'Today' : view.name === 'leads' ? 'All leads' : 'Pipeline'}</h1>
              <div className="flex gap-2">
                <input className="w-56 rounded-full border border-[#e7e7ea] bg-white px-4 py-2 text-sm outline-none" placeholder="Search name, phone, email…" value={query} onChange={(e) => setQuery(e.target.value)} />
                <button className={btnPrimary} onClick={() => setShowNew(true)}>+ New lead</button>
              </div>
            </div>
            {error && <p className="mb-4 rounded-xl bg-[#fde8e8] px-4 py-2 text-sm text-[#b42318]">{error}</p>}
            <div className="mb-5 grid grid-cols-2 gap-3 md:grid-cols-4">
              {tiles.map(([label, value]) => (
                <div key={label} className="rounded-2xl border border-[#e7e7ea] bg-white p-4"><small className="font-semibold text-[#666674]">{label}</small><div className="mt-1 text-2xl font-extrabold">{value}</div></div>
              ))}
            </div>
            {view.name === 'pipeline' && <Pipeline leads={leads} open={(id) => go({ name: 'lead', id })} />}
            {view.name === 'leads' && <LeadsTable leads={leads} open={(id) => go({ name: 'lead', id })} />}
            {view.name === 'today' && <Today open={(id) => go({ name: 'lead', id })} onChanged={() => void refresh()} />}
          </>
        )}
      </main>

      {showNew && <NewLeadModal onClose={() => setShowNew(false)} onCreated={(lead) => { setShowNew(false); void refresh(); go({ name: 'lead', id: lead.id }) }} />}
    </div>
  )
}
