import { useEffect, useMemo, useState } from 'react'

import type { OrderRecord } from '../lib/orders'

function formatDate(value: string) {
  return new Date(value).toLocaleString()
}

function formatMoney(cents: number, currency: string) {
  return (cents / 100).toLocaleString('en-US', {
    style: 'currency',
    currency: currency.toUpperCase() || 'USD',
  })
}

function AdminKeyForm(props: { onSubmit: (value: string) => void }) {
  const { onSubmit } = props
  const [value, setValue] = useState('')

  return (
    <section className="mx-auto max-w-xl rounded-xl border border-[#e4e4e0] bg-white p-6 shadow-[0_1px_2px_rgba(18,18,18,0.04)] md:p-8">
      <h1 className="text-3xl font-semibold tracking-[-0.03em] text-[#121212]">
        Order Review
      </h1>
      <p className="mt-3 text-base leading-7 text-[#6b6b73]">
        Enter the admin access key to review purchases made on the design page.
      </p>

      <form
        className="mt-6 space-y-4"
        onSubmit={(event) => {
          event.preventDefault()
          onSubmit(value.trim())
        }}
      >
        <div>
          <label className="field-label" htmlFor="adminAccessKey">
            Admin Access Key
          </label>
          <input
            className="field-input"
            id="adminAccessKey"
            onChange={(event) => setValue(event.target.value)}
            type="password"
            value={value}
          />
        </div>

        <button
          className="inline-flex items-center justify-center rounded-[10px] bg-[#121212] px-6 py-3 text-sm font-semibold tracking-[-0.01em] text-white  transition hover:bg-[#2a2a2a]"
          type="submit"
        >
          Open Review
        </button>
      </form>
    </section>
  )
}

function OrderCard(props: { order: OrderRecord }) {
  const { order } = props

  return (
    <article className="rounded-xl border border-[#e4e4e0] bg-white p-6 shadow-[0_1px_2px_rgba(18,18,18,0.04)]">
      <div className="flex flex-col gap-3 border-b border-[#e4e4e0] pb-5 md:flex-row md:items-start md:justify-between">
        <div>
          <h2 className="text-2xl font-semibold tracking-[-0.03em] text-[#121212]">
            {order.customerName || order.customerEmail || 'Unnamed customer'}
          </h2>
          <p className="mt-1 text-sm text-[#6b6b73]">{order.customerEmail || '—'}</p>
        </div>
        <div className="text-sm text-[#6b6b73] md:text-right">
          <div>{formatDate(order.createdAt)}</div>
          <div className="mt-1 font-mono text-xs text-[#6b6b73]">{order.orderId}</div>
          <span
            className={`mt-2 inline-flex items-center rounded-[10px] px-3 py-1 text-xs font-semibold uppercase tracking-[0.14em] ${
              order.paymentStatus === 'paid'
                ? 'bg-emerald-50 text-emerald-700'
                : 'bg-amber-50 text-amber-700'
            }`}
          >
            {order.paymentStatus || 'unknown'}
          </span>
        </div>
      </div>

      <div className="mt-5 rounded-xl bg-[#f6f6f4] p-4">
        <div className="flex items-center justify-between">
          <p className="field-label">Purchase breakdown</p>
          <span className="text-sm text-[#6b6b73]">
            {order.lineItems.length} item{order.lineItems.length === 1 ? '' : 's'}
          </span>
        </div>

        <div className="mt-3 space-y-2 text-sm text-[#3f3f46]">
          {order.lineItems.map((item) => (
            <div className="flex items-center justify-between" key={item.id}>
              <span>{item.label}</span>
              <span className="font-medium">{formatMoney(item.price, order.currency)}</span>
            </div>
          ))}
          {!order.lineItems.length ? (
            <p className="text-[#6b6b73]">No line item detail on this order.</p>
          ) : null}
        </div>

        <div className="mt-4 flex items-center justify-between border-t border-[#e4e4e0] pt-3 text-base font-semibold text-[#121212]">
          <span>Total</span>
          <span>{formatMoney(order.amountTotal, order.currency)}</span>
        </div>
      </div>
    </article>
  )
}

