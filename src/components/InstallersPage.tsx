import '../store.css'
import SiteHeader from './SiteHeader'
import SiteFooter from './SiteFooter'
import WhatsAppFab from './WhatsAppFab'
import { BUSINESS } from '../lib/business'

export default function InstallersPage() {
  return (
    <div>
      <SiteHeader />
      <main className="info-page">
        <div className="wrap">
          <p className="info-kicker">Installers</p>
          <h1>Installer pricing, pallet supply and plansets</h1>
          <p className="info-lead">
            Solar installers use Brightify Solar for equipment pickup in the Bay Area, pallet
            shipments nationwide, and AHJ-ready permit packages that match the gear on the truck.
          </p>
          <section className="info-grid">
            <article>
              <h2>Equipment for crews</h2>
              <p>
                Stock covers modules, microinverters, hybrid inverters, storage and SnapNRack roof
                attachments. Open a category page for listed pricing, then request a crew or pallet quote.
              </p>
            </article>
            <article>
              <h2>Permit packages</h2>
              <p>
                Pair hardware with a planset from <a href="/design">Brightify design</a>. Intake is at{' '}
                <a href="/planset">/planset</a> for site photos, equipment specs and AHJ details.
              </p>
            </article>
            <article>
              <h2>Local support</h2>
              <p>
                {BUSINESS.name}, {BUSINESS.addressLine}. Phone{' '}
                <a href={`tel:${BUSINESS.phoneTel}`}>{BUSINESS.phoneDisplay}</a>. {BUSINESS.hoursDisplay}.
                {` ${BUSINESS.fulfillment}`}
              </p>
            </article>
          </section>
          <div className="info-actions">
            <a className="btn btn-grad" href="/trade">Trade &amp; wholesale</a>
            <a className="btn btn-ghost" href="/design">Permit plansets</a>
            <a className="btn btn-ghost" href="/contact">Contact</a>
          </div>
        </div>
      </main>
      <SiteFooter />
      <WhatsAppFab />
    </div>
  )
}
