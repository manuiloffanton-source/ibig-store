import { useEffect, useState } from 'react'
import { Link, useNavigate, useParams } from 'react-router-dom'
import { AnimatePresence, motion } from 'motion/react'
import {
  ArrowLeft,
  ArrowLeftRight,
  ArrowRight,
  Check,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  CreditCard,
  Heart,
  Info,
  MapPin,
  Plus,
  Share2,
  ShieldCheck,
  ShoppingBag,
  Sparkles,
  Star,
  X,
} from 'lucide-react'
import {
  ADDON_SERVICES,
  calcFinboxMonthly,
  FINBOX_TERMS,
  formatPrice,
  getProductBySlug,
  PRODUCTS,
} from '../data/catalog'
import { useStore } from '../context/StoreContext'
import { AnimatedPrice } from '../components/AnimatedPrice'
import { ProductCard } from '../components/ProductCard'
import { RevealSection } from '../components/RevealSection'
import { AppleL2Modal } from '../components/AppleL2Modal'
import { ModalPortal } from '../components/ModalPortal'
import { useScrollLock } from '../lib/useScrollLock'
import {
  APPLE_EASE,
  PAGE_VARIANTS,
  SHEET_BACKDROP,
  SPRING_BOUNCE,
  SPRING_SNAPPY,
} from '../lib/motion'

