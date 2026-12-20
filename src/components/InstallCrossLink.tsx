import { ENERGY_SITE_URL } from '../lib/business'

export default function InstallCrossLink() {
  return (
    <section className="install-crosslink">
      <h2>Need someone to install your solar panels?</h2>
      <p>
        Brightify Solar supplies equipment. For turnkey solar and battery installation in the Bay
        Area, visit our sister company,{' '}
        <a href={ENERGY_SITE_URL}>Brightify Solar Energy</a>, or{' '}
        <a href={`${ENERGY_SITE_URL}/quote`}>request a free estimate</a>.
      </p>
    </section>
  )
}
