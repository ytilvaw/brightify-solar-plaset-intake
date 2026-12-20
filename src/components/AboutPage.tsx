import '../store.css'
import SiteHeader from './SiteHeader'
import SiteFooter from './SiteFooter'
import WhatsAppFab from './WhatsAppFab'
import { BUSINESS } from '../lib/business'

export default function AboutPage() {
  return (
    <div>
      <SiteHeader />
      <main className="info-page">
        <div className="wrap">
          <p className="info-kicker">About</p>
          <h1>About Brightify Solar, a Bay Area Solar Equipment Supplier</h1>
          <p className="info-lead">
            Brightify Solar is a Bay Area solar supplier based at {BUSINESS.addressLine}. The company
            sells panels, inverters, batteries, racking and DIY kits, and produces AHJ-ready permit
            plansets for projects in all 50 states.
          </p>
          <section className="info-grid">
            <article>
              <h2>Equipment</h2>
              <p>
                Catalog inventory includes residential and commercial modules, hybrid and off-grid
                inverters, LiFePO4 and NMC storage, SnapNRack mounting hardware, and pre-matched DIY kits.
              </p>
            </article>
            <article>
              <h2>Fulfillment</h2>
              <p>
                {BUSINESS.pickup}. {BUSINESS.shipping}. Hours are {BUSINESS.hoursDisplay}.
              </p>
            </article>
            <article>
              <h2>Design</h2>
              <p>
                Permit plansets cover residential PV, PV + battery and commercial packages. Start at{' '}
                <a href="/design">the design page</a> or send project files through intake.
              </p>
            </article>
          </section>
          <div className="info-actions">
            <a className="btn btn-grad" href="/solar-panels">Shop equipment</a>
            <a className="btn btn-ghost" href="/contact">Contact Milpitas</a>
            <a className="btn btn-ghost" href="/trade">Trade accounts</a>
          </div>
        </div>
      </main>
      <SiteFooter />
      <WhatsAppFab />
    </div>
  )
}
