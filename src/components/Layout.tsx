import { useEffect, useRef } from 'react'
import { Link, NavLink, useLocation, useNavigate } from 'react-router-dom'
import { AnimatePresence, motion, useScroll, useSpring } from 'motion/react'
import {
  Heart,
  LayoutGrid,
  MapPin,
  Menu,
  Phone,
  Search,
  Send,
  ShoppingBag,
  Sparkles,
  Star,
  X,
} from 'lucide-react'
import { IBigLogo } from './IBigLogo'
import { CartDrawer } from './CartDrawer'
import { SearchSheet } from './SearchSheet'
import { MobileMenuSheet } from './MobileMenuSheet'
import { ModalPortal } from './ModalPortal'
import { useStore } from '../context/StoreContext'
import { BRAND_CONTACTS, STORES } from '../data/catalog'
import { SPRING_BOUNCE, SPRING_SNAPPY } from '../lib/motion'

const DESKTOP_NAV = [
  { to: '/', label: 'Витрина' },
  { to: '/catalog', label: 'Каталог' },
  { to: '/trade-in', label: 'Trade-in' },
  { to: '/credit', label: 'Кредит' },
  { to: '/service', label: 'Сервис' },
  { to: '/stores', label: 'Магазины' },
]

export function Layout({ children }: { children: React.ReactNode }) {
  const { pathname } = useLocation()
  const navigate = useNavigate()
  const lastNonFavPath = useRef<string>('/')
  const {
    cartCount,
    favorites,
    setCartDrawerOpen,
    isSearchOpen,
    setSearchOpen,
    isMenuOpen,
    setMenuOpen,
    toast,
    dismissToast,
  } = useStore()

  const { scrollYProgress } = useScroll()
  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 200,
    damping: 30,
    restDelta: 0.001,
  })

  useEffect(() => {
    if (pathname !== '/favorites') {
      lastNonFavPath.current = pathname
    }
    if (pathname === '/cart' || pathname === '/favorites') {
      dismissToast()
    }
  }, [pathname])

  const handleToggleFavorites = () => {
    setMenuOpen(false)
    setSearchOpen(false)
    if (pathname === '/favorites') {
      navigate(lastNonFavPath.current || '/')
    } else {
      navigate('/favorites')
    }
  }

  const isProductPage = pathname.startsWith('/product/')
  const favCount = favorites.length

  return (
    <div className="flex min-h-dvh flex-col bg-[#F4F6FB] text-[#0F1117]">
      {/* Signature Violet -> Cyan GPU Scroll Progress Hairline */}
      <motion.div
        style={{ scaleX: smoothProgress }}
        className="bg-ibig-gradient fixed left-0 right-0 top-0 z-50 h-[2.5px] origin-left"
      />

      {/* Sticky Glass Header */}
      <header className="sticky top-0 z-40 border-b border-[#0F1117]/[0.06] bg-[#F4F6FB]/84 backdrop-blur-xl">
        {/* =====================================================
            MOBILE HEADER — Apple Symmetry: ♥ Left · Big Logo Center · 🛍 Right
            ===================================================== */}
        <div className="mx-auto grid h-[70px] max-w-6xl grid-cols-[44px_1fr_44px] items-center px-3.5 lg:hidden">
          {/* Left: Favorites Toggle (opens AND closes on repeat tap!) */}
          <motion.button
            type="button"
            whileTap={{ scale: 0.88 }}
            transition={SPRING_SNAPPY}
            onClick={handleToggleFavorites}
            aria-label={
              pathname === '/favorites'
                ? 'Закрыть избранное'
                : 'Открыть избранное'
            }
            className={`relative flex h-10 w-10 items-center justify-center rounded-full border transition-all ${
              pathname === '/favorites'
                ? 'border-[#632BF0] bg-[#632BF0] text-white shadow-[0_4px_14px_rgba(99,43,240,0.35)]'
                : 'border-[#0F1117]/[0.08] bg-white/90 text-[#0F1117] shadow-2xs'
            }`}
          >
            <Heart
              className={`h-[18px] w-[18px] ${
                pathname === '/favorites'
                  ? 'fill-white text-white'
                  : favCount > 0
                    ? 'fill-[#632BF0]/20 text-[#632BF0]'
                    : 'text-[#0F1117]/80'
              }`}
            />
            <AnimatePresence>
              {favCount > 0 && (
                <motion.span
                  key={favCount}
                  initial={{ scale: 0.4, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  exit={{ scale: 0.4, opacity: 0 }}
                  transition={SPRING_BOUNCE}
                  className="bg-ibig-gradient absolute -right-1 -top-1 flex h-[19px] min-w-[19px] items-center justify-center rounded-full px-1 font-mono text-[11px] font-bold leading-none text-white ring-2 ring-[#F4F6FB]"
                >
                  {favCount}
                </motion.span>
              )}
            </AnimatePresence>
          </motion.button>

          {/* Center: Enlarged Brand-Colored Original ibig Logo */}
          <Link
            to="/"
            className="mx-auto flex items-center justify-center transition-transform active:scale-96 focus:outline-none"
          >
            <IBigLogo size="md" />
          </Link>

          {/* Right: Cart */}
          <motion.button
            type="button"
            whileTap={{ scale: 0.88 }}
            transition={SPRING_SNAPPY}
            onClick={() => setCartDrawerOpen(true)}
            aria-label="Открыть корзину"
            className="relative ml-auto flex h-10 w-10 items-center justify-center rounded-full border border-[#0F1117]/[0.08] bg-white/90 text-[#0F1117] shadow-2xs transition-colors active:bg-[#0F1117] active:text-white"
          >
            <ShoppingBag className="h-[18px] w-[18px]" />
            <AnimatePresence>
              {cartCount > 0 && (
                <motion.span
                  key={cartCount}
                  initial={{ scale: 0.4, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  exit={{ scale: 0.4, opacity: 0 }}
                  transition={SPRING_BOUNCE}
                  className="bg-ibig-gradient absolute -right-1 -top-1 flex h-[19px] min-w-[19px] items-center justify-center rounded-full px-1 font-mono text-[11px] font-bold leading-none text-white ring-2 ring-[#F4F6FB]"
                >
                  {cartCount}
                </motion.span>
              )}
            </AnimatePresence>
          </motion.button>
        </div>

        {/* =====================================================
            DESKTOP HEADER (lg+)
            ===================================================== */}
        <div className="mx-auto hidden h-[74px] max-w-6xl items-center justify-between gap-4 px-6 lg:flex">
          <Link
            to="/"
            className="flex items-center transition-transform active:scale-97 focus:outline-none"
          >
            <IBigLogo size="md" showStoreSub />
          </Link>

          <nav className="flex items-center gap-1 rounded-full border border-[#0F1117]/[0.07] bg-white/88 p-1 shadow-[0_2px_12px_rgba(15,17,23,0.03)]">
            {DESKTOP_NAV.map((item) => {
              const active =
                item.to === '/'
                  ? pathname === '/'
                  : pathname.startsWith(item.to)
              return (
                <NavLink
                  key={item.to}
                  to={item.to}
                  className={`relative rounded-full px-3.5 py-1.5 text-[13px] font-medium transition-colors ${
                    active
                      ? 'text-white'
                      : 'text-[#0F1117]/75 hover:text-[#0F1117]'
                  }`}
                >
                  {active && (
                    <motion.span
                      layoutId="desktop-nav-pill"
                      transition={SPRING_SNAPPY}
                      className="bg-ibig-gradient absolute inset-0 rounded-full shadow-[0_4px_14px_rgba(99,43,240,0.3)]"
                    />
                  )}
                  <span className="relative z-10">{item.label}</span>
                </NavLink>
              )
            })}
          </nav>

          <div className="flex items-center gap-2">
            <motion.button
              type="button"
              whileTap={{ scale: 0.9 }}
              whileHover={{ scale: 1.04 }}
              transition={SPRING_SNAPPY}
              onClick={() => setSearchOpen(true)}
              aria-label="Поиск по каталогу"
              className="flex h-9 w-9 items-center justify-center rounded-full border border-[#0F1117]/[0.09] bg-white text-[#0F1117] shadow-2xs transition-colors hover:border-[#632BF0]/40 hover:text-[#632BF0]"
            >
              <Search className="h-4 w-4" />
            </motion.button>

            <button
              type="button"
              onClick={handleToggleFavorites}
              aria-label={
                pathname === '/favorites'
                  ? 'Закрыть избранное'
                  : 'Открыть избранное'
              }
              className={`relative flex h-9 w-9 items-center justify-center rounded-full border shadow-2xs transition-colors ${
                pathname === '/favorites'
                  ? 'border-[#632BF0] bg-[#632BF0] text-white'
                  : 'border-[#0F1117]/[0.09] bg-white text-[#0F1117] hover:border-[#632BF0]/40 hover:text-[#632BF0]'
              }`}
            >
              <Heart className="h-4 w-4" />
              {favCount > 0 && (
                <span className="bg-ibig-gradient absolute -right-1 -top-1 flex h-4 min-w-4 items-center justify-center rounded-full px-1 font-mono text-[11px] font-bold text-white">
                  {favCount}
                </span>
              )}
            </button>

            <motion.button
              type="button"
              whileTap={{ scale: 0.9 }}
              whileHover={{ scale: 1.04 }}
              transition={SPRING_SNAPPY}
              onClick={() => setCartDrawerOpen(true)}
              aria-label="Открыть корзину"
              className="relative flex h-9 items-center gap-1.5 rounded-full bg-[#0F1117] px-3.5 text-white shadow-xs transition-colors hover:bg-[#632BF0]"
            >
              <ShoppingBag className="h-4 w-4" />
              <AnimatePresence mode="popLayout" initial={false}>
                <motion.span
                  key={cartCount}
                  initial={{ scale: 0.4, opacity: 0, y: -4 }}
                  animate={{ scale: 1, opacity: 1, y: 0 }}
                  exit={{ scale: 0.4, opacity: 0, y: 4 }}
                  transition={SPRING_BOUNCE}
                  className="font-mono text-[12px] font-semibold"
                >
                  {cartCount}
                </motion.span>
              </AnimatePresence>
            </motion.button>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-1">{children}</main>

      {/* Flagship Graphite Footer with Architectural Horizon Transition */}
      <footer className="relative mt-14 overflow-hidden rounded-t-[32px] bg-[#0B0D14] pb-28 text-white shadow-[0_-18px_50px_rgba(11,13,20,0.12)] sm:mt-16 sm:rounded-t-[40px] lg:pb-12">
        {/* Signature iBig 1px Spectral Horizon Hairline */}
        <div
          aria-hidden="true"
          className="ibig-spectral-horizon pointer-events-none absolute left-0 right-0 top-0 h-[1.5px]"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 top-0 h-44"
          style={{
            background:
              'radial-gradient(ellipse 72% 85% at 50% 0%, rgba(99,43,240,0.20) 0%, rgba(56,189,248,0.12) 44%, transparent 74%)',
          }}
        />
        <div className="relative z-10 mx-auto max-w-6xl px-4 pt-12 sm:px-6">
          <div className="grid gap-9 border-b border-white/10 pb-10 md:grid-cols-3">
            {/* Brand + Clear Block Line Break Before 2GIS Badge + Unified Two-Tone Contacts */}
            <div>
              <div className="block">
                <IBigLogo inverted size="lg" showStoreSub />
              </div>

              {/* Generous vertical breathing room strictly BELOW logo */}
              <div className="mt-7 inline-flex items-center gap-2 rounded-full border border-white/12 bg-white/[0.06] px-3.5 py-1.5 text-[11.5px] font-medium text-white/90">
                <Star className="h-3.5 w-3.5 fill-[#38BDF8] text-[#38BDF8]" />
                <span>
                  {BRAND_CONTACTS.rating2gis} в 2ГИС · {BRAND_CONTACTS.reviewsCount2gis} оценок
                </span>
              </div>

              <p className="mt-4 max-w-xs text-[13px] leading-relaxed text-white/62">
                {BRAND_CONTACTS.slogan} в Улан-Удэ {BRAND_CONTACTS.since}. Оригинальная техника Apple, Dyson, PlayStation, Trade-in, кредит FINBOX и свой ibig-service.
              </p>

              {/* Unified Contact Pills with Two-Tone Platform Label vs Bright Username */}
              <div className="mt-5 flex flex-wrap gap-2">
                <a
                  href={BRAND_CONTACTS.instagramUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 rounded-2xl border border-white/12 bg-white/[0.06] px-3.5 py-2 transition-colors hover:border-[#632BF0]/60 hover:bg-white/[0.11]"
                >
                  <svg
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    className="h-3.5 w-3.5 shrink-0 text-[#857BFF]"
                  >
                    <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
                    <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
                    <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
                  </svg>
                  <span className="text-[11px] font-medium text-white/50">
                    Instagram
                  </span>
                  <span className="font-mono text-[12px] font-semibold text-white">
                    {BRAND_CONTACTS.instagramHandle}
                  </span>
                </a>

                <a
                  href={BRAND_CONTACTS.telegramUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 rounded-2xl border border-white/12 bg-white/[0.06] px-3.5 py-2 transition-colors hover:border-[#38BDF8]/60 hover:bg-white/[0.11]"
                >
                  <Send className="h-3.5 w-3.5 shrink-0 text-[#38BDF8]" />
                  <span className="text-[11px] font-medium text-white/50">
                    Telegram
                  </span>
                  <span className="font-mono text-[12px] font-semibold text-white">
                    @ibig_bot
                  </span>
                </a>

                <a
                  href={BRAND_CONTACTS.twogisUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 rounded-2xl border border-white/12 bg-white/[0.06] px-3.5 py-2 transition-colors hover:border-[#4ADE80]/60 hover:bg-white/[0.11]"
                >
                  <MapPin className="h-3.5 w-3.5 shrink-0 text-[#4ADE80]" />
                  <span className="text-[11px] font-medium text-white/50">
                    2ГИС
                  </span>
                  <span className="font-mono text-[12px] font-semibold text-white">
                    5.0 ★
                  </span>
                </a>
              </div>
            </div>

            <div>
              <h4 className="font-mono text-[11px] uppercase tracking-[0.16em] text-white/45">
                Магазины в Улан-Удэ
              </h4>
              <div className="mt-4 space-y-4">
                {STORES.map((store) => (
                  <div key={store.id} className="text-[13px]">
                    <div className="flex items-center gap-2 font-semibold text-white">
                      <span>{store.mall}</span>
                      <span className="rounded-full bg-[#632BF0]/30 px-2 py-0.5 font-mono text-[11px] text-[#C4B5FD]">
                        ★ {store.rating2gis}
                      </span>
                    </div>
                    <div className="text-white/65">
                      {store.address} · {store.floor}
                    </div>
                    <div className="mt-0.5 font-mono text-[11px] text-[#38BDF8]">
                      {store.hours}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div>
              <h4 className="font-mono text-[11px] uppercase tracking-[0.16em] text-white/45">
                Разделы и связь
              </h4>
              <div className="mt-4 grid grid-cols-2 gap-y-2.5 text-[13px] text-white/75">
                <Link to="/catalog" className="hover:text-white">
                  Каталог
                </Link>
                <Link to="/trade-in" className="hover:text-white">
                  Trade-in
                </Link>
                <Link to="/credit" className="hover:text-white">
                  Кредит FINBOX
                </Link>
                <Link to="/service" className="hover:text-white">
                  ibig-service (4.9 ★)
                </Link>
                <Link to="/favorites" className="hover:text-white">
                  Избранное
                </Link>
                <Link to="/stores" className="hover:text-white">
                  Магазины и 2ГИС
                </Link>
              </div>
              <a
                href={BRAND_CONTACTS.phoneHref}
                className="mt-5 inline-flex items-center gap-2 font-display text-[17px] font-semibold text-white hover:text-[#38BDF8]"
              >
                <Phone className="h-4 w-4 text-[#38BDF8]" />
                {BRAND_CONTACTS.phone}
              </a>
              <p className="mt-1 font-mono text-[11.5px] text-white/55">
                {BRAND_CONTACTS.phoneMobile} · {BRAND_CONTACTS.email}
              </p>
            </div>
          </div>

          <div className="flex flex-col gap-2 pt-6 text-[11px] text-white/45 sm:flex-row sm:items-center sm:justify-between">
            <span>
              © 2012–2026 iBig Store · {BRAND_CONTACTS.legalName} ({BRAND_CONTACTS.inn})
            </span>
            <span>Главный по Яблокам · Mobile-First</span>
          </div>
        </div>
      </footer>

      {/* Floating Toast (Portaled above all drawers/modals) */}
      <ModalPortal>
        <AnimatePresence>
          {toast && (
            <motion.div
              key={toast.id}
              initial={{ opacity: 0, y: 26, scale: 0.94 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 16, scale: 0.96 }}
              transition={SPRING_SNAPPY}
              className="fixed bottom-24 left-4 right-4 z-[75] mx-auto flex max-w-md items-center justify-between gap-3 rounded-2xl border border-[#38BDF8]/25 bg-[#0F1117]/95 px-4 py-3 text-white shadow-[0_14px_40px_rgba(99,43,240,0.28)] backdrop-blur-md lg:bottom-6"
            >
              <div className="min-w-0">
                <div className="truncate text-[13px] font-semibold">
                  {toast.title}
                </div>
                {toast.subtitle && (
                  <div className="truncate text-[11.5px] text-white/68">
                    {toast.subtitle}
                  </div>
                )}
              </div>
              {toast.actionLabel && toast.onAction && (
                <button
                  type="button"
                  onClick={() => {
                    dismissToast()
                    toast.onAction?.()
                  }}
                  className="bg-ibig-gradient shrink-0 rounded-full px-3.5 py-1.5 text-[12px] font-semibold text-white active:scale-95"
                >
                  {toast.actionLabel}
                </button>
              )}
            </motion.div>
          )}
        </AnimatePresence>
      </ModalPortal>

      {/* =====================================================
          4-ITEM FLOATING MOBILE BOTTOM NAV:
          Витрина · Каталог · Поиск · Меню
          ===================================================== */}
      {!isProductPage && (
        <nav
          aria-label="Мобильная навигация"
          className="fixed bottom-3 left-3 right-3 z-50 mx-auto max-w-[410px] lg:hidden"
        >
          <div className="grid grid-cols-4 items-center rounded-[26px] border border-white/14 bg-[#0F1117]/92 p-1.5 shadow-[0_14px_44px_rgba(15,17,23,0.42)] backdrop-blur-xl">
            {/* 1. Витрина */}
            <NavLink
              to="/"
              onClick={() => {
                setMenuOpen(false)
                setSearchOpen(false)
              }}
              className="relative flex flex-col items-center justify-center gap-0.5 rounded-[20px] py-2 focus:outline-none"
            >
              {pathname === '/' && !isMenuOpen && !isSearchOpen && (
                <motion.span
                  layoutId="mobile-tab-pill"
                  transition={SPRING_SNAPPY}
                  className="bg-ibig-gradient absolute inset-0 rounded-[20px] shadow-[0_4px_16px_rgba(99,43,240,0.48)]"
                />
              )}
              <Sparkles
                className={`relative z-10 h-[18px] w-[18px] transition-colors ${
                  pathname === '/' && !isMenuOpen && !isSearchOpen
                    ? 'text-white'
                    : 'text-white/62'
                }`}
                strokeWidth={pathname === '/' ? 2.3 : 1.9}
              />
              <span
                className={`relative z-10 text-[11px] font-medium ${
                  pathname === '/' && !isMenuOpen && !isSearchOpen
                    ? 'text-white'
                    : 'text-white/60'
                }`}
              >
                Витрина
              </span>
            </NavLink>

            {/* 2. Каталог */}
            <NavLink
              to="/catalog"
              onClick={() => {
                setMenuOpen(false)
                setSearchOpen(false)
              }}
              className="relative flex flex-col items-center justify-center gap-0.5 rounded-[20px] py-2 focus:outline-none"
            >
              {pathname.startsWith('/catalog') && !isMenuOpen && !isSearchOpen && (
                <motion.span
                  layoutId="mobile-tab-pill"
                  transition={SPRING_SNAPPY}
                  className="bg-ibig-gradient absolute inset-0 rounded-[20px] shadow-[0_4px_16px_rgba(99,43,240,0.48)]"
                />
              )}
              <LayoutGrid
                className={`relative z-10 h-[18px] w-[18px] transition-colors ${
                  pathname.startsWith('/catalog') && !isMenuOpen && !isSearchOpen
                    ? 'text-white'
                    : 'text-white/62'
                }`}
                strokeWidth={pathname.startsWith('/catalog') ? 2.3 : 1.9}
              />
              <span
                className={`relative z-10 text-[11px] font-medium ${
                  pathname.startsWith('/catalog') && !isMenuOpen && !isSearchOpen
                    ? 'text-white'
                    : 'text-white/60'
                }`}
              >
                Каталог
              </span>
            </NavLink>

            {/* 3. Поиск */}
            <button
              type="button"
              onClick={() => {
                setMenuOpen(false)
                setSearchOpen(!isSearchOpen)
              }}
              className="relative flex flex-col items-center justify-center gap-0.5 rounded-[20px] py-2 focus:outline-none"
            >
              {isSearchOpen && (
                <motion.span
                  layoutId="mobile-tab-pill"
                  transition={SPRING_SNAPPY}
                  className="bg-ibig-gradient absolute inset-0 rounded-[20px] shadow-[0_4px_16px_rgba(99,43,240,0.48)]"
                />
              )}
              <Search
                className={`relative z-10 h-[18px] w-[18px] transition-colors ${
                  isSearchOpen ? 'text-white' : 'text-white/62'
                }`}
                strokeWidth={isSearchOpen ? 2.3 : 1.9}
              />
              <span
                className={`relative z-10 text-[11px] font-medium ${
                  isSearchOpen ? 'text-white' : 'text-white/60'
                }`}
              >
                Поиск
              </span>
            </button>

            {/* 4. Меню */}
            <button
              type="button"
              onClick={() => {
                setSearchOpen(false)
                setMenuOpen(!isMenuOpen)
              }}
              className="relative flex flex-col items-center justify-center gap-0.5 rounded-[20px] py-2 focus:outline-none"
            >
              {isMenuOpen && (
                <motion.span
                  layoutId="mobile-tab-pill"
                  transition={SPRING_SNAPPY}
                  className="bg-ibig-gradient absolute inset-0 rounded-[20px] shadow-[0_4px_16px_rgba(99,43,240,0.48)]"
                />
              )}
              <span className="relative z-10">
                {isMenuOpen ? (
                  <X className="h-[18px] w-[18px] text-white" strokeWidth={2.3} />
                ) : (
                  <Menu className="h-[18px] w-[18px] text-white/62" strokeWidth={1.9} />
                )}
              </span>
              <span
                className={`relative z-10 text-[11px] font-medium ${
                  isMenuOpen ? 'text-white' : 'text-white/60'
                }`}
              >
                Меню
              </span>
            </button>
          </div>
        </nav>
      )}

      {/* Global Overlays */}
      <MobileMenuSheet />
      <CartDrawer />
      <SearchSheet />
    </div>
  )
}
