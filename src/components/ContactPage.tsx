import '../store.css'
import SiteHeader from './SiteHeader'
import SiteFooter from './SiteFooter'
import WhatsAppFab from './WhatsAppFab'
import InstallCrossLink from './InstallCrossLink'
import { BUSINESS } from '../lib/business'

export default function ContactPage() {
  return (
    <div>
      <SiteHeader />
      <main className="info-page">
        <div className="wrap">
          <p className="info-kicker">Contact</p>
          <h1>Contact Brightify Solar for Bay Area Solar Equipment Pickup</h1>
          <p className="info-lead">
            Brightify Solar supplies solar equipment and permit plansets from Milpitas, California.
            Use the details below for quotes, pickup scheduling and order questions. See{' '}
            <a href="/bay-area-solar-panels">Bay Area solar panels and local pickup</a> for buying
            and pickup information.
          </p>

          <section className="info-nap-card">
            <h2>Local business details</h2>
            <address>
              <strong>{BUSINESS.name}</strong>
              <div>{BUSINESS.addressLine}</div>
              <div>
                Phone:{' '}
                <a href={`tel:${BUSINESS.phoneTel}`}>{BUSINESS.phoneDisplay}</a>
              </div>
              <div>Hours: {BUSINESS.hoursDisplay}</div>
              <div>
                Email: <a href={`mailto:${BUSINESS.email}`}>{BUSINESS.email}</a>
              </div>
            </address>
            <p>{BUSINESS.fulfillment}</p>
          </section>

          <section className="info-grid">
            <article>
              <h2>Pickup</h2>
              <p>
                Local pickup is available in Milpitas and Newark in the Bay Area. Call ahead so the
                order is staged before you arrive at {BUSINESS.addressLine}.
              </p>
            </article>
            <article>
              <h2>Pallet shipping</h2>
              <p>
                Nationwide pallet shipping is available for panels, batteries, inverters, racking and
                DIY kits. Retail orders have no minimum quantity, and panel prices are tiered by
                quantity.
              </p>
            </article>
            <article>
              <h2>Plansets</h2>
              <p>
                Need an AHJ-ready permit package? Start a design at <a href="/design">/design</a> or
                submit project details through the <a href="/planset">planset intake</a>.
              </p>
            </article>
          </section>

          <div className="info-actions">
            <a className="btn btn-grad btn-lg" href={`tel:${BUSINESS.phoneTel}`}>Call {BUSINESS.phoneDisplay}</a>
            <a className="btn btn-ghost btn-lg" href="https://wa.me/14084643739">WhatsApp</a>
            <a className="btn btn-ghost btn-lg" href="/solar-panels">Browse catalog</a>
          </div>
          <InstallCrossLink />
        </div>
      </main>
      <SiteFooter />
      <WhatsAppFab />
    </div>
  )
}