export default function OrdersPage() {
  const [adminKey, setAdminKey] = useState(() => (typeof localStorage === 'undefined' ? '' : localStorage.getItem('adminAccessKey') ?? ''))
  const [orders, setOrders] = useState<OrderRecord[]>([])
  const [error, setError] = useState<string | null>(null)
  const [loading, setLoading] = useState(false)

  const hasKey = useMemo(() => adminKey.trim().length > 0, [adminKey])

  useEffect(() => {
    if (!hasKey) {
      return
    }

    let cancelled = false

    async function loadOrders() {
      setLoading(true)
      setError(null)

      try {
        const response = await fetch('/api/admin/orders', {
          headers: {
            Authorization: `Bearer ${adminKey}`,
          },
        })

        const result = (await response.json()) as
          | { error?: string; orders?: OrderRecord[] }
          | undefined

        if (!response.ok) {
          throw new Error(result?.error ?? 'Unable to load orders.')
        }

        if (!cancelled) {
          setOrders(result?.orders ?? [])
          localStorage.setItem('adminAccessKey', adminKey)
        }
      } catch (loadError) {
        if (!cancelled) {
          setOrders([])
          setError(loadError instanceof Error ? loadError.message : 'Unable to load orders.')
        }
      } finally {
        if (!cancelled) {
          setLoading(false)
        }
      }
    }

    void loadOrders()

    return () => {
      cancelled = true
    }
  }, [adminKey, hasKey])

  const totalRevenue = orders.reduce((sum, order) => sum + order.amountTotal, 0)

  if (!hasKey) {
    return (
      <main className="mx-auto max-w-7xl px-4 pb-18 pt-6 sm:px-6 lg:px-8">
        <AdminKeyForm onSubmit={setAdminKey} />
      </main>
    )
  }

  return (
    <main className="mx-auto max-w-7xl px-4 pb-18 pt-6 sm:px-6 lg:px-8">
      <section className="rounded-xl border border-[#e4e4e0] bg-white p-6 shadow-[0_1px_2px_rgba(18,18,18,0.04)] md:p-8">
        <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
          <div>
            <h1 className="text-4xl font-semibold tracking-[-0.04em] text-[#121212]">
              Order Review
            </h1>
            <p className="mt-3 max-w-2xl text-base leading-7 text-[#6b6b73]">
              Every completed purchase from the design page, with a full breakdown of tier and
              add-ons bought.
            </p>
            {orders.length ? (
              <p className="mt-2 text-sm font-semibold text-[#121212]">
                {orders.length} order{orders.length === 1 ? '' : 's'} ·{' '}
                {formatMoney(totalRevenue, orders[0]?.currency ?? 'usd')} total
              </p>
            ) : null}
          </div>

          <div className="flex gap-3">
            <a
              className="rounded-[10px] border border-[#e4e4e0] px-4 py-2 text-sm text-[#6b6b73] transition hover:border-[#d0d0ca] hover:text-[#121212]"
              href="/admin"
            >
              Submissions
            </a>
            <button
              className="rounded-[10px] border border-[#e4e4e0] px-4 py-2 text-sm text-[#6b6b73] transition hover:border-[#d0d0ca] hover:text-[#121212]"
              onClick={() => {
                localStorage.removeItem('adminAccessKey')
                setAdminKey('')
              }}
              type="button"
            >
              Sign Out
            </button>
          </div>
        </div>
      </section>

      {error ? (
        <div className="mt-6 rounded-xl border border-rose-200 bg-rose-50 px-5 py-4 text-sm leading-6 text-rose-700">
          {error}
        </div>
      ) : null}

      {loading ? (
        <div className="mt-6 rounded-xl border border-[#e4e4e0] bg-white px-5 py-8 text-sm text-[#6b6b73] shadow-[0_1px_2px_rgba(18,18,18,0.04)]">
          Loading orders...
        </div>
      ) : null}

      {!loading && !error && orders.length === 0 ? (
        <div className="mt-6 rounded-xl border border-[#e4e4e0] bg-white px-5 py-8 text-sm text-[#6b6b73] shadow-[0_1px_2px_rgba(18,18,18,0.04)]">
          No orders found yet.
        </div>
      ) : null}

      <div className="mt-6 space-y-6">
        {orders.map((order) => (
          <OrderCard key={order.orderId} order={order} />
        ))}
      </div>
    </main>
  )
}
