import { ENERGY_SITE_URL } from '../lib/business'

export default function GuideCrossLink() {
  return (
    <section className="seo-hub-section install-crosslink">
      <h2>Want someone to handle the whole project?</h2>
      <p>
        Brightify Solar supplies solar panels, equipment, DIY kits and permit plansets. If you want a
        turnkey project where one company handles design, permits and installation, visit our sister
        company, <a href={ENERGY_SITE_URL}>Brightify Solar Energy</a>, or{' '}
        <a href={`${ENERGY_SITE_URL}/quote`}>request a free estimate</a>.
      </p>
    </section>
  )
}
