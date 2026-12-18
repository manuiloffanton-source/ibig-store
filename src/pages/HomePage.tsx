import { useEffect, useMemo, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import {
  animate,
  AnimatePresence,
  motion,
  useInView,
  useMotionValue,
  useScroll,
  useTransform,
} from 'motion/react'
import {
  ArrowRight,
  ArrowUpRight,
  Check,
  ChevronRight,
  Plus,
  ShieldCheck,
  ShoppingBag,
  Sparkles,
  Star,
} from 'lucide-react'
import {
  BRAND_CONTACTS,
  calcFinboxMonthly,
  CATEGORIES,
  formatPrice,
  isStoreCurrentlyOpen,
  PRODUCTS,
  type CategoryId,
} from '../data/catalog'
import { ProductCard } from '../components/ProductCard'
import { AnimatedPrice } from '../components/AnimatedPrice'
import { StoriesRail } from '../components/StoriesRail'
import { RevealSection } from '../components/RevealSection'
import { AppleL2Modal } from '../components/AppleL2Modal'
import { useStore } from '../context/StoreContext'
import {
  APPLE_EASE,
  FADE_UP_ITEM,
  PAGE_VARIANTS,
  SPRING_BOUNCE,
  SPRING_SNAPPY,
  STAGGER_CONTAINER,
} from '../lib/motion'

const HERO_PRODUCTS = PRODUCTS.filter((p) => p.featuredInHero)
const AUTOPLAY_MS = 6400

interface HeroStageTheme {
  stageTop: string
  stageBot: string
  rimGlow: string
  consoleGlow: string
  taglineShort: string
  imgPad: string
}

const HERO_STAGE_THEMES: Record<string, HeroStageTheme> = {
  'iphone-18-pro-max': {
    stageTop: '#EFEEE9',
    stageBot: '#EEEFE9',
    rimGlow:
      'radial-gradient(ellipse 72% 58% at 86% 12%, rgba(56,189,248,0.18) 0%, rgba(99,43,240,0.07) 48%, transparent 74%)',
    consoleGlow:
      'radial-gradient(ellipse 78% 72% at 20% 0%, rgba(56,189,248,0.18) 0%, rgba(99,43,240,0.13) 48%, transparent 78%)',
    taglineShort: 'Титан · A20 Pro · Pro-камера 48 МП · 120 Гц',
    imgPad: 'pt-14 pb-3 px-4 sm:pt-16 sm:pb-5 lg:py-8 lg:px-6',
  },
  'macbook-pro-14-m5': {
    stageTop: '#ECEBE7',
    stageBot: '#EDEDE9',
    rimGlow:
      'radial-gradient(ellipse 74% 58% at 16% 14%, rgba(99,43,240,0.15) 0%, rgba(56,189,248,0.10) 48%, transparent 74%)',
    consoleGlow:
      'radial-gradient(ellipse 78% 72% at 80% 0%, rgba(99,43,240,0.22) 0%, rgba(56,189,248,0.11) 52%, transparent 80%)',
    taglineShort: 'Space Black · чип M5 10-Core · Liquid Retina XDR',
    imgPad: 'pt-13 pb-2 px-2 sm:pt-15 sm:pb-4 lg:py-8 lg:px-4',
  },
  'dyson-airstrait-ht01': {
    stageTop: '#DAD2C8',
    stageBot: '#EFECE5',
    rimGlow:
      'radial-gradient(ellipse 74% 58% at 84% 16%, rgba(99,43,240,0.12) 0%, rgba(56,189,248,0.10) 48%, transparent 74%)',
    consoleGlow:
      'radial-gradient(ellipse 78% 72% at 50% 0%, rgba(56,189,248,0.16) 0%, rgba(99,43,240,0.16) 50%, transparent 78%)',
    taglineShort: 'Воздушное выпрямление · без перегрева',
    imgPad: 'pt-12 pb-2 px-3 sm:pt-14 sm:pb-4 lg:py-7 lg:px-5',
  },
}

const DEFAULT_STAGE_THEME: HeroStageTheme = HERO_STAGE_THEMES['iphone-18-pro-max']

export function HomePage() {
  const { quickAddProduct } = useStore()
  const [heroIdx, setHeroIdx] = useState(0)
  const [heroDir, setHeroDir] = useState<1 | -1>(1)
  const [activeCategory, setActiveCategory] = useState<CategoryId>('all')
  const [udsOpen, setUdsOpen] = useState(false)
  const [heroModalOpen, setHeroModalOpen] = useState(false)

  // Inner GPU-only vertical parallax for product photo + offscreen autoplay pause
  const heroWrapRef = useRef<HTMLElement>(null)
  const isHeroInView = useInView(heroWrapRef, { amount: 0.25 })
  const { scrollYProgress: heroScroll } = useScroll({
    target: heroWrapRef,
    offset: ['start start', 'end start'],
  })
  const heroParallaxY = useTransform(heroScroll, [0, 1], [0, -18])

  // Floating product-only horizontal swipe offset (outer studio frame stays 100% anchored!)
  const heroImgX = useMotionValue(0)

  const heroProduct = HERO_PRODUCTS[heroIdx] ?? HERO_PRODUCTS[0]
  const stageTheme = HERO_STAGE_THEMES[heroProduct.id] ?? DEFAULT_STAGE_THEME
  const storeStatus = isStoreCurrentlyOpen()

  // Smooth auto-advance timer (pauses cleanly when Hero is offscreen or modal is open)
  useEffect(() => {
    if (heroModalOpen || !isHeroInView) return
    const timer = window.setTimeout(() => {
      setHeroDir(1)
      setHeroIdx((prev) => (prev + 1) % HERO_PRODUCTS.length)
    }, AUTOPLAY_MS)
    return () => window.clearTimeout(timer)
  }, [heroIdx, heroModalOpen, isHeroInView])

  const filteredProducts = useMemo(() => {
    if (activeCategory === 'all') return PRODUCTS
    return PRODUCTS.filter((p) => p.category === activeCategory)
  }, [activeCategory])

  const selectHero = (idx: number) => {
    if (idx === heroIdx) return
    setHeroDir(idx > heroIdx ? 1 : -1)
    setHeroIdx(idx)
  }

  const cycleHero = (dir: 1 | -1) => {
    setHeroDir(dir)
    setHeroIdx((prev) => (prev + dir + HERO_PRODUCTS.length) % HERO_PRODUCTS.length)
  }

  return (
    <motion.div
      variants={PAGE_VARIANTS}
      initial="initial"
      animate="animate"
      exit="exit"
      className="mx-auto max-w-6xl px-3 pt-2 min-[375px]:px-3.5 sm:px-6 sm:pt-5"
    >
      {/* Quiet Live Status + UDS Compact Ribbon */}
      <div className="mb-2 flex items-center justify-between gap-2">
        <Link
          to="/stores"
          className="inline-flex min-w-0 items-center gap-1.5 rounded-full border border-[#0F1117]/[0.08] bg-white px-2.5 py-1.5 text-[11.5px] font-medium text-[#0F1117] shadow-2xs transition-colors hover:border-[#632BF0]/35 sm:gap-2 sm:px-3"
        >
          <span className="relative flex h-2 w-2 shrink-0">
            <span
              className={`absolute inline-flex h-full w-full animate-ping rounded-full opacity-60 ${
                storeStatus.open ? 'bg-[#16A34A]' : 'bg-amber-500'
              }`}
            />
            <span
              className={`relative inline-flex h-2 w-2 rounded-full ${
                storeStatus.open ? 'bg-[#16A34A]' : 'bg-amber-500'
              }`}
            />
          </span>
          <span className="truncate">{storeStatus.label}</span>
          <ChevronRight className="h-3.5 w-3.5 shrink-0 text-[#64687A]" />
        </Link>

        <div className="flex shrink-0 items-center gap-1.5">
          <a
            href={BRAND_CONTACTS.twogisUrl}
            target="_blank"
            rel="noreferrer"
            className="hidden items-center gap-1 rounded-full bg-[#632BF0]/10 px-2.5 py-1.5 font-mono text-[11px] font-bold text-[#632BF0] sm:inline-flex"
          >
            <Star className="h-3 w-3 fill-[#632BF0] text-[#632BF0]" />
            5.0 · 2ГИС
          </a>
          <motion.button
            type="button"
            whileTap={{ scale: 0.94 }}
            onClick={() => setUdsOpen((v) => !v)}
            className={`inline-flex shrink-0 items-center gap-1.5 rounded-full border px-3 py-1.5 text-[11.5px] font-semibold shadow-2xs transition-colors ${
              udsOpen
                ? 'border-[#632BF0]/40 bg-[#0F1117] text-white'
                : 'border-[#632BF0]/18 bg-white text-[#0F1117] hover:border-[#632BF0]/40'
            }`}
          >
            <Sparkles
              className={`h-3.5 w-3.5 ${udsOpen ? 'text-[#38BDF8]' : 'text-[#632BF0]'}`}
            />
            <span>UDS +2 000 ₽</span>
          </motion.button>
        </div>
      </div>

      {/* Velvety-Smooth Expandable UDS Promo Disclosure */}
      <AnimatePresence initial={false}>
        {udsOpen && (
          <motion.div
            key="uds-velvet-disclosure"
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.52, ease: APPLE_EASE }}
            className="overflow-hidden"
          >
            <motion.div
              initial={{ y: -8, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              exit={{ y: -6, opacity: 0 }}
              transition={{ duration: 0.44, delay: 0.05, ease: APPLE_EASE }}
              className="mb-3 rounded-[22px] border border-[#632BF0]/16 bg-white p-4 shadow-[0_10px_28px_rgba(99,43,240,0.08)]"
            >
              <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                <div>
                  <div className="font-display text-[13px] font-semibold text-[#0F1117]">
                    Кэшбэк UDS: 2 000 бонусов за покупку от 5 000 ₽
                  </div>
                  <p className="mt-1 text-[12.5px] leading-relaxed text-[#64687A]">
                    Списывайте до <strong className="text-[#0F1117]">30% стоимости товаров</strong> на чехлы, зарядки и новые гаджеты в GALAXY и ТРЦ FORUM.
                  </p>
                </div>
                <Link
                  to="/credit"
                  className="bg-ibig-gradient inline-flex shrink-0 items-center gap-1.5 self-start rounded-full px-3.5 py-2 text-[12px] font-semibold text-white"
                >
                  Условия UDS
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </Link>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Interactive Stories / Highlights Rail */}
      <StoriesRail />

      {/* =========================================================
          SIGNATURE iBIG LUMINOUS PODIUM (Световой подиум iBig)
          Seamless edge-to-edge cyclorama -> 1px Spectral Horizon ->
          Matte Obsidian Typography & Action Console
          ========================================================= */}
      <section
        ref={heroWrapRef}
        className="relative overflow-hidden rounded-[30px] border border-[#0F1117]/[0.08] bg-[#0B0D14] text-white shadow-[0_24px_64px_rgba(11,13,20,0.22)] sm:rounded-[34px]"
      >
        <motion.div
          style={{ touchAction: 'pan-y' }}
          onPan={(_, info) => {
            if (Math.abs(info.offset.x) > Math.abs(info.offset.y) * 0.75) {
              const damped = Math.max(-44, Math.min(44, info.offset.x * 0.36))
              heroImgX.set(damped)
            }
          }}
          onPanEnd={(_, info) => {
            animate(heroImgX, 0, SPRING_SNAPPY)
            if (Math.abs(info.offset.x) <= Math.abs(info.offset.y) * 0.85) return
            if (info.offset.x < -36 || info.velocity.x < -260) {
              cycleHero(1)
            } else if (info.offset.x > 36 || info.velocity.x > 260) {
              cycleHero(-1)
            }
          }}
          className="grid select-none lg:grid-cols-12"
        >
          {/* 1. SEAMLESS LUMINOUS STUDIO CYCLORAMA BAY (Uncropped Product Hero, Zero Seam!) */}
          <div className="relative order-1 h-[228px] overflow-hidden min-[375px]:h-[246px] sm:h-[330px] lg:order-2 lg:col-span-6 lg:h-auto lg:min-h-[460px]">
            {/* Pixel-matched Cyclorama Backdrop (smoothly cross-fades per flagship) */}
            <AnimatePresence initial={false}>
              <motion.div
                key={`backdrop-${heroProduct.id}`}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.6, ease: APPLE_EASE }}
                className="pointer-events-none absolute inset-0"
                style={{
                  backgroundImage: `linear-gradient(180deg, ${stageTheme.stageTop} 0%, ${stageTheme.stageBot} 100%)`,
                }}
              />
            </AnimatePresence>

            {/* Uncropped Flagship Product Stage — Continuous Cross-Dissolve (ZERO blank flash, ZERO seam!) */}
            <motion.div
              style={{ x: heroImgX, y: heroParallaxY }}
              className="relative z-[5] h-full w-full"
            >
              <AnimatePresence initial={false} custom={heroDir}>
                <motion.div
                  key={heroProduct.id}
                  initial={{ opacity: 0, x: heroDir * 22 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: heroDir * -18 }}
                  transition={{ duration: 0.5, ease: APPLE_EASE }}
                  className={`absolute inset-0 flex items-center justify-center ${stageTheme.imgPad}`}
                >
                  <img
                    src={heroProduct.colors[0].image}
                    alt={heroProduct.name}
                    fetchPriority="high"
                    className="ibig-stage-feather animate-float-gentle aspect-square h-full max-w-full object-contain select-none"
                    draggable={false}
                  />
                </motion.div>
              </AnimatePresence>
            </motion.div>

            {/* Unified Overhead Gallery Light + Peripheral iBig Spectral Whisper OVER merged cyclorama */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 z-10"
              style={{
                background:
                  'radial-gradient(ellipse 84% 50% at 50% 0%, rgba(255,255,255,0.48) 0%, transparent 62%)',
              }}
            />
            <AnimatePresence initial={false}>
              <motion.div
                key={`rim-${heroProduct.id}`}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.65, ease: APPLE_EASE }}
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 z-10"
                style={{ background: stageTheme.rimGlow }}
              />
            </AnimatePresence>

            {/* Floating Frosted Obsidian Selector Pill over Studio Sky */}
            <div className="absolute left-3 right-3 top-3 z-20 flex items-center justify-between gap-2 sm:left-5 sm:right-5 sm:top-4">
              <div className="grid w-full grid-cols-3 items-center gap-1 rounded-full border border-white/14 bg-[#0B0D14]/78 p-1 shadow-[0_10px_28px_rgba(11,13,20,0.2)] backdrop-blur-xl sm:inline-flex sm:w-auto">
                {HERO_PRODUCTS.map((item, idx) => {
                  const active = idx === heroIdx
                  const mobileLabel =
                    item.id === 'iphone-18-pro-max'
                      ? 'iPhone 18'
                      : item.id === 'macbook-pro-14-m5'
                        ? 'MacBook M5'
                        : 'Dyson HT01'
                  return (
                    <button
                      key={item.id}
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation()
                        selectHero(idx)
                      }}
                      className={`relative truncate rounded-full px-2 py-1.5 text-center text-[11px] font-semibold transition-colors sm:px-3.5 sm:text-[12px] ${
                        active ? 'text-white' : 'text-white/68 hover:text-white'
                      }`}
                    >
                      {active && (
                        <motion.span
                          layoutId="hero-selector-pill"
                          transition={SPRING_SNAPPY}
                          className="bg-ibig-gradient absolute inset-0 rounded-full shadow-[0_4px_14px_rgba(99,43,240,0.45)]"
                        />
                      )}
                      <span className="relative z-10 sm:hidden">{mobileLabel}</span>
                      <span className="relative z-10 hidden sm:inline">
                        {item.shortName}
                      </span>
                    </button>
                  )
                })}
              </div>

              <span className="hidden rounded-full border border-[#0F1117]/10 bg-white/75 px-2.5 py-1 font-mono text-[11px] font-semibold text-[#0F1117]/75 backdrop-blur-md lg:inline-flex">
                0{heroIdx + 1} / 0{HERO_PRODUCTS.length}
              </span>
            </div>

            {/* Soft Sculptural Grounding Dissolve into Obsidian Deck */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-x-0 bottom-0 z-10 h-10 bg-gradient-to-t from-[#0B0D14]/22 via-[#0B0D14]/6 to-transparent lg:hidden"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-y-0 left-0 z-10 hidden w-14 bg-gradient-to-r from-[#0B0D14]/25 to-transparent lg:block"
            />

            {/* Discreet Apple-Style "Обзор +" Pill anchored cleanly in bottom-right corner */}
            <motion.button
              type="button"
              whileTap={{ scale: 0.9 }}
              whileHover={{ scale: 1.04 }}
              onClick={(e) => {
                e.stopPropagation()
                setHeroModalOpen(true)
              }}
              aria-label="Подробнее о характеристиках"
              className="absolute bottom-3 right-3 z-20 inline-flex items-center gap-1.5 rounded-full border border-white/18 bg-[#0B0D14]/82 py-1 pl-3 pr-1 text-[11.5px] font-medium text-white shadow-[0_8px_24px_rgba(11,13,20,0.28)] backdrop-blur-xl sm:bottom-4 sm:right-4"
            >
              <span>Обзор</span>
              <span className="bg-ibig-gradient flex h-6 w-6 items-center justify-center rounded-full text-white">
                <Plus className="h-3.5 w-3.5" strokeWidth={2.6} />
              </span>
            </motion.button>
          </div>

          {/* 2. MATTE OBSIDIAN TYPOGRAPHY & CONVERSION CONSOLE */}
          <div className="relative order-2 flex flex-col justify-between bg-[#0B0D14] px-4 pb-4 pt-3.5 min-[375px]:px-4.5 sm:px-7 sm:pb-6 sm:pt-5 lg:order-1 lg:col-span-6 lg:px-9 lg:py-8">
            {/* Signature 1px iBig Spectral Horizon Hairline (Mobile horizontal seam) */}
            <div
              aria-hidden="true"
              className="ibig-spectral-horizon pointer-events-none absolute left-0 right-0 top-0 h-[1.5px] lg:hidden"
            />
            {/* Signature Vertical Spectral Horizon Hairline on Desktop */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute bottom-0 right-0 top-0 hidden w-[1.5px] lg:block"
              style={{
                background:
                  'linear-gradient(180deg, transparent 4%, rgba(56,189,248,0.5) 28%, rgba(99,43,240,0.68) 65%, transparent 96%)',
              }}
            />

            {/* Soft Upward Obsidian Spectral Reflection */}
            <AnimatePresence initial={false}>
              <motion.div
                key={`console-glow-${heroProduct.id}`}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.65, ease: APPLE_EASE }}
                aria-hidden="true"
                className="pointer-events-none absolute inset-0"
                style={{ background: stageTheme.consoleGlow }}
              />
            </AnimatePresence>

            {/* Continuous Cross-Dissolve Copy & Pricing (CSS Grid single-cell stack: 0.0px layout shift!) */}
            <div className="relative z-10 min-w-0">
              <div className="grid min-h-[126px] sm:min-h-[176px] lg:min-h-[225px]">
                <AnimatePresence initial={false}>
                  <motion.div
                    key={`copy-${heroProduct.id}`}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -8 }}
                    transition={{ duration: 0.38, ease: APPLE_EASE }}
                    className="col-start-1 row-start-1"
                  >
                    {/* Eyebrow + Index */}
                    <div className="flex items-center justify-between gap-2">
                      <div className="inline-flex min-w-0 items-center gap-2 font-mono text-[11px] uppercase tracking-[0.09em] text-[#7DD3FC]">
                        <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-[#38BDF8] shadow-[0_0_8px_#38BDF8]" />
                        <span className="truncate">{heroProduct.heroEyebrow}</span>
                      </div>
                      <span className="shrink-0 font-mono text-[11px] text-white/45 lg:hidden">
                        0{heroIdx + 1} / 0{HERO_PRODUCTS.length}
                      </span>
                    </div>

                    {/* Display Headline */}
                    <h1 className="mt-1 bg-gradient-to-r from-white via-white to-[#BAE6FD] bg-clip-text font-display text-[20px] font-semibold leading-[1.14] tracking-[-0.03em] text-transparent min-[375px]:text-[22px] sm:mt-2.5 sm:text-[34px] lg:text-[40px]">
                      {heroProduct.name}
                    </h1>

                    {/* Single Crisp Signature Spec Line (zero truncation!) */}
                    <p className="mt-1 text-[12.5px] leading-snug text-white/68 sm:mt-2 sm:text-[14.5px]">
                      {stageTheme.taglineShort}
                    </p>

                    {/* Single-Row Pricing Strip (Cash left + FINBOX right, never wraps to 2 rows!) */}
                    <div className="mt-2.5 flex items-end justify-between gap-2 sm:mt-5">
                      <div className="min-w-0">
                        <div className="flex flex-wrap items-center gap-1.5">
                          <span className="font-mono text-[11px] uppercase tracking-[0.06em] text-white/50">
                            Наличные
                          </span>
                          {heroProduct.regularPrice > heroProduct.cashPrice && (
                            <span className="hidden tabular-nums text-[11px] text-white/42 line-through min-[390px]:inline">
                              {formatPrice(heroProduct.regularPrice)}
                            </span>
                          )}
                          {heroProduct.discountPercent && (
                            <span className="bg-ibig-gradient inline-flex items-center rounded-full px-1.5 py-0.5 font-mono text-[11px] font-semibold leading-none text-white">
                              −{heroProduct.discountPercent}%
                            </span>
                          )}
                        </div>
                        <div className="mt-0.5">
                          <AnimatedPrice
                            value={heroProduct.cashPrice}
                            prefix="от "
                            className="whitespace-nowrap font-display text-[17px] font-bold tracking-[-0.025em] text-white min-[375px]:text-[19px] sm:text-[28px]"
                          />
                        </div>
                      </div>

                      <Link
                        to="/credit"
                        className="shrink-0 rounded-xl border border-white/12 bg-white/[0.06] px-2.5 py-1.5 transition-colors hover:border-[#38BDF8]/45 sm:px-3"
                      >
                        <span className="block font-mono text-[11px] leading-tight text-[#7DD3FC]">
                          FINBOX
                        </span>
                        <span className="tabular-nums whitespace-nowrap text-[11.5px] font-semibold text-white/92 sm:text-[12.5px]">
                          от {new Intl.NumberFormat('ru-RU').format(calcFinboxMonthly(heroProduct.regularPrice, 12))} ₽/мес
                        </span>
                      </Link>
                    </div>
                  </motion.div>
                </AnimatePresence>
              </div>

              {/* Primary & Quick-Add CTAs */}
              <div className="mt-3 flex items-center gap-2 sm:mt-5 sm:gap-2.5">
                <Link
                  to={`/product/${heroProduct.slug}`}
                  className="bg-ibig-gradient inline-flex flex-1 items-center justify-center gap-2 rounded-full px-4 py-2.5 text-[13px] font-semibold text-white shadow-[0_10px_28px_rgba(99,43,240,0.42)] transition-transform active:scale-[0.96] sm:flex-none sm:px-7 sm:py-3.5 sm:text-[13.5px]"
                >
                  Выбрать и купить
                  <ArrowRight className="h-4 w-4" />
                </Link>

                <motion.button
                  type="button"
                  whileTap={{ scale: 0.9 }}
                  transition={SPRING_BOUNCE}
                  onClick={() => quickAddProduct(heroProduct.id)}
                  className="inline-flex h-[42px] w-[44px] shrink-0 items-center justify-center gap-2 rounded-full border border-white/16 bg-white/10 text-[13px] font-semibold text-white transition-colors hover:border-[#38BDF8]/50 hover:bg-white/16 sm:h-[48px] sm:w-auto sm:px-5"
                  aria-label={`Быстро добавить ${heroProduct.shortName} в корзину`}
                >
                  <ShoppingBag className="h-4 w-4 text-[#38BDF8]" />
                  <span className="hidden sm:inline">В корзину</span>
                </motion.button>
              </div>

              {/* Clean Frosted Progress Pill */}
              <div className="mt-3 flex items-center justify-between sm:mt-5">
                <div className="inline-flex h-8 items-center gap-2 rounded-full border border-white/12 bg-white/[0.06] px-3 backdrop-blur-md">
                  {HERO_PRODUCTS.map((p, idx) => {
                    const active = idx === heroIdx
                    return (
                      <button
                        key={p.id}
                        type="button"
                        onClick={() => selectHero(idx)}
                        aria-label={`Показать ${p.shortName}`}
                        className="relative flex h-5 items-center justify-center focus:outline-none"
                      >
                        <span
                          className={`relative block h-1.5 overflow-hidden rounded-full transition-all duration-400 ${
                            active
                              ? 'w-9 bg-white/25'
                              : 'w-2 bg-white/35 hover:bg-white/60'
                          }`}
                        >
                          {active && isHeroInView && (
                            <motion.span
                              key={`fill-${heroIdx}`}
                              initial={{ scaleX: 0 }}
                              animate={{ scaleX: 1 }}
                              transition={{
                                duration: AUTOPLAY_MS / 1000,
                                ease: 'linear',
                              }}
                              className="bg-ibig-gradient absolute inset-0 origin-left rounded-full"
                            />
                          )}
                        </span>
                      </button>
                    )
                  })}
                </div>

                <span className="font-mono text-[11px] text-white/45">
                  Свайп ← →
                </span>
              </div>
            </div>
          </div>
        </motion.div>
      </section>

      {/* =========================================================
          PURE STOREFRONT CATALOG HITS (2-Column Mobile Grid)
          ========================================================= */}
      <RevealSection className="mt-8 sm:mt-12">
        <div className="flex items-end justify-between gap-3">
          <div>
            <span className="font-mono text-[11px] uppercase tracking-[0.12em] text-[#632BF0]">
              Витрина · в наличии
            </span>
            <h2 className="mt-1 font-display text-[20px] font-semibold tracking-[-0.03em] text-[#0F1117] min-[375px]:text-[22px] sm:text-[28px]">
              Главные хиты iBig
            </h2>
          </div>
          <Link
            to="/catalog"
            className="inline-flex shrink-0 items-center gap-1 rounded-full border border-[#0F1117]/10 bg-white px-3.5 py-2 text-[12px] font-semibold text-[#0F1117] shadow-2xs transition-colors hover:border-[#632BF0] hover:bg-[#632BF0] hover:text-white"
          >
            Все товары
            <ArrowRight className="h-3.5 w-3.5" />
          </Link>
        </div>

        {/* Category Filter Rail with Soft Right Fade */}
        <div className="rail-fade-right mt-4 flex gap-2 overflow-x-auto pb-1 pr-6 no-scrollbar">
          {CATEGORIES.map((cat) => {
            const active = activeCategory === cat.id
            return (
              <button
                key={cat.id}
                type="button"
                onClick={() => setActiveCategory(cat.id)}
                className={`relative shrink-0 rounded-full px-3.5 py-2 text-[12.5px] font-medium transition-colors sm:px-4 ${
                  active
                    ? 'text-white'
                    : 'border border-[#0F1117]/[0.08] bg-white text-[#0F1117]/80 hover:border-[#632BF0]/35'
                }`}
              >
                {active && (
                  <motion.span
                    layoutId="home-category-pill"
                    transition={SPRING_SNAPPY}
                    className="bg-ibig-gradient absolute inset-0 rounded-full shadow-[0_4px_14px_rgba(99,43,240,0.3)]"
                  />
                )}
                <span className="relative z-10 flex items-center gap-1.5">
                  {cat.label}
                  <span
                    className={`font-mono text-[11px] ${
                      active ? 'text-white/80' : 'text-[#64687A]'
                    }`}
                  >
                    {cat.count}
                  </span>
                </span>
              </button>
            )
          })}
        </div>

        {/* 2-col Mobile / 3-col Desktop Product Grid (stable without phantom FLIP layout jumps) */}
        <motion.div
          variants={STAGGER_CONTAINER}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.06 }}
          className="mt-4 grid grid-cols-2 gap-2.5 min-[375px]:gap-3 sm:gap-5 lg:grid-cols-3"
        >
          {filteredProducts.map((product) => (
            <motion.div key={product.id} variants={FADE_UP_ITEM} className="h-full min-w-0">
              <ProductCard product={product} compact />
            </motion.div>
          ))}
        </motion.div>
      </RevealSection>

      {/* Apple-Style Clip-Path L2Modal for Flagship Quick Overview */}
      <AppleL2Modal
        open={heroModalOpen}
        onClose={() => setHeroModalOpen(false)}
        eyebrow={heroProduct.heroEyebrow ?? heroProduct.brand}
        title={heroProduct.name}
      >
        <div className="ibig-studio-plinth overflow-hidden rounded-2xl">
          <img
            src={heroProduct.colors[0].image}
            alt={heroProduct.name}
            className="aspect-[16/10] w-full object-contain"
          />
        </div>

        <p className="mt-4 text-[13.5px] leading-relaxed text-white/75">
          {heroProduct.description}
        </p>

        <div className="mt-4 space-y-2">
          {heroProduct.highlights.map((h) => (
            <div
              key={h}
              className="flex items-start gap-2.5 rounded-xl border border-white/10 bg-white/[0.05] px-3.5 py-2.5 text-[12.5px] text-white/90"
            >
              <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#38BDF8]" />
              <span>{h}</span>
            </div>
          ))}
        </div>

        <div className="mt-5 flex items-center justify-between gap-3 rounded-2xl border border-white/10 bg-white/[0.06] p-3.5">
          <div>
            <span className="flex items-center gap-1 font-mono text-[11px] text-[#4ADE80]">
              <ShieldCheck className="h-3.5 w-3.5" />
              Гарантия {heroProduct.warrantyMonths} мес · оригинал
            </span>
            <div className="mt-0.5 font-display text-[19px] font-bold text-white">
              от {formatPrice(heroProduct.cashPrice)}
            </div>
          </div>
          <Link
            to={`/product/${heroProduct.slug}`}
            onClick={() => setHeroModalOpen(false)}
            className="bg-ibig-gradient inline-flex shrink-0 items-center gap-1.5 rounded-full px-4 py-2.5 text-[12.5px] font-semibold text-white"
          >
            Выбрать
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </AppleL2Modal>
    </motion.div>
  )
}
