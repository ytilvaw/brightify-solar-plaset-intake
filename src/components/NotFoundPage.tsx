import '../store.css'
import SiteHeader from './SiteHeader'
import SiteFooter from './SiteFooter'
import WhatsAppFab from './WhatsAppFab'

export default function NotFoundPage() {
  return (
    <div>
      <SiteHeader />
      <main className="info-page">
        <div className="wrap">
          <p className="info-kicker">404</p>
          <h1>Page not found</h1>
          <p>
            That URL is not a Brightify Solar page. Browse the catalog or contact the Milpitas team
            for equipment, pickup and permit planset help.
          </p>
          <div className="info-actions">
            <a className="btn btn-grad" href="/">Home</a>
            <a className="btn btn-ghost" href="/solar-panels">Shop solar panels</a>
            <a className="btn btn-ghost" href="/contact">Contact</a>
          </div>
        </div>
      </main>
      <SiteFooter />
      <WhatsAppFab />
    </div>
  )
}
