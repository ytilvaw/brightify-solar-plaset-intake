import '../store.css'
import SiteHeader from './SiteHeader'
import SiteFooter from './SiteFooter'
import WhatsAppFab from './WhatsAppFab'
import GuideCrossLink from './GuideCrossLink'
import { GUIDES_BYLINE, GUIDES_HUB } from '../lib/guides'

function GuideLinkList({
  items,
}: {
  items: { href: string; label: string; note?: string }[]
}) {
  return (
    <ul className="seo-hub-list">
      {items.map((item) => (
        <li key={item.href}>
          <a href={item.href}>{item.label}</a>
          {item.note ? ` — ${item.note}` : null}
        </li>
      ))}
    </ul>
  )
}

export default function GuidesHubPage() {
  return (
    <div>
      <SiteHeader />
      <main className="info-page seo-hub">
        <div className="wrap">
          <div className="crumb">
            <a href="/">Home</a>
            <span className="sep">/</span>
            <span className="here">Guides</span>
          </div>
          <p className="info-kicker">Bay Area buying guides</p>
          <h1>{GUIDES_HUB.h1}</h1>
          <p className="guide-byline">{GUIDES_BYLINE}</p>
          <p className="info-lead">{GUIDES_HUB.lead}</p>

          <section className="seo-hub-section">
            <h2>Regional buying and pickup guides</h2>
            <GuideLinkList items={GUIDES_HUB.regional} />
          </section>

          <section className="seo-hub-section">
            <h2>Brand and pricing comparisons</h2>
            <GuideLinkList items={GUIDES_HUB.comparisons} />
          </section>

          <section className="seo-hub-section">
            <h2>Shop and plan</h2>
            <GuideLinkList items={GUIDES_HUB.shop} />
          </section>

          <GuideCrossLink />
        </div>
      </main>
      <SiteFooter />
      <WhatsAppFab />
    </div>
  )
}
