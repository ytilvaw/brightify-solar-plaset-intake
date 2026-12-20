import '../store.css'
import SiteHeader from './SiteHeader'
import SiteFooter from './SiteFooter'
import WhatsAppFab from './WhatsAppFab'
import { BUSINESS } from '../lib/business'

export default function TradePage() {
  return (
    <div>
      <SiteHeader />
      <main className="info-page">
        <div className="wrap">
          <p className="info-kicker">Trade</p>
          <h1>Wholesale and contractor solar supply</h1>
          <p className="info-lead">
            Brightify Solar works with contractors, resellers and volume buyers who need pallet
            quantities of modules, inverters, batteries and racking, plus permit plansets when the
            job needs a stamped design package. Wholesale pricing is available on request.
          </p>
          <section className="info-grid">
            <article>
              <h2>Wholesale pricing</h2>
              <p>
                Wholesale pricing is available on request for contractors, installers, resellers and
                volume buyers. Call, WhatsApp or email the trade desk for the current wholesale
                price list. Retail listed prices are on the <a href="/price-list">retail price list</a>.
              </p>
            </article>
            <article>
              <h2>Pickup and freight</h2>
              <p>
                {BUSINESS.pickup}. {BUSINESS.shipping}. Warehouse address: {BUSINESS.addressLine}.
                Free delivery to areas near Milpitas with the purchase of 15 or more panels.
              </p>
            </article>
            <article>
              <h2>What trade buyers order</h2>
              <p>
                Panels, hybrid and off-grid inverters, wall-mount batteries, SnapNRack hardware and
                complete DIY kits. Browse <a href="/solar-panels">solar panels</a>,{' '}
                <a href="/inverters">inverters</a>, <a href="/batteries">batteries</a> and{' '}
                <a href="/racking">racking</a>.
              </p>
            </article>
          </section>
          <div className="info-actions">
            <a className="btn btn-grad" href={`tel:${BUSINESS.phoneTel}`}>Request wholesale pricing</a>
            <a className="btn btn-ghost" href="https://wa.me/14084643739">WhatsApp a pallet quote</a>
            <a className="btn btn-ghost" href={`mailto:${BUSINESS.email}`}>Email {BUSINESS.email}</a>
            <a className="btn btn-ghost" href="/installers">Contractor pricing</a>
          </div>
        </div>
      </main>
      <SiteFooter />
      <WhatsAppFab />
    </div>
  )
}
