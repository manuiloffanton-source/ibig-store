import { BrowserRouter, Route, Routes, useLocation } from 'react-router-dom'
import { AnimatePresence, MotionConfig } from 'motion/react'
import { StoreProvider } from './context/StoreContext'
import { Layout } from './components/Layout'
import { SiteIntroVeil } from './components/SiteIntroVeil'
import { HomePage } from './pages/HomePage'
import { CatalogPage } from './pages/CatalogPage'
import { ProductDetailPage } from './pages/ProductDetailPage'
import { TradeInPage } from './pages/TradeInPage'
import { CreditPage } from './pages/CreditPage'
import { ServicePage } from './pages/ServicePage'
import { FavoritesPage } from './pages/FavoritesPage'
import { CartPage } from './pages/CartPage'
import { StoresPage } from './pages/StoresPage'

function AnimatedRoutes() {
  const location = useLocation()

  return (
    <AnimatePresence
      mode="wait"
      initial={false}
      onExitComplete={() => {
        window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior })
      }}
    >
      <Routes location={location} key={location.pathname}>
        <Route path="/" element={<HomePage />} />
        <Route path="/catalog" element={<CatalogPage />} />
        <Route path="/product/:slug" element={<ProductDetailPage />} />
        <Route path="/trade-in" element={<TradeInPage />} />
        <Route path="/credit" element={<CreditPage />} />
        <Route path="/service" element={<ServicePage />} />
        <Route path="/favorites" element={<FavoritesPage />} />
        <Route path="/cart" element={<CartPage />} />
        <Route path="/stores" element={<StoresPage />} />
        <Route path="*" element={<HomePage />} />
      </Routes>
    </AnimatePresence>
  )
}

export default function App() {
  const routerBase = import.meta.env.BASE_URL.replace(/\/$/, '') || '/'

  return (
    <MotionConfig reducedMotion="user">
      <BrowserRouter basename={routerBase}>
        <StoreProvider>
          <SiteIntroVeil />
          <Layout>
            <AnimatedRoutes />
          </Layout>
        </StoreProvider>
      </BrowserRouter>
    </MotionConfig>
  )
}
