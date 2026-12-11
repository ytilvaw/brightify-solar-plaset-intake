import type { ReactNode } from 'react'

export const btnPrimary =
  'inline-flex items-center justify-center rounded-full bg-[#f3a43a] px-5 py-2.5 text-sm font-bold text-white shadow-[0_8px_20px_rgba(243,164,58,0.2)] transition hover:bg-[#e8982a] disabled:opacity-50'
export const btnGhost =
  'inline-flex items-center justify-center rounded-full border border-[#e7e7ea] bg-white px-4 py-2 text-sm font-semibold text-[#18181b] transition hover:border-[#d0d0d8] disabled:opacity-50'
export const inputCls =
  'w-full rounded-xl border border-[#e7e7ea] bg-white px-3 py-2.5 text-sm text-[#18181b] outline-none focus:border-[#f3a43a]'

export function Panel(props: { title?: string; children: ReactNode; className?: string }) {
  return (
    <section className={`rounded-2xl border border-[#e7e7ea] bg-white p-5 ${props.className ?? ''}`}>
      {props.title && (
        <h2 className="mb-3 text-xs font-bold uppercase tracking-[0.12em] text-[#666674]">{props.title}</h2>
      )}
      {props.children}
    </section>
  )
}

export function Tag(props: { children: ReactNode; tone?: 'blue' | 'red' | 'green' | 'amber' | 'gray' }) {
  const tones = {
    blue: 'bg-[#e8f0fe] text-[#1d4ed8]',
    red: 'bg-[#fde8e8] text-[#b42318]',
    green: 'bg-[#e7f7ec] text-[#1a7a3c]',
    amber: 'bg-[#fdf1dc] text-[#9a5b00]',
    gray: 'bg-[#f1f1f4] text-[#555]',
  }
  return (
    <span className={`inline-block rounded-full px-2.5 py-0.5 text-[11px] font-bold ${tones[props.tone ?? 'gray']}`}>
      {props.children}
    </span>
  )
}

export function Modal(props: { title: string; onClose: () => void; children: ReactNode }) {
  return (
    <div
      className="fixed inset-0 z-50 flex items-start justify-center overflow-y-auto bg-black/40 p-4 pt-16"
      onClick={props.onClose}
    >
      <div
        className="w-full max-w-lg rounded-2xl bg-white p-6 shadow-2xl"
        onClick={(event) => event.stopPropagation()}
      >
        <div className="mb-4 flex items-center justify-between">
          <h2 className="text-lg font-bold">{props.title}</h2>
          <button aria-label="Close" className="text-2xl leading-none text-[#666674]" onClick={props.onClose}>
            ×
          </button>
        </div>
        {props.children}
      </div>
    </div>
  )
}

export function Field(props: { label: string; children: ReactNode }) {
  return (
    <label className="block">
      <span className="mb-1 block text-xs font-semibold text-[#666674]">{props.label}</span>
      {props.children}
    </label>
  )
}

export function relativeDue(iso: string | null | undefined) {
  if (!iso) return null
  const diff = new Date(iso).getTime() - Date.now()
  const days = Math.floor(Math.abs(diff) / 86400_000)
  if (diff < 0) {
    return { overdue: true, label: days >= 1 ? `Overdue ${days}d` : 'Overdue' }
  }
  const same = new Date(iso).toDateString() === new Date().toDateString()
  return {
    overdue: false,
    label: same ? 'Due today' : new Date(iso).toLocaleDateString(undefined, { month: 'short', day: 'numeric' }),
  }
}

export function localInputToIso(value: string) {
  return new Date(value).toISOString()
}

export function defaultFollowupInput(daysAhead = 1) {
  const d = new Date(Date.now() + daysAhead * 86400_000)
  d.setHours(10, 0, 0, 0)
  const pad = (n: number) => String(n).padStart(2, '0')
  return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}T${pad(d.getHours())}:${pad(d.getMinutes())}`
}
