import '../store.css'
import SiteHeader from './SiteHeader'
import SiteFooter from './SiteFooter'
import WhatsAppFab from './WhatsAppFab'
import InstallCrossLink from './InstallCrossLink'
import { SITE_FAQS } from '../lib/faq'

function FaqAnswer({ question, answer }: { question: string; answer: string }) {
  if (question === 'Can I buy single solar panels, or do I have to buy a full pallet?') {
    return (
      <p>
        No. Retail panel orders have a minimum of 10 panels, and wholesale orders have a minimum
        of one pallet. Panel prices are tiered by quantity: 20 or more, and 10 to 19 panels. See{' '}
        <a href="/price-list">brightifysolar.com/price-list</a> for current retail prices.
      </p>
    )
  }
  if (question === 'Can Brightify Solar prepare a permit planset for my solar project?') {
    return (
      <p>
        Yes. Brightify Solar produces AHJ-ready solar permit plansets for residential PV, PV +
        battery and commercial projects in all 50 states. Plansets are $299 for solar-only and $399
        for solar + battery, and about a third of planset customers are DIY homeowners or
        owner-builders. Start at <a href="/design">brightifysolar.com/design</a>.
      </p>
    )
  }
  if (question === 'Does Brightify Solar install solar panels?') {
    return (
      <p>
        brightifysolar.com is for solar equipment, DIY kits and permit plansets. Turnkey solar and
        battery installation in the Bay Area is handled by our sister company,{' '}
        <a href="https://brightifysolarenergy.com">Brightify Solar Energy</a>.
      </p>
    )
  }
  if (question === 'Do you sell to contractors and wholesale buyers?') {
    return (
      <p>
        Yes. Brightify Solar has a separate wholesale price list for contractors, installers,
        resellers and volume buyers who need modules, inverters, batteries and racking. Ask for
        wholesale pricing through <a href="/trade">trade &amp; wholesale</a> or{' '}
        <a href="/installers">installer pricing</a>, or call (408) 464-3739.
      </p>
    )
  }
  if (
    question === 'Where can I pick up my order in the Bay Area?' ||
    question === 'Do you ship solar panels and equipment?'
  ) {
    return (
      <p>
        {answer} See our <a href="/guides">Bay Area buying guides</a>.
      </p>
    )
  }
  return <p>{answer}</p>
}

export default function FaqPage() {
  return (
    <div>
      <SiteHeader />
      <main className="info-page">
        <div className="wrap">
          <div className="crumb">
            <a href="/">Home</a>
            <span className="sep">/</span>
            <span className="here">FAQ</span>
          </div>
          <p className="info-kicker">FAQ</p>
          <h1>Brightify Solar FAQ: Buying Solar Equipment in the Bay Area</h1>
          <p className="info-lead">
            Direct answers about buying solar equipment from Brightify Solar in Milpitas, including
            pickup, shipping, plansets and how installation is handled.
          </p>
          <div className="faq-plain-list">
            {SITE_FAQS.map((item) => (
              <article className="faq-plain-item" key={item.question}>
                <h2>{item.question}</h2>
                <FaqAnswer question={item.question} answer={item.answer} />
              </article>
            ))}
          </div>
          <InstallCrossLink />
        </div>
      </main>
      <SiteFooter />
      <WhatsAppFab />
    </div>
  )
}
