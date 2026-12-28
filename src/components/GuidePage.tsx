import type { ReactNode } from 'react'
import '../store.css'
import SiteHeader from './SiteHeader'
import SiteFooter from './SiteFooter'
import WhatsAppFab from './WhatsAppFab'
import GuideCrossLink from './GuideCrossLink'
import { MAPS_URL } from '../lib/business'
import {
  GUIDES_BYLINE,
  type GuidePageData,
  type GuideSection,
  type GuideTable,
} from '../lib/guides'

const PHRASE_LINKS: Array<[string, string]> = [
  ['JA Solar vs Trina vs Jinko guide', '/guides/ja-solar-vs-trina-vs-jinko-bay-area'],
  ['Tesla Powerwall 3 vs EG4 batteries', '/guides/tesla-powerwall-3-vs-eg4-battery-bay-area'],
  ['Tesla Powerwall 3 13.5kWh', '/products/tesla-powerwall-3'],
  ['Powerwall 3 Expansion', '/products/tesla-powerwall-3-expansion'],
  ['solar roof evaluation', '/roof'],
  ['permit plansets', '/design'],
  ['retail price list', '/price-list'],
  ['DIY solar kits', '/diy-kits'],
  ['FlexBOSS18', '/products/eg4-flexboss18'],
  ['FlexBOSS21', '/products/eg4-flexboss21'],
  ['12000XP', '/products/eg4-12000xp'],
  ['6000XP', '/products/eg4-6000xp'],
  ['Google Maps', MAPS_URL],
  ['solar panels', '/solar-panels'],
]

function LinkedText({ text }: { text: string }) {
  const nodes: ReactNode[] = []
  let remaining = text
  let key = 0

  while (remaining.length > 0) {
    let earliest = -1
    let match: [string, string] | null = null
    for (const entry of PHRASE_LINKS) {
      const index = remaining.indexOf(entry[0])
      if (index !== -1 && (earliest === -1 || index < earliest)) {
        earliest = index
        match = entry
      }
    }
    if (!match || earliest === -1) {
      nodes.push(remaining)
      break
    }
    if (earliest > 0) nodes.push(remaining.slice(0, earliest))
    const external = match[1].startsWith('http')
    nodes.push(
      <a
        key={`lnk-${key++}`}
        href={match[1]}
        {...(external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
      >
        {match[0]}
      </a>,
    )
    remaining = remaining.slice(earliest + match[0].length)
  }

  return <>{nodes}</>
}

function TableCell({
  cell,
}: {
  cell: string | { href: string; label: string; suffix?: string }
}) {
  if (typeof cell === 'string') return <>{cell}</>
  return (
    <>
      <a href={cell.href}>{cell.label}</a>
      {cell.suffix ?? ''}
    </>
  )
}

function ComparisonTable({ table }: { table: GuideTable }) {
  return (
    <>
      <p className="guide-table-hint">Scroll sideways to see every column.</p>
      <div className="guide-table-wrap">
        <table className="guide-table">
          <thead>
            <tr>
              {table.headers.map((header) => (
                <th key={header}>{header}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {table.rows.map((row, rowIndex) => (
              <tr key={rowIndex}>
                {row.cells.map((cell, cellIndex) => (
                  <td key={cellIndex}>
                    <TableCell cell={cell} />
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      {table.note ? <p className="guide-note">{table.note}</p> : null}
    </>
  )
}

function SectionBody({ section }: { section: GuideSection }) {
  return (
    <>
      {section.paragraphs?.map((paragraph) => (
        <p key={paragraph}>
          <LinkedText text={paragraph} />
        </p>
      ))}
      {section.links ? (
        <ul className="seo-hub-list">
          {section.links.map((item) => (
            <li key={item.href + item.label}>
              <a href={item.href}>{item.label}</a>
              {item.note ? (
                <>
                  : <LinkedText text={item.note} />
                </>
              ) : null}
            </li>
          ))}
        </ul>
      ) : null}
      {section.table ? <ComparisonTable table={section.table} /> : null}
      {section.extraParagraphs?.map((paragraph) => (
        <p className="guide-note" key={paragraph}>
          <LinkedText text={paragraph} />
        </p>
      ))}
    </>
  )
}

export default function GuidePage({ guide }: { guide: GuidePageData }) {
  const isRegional = Boolean(guide.actions)

  return (
    <div>
      <SiteHeader active={guide.path.includes('battery') ? 'battery' : 'solar'} />
      <main className="info-page seo-hub guide-page">
        <div className="wrap">
          <div className="crumb">
            <a href="/">Home</a>
            <span className="sep">/</span>
            <a href="/guides">Guides</a>
            <span className="sep">/</span>
            <span className="here">{guide.breadcrumb}</span>
          </div>
          <p className="info-kicker">{guide.kicker}</p>
          <h1>{guide.h1}</h1>
          <p className="guide-byline">{GUIDES_BYLINE}</p>
          {isRegional ? (
            <p className="info-lead">
              <strong>{guide.lead[0]}</strong> {guide.lead[1]}
            </p>
          ) : (
            guide.lead.map((paragraph) => (
              <p className="info-lead" key={paragraph}>
                {paragraph}
              </p>
            ))
          )}
          {guide.actions ? (
            <div className="info-actions">
              {guide.actions.map((action, index) => (
                <a
                  key={action.href}
                  className={index === 0 ? 'btn btn-grad' : 'btn btn-ghost'}
                  href={action.href}
                >
                  {action.label}
                </a>
              ))}
            </div>
          ) : null}

          {guide.sections.map((section) => (
            <section className="seo-hub-section" key={section.heading}>
              <h2>{section.heading}</h2>
              <SectionBody section={section} />
            </section>
          ))}

          <GuideCrossLink />

          <section className="seo-hub-section">
            <h2>Frequently asked questions</h2>
            <div className="faq-plain-list">
              {guide.faqs.map((item) => (
                <article className="faq-plain-item" key={item.question}>
                  <h3>{item.question}</h3>
                  <p>{item.answer}</p>
                </article>
              ))}
            </div>
          </section>
        </div>
      </main>
      <SiteFooter />
      <WhatsAppFab />
    </div>
  )
}