export function ProductDetailPage() {
  const { slug } = useParams<{ slug: string }>()
  const navigate = useNavigate()
  const product = getProductBySlug(slug ?? '') ?? PRODUCTS[0]

  const {
    addToCart,
    favorites,
    toggleFavorite,
    tradeIn,
    setCartDrawerOpen,
    showToast,
  } = useStore()

  const [colorIdx, setColorIdx] = useState(0)
  const [configIdx, setConfigIdx] = useState(0)
  const [simIdx, setSimIdx] = useState(0)
  const [payMode, setPayMode] = useState<'cash' | 'finbox'>('cash')
  const [finboxMonths, setFinboxMonths] = useState(12)
  const [selectedAddons, setSelectedAddons] = useState<string[]>([])
  const [useTradeInPreview, setUseTradeInPreview] = useState(Boolean(tradeIn))
  const [specsOpen, setSpecsOpen] = useState(true)
  const [legalOpen, setLegalOpen] = useState(false)
  const [zoomOpen, setZoomOpen] = useState(false)
  const [featureModalOpen, setFeatureModalOpen] = useState(false)
  const [addedFeedback, setAddedFeedback] = useState(false)

  useScrollLock(zoomOpen)

  useEffect(() => {
    if (!zoomOpen) return
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setZoomOpen(false)
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [zoomOpen])

  useEffect(() => {
    setColorIdx(0)
    setConfigIdx(0)
    setSimIdx(0)
    setSelectedAddons([])
    setAddedFeedback(false)
  }, [product.id])

  const activeColor = product.colors[colorIdx] ?? product.colors[0]
  const activeConfig = product.configs[configIdx] ?? product.configs[0]
  const activeSim = product.simOptions?.[simIdx]
  const isFav = favorites.includes(product.id)

  const unitCashPrice =
    product.cashPrice + activeConfig.cashDelta + (activeSim?.cashDelta ?? 0)
  const unitRegularPrice =
    product.regularPrice +
    activeConfig.regularDelta +
    (activeSim?.regularDelta ?? 0)
  const addonsSum = selectedAddons.reduce((sum, id) => {
    const found = ADDON_SERVICES.find((a) => a.id === id)
    return sum + (found?.price ?? 0)
  }, 0)

  const baseDisplayPrice = payMode === 'cash' ? unitCashPrice : unitRegularPrice
  const tradeInOffset =
    useTradeInPreview && tradeIn
      ? Math.min(tradeIn.totalDiscount, Math.max(0, baseDisplayPrice - 5000))
      : 0

  const finalDisplayPrice = baseDisplayPrice + addonsSum - tradeInOffset
  const cashSavings = Math.max(0, unitRegularPrice - unitCashPrice)
  const monthlyPayment = calcFinboxMonthly(
    Math.max(10000, unitRegularPrice + addonsSum - tradeInOffset),
    finboxMonths
  )

  const toggleAddon = (id: string) => {
    setSelectedAddons((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    )
  }

  const handleAddToCart = () => {
    addToCart({
      productId: product.id,
      slug: product.slug,
      name: product.shortName,
      image: activeColor.image,
      imageFilter: activeColor.imageFilter,
      colorName: activeColor.name,
      configLabel: activeConfig.label,
      simLabel: activeSim?.label,
      unitCashPrice,
      unitRegularPrice,
      addonIds: selectedAddons,
    })
    setAddedFeedback(true)
    window.setTimeout(() => setAddedFeedback(false), 2400)
  }

  const handleShare = async () => {
    const url = window.location.href
    try {
      if (navigator.share) {
        await navigator.share({ title: product.name, url })
        return
      }
      await navigator.clipboard.writeText(url)
      showToast({ title: 'Ссылка скопирована', subtitle: product.name })
    } catch {
      showToast({ title: 'Поделитесь ссылкой из адресной строки' })
    }
  }

  const swipeColor = (dir: 1 | -1) => {
    if (product.colors.length <= 1) return
    setColorIdx((prev) => (prev + dir + product.colors.length) % product.colors.length)
  }

  const related = PRODUCTS.filter((p) => p.id !== product.id).slice(0, 3)

  return (
    <motion.div
      variants={PAGE_VARIANTS}
      initial="initial"
      animate="animate"
      exit="exit"
      className="mx-auto max-w-6xl px-3.5 pt-3 sm:px-6 sm:pt-6"
    >
      {/* Top Action Bar */}
      <div className="mb-3 flex items-center justify-between gap-2">
        <button
          type="button"
          onClick={() => navigate(-1)}
          className="inline-flex items-center gap-1.5 rounded-full border border-[#0F1117]/10 bg-white px-3.5 py-2 text-[12.5px] font-medium text-[#0F1117] transition-transform active:scale-95"
        >
          <ArrowLeft className="h-4 w-4" />
          <span>Назад</span>
        </button>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={handleShare}
            aria-label="Поделиться товаром"
            className="flex h-9 w-9 items-center justify-center rounded-full border border-[#0F1117]/10 bg-white text-[#0F1117] active:scale-90"
          >
            <Share2 className="h-4 w-4" />
          </button>
          <motion.button
            type="button"
            whileTap={{ scale: 0.82 }}
            transition={SPRING_BOUNCE}
            onClick={() => toggleFavorite(product.id)}
            aria-label="В избранное"
            className="flex h-9 w-9 items-center justify-center rounded-full border border-[#0F1117]/10 bg-white text-[#0F1117]"
          >
            <Heart
              className={`h-4 w-4 ${
                isFav ? 'fill-[#632BF0] text-[#632BF0]' : 'text-[#0F1117]'
              }`}
            />
          </motion.button>
        </div>
      </div>

      {/* Main Two-Column PDP Grid */}
      <div className="grid gap-6 lg:grid-cols-12 lg:items-start lg:gap-10">
        {/* LEFT: Apple "Take a Closer Look" Gallery + Floating Color Switcher Pill */}
        <div className="min-w-0 lg:sticky lg:top-22 lg:col-span-6">
          <motion.div
            drag={product.colors.length > 1 ? 'x' : false}
            dragConstraints={{ left: 0, right: 0 }}
            dragElastic={0.18}
            onDragEnd={(_, info) => {
              if (info.offset.x < -45 || info.velocity.x < -280) swipeColor(1)
              else if (info.offset.x > 45 || info.velocity.x > 280) swipeColor(-1)
            }}
            onClick={() => setZoomOpen(true)}
            className="ibig-studio-plinth relative aspect-square w-full cursor-zoom-in overflow-hidden rounded-[30px] border border-[#0F1117]/[0.07] shadow-[0_16px_44px_rgba(99,43,240,0.08)]"
          >
            <AnimatePresence initial={false}>
              <motion.img
                key={activeColor.id}
                src={activeColor.image}
                alt={`${product.name} — ${activeColor.name}`}
                style={
                  activeColor.imageFilter
                    ? { filter: activeColor.imageFilter }
                    : undefined
                }
                initial={{ opacity: 0, scale: 1.015 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.42, ease: APPLE_EASE }}
                className="absolute inset-0 h-full w-full object-contain select-none"
                draggable={false}
              />
            </AnimatePresence>

            <div className="pointer-events-none absolute left-4 top-4 flex flex-wrap gap-1.5">
              {product.badge && (
                <span className="bg-ibig-gradient rounded-full px-3 py-1 text-[11px] font-semibold text-white shadow-sm">
                  {product.badge.text}
                </span>
              )}
              <span className="inline-flex items-center gap-1 rounded-full bg-white/92 px-3 py-1 text-[11px] font-medium text-[#0F1117] backdrop-blur-xs">
                <ShieldCheck className="h-3.5 w-3.5 text-[#16A34A]" />
                Гарантия {product.warrantyMonths} мес
              </span>
            </div>

            {/* Apple-Style Floating Color Label */}
            <div className="pointer-events-none absolute bottom-16 left-0 right-0 flex justify-center">
              <AnimatePresence mode="wait">
                <motion.span
                  key={activeColor.name}
                  initial={{ opacity: 0, y: 6 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -6 }}
                  transition={{ duration: 0.22 }}
                  className="rounded-full bg-[#0F1117]/80 px-3 py-1 font-mono text-[11px] font-medium text-white backdrop-blur-md"
                >
                  {activeColor.name}
                </motion.span>
              </AnimatePresence>
            </div>

            {/* Apple "All Access Pass" Floating Color Capsule & Paddles */}
            {product.colors.length > 1 && (
              <div
                onClick={(e) => e.stopPropagation()}
                className="absolute bottom-3.5 left-4 right-4 flex items-center justify-between"
              >
                <motion.button
                  type="button"
                  whileTap={{ scale: 0.85 }}
                  onClick={() => swipeColor(-1)}
                  aria-label="Предыдущий цвет"
                  className="flex h-9 w-9 items-center justify-center rounded-full border border-white/20 bg-[#1B1D27]/82 text-white shadow-md backdrop-blur-xl"
                >
                  <ChevronLeft className="h-4 w-4" />
                </motion.button>

                <div className="inline-flex h-11 items-center gap-2.5 rounded-full border border-white/20 bg-[#1B1D27]/85 px-4 shadow-lg backdrop-blur-xl">
                  {product.colors.map((c, idx) => {
                    const active = idx === colorIdx
                    return (
                      <button
                        key={c.id}
                        type="button"
                        onClick={() => setColorIdx(idx)}
                        aria-label={`Цвет ${c.name}`}
                        className="relative flex h-6 w-6 items-center justify-center rounded-full focus:outline-none"
                      >
                        <span
                          className="h-4.5 w-4.5 rounded-full border border-white/20 shadow-inner"
                          style={{ backgroundColor: c.hex }}
                        />
                        {active && (
                          <motion.span
                            layoutId="apple-pdp-swatch-ring"
                            transition={SPRING_SNAPPY}
                            className="absolute inset-0 rounded-full border-2 border-white shadow-[0_0_10px_rgba(255,255,255,0.45)]"
                          />
                        )}
                      </button>
                    )
                  })}
                </div>

                <motion.button
                  type="button"
                  whileTap={{ scale: 0.85 }}
                  onClick={() => swipeColor(1)}
                  aria-label="Следующий цвет"
                  className="flex h-9 w-9 items-center justify-center rounded-full border border-white/20 bg-[#1B1D27]/82 text-white shadow-md backdrop-blur-xl"
                >
                  <ChevronRight className="h-4 w-4" />
                </motion.button>
              </div>
            )}
          </motion.div>

          {/* Apple-style "+" Expanding Feature Trigger Pill */}
          <div className="mt-3 flex justify-center">
            <motion.button
              type="button"
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.96 }}
              onClick={() => setFeatureModalOpen(true)}
              className="inline-flex items-center gap-2.5 rounded-full border border-[#0F1117]/10 bg-[#0F1117] py-1.5 pl-4 pr-1.5 text-[12.5px] font-semibold text-white shadow-md"
            >
              <span>Ключевые фишки и проверка оригинала</span>
              <span className="bg-ibig-gradient flex h-7 w-7 items-center justify-center rounded-full text-white">
                <Plus className="h-4 w-4" strokeWidth={2.6} />
              </span>
            </motion.button>
          </div>
        </div>

        {/* RIGHT: Live Configurator, Pricing, Pickup & Services */}
        <div className="min-w-0 lg:col-span-6">
          <div className="flex items-center justify-between gap-2">
            <span className="font-mono text-[11px] uppercase tracking-[0.15em] text-[#632BF0]">
              {product.brand} · {product.categoryLabel}
            </span>
            <span className="inline-flex items-center gap-1 rounded-full bg-white px-2.5 py-1 text-[11.5px] font-semibold text-[#0F1117] shadow-2xs">
              <Star className="h-3.5 w-3.5 fill-[#632BF0] text-[#632BF0]" />
              {product.rating.toFixed(1)}
              <span className="font-normal text-[#64687A]">
                ({product.reviewCount})
              </span>
            </span>
          </div>

          <h1 className="mt-2 font-display text-[24px] font-semibold leading-[1.15] tracking-[-0.03em] text-[#0F1117] sm:text-[32px]">
            {product.name}
          </h1>
          <p className="mt-1.5 text-[13.5px] text-[#64687A]">{product.tagline}</p>

          {/* Pricing & Payment Mode Card */}
          <div className="mt-5 rounded-[26px] border border-[#0F1117]/[0.08] bg-white p-4 shadow-[0_8px_28px_rgba(15,17,23,0.04)] sm:p-5">
            <div className="grid grid-cols-2 rounded-2xl bg-[#F4F6FB] p-1">
              {[
                { id: 'cash' as const, label: 'Наличные · акция' },
                { id: 'finbox' as const, label: 'Карта / FINBOX' },
              ].map((mode) => {
                const active = payMode === mode.id
                return (
                  <button
                    key={mode.id}
                    type="button"
                    onClick={() => setPayMode(mode.id)}
                    className={`relative rounded-xl py-2.5 text-[12.5px] font-semibold transition-colors ${
                      active ? 'text-white' : 'text-[#0F1117]/70'
                    }`}
                  >
                    {active && (
                      <motion.span
                        layoutId="pdp-paymode-pill"
                        transition={SPRING_SNAPPY}
                        className="bg-ibig-gradient absolute inset-0 rounded-xl shadow-sm"
                      />
                    )}
                    <span className="relative z-10">{mode.label}</span>
                  </button>
                )
              })}
            </div>

            <div className="mt-4 flex flex-wrap items-end justify-between gap-3">
              <div>
                <div className="flex items-center gap-2">
                  {payMode === 'cash' && cashSavings > 0 && (
                    <>
                      <span className="tabular-nums text-[14px] text-[#64687A] line-through">
                        {formatPrice(unitRegularPrice + addonsSum)}
                      </span>
                      <span className="rounded-full bg-[#632BF0]/12 px-2.5 py-0.5 font-mono text-[11px] font-bold text-[#632BF0]">
                        выгода {formatPrice(cashSavings)}
                      </span>
                    </>
                  )}
                  {payMode === 'finbox' && (
                    <span className="font-mono text-[11px] text-[#64687A]">
                      Розничная цена · кредит в 5+ банках
                    </span>
                  )}
                </div>

                <AnimatedPrice
                  value={finalDisplayPrice}
                  className="mt-0.5 block font-display text-[28px] font-bold tracking-[-0.03em] text-[#0F1117] sm:text-[34px]"
                />
              </div>

              <Link
                to="/credit"
                className="rounded-2xl bg-[#16A34A]/10 px-3 py-2 text-right transition-colors hover:bg-[#16A34A]/16"
              >
                <span className="block font-mono text-[11px] uppercase tracking-[0.1em] text-[#15803D]">
                  UDS кэшбэк
                </span>
                <span className="text-[12px] font-bold text-[#16A34A]">
                  +2 000 бонусов
                </span>
              </Link>
            </div>

            {/* Smooth Inline FINBOX Calculator */}
            <AnimatePresence initial={false}>
              {payMode === 'finbox' && (
                <motion.div
                  initial={{ opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: 'auto' }}
                  exit={{ opacity: 0, height: 0 }}
                  transition={{ duration: 0.42, ease: APPLE_EASE }}
                  className="overflow-hidden"
                >
                  <div className="mt-4 rounded-2xl bg-[#F4F6FB] p-3.5">
                    <div className="flex items-center justify-between text-[12px]">
                      <span className="flex items-center gap-1.5 font-semibold text-[#0F1117]">
                        <CreditCard className="h-3.5 w-3.5 text-[#632BF0]" />
                        Срок кредита FINBOX
                      </span>
                      <AnimatedPrice
                        value={monthlyPayment}
                        suffix=" ₽/мес"
                        className="font-display text-[14px] font-bold text-[#632BF0]"
                      />
                    </div>
                    <div className="mt-2.5 grid grid-cols-6 gap-1">
                      {FINBOX_TERMS.map((t) => (
                        <button
                          key={t.months}
                          type="button"
                          onClick={() => setFinboxMonths(t.months)}
                          className={`rounded-lg py-1.5 font-mono text-[11px] font-semibold transition-colors ${
                            finboxMonths === t.months
                              ? 'bg-ibig-gradient text-white'
                              : 'bg-white text-[#0F1117]/75'
                          }`}
                        >
                          {t.months}м
                        </button>
                      ))}
                    </div>
                    <p className="mt-2 text-[11px] text-[#64687A]">
                      Нужен только паспорт и место работы (можно неофициально). Решение за 10 минут в КТК GALAXY.
                    </p>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>

            {/* Trade-in Strip */}
            <div className="mt-4 border-t border-[#0F1117]/[0.07] pt-3.5">
              {tradeIn ? (
                <button
                  type="button"
                  onClick={() => setUseTradeInPreview((v) => !v)}
                  className="flex w-full items-center justify-between rounded-2xl bg-[#0F1117] px-3.5 py-2.5 text-left text-white"
                >
                  <div className="flex items-center gap-2 text-[12px]">
                    <Sparkles className="h-4 w-4 text-[#38BDF8]" />
                    <span>Вычесть Trade-in ({tradeIn.deviceLabel})</span>
                  </div>
                  <span className="font-mono text-[12px] font-semibold text-[#38BDF8]">
                    {useTradeInPreview
                      ? `−${formatPrice(tradeInOffset)}`
                      : 'Включить'}
                  </span>
                </button>
              ) : (
                <Link
                  to="/trade-in"
                  className="flex items-center justify-between rounded-2xl bg-[#F4F6FB] px-3.5 py-2.5 text-[12.5px] font-medium text-[#0F1117] transition-colors hover:bg-[#E7EBF5]"
                >
                  <span className="flex items-center gap-2">
                    <ArrowLeftRight className="h-4 w-4 text-[#632BF0]" />
                    Сдать старое устройство в Trade-in (+10 000 ₽)
                  </span>
                  <ArrowRight className="h-4 w-4 text-[#64687A]" />
                </Link>
              )}
            </div>

            {/* Desktop Primary CTA */}
            <div className="mt-4 hidden gap-2.5 lg:flex">
              <motion.button
                type="button"
                whileTap={{ scale: 0.97 }}
                onClick={handleAddToCart}
                className={`flex flex-1 items-center justify-center gap-2 rounded-full py-4 text-[14px] font-semibold text-white shadow-md transition-all ${
                  addedFeedback
                    ? 'bg-[#16A34A]'
                    : 'bg-ibig-gradient shadow-[0_10px_28px_rgba(99,43,240,0.34)]'
                }`}
              >
                {addedFeedback ? (
                  <>
                    <Check className="h-4.5 w-4.5" />
                    Добавлено в корзину
                  </>
                ) : (
                  <>
                    <ShoppingBag className="h-4.5 w-4.5" />
                    Добавить в корзину
                  </>
                )}
              </motion.button>
              {addedFeedback && (
                <button
                  type="button"
                  onClick={() => setCartDrawerOpen(true)}
                  className="rounded-full border border-[#0F1117]/15 bg-[#F4F6FB] px-5 py-4 text-[13px] font-semibold text-[#0F1117]"
                >
                  Открыть →
                </button>
              )}
            </div>
          </div>

          {/* Config & SIM Selectors */}
          <div className="mt-5 space-y-5">
            <div>
              <span className="block text-[12.5px] font-medium text-[#64687A]">
                Конфигурация
              </span>
              <div className="mt-2.5 grid grid-cols-2 gap-2 sm:grid-cols-3">
                {product.configs.map((cfg, idx) => {
                  const active = idx === configIdx
                  return (
                    <button
                      key={cfg.id}
                      type="button"
                      onClick={() => setConfigIdx(idx)}
                      className={`relative rounded-2xl border p-3 text-left transition-all active:scale-97 ${
                        active
                          ? 'border-[#632BF0] bg-[#0F1117] text-white shadow-sm'
                          : 'border-[#0F1117]/10 bg-white text-[#0F1117] hover:border-[#632BF0]/35'
                      }`}
                    >
                      <div className="flex items-center justify-between gap-1">
                        <span className="font-display text-[13px] font-semibold">
                          {cfg.label}
                        </span>
                        {cfg.sublabel === 'Хит' && (
                          <span className="bg-ibig-gradient rounded-full px-1.5 py-0.5 text-[11px] font-bold uppercase text-white">
                            Хит
                          </span>
                        )}
                      </div>
                      <span
                        className={`mt-1 block font-mono text-[11px] ${
                          active ? 'text-[#38BDF8]' : 'text-[#64687A]'
                        }`}
                      >
                        {cfg.cashDelta === 0
                          ? 'Базовая'
                          : `+${formatPrice(cfg.cashDelta)}`}
                      </span>
                    </button>
                  )
                })}
              </div>
            </div>

            {product.simOptions && (
              <div>
                <span className="block text-[12.5px] font-medium text-[#64687A]">
                  Формат SIM
                </span>
                <div className="mt-2.5 grid grid-cols-2 gap-2">
                  {product.simOptions.map((sim, idx) => {
                    const active = idx === simIdx
                    return (
                      <button
                        key={sim.id}
                        type="button"
                        onClick={() => setSimIdx(idx)}
                        className={`rounded-2xl border p-3 text-left transition-all active:scale-97 ${
                          active
                            ? 'border-[#632BF0] bg-[#0F1117] text-white'
                            : 'border-[#0F1117]/10 bg-white text-[#0F1117]'
                        }`}
                      >
                        <div className="flex items-center justify-between">
                          <span className="text-[13px] font-semibold">
                            {sim.label}
                          </span>
                          <span
                            className={`font-mono text-[11px] ${
                              active ? 'text-[#38BDF8]' : 'text-[#64687A]'
                            }`}
                          >
                            {sim.cashDelta === 0
                              ? 'Выгоднее'
                              : `+${formatPrice(sim.cashDelta)}`}
                          </span>
                        </div>
                        <p
                          className={`mt-1 text-[11px] leading-snug ${
                            active ? 'text-white/65' : 'text-[#64687A]'
                          }`}
                        >
                          {sim.note}
                        </p>
                      </button>
                    )
                  })}
                </div>
              </div>
            )}

            {/* Availability in Ulan-Ude */}
            <div className="rounded-[24px] border border-[#0F1117]/[0.07] bg-white p-4">
              <div className="flex items-center justify-between">
                <span className="flex items-center gap-1.5 font-display text-[13.5px] font-semibold text-[#0F1117]">
                  <MapPin className="h-4 w-4 text-[#632BF0]" />
                  Наличие в Улан-Удэ
                </span>
                <span className="font-mono text-[11px] text-[#16A34A]">
                  Обновлено сейчас
                </span>
              </div>
              <div className="mt-3 space-y-2.5">
                {product.stock.map((s) => (
                  <div
                    key={s.storeId}
                    className="flex items-center justify-between gap-3 rounded-xl bg-[#F4F6FB] px-3.5 py-2.5"
                  >
                    <div className="min-w-0">
                      <div className="text-[13px] font-semibold text-[#0F1117]">
                        {s.storeName}
                      </div>
                      <div className="truncate text-[11px] text-[#64687A]">
                        {s.addressShort}
                      </div>
                    </div>
                    <span
                      className={`shrink-0 rounded-full px-2.5 py-1 text-[11px] font-medium ${
                        s.inStock
                          ? 'bg-[#16A34A]/12 text-[#15803D]'
                          : 'bg-[#0F1117]/8 text-[#64687A]'
                      }`}
                    >
                      {s.pickupNote}
                    </span>
                  </div>
                ))}
                <div className="flex items-center gap-2 px-1 pt-1 text-[12px] text-[#64687A]">
                  <ShieldCheck className="h-4 w-4 shrink-0 text-[#16A34A]" />
                  <span>
                    Только самовывоз · оплата наличными в магазине после проверки
                  </span>
                </div>
              </div>
            </div>

            {/* Attachable Services */}
            <div>
              <div className="flex items-center justify-between">
                <span className="font-display text-[14px] font-semibold text-[#0F1117]">
                  Подготовим устройство к работе
                </span>
                <span className="text-[11px] text-[#64687A]">По желанию</span>
              </div>
              <div className="mt-2.5 space-y-2">
                {ADDON_SERVICES.slice(0, 3).map((srv) => {
                  const checked = selectedAddons.includes(srv.id)
                  return (
                    <button
                      key={srv.id}
                      type="button"
                      onClick={() => toggleAddon(srv.id)}
                      className={`flex w-full items-center justify-between gap-3 rounded-2xl border p-3.5 text-left transition-all active:scale-[0.985] ${
                        checked
                          ? 'border-[#632BF0] bg-[#0F1117] text-white'
                          : 'border-[#0F1117]/[0.08] bg-white text-[#0F1117]'
                      }`}
                    >
                      <div className="flex items-center gap-3">
                        <span
                          className={`flex h-5 w-5 shrink-0 items-center justify-center rounded-md border ${
                            checked
                              ? 'bg-ibig-gradient border-transparent text-white'
                              : 'border-[#0F1117]/25 bg-transparent'
                          }`}
                        >
                          {checked && <Check className="h-3.5 w-3.5" strokeWidth={3} />}
                        </span>
                        <div>
                          <div className="text-[13px] font-semibold">
                            {srv.name}
                          </div>
                          <div
                            className={`text-[11px] ${
                              checked ? 'text-white/65' : 'text-[#64687A]'
                            }`}
                          >
                            {srv.shortDesc} · {srv.duration}
                          </div>
                        </div>
                      </div>
                      <span className="shrink-0 whitespace-nowrap font-mono text-[12.5px] font-semibold">
                        +{formatPrice(srv.price)}
                      </span>
                    </button>
                  )
                })}
              </div>
            </div>

            {/* Specs & RuStore Legal Notice */}
            <div className="space-y-2.5">
              <div className="overflow-hidden rounded-[24px] border border-[#0F1117]/[0.07] bg-white">
                <button
                  type="button"
                  onClick={() => setSpecsOpen((v) => !v)}
                  className="flex w-full items-center justify-between px-4 py-3.5 text-left font-display text-[14px] font-semibold text-[#0F1117]"
                >
                  <span>Характеристики</span>
                  <ChevronDown
                    className={`h-4.5 w-4.5 transition-transform duration-300 ${
                      specsOpen ? 'rotate-180' : ''
                    }`}
                  />
                </button>
                <AnimatePresence initial={false}>
                  {specsOpen && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.4, ease: APPLE_EASE }}
                      className="overflow-hidden border-t border-[#0F1117]/[0.06]"
                    >
                      <dl className="divide-y divide-[#0F1117]/[0.06] px-4 py-1">
                        {product.specs.map((spec) => (
                          <div
                            key={spec.label}
                            className="flex items-baseline justify-between gap-4 py-2.5 text-[12.5px]"
                          >
                            <dt className="text-[#64687A]">{spec.label}</dt>
                            <dd className="text-right font-medium text-[#0F1117]">
                              {spec.value}
                            </dd>
                          </div>
                        ))}
                      </dl>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>

              {product.isIosNoRuStore && (
                <div className="overflow-hidden rounded-[22px] border border-[#0F1117]/[0.07] bg-[#E8ECF6]/70">
                  <button
                    type="button"
                    onClick={() => setLegalOpen((v) => !v)}
                    className="flex w-full items-center justify-between px-4 py-3 text-left text-[12px] font-medium text-[#0F1117]/80"
                  >
                    <span className="flex items-center gap-2">
                      <Info className="h-4 w-4 text-[#632BF0]" />
                      Информация о ПО (Без RuStore)
                    </span>
                    <ChevronDown
                      className={`h-4 w-4 transition-transform duration-300 ${
                        legalOpen ? 'rotate-180' : ''
                      }`}
                    />
                  </button>
                  <AnimatePresence initial={false}>
                    {legalOpen && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.38, ease: APPLE_EASE }}
                        className="overflow-hidden px-4 pb-3.5 text-[11.5px] leading-relaxed text-[#64687A]"
                      >
                        Операционная система iOS не поддерживает установку российского магазина приложений RuStore. При этом специалисты iBig Store восстановят привычные банковские приложения и перенесут все данные за 15 минут.
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Related Products */}
      <RevealSection className="mt-12 sm:mt-16">
        <h2 className="font-display text-[19px] font-semibold tracking-[-0.02em] text-[#0F1117] sm:text-[24px]">
          Также выбирают в iBig
        </h2>
        <div className="mt-4 grid grid-cols-2 gap-2.5 min-[375px]:gap-3 sm:gap-5 lg:grid-cols-3">
          {related.map((item) => (
            <ProductCard key={item.id} product={item} compact />
          ))}
        </div>
      </RevealSection>

      {/* Sticky Mobile Buy Bar */}
      <div className="fixed bottom-0 left-0 right-0 z-30 border-t border-[#0F1117]/[0.09] bg-white/94 px-4 pt-3 pb-safe shadow-[0_-12px_34px_rgba(15,17,23,0.1)] backdrop-blur-xl lg:hidden">
        <div className="mx-auto flex max-w-md items-center justify-between gap-3">
          <div className="min-w-0">
            <div className="truncate font-mono text-[11px] text-[#64687A]">
              {activeConfig.label} · {activeColor.name}
            </div>
            <AnimatedPrice
              value={finalDisplayPrice}
              className="font-display text-[19px] font-bold tracking-[-0.02em] text-[#0F1117]"
            />
          </div>

          <motion.button
            type="button"
            whileTap={{ scale: 0.93 }}
            transition={SPRING_BOUNCE}
            onClick={
              addedFeedback ? () => setCartDrawerOpen(true) : handleAddToCart
            }
            className={`inline-flex shrink-0 items-center gap-2 rounded-full px-6 py-3.5 text-[13.5px] font-semibold text-white shadow-md transition-all ${
              addedFeedback
                ? 'bg-[#16A34A]'
                : 'bg-ibig-gradient shadow-[0_8px_22px_rgba(99,43,240,0.38)]'
            }`}
          >
            {addedFeedback ? (
              <>
                <Check className="h-4 w-4" />
                <span>Открыть →</span>
              </>
            ) : (
              <>
                <ShoppingBag className="h-4 w-4" />
                <span>В корзину</span>
              </>
            )}
          </motion.button>
        </div>
      </div>

      {/* Apple L2Modal for Feature Highlights */}
      <AppleL2Modal
        open={featureModalOpen}
        onClose={() => setFeatureModalOpen(false)}
        eyebrow={`${product.brand} · Проверка оригинала`}
        title={product.name}
      >
        <p className="text-[13.5px] leading-relaxed text-white/75">
          {product.description}
        </p>
        <div className="mt-4 space-y-2">
          {product.highlights.map((h) => (
            <div
              key={h}
              className="flex items-start gap-2.5 rounded-xl border border-white/10 bg-white/[0.05] px-3.5 py-2.5 text-[12.5px] text-white/90"
            >
              <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#38BDF8]" />
              <span>{h}</span>
            </div>
          ))}
        </div>
        <div className="mt-4 grid grid-cols-2 gap-2">
          {product.specs.slice(0, 4).map((s) => (
            <div
              key={s.label}
              className="rounded-xl border border-white/10 bg-white/[0.04] p-3"
            >
              <div className="font-mono text-[11px] uppercase text-white/48">
                {s.label}
              </div>
              <div className="mt-1 text-[12px] font-semibold text-white">
                {s.value}
              </div>
            </div>
          ))}
        </div>
      </AppleL2Modal>

      {/* Fullscreen Image Zoom Lightbox (Portaled to document.body) */}
      <ModalPortal>
        <AnimatePresence>
          {zoomOpen && (
            <div
              role="dialog"
              aria-modal="true"
              aria-label={`Фото ${product.name}`}
              className="fixed inset-0 z-[65] flex items-center justify-center p-4"
            >
              <motion.div
                variants={SHEET_BACKDROP}
                initial="hidden"
                animate="visible"
                exit="exit"
                onClick={() => setZoomOpen(false)}
                className="absolute inset-0 bg-[#0F1117]/88 backdrop-blur-md"
              />
              <motion.div
                initial={{ opacity: 0, scale: 0.94 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={SPRING_SNAPPY}
                className="ibig-studio-plinth relative z-10 w-full max-w-xl overflow-hidden rounded-[28px]"
              >
                <img
                  src={activeColor.image}
                  alt={product.name}
                  style={
                    activeColor.imageFilter
                      ? { filter: activeColor.imageFilter }
                      : undefined
                  }
                  className="aspect-square w-full object-contain"
                />
                <button
                  type="button"
                  onClick={() => setZoomOpen(false)}
                  aria-label="Закрыть просмотр"
                  className="absolute right-3.5 top-3.5 flex h-10 w-10 items-center justify-center rounded-full bg-[#0F1117] text-white"
                >
                  <X className="h-5 w-5" />
                </button>
              </motion.div>
            </div>
          )}
        </AnimatePresence>
      </ModalPortal>
    </motion.div>
  )
}
