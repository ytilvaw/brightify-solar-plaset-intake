import '../store.css'
import SiteHeader from './SiteHeader'
import SiteFooter from './SiteFooter'
import WhatsAppFab from './WhatsAppFab'
import { BUSINESS, MAPS_URL } from '../lib/business'

export default function BayAreaSolarPanelsPage() {
  return (
    <div>
      <SiteHeader active="solar" />
      <main className="info-page seo-hub">
        <div className="wrap">
          <div className="crumb">
            <a href="/">Home</a>
            <span className="sep">/</span>
            <span className="here">Bay Area Solar Panels</span>
          </div>
          <p className="info-kicker">Bay Area supply</p>
          <h1>Buy Solar Panels in the Bay Area — Local Pickup in Milpitas</h1>
          <p className="info-lead">
            <strong>
              Brightify Solar sells solar panels and solar equipment to Bay Area buyers from 1122
              Traughber St, Milpitas, CA 95035, with local pickup in Milpitas and Newark and
              nationwide pallet shipping.
            </strong>{' '}
            Call (408) 464-3739, open Mon–Sun 9:00 AM – 6:00 PM.
          </p>
          <div className="info-actions">
            <a className="btn btn-grad" href="/solar-panels">Shop solar panels</a>
            <a className="btn btn-ghost" href={`tel:${BUSINESS.phoneTel}`}>Call {BUSINESS.phoneDisplay}</a>
            <a className="btn btn-ghost" href="https://wa.me/14084643739">WhatsApp</a>
          </div>

          <section className="seo-hub-section">
            <h2>Where can I buy solar panels in the Bay Area?</h2>
            <p>
              You can buy solar panels from Brightify Solar, a Bay Area solar equipment supplier
              based at 1122 Traughber St, Milpitas, CA 95035. We sell to installers, contractors and
              DIY homeowners. Browse current models and listed prices on our{' '}
              <a href="/solar-panels">solar panels page</a>.
            </p>
          </section>

          <section className="seo-hub-section">
            <h2>Which solar panel brands do you carry?</h2>
            <p>
              Our solar panel catalog lists 15 modules from 435 W to 585 W, from Sunplus, Risen
              Energy, HT-SAAE, Trina Solar, Znshine Solar, JA Solar, Jinko Solar. Options include N-Type TOPCon, HJT, all-black and bifacial panels
              for residential and commercial use. Each product page lists the model, wattage,
              efficiency, dimensions, weight and a spec sheet.
            </p>
          </section>

          <section className="seo-hub-section">
            <h2>How does Bay Area pickup work?</h2>
            <p>
              Local pickup is available in Milpitas and Newark in the Bay Area. Call ahead at (408)
              464-3739 so the order is staged before you arrive at 1122 Traughber St, Milpitas, CA
              95035. We are open Mon–Sun, 9:00 AM – 6:00 PM.
            </p>
          </section>

          <section className="seo-hub-section">
            <h2>Do you ship solar panels?</h2>
            <p>
              Yes. Nationwide pallet shipping is available for panels, batteries, inverters,
              racking and DIY kits. Estimated pallet shipping is $300 per pallet within California,
              $450 to Texas, $550 to the East Coast and $600 to Florida.
            </p>
          </section>

          <section className="seo-hub-section">
            <h2>Can I buy single solar panels, or only pallets?</h2>
            <p>
              No. Retail panel orders have a minimum of 10 panels, and wholesale orders have a minimum of one pallet. Panel prices are tiered by quantity: 20 or more, and 10 to 19 panels.
              See our <a href="/price-list">retail price list</a> for current prices. Contractors
              and installers can ask for wholesale pricing.
            </p>
          </section>

          <section className="seo-hub-section">
            <h2>Solar panels for South Bay, East Bay and Peninsula buyers</h2>
            <p>
              From our Milpitas location, Brightify Solar supplies solar panels and equipment to
              buyers across the Bay Area, including Milpitas, San Jose, Santa Clara, Sunnyvale,
              Fremont, Newark, Cupertino, Mountain View, Palo Alto, Oakland, Hayward, Livermore,
              Pleasanton and Walnut Creek.
            </p>
            <ul className="seo-hub-list">
              <li>
                <a href="/guides/south-bay-solar-panels">South Bay</a> solar panels: buying and
                pickup guide
              </li>
              <li>
                <a href="/guides/east-bay-solar-panels">East Bay</a> solar panels: buying and pickup
                guide
              </li>
              <li>
                <a href="/guides/peninsula-solar-panels">Peninsula</a> solar panels: buying and
                pickup guide
              </li>
            </ul>
            <p>
              Compare brands:{' '}
              <a href="/guides/ja-solar-vs-trina-vs-jinko-bay-area">
                JA Solar vs Trina vs Jinko solar panels
              </a>
              {' · '}
              <a href="/guides/tesla-powerwall-3-vs-eg4-battery-bay-area">
                Tesla Powerwall 3 vs EG4 batteries
              </a>
              . <a href="/guides">All guides</a>
            </p>
          </section>

          <section className="seo-hub-section">
            <h2>What else can I buy with my solar panels?</h2>
            <ul className="seo-hub-list">
              <li><a href="/inverters">Solar inverters</a>: string, micro and hybrid</li>
              <li><a href="/batteries">Solar batteries</a>: LiFePO4 and NMC storage</li>
              <li><a href="/racking">Racking &amp; mounting</a>: SnapNRack hardware</li>
              <li><a href="/diy-kits">DIY solar kits</a>: pre-matched systems</li>
              <li><a href="/offgrid">Off-grid &amp; backup</a></li>
            </ul>
          </section>

          <section className="seo-hub-section">
            <h2>Can Brightify prepare my solar permit planset?</h2>
            <p>
              Yes. Brightify Solar produces AHJ-ready solar permit plansets for residential PV, PV +
              battery and commercial projects in all 50 states. Plansets are $299 for solar-only and
              $399 for solar + battery. See <a href="/design">permit plansets</a>.
            </p>
          </section>

          <section className="seo-hub-section install-crosslink">
            <h2>Need someone to install your solar panels?</h2>
            <p>
              Brightify Solar supplies equipment. For turnkey solar and battery installation in the
              Bay Area, visit our sister company,{' '}
              <a href="https://brightifysolarenergy.com">Brightify Solar Energy</a>, or{' '}
              <a href="https://brightifysolarenergy.com/quote">request a free estimate</a>.
            </p>
          </section>

          <section className="seo-hub-section">
            <h2>Visit or contact us</h2>
            <p>
              Brightify Solar · 1122 Traughber St, Milpitas, CA 95035 · (408) 464-3739 ·
              info@brightifysolar.com · Mon–Sun 9:00 AM – 6:00 PM ·{' '}
              <a href={MAPS_URL} target="_blank" rel="noopener noreferrer">Google Maps</a>
            </p>
          </section>
        </div>
      </main>
      <SiteFooter />
      <WhatsAppFab />
    </div>
  )
}
