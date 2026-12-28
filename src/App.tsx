import { Analytics } from '@vercel/analytics/react'
import { SpeedInsights } from '@vercel/speed-insights/react'
import AdminPage from './components/AdminPage'
import OrdersPage from './components/OrdersPage'
import DesignLandingPage from './components/DesignLandingPage'
import IntakeSinglePage from './components/IntakeSinglePage'
import RoofEvaluationForm from './components/RoofEvaluationForm'
import StoreLandingPage from './components/StoreLandingPage'
import SolarPanelsPage from './components/SolarPanelsPage'
import InvertersPage from './components/InvertersPage'
import BatteriesPage from './components/BatteriesPage'
import RackingPage from './components/RackingPage'
import DIYPage from './components/DIYPage'
import OffGridPage from './components/OffGridPage'
import SearchPage from './components/SearchPage'
import ProductPage from './components/ProductPage'
import CartPage from './components/CartPage'
import CartChrome from './components/CartChrome'
import ContactPage from './components/ContactPage'
import AboutPage from './components/AboutPage'
import TradePage from './components/TradePage'
import InstallersPage from './components/InstallersPage'
import PriceListPage from './components/PriceListPage'
import BayAreaSolarPanelsPage from './components/BayAreaSolarPanelsPage'
import FaqPage from './components/FaqPage'
import GuidesHubPage from './components/GuidesHubPage'
import GuidePage from './components/GuidePage'
import NotFoundPage from './components/NotFoundPage'
import { getGuideByPath } from './lib/guides'
import SeoHead from './components/SeoHead'
import SiteHeader from './components/SiteHeader'
import SiteFooter from './components/SiteFooter'
import WhatsAppFab from './components/WhatsAppFab'
import { useAppLocation } from './lib/location'

function RoofPage() {
  return (
    <div>
      <SiteHeader />
      <main className="info-page">
        <div className="wrap">
          <p className="info-kicker">Roof evaluation</p>
          <h1>Solar roof evaluation</h1>
          <p className="info-lead">
            Enter your address so we can analyze your roof and estimate how many panels can fit.
          </p>
          <div className="roof-form-shell">
            <RoofEvaluationForm />
          </div>
        </div>
      </main>
      <SiteFooter />
      <WhatsAppFab />
    </div>
  )
}

function RouteView() {
  const { pathname } = useAppLocation()

  if (pathname.startsWith('/search')) return <SearchPage />
  if (pathname.startsWith('/design')) return <DesignLandingPage />
  if (pathname.startsWith('/admin')) return <AdminPage />
  if (pathname.startsWith('/orders')) return <OrdersPage />
  if (pathname.startsWith('/planset')) return <IntakeSinglePage />
  if (pathname.startsWith('/roof')) return <RoofPage />
  if (pathname.startsWith('/solar-panels')) return <SolarPanelsPage />
  if (pathname.startsWith('/inverters')) return <InvertersPage />
  if (pathname.startsWith('/batteries')) return <BatteriesPage />
  if (pathname.startsWith('/diy-kits')) return <DIYPage />
  if (pathname.startsWith('/offgrid')) return <OffGridPage />
  if (pathname.startsWith('/racking')) return <RackingPage />
  if (pathname.startsWith('/products/')) return <ProductPage />
  if (pathname === '/cart') return <CartPage />
  if (pathname === '/contact') return <ContactPage />
  if (pathname === '/about') return <AboutPage />
  if (pathname === '/trade') return <TradePage />
  if (pathname === '/installers') return <InstallersPage />
  if (pathname === '/price-list') return <PriceListPage />
  if (pathname === '/bay-area-solar-panels') return <BayAreaSolarPanelsPage />
  if (pathname === '/faq') return <FaqPage />
  if (pathname === '/guides') return <GuidesHubPage />
  if (pathname.startsWith('/guides/')) {
    const guide = getGuideByPath(pathname)
    return guide ? <GuidePage guide={guide} /> : <NotFoundPage />
  }
  if (pathname === '/') return <StoreLandingPage />
  return <NotFoundPage />
}

export default function App({ enableAnalytics = true }: { enableAnalytics?: boolean }) {
  return (
    <>
      <SeoHead />
      <RouteView />
      <CartChrome />
      {enableAnalytics && (
        <>
          <Analytics />
          <SpeedInsights />
        </>
      )}
    </>
  )
}
