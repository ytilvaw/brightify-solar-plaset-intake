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
            job needs a stamped design package.
          </p>
          <section className="info-grid">
            <article>
              <h2>Pallet pricing</h2>
              <p>
                Category pages note when listed prices are for pallet quantity. Orders below pallet
                quantity are quoted separately. Ask for current pallet counts before you schedule pickup.
              </p>
            </article>
            <article>
              <h2>Pickup and freight</h2>
              <p>
                {BUSINESS.pickup}. {BUSINESS.shipping}. Warehouse address: {BUSINESS.addressLine}.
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
            <a className="btn btn-grad" href={`tel:${BUSINESS.phoneTel}`}>Call trade desk</a>
            <a className="btn btn-ghost" href="https://wa.me/14084643739">WhatsApp a pallet quote</a>
            <a className="btn btn-ghost" href="/installers">Installer pricing</a>
          </div>
        </div>
      </main>
      <SiteFooter />
      <WhatsAppFab />
    </div>
  )
}
