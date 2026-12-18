import { useEffect, useMemo, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import {
  AnimatePresence,
  motion,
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
const AUTOPLAY_MS = 6200

export function HomePage() {
  const { quickAddProduct } = useStore()
  const [heroIdx, setHeroIdx] = useState(0)
  const [activeCategory, setActiveCategory] = useState<CategoryId>('all')
  const [udsOpen, setUdsOpen] = useState(false)
  const [heroModalOpen, setHeroModalOpen] = useState(false)

  // Scroll-linked subtle Apple depth settle on Hero container
  const heroWrapRef = useRef<HTMLElement>(null)
  const { scrollYProgress: heroScroll } = useScroll({
    target: heroWrapRef,
    offset: ['start start', 'end start'],
  })
  const heroScrollScale = useTransform(heroScroll, [0, 1], [1, 0.955])
  const heroScrollOpacity = useTransform(heroScroll, [0, 0.92], [1, 0.72])

  // Tactile 3D drag-tilt physics for Hero Stage
  const dragX = useMotionValue(0)
  const heroTilt = useTransform(dragX, [-160, 0, 160], [-3.2, 0, 3.2])
  const heroImgX = useTransform(dragX, [-160, 0, 160], [-16, 0, 16])

  const heroProduct = HERO_PRODUCTS[heroIdx] ?? HERO_PRODUCTS[0]
  const storeStatus = isStoreCurrentlyOpen()

  // Smooth auto-advance timer (pauses cleanly when overview modal is open)
  useEffect(() => {
    if (heroModalOpen) return
    const timer = window.setTimeout(() => {
      setHeroIdx((prev) => (prev + 1) % HERO_PRODUCTS.length)
    }, AUTOPLAY_MS)
    return () => window.clearTimeout(timer)
  }, [heroIdx, heroModalOpen])

  const filteredProducts = useMemo(() => {
    if (activeCategory === 'all') return PRODUCTS
    return PRODUCTS.filter((p) => p.category === activeCategory)
  }, [activeCategory])

  const cycleHero = (dir: 1 | -1) => {
    setHeroIdx((prev) => (prev + dir + HERO_PRODUCTS.length) % HERO_PRODUCTS.length)
  }

  return (
    <motion.div
      variants={PAGE_VARIANTS}
      initial="initial"
      animate="animate"
      exit="exit"
      className="mx-auto max-w-6xl px-3.5 pt-2.5 sm:px-6 sm:pt-5"
    >
      {/* Live Status + 2GIS 5.0 ★ & UDS Compact Ribbon */}
      <div className="mb-2 flex items-center justify-between gap-2">
        <Link
          to="/stores"
          className="inline-flex min-w-0 items-center gap-1.5 rounded-full border border-[#0F1117]/[0.08] bg-white px-2.5 py-1.5 text-[11px] font-medium text-[#0F1117] shadow-2xs transition-colors hover:border-[#632BF0]/35 sm:gap-2 sm:px-3"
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
            className="inline-flex shrink-0 items-center gap-1.5 rounded-full bg-[#0F1117] px-3 py-1.5 text-[11px] font-medium text-white shadow-2xs transition-colors hover:bg-[#4F2CE0]"
          >
            <Sparkles className="h-3.5 w-3.5 text-[#38BDF8]" />
            <span>UDS +2 000 ₽</span>
          </motion.button>
        </div>
      </div>

      {/* Velvety-Smooth Expandable UDS Promo Disclosure (zero jerky snap!) */}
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
                  <p className="mt-1 text-[12px] leading-relaxed text-[#64687A]">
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
          APPLE /ipad-pro/-INSPIRED FLAGSHIP HIGHLIGHTS STAGE
          ========================================================= */}
      <motion.section
        ref={heroWrapRef}
        style={{ scale: heroScrollScale, opacity: heroScrollOpacity }}
        className="relative overflow-hidden rounded-[32px] bg-[#07080D] text-white shadow-[0_26px_70px_rgba(7,8,13,0.28)]"
      >
        {/* Breathing Ambient Neon Orbs */}
        <div
          className="animate-aura-slow pointer-events-none absolute -right-14 -top-16 h-64 w-64 rounded-full blur-3xl sm:h-80 sm:w-80"
          style={{
            background:
              'radial-gradient(circle, rgba(56,189,248,0.44) 0%, rgba(99,43,240,0.16) 60%, transparent 75%)',
          }}
        />
        <div
          className="animate-aura-alt pointer-events-none absolute -bottom-20 -left-12 h-64 w-64 rounded-full blur-3xl sm:h-80 sm:w-80"
          style={{
            background:
              'radial-gradient(circle, rgba(99,43,240,0.46) 0%, rgba(70,64,232,0.14) 60%, transparent 75%)',
          }}
        />
        <motion.div
          key={`glow-${heroProduct.id}`}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.7 }}
          style={{ background: heroProduct.heroGlow }}
          className="pointer-events-none absolute inset-0"
        />
        <div className="bg-obsidian-grid pointer-events-none absolute inset-0 opacity-70" />

        <div className="relative z-10 p-4 sm:p-7 lg:p-9">
          {/* Top Selector Pills */}
          <div className="flex items-center justify-between gap-2">
            <div className="grid w-full grid-cols-3 items-center gap-1 rounded-full border border-white/10 bg-white/[0.07] p-1 sm:inline-flex sm:w-auto">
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
                    onClick={() => setHeroIdx(idx)}
                    className={`relative truncate rounded-full px-2.5 py-1.5 text-center text-[11px] font-medium transition-colors sm:px-3.5 sm:text-[12px] ${
                      active ? 'text-white' : 'text-white/62 hover:text-white'
                    }`}
                  >
                    {active && (
                      <motion.span
                        layoutId="hero-selector-pill"
                        transition={SPRING_SNAPPY}
                        className="bg-ibig-gradient absolute inset-0 rounded-full shadow-[0_4px_16px_rgba(99,43,240,0.45)]"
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

            <span className="hidden font-mono text-[11px] text-[#38BDF8]/80 sm:inline">
              0{heroIdx + 1} / 0{HERO_PRODUCTS.length}
            </span>
          </div>

          {/* 3D Drag-Tilt Swipeable Hero Grid */}
          <motion.div
            drag="x"
            style={{ x: dragX, rotate: heroTilt }}
            dragConstraints={{ left: 0, right: 0 }}
            dragElastic={0.14}
            onDragEnd={(_, info) => {
              if (info.offset.x < -42 || info.velocity.x < -280) {
                cycleHero(1)
              } else if (info.offset.x > 42 || info.velocity.x > 280) {
                cycleHero(-1)
              }
            }}
            className="mt-3 grid cursor-grab items-center gap-3 active:cursor-grabbing sm:mt-5 sm:gap-5 lg:grid-cols-12 lg:gap-8"
          >
            {/* Floating Studio Plinth */}
            <div className="relative order-1 min-w-0 lg:order-2 lg:col-span-5">
              <div className="relative mx-auto h-[178px] w-full overflow-hidden rounded-[22px] border border-white/14 bg-[#F2F1ED] shadow-[0_20px_54px_rgba(0,0,0,0.45)] sm:h-auto sm:aspect-square sm:max-w-[360px] sm:rounded-[26px] lg:max-w-none">
                <motion.div
                  style={{ x: heroImgX }}
                  className="animate-float-gentle h-full w-full"
                >
                  <AnimatePresence mode="wait">
                    <motion.img
                      key={heroProduct.id}
                      src={heroProduct.colors[0].image}
                      alt={heroProduct.name}
                      fetchPriority="high"
                      initial={{ opacity: 0, scale: 0.92, x: 28 }}
                      animate={{ opacity: 1, scale: 1, x: 0 }}
                      exit={{ opacity: 0, scale: 0.94, x: -28 }}
                      transition={{ duration: 0.42, ease: APPLE_EASE }}
                      className="h-full w-full object-contain sm:object-cover select-none"
                      draggable={false}
                    />
                  </AnimatePresence>
                </motion.div>

                {heroProduct.discountPercent && (
                  <motion.div
                    key={`badge-${heroProduct.id}`}
                    initial={{ opacity: 0, scale: 0.84, y: 6 }}
                    animate={{ opacity: 1, scale: 1, y: 0 }}
                    transition={SPRING_BOUNCE}
                    className="bg-ibig-gradient absolute left-3 top-3 inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-[10.5px] font-semibold text-white shadow-[0_6px_18px_rgba(99,43,240,0.42)] sm:px-3 sm:py-1.5 sm:text-[11px]"
                  >
                    <span>−{heroProduct.discountPercent}% за наличные</span>
                  </motion.div>
                )}

                {/* Apple-Style "+" Trigger Pill inside Showcase */}
                <motion.button
                  type="button"
                  whileTap={{ scale: 0.9 }}
                  whileHover={{ scale: 1.04 }}
                  onClick={(e) => {
                    e.stopPropagation()
                    setHeroModalOpen(true)
                  }}
                  aria-label="Подробнее о характеристиках"
                  className="absolute bottom-2.5 right-2.5 inline-flex items-center gap-1.5 rounded-full border border-white/25 bg-[#12141D]/82 py-1 pl-3 pr-1 text-[11px] font-medium text-white shadow-lg backdrop-blur-md"
                >
                  <span>Обзор</span>
                  <span className="bg-ibig-gradient flex h-6 w-6 items-center justify-center rounded-full text-white">
                    <Plus className="h-3.5 w-3.5" strokeWidth={2.6} />
                  </span>
                </motion.button>
              </div>
            </div>

            {/* Copy + Instant Buy CTAs */}
            <div className="order-2 min-w-0 lg:order-1 lg:col-span-7">
              <AnimatePresence mode="wait">
                <motion.div
                  key={`copy-${heroProduct.id}`}
                  initial={{ opacity: 0, y: 14 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -12 }}
                  transition={{ duration: 0.36, ease: APPLE_EASE }}
                >
                  <div className="inline-flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.14em] text-[#38BDF8] sm:text-[11px]">
                    <span className="h-1.5 w-1.5 rounded-full bg-[#38BDF8] shadow-[0_0_8px_#38BDF8]" />
                    {heroProduct.heroEyebrow}
                  </div>

                  {/* Apple Luminance Gradient Headline */}
                  <h1 className="mt-1.5 bg-gradient-to-r from-white via-white to-[#93C5FD] bg-clip-text font-display text-[22px] font-semibold leading-[1.1] tracking-[-0.03em] text-transparent sm:mt-2 sm:text-[38px] lg:text-[44px]">
                    {heroProduct.name}
                  </h1>

                  <p className="mt-1.5 line-clamp-2 max-w-lg text-[12.5px] leading-relaxed text-white/68 sm:mt-2.5 sm:line-clamp-none sm:text-[15px]">
                    {heroProduct.heroPitch}
                  </p>

                  {/* Pricing Strip */}
                  <div className="mt-2.5 flex items-end justify-between gap-2 sm:mt-5 sm:justify-start sm:gap-x-4">
                    <div className="min-w-0">
                      <span className="block font-mono text-[9.5px] uppercase tracking-[0.12em] text-white/45 sm:text-[10px]">
                        Наличные · акция
                      </span>
                      <div className="flex items-baseline gap-2">
                        <AnimatedPrice
                          value={heroProduct.cashPrice}
                          prefix="от "
                          className="whitespace-nowrap font-display text-[19px] font-bold tracking-[-0.02em] text-white sm:text-[30px]"
                        />
                        <span className="hidden tabular-nums text-[12px] text-white/40 line-through sm:inline sm:text-[13px]">
                          {formatPrice(heroProduct.regularPrice)}
                        </span>
                      </div>
                    </div>

                    <Link
                      to="/credit"
                      className="shrink-0 rounded-xl border border-[#38BDF8]/20 bg-white/[0.06] px-2.5 py-1.5 transition-colors hover:border-[#38BDF8]/45 sm:px-3"
                    >
                      <span className="block font-mono text-[8.5px] uppercase tracking-[0.12em] text-[#38BDF8] sm:text-[9px]">
                        FINBOX
                      </span>
                      <span className="tabular-nums whitespace-nowrap text-[10.5px] font-semibold text-white/90 sm:text-[12px]">
                        от {new Intl.NumberFormat('ru-RU').format(calcFinboxMonthly(heroProduct.regularPrice, 12))} ₽/мес
                      </span>
                    </Link>
                  </div>

                  {/* Primary & Quick-Add CTAs */}
                  <div className="mt-3.5 flex items-center gap-2 sm:mt-5 sm:gap-2.5">
                    <Link
                      to={`/product/${heroProduct.slug}`}
                      className="bg-ibig-gradient inline-flex flex-1 items-center justify-center gap-2 rounded-full px-4 py-3 text-[13px] font-semibold text-white shadow-[0_10px_28px_rgba(99,43,240,0.45)] transition-transform active:scale-[0.96] sm:flex-none sm:px-7 sm:py-3.5 sm:text-[13.5px]"
                    >
                      Выбрать и купить
                      <ArrowRight className="h-4 w-4" />
                    </Link>

                    <motion.button
                      type="button"
                      whileTap={{ scale: 0.9 }}
                      transition={SPRING_BOUNCE}
                      onClick={() => quickAddProduct(heroProduct.id)}
                      className="inline-flex h-[44px] items-center justify-center gap-2 rounded-full border border-white/16 bg-white/10 px-4 text-[13px] font-semibold text-white transition-colors hover:border-[#38BDF8]/50 hover:bg-white/16 sm:h-[48px] sm:px-5"
                      aria-label={`Быстро добавить ${heroProduct.shortName} в корзину`}
                    >
                      <ShoppingBag className="h-4 w-4 text-[#38BDF8]" />
                      <span className="hidden sm:inline">В корзину</span>
                    </motion.button>
                  </div>
                </motion.div>
              </AnimatePresence>

              {/* Clean Frosted Progress Pill (no Play/Pause button) */}
              <div className="mt-4 flex items-center sm:mt-6">
                <div className="inline-flex h-9 items-center gap-2 rounded-full border border-white/12 bg-white/[0.08] px-3.5 backdrop-blur-md">
                  {HERO_PRODUCTS.map((p, idx) => {
                    const active = idx === heroIdx
                    return (
                      <button
                        key={p.id}
                        type="button"
                        onClick={() => setHeroIdx(idx)}
                        aria-label={`Показать ${p.shortName}`}
                        className="relative flex h-5 items-center justify-center focus:outline-none"
                      >
                        <span
                          className={`relative block h-2 overflow-hidden rounded-full transition-all duration-400 ${
                            active
                              ? 'w-9 bg-white/25'
                              : 'w-2 bg-white/35 hover:bg-white/60'
                          }`}
                        >
                          {active && (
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
              </div>
            </div>
          </motion.div>
        </div>
      </motion.section>

      {/* =========================================================
          PURE STOREFRONT CATALOG HITS (No duplicated sections!)
          ========================================================= */}
      <RevealSection className="mt-9 sm:mt-12">
        <div className="flex items-end justify-between gap-3">
          <div>
            <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-[#632BF0]">
              Витрина · в наличии сегодня
            </span>
            <h2 className="mt-1 font-display text-[21px] font-semibold tracking-[-0.03em] text-[#0F1117] sm:text-[28px]">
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

        {/* Category Filter Rail */}
        <div className="mt-4 flex gap-2 overflow-x-auto pb-1 no-scrollbar">
          {CATEGORIES.map((cat) => {
            const active = activeCategory === cat.id
            return (
              <button
                key={cat.id}
                type="button"
                onClick={() => setActiveCategory(cat.id)}
                className={`relative shrink-0 rounded-full px-4 py-2 text-[12.5px] font-medium transition-colors ${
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
                    className={`font-mono text-[10px] ${
                      active ? 'text-white/75' : 'text-[#64687A]'
                    }`}
                  >
                    {cat.count}
                  </span>
                </span>
              </button>
            )
          })}
        </div>

        {/* 2-col Mobile / 3-col Desktop Product Grid */}
        <motion.div
          layout
          variants={STAGGER_CONTAINER}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.08 }}
          className="mt-4 grid grid-cols-2 gap-3 sm:gap-5 lg:grid-cols-3"
        >
          {filteredProducts.map((product) => (
            <motion.div key={product.id} variants={FADE_UP_ITEM} layout>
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
        <div className="overflow-hidden rounded-2xl bg-[#F2F1ED]">
          <img
            src={heroProduct.colors[0].image}
            alt={heroProduct.name}
            className="aspect-[16/10] w-full object-contain"
          />
        </div>

        <p className="mt-4 text-[13.5px] leading-relaxed text-white/72">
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
            <span className="flex items-center gap-1 font-mono text-[10px] text-[#4ADE80]">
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
