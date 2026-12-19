import { BUSINESS } from '../lib/business'

export default function SiteFooter() {
  return (
    <footer>
      <div className="wrap">
        <div className="col">
          <div className="brand-foot">
            <img className="mark" src="/brightify-logo.png" alt="Brightify Solar" />
            <span className="wm">BRIGHTIFY</span>
          </div>
          <p className="foot-tag">
            Solar gear and permit design for installers and DIY homeowners — from first panel
            to final inspection.
          </p>
          <address className="foot-nap">
            <strong>{BUSINESS.name}</strong>
            <div>{BUSINESS.addressLine}</div>
            <div>
              <a href={`tel:${BUSINESS.phoneTel}`}>{BUSINESS.phoneDisplay}</a>
            </div>
            <div>{BUSINESS.hoursDisplay}</div>
            <div>{BUSINESS.pickup}</div>
            <div>{BUSINESS.shipping}</div>
            <div>
              <a href={`mailto:${BUSINESS.email}`}>{BUSINESS.email}</a>
            </div>
          </address>
        </div>
        <div className="col">
          <h4>Shop</h4>
          <ul>
            <li><a href="/solar-panels">Solar Panels</a></li>
            <li><a href="/diy-kits">DIY Kits</a></li>
            <li><a href="/batteries">Batteries</a></li>
            <li><a href="/inverters">Inverters</a></li>
            <li><a href="/racking">Racking &amp; Mounting</a></li>
            <li><a href="/offgrid">Off-Grid</a></li>
          </ul>
        </div>
        <div className="col">
          <h4>Design</h4>
          <ul>
            <li><a href="/design">Permit plansets</a></li>
            <li><a href="/planset">Planset intake</a></li>
            <li><a href="/roof">Roof evaluation</a></li>
            <li><a href="/design">Residential PV</a></li>
            <li><a href="/design">PV + Battery</a></li>
          </ul>
        </div>
        <div className="col">
          <h4>Company</h4>
          <ul>
            <li><a href="/about">About</a></li>
            <li><a href="/contact">Contact</a></li>
            <li><a href="/trade">Trade &amp; wholesale</a></li>
            <li><a href="/installers">Installers</a></li>
            <li><a href="https://wa.me/14084643739">WhatsApp us</a></li>
            <li><a href="/design">Design service</a></li>
          </ul>
        </div>
      </div>
      <div className="wrap foot-bot">
        <span>© 2026 Brightify Solar, LLC</span>
        <span>Milpitas, CA — Solar from panel to permit</span>
      </div>
    </footer>
  )
}
