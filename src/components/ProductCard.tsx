import { useState } from 'react'
import { Link } from 'react-router-dom'
import { AnimatePresence, motion } from 'motion/react'
import { Check, Heart, Plus } from 'lucide-react'
import { formatPrice, type Product } from '../data/catalog'
import { useStore } from '../context/StoreContext'
import { APPLE_EASE, EASE_EDITORIAL, SPRING_BOUNCE, SPRING_SNAPPY } from '../lib/motion'

interface ProductCardProps {
  product: Product
  compact?: boolean
}

const CARD_STUDIO_GRADIENTS: Record<string, [string, string]> = {
  'iphone-18-pro-max': ['#EFEEE9', '#EEEFE9'],
  'macbook-pro-14-m5': ['#ECEBE7', '#EDEDE9'],
  'dyson-airstrait-ht01': ['#DAD2C8', '#EFECE5'],
  'apple-watch-ultra-4': ['#EFEEE9', '#EEEEE9'],
  'ps5-slim': ['#D4D0C8', '#ECEDE7'],
  'steam-deck-oled': ['#D6D6D1', '#EBEBE7'],
}

export function ProductCard({ product }: ProductCardProps) {
  const { addToCart, favorites, toggleFavorite } = useStore()
  const [colorIdx, setColorIdx] = useState(0)
  const [justAdded, setJustAdded] = useState(false)

  const activeColor = product.colors[colorIdx] ?? product.colors[0]
  const isFav = favorites.includes(product.id)
  const [studioTop, studioBot] = CARD_STUDIO_GRADIENTS[product.id] ?? ['#EFEEE9', '#EEEEE9']

  const handleQuickAdd = (e: React.MouseEvent) => {
    e.preventDefault()
    e.stopPropagation()

    const defaultConfig = product.configs[0]
    const defaultSim = product.simOptions?.[0]
    addToCart({
      productId: product.id,
      slug: product.slug,
      name: product.shortName,
      image: activeColor.image,
      imageFilter: activeColor.imageFilter,
      colorName: activeColor.name,
      configLabel: defaultConfig.label,
      simLabel: defaultSim?.label,
      unitCashPrice:
        product.cashPrice + defaultConfig.cashDelta + (defaultSim?.cashDelta ?? 0),
      unitRegularPrice:
        product.regularPrice +
        defaultConfig.regularDelta +
        (defaultSim?.regularDelta ?? 0),
      addonIds: [],
    })

    setJustAdded(true)
    window.setTimeout(() => setJustAdded(false), 1500)
  }

  const handleFav = (e: React.MouseEvent) => {
    e.preventDefault()
    e.stopPropagation()
    toggleFavorite(product.id)
  }

  const badgeClass =
    product.badge?.tone === 'violet'
      ? 'bg-ibig-gradient text-white shadow-[0_4px_12px_rgba(99,43,240,0.28)]'
      : product.badge?.tone === 'graphite'
        ? 'bg-[#0F1117]/90 text-white backdrop-blur-xs'
        : product.badge?.tone === 'emerald'
          ? 'bg-[#16A34A] text-white'
          : 'bg-white/90 text-[#0F1117] shadow-2xs backdrop-blur-xs'

  return (
    <motion.article
      layout
      whileHover={{ y: -3 }}
      whileTap={{ scale: 0.985 }}
      transition={SPRING_SNAPPY}
      className="group relative flex h-full flex-col overflow-hidden rounded-[22px] border border-[#0F1117]/[0.07] bg-white shadow-[0_4px_18px_rgba(15,17,23,0.04)] transition-shadow duration-300 hover:border-[#632BF0]/24 hover:shadow-[0_18px_36px_rgba(99,43,240,0.09)] sm:rounded-[26px]"
    >
      <Link
        to={`/product/${product.slug}`}
        className="flex flex-1 flex-col focus:outline-none"
      >
        {/* Expansive Seamless Studio Image Plinth (Clean, Uncropped, Zero Bottom Clutter) */}
        <div
          className="relative aspect-[4/4.35] w-full overflow-hidden"
          style={{
            backgroundImage: `linear-gradient(180deg, ${studioTop} 0%, ${studioBot} 100%)`,
          }}
        >
          {/* Subtle overhead gallery track-light sheen */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 z-10"
            style={{
              background:
                'radial-gradient(ellipse 84% 52% at 50% 0%, rgba(255,255,255,0.52) 0%, transparent 66%)',
            }}
          />

          {/* Continuous Cross-Dissolve Color Image Layer (no blank flash, zero rectangle edge!) */}
          <AnimatePresence initial={false}>
            <motion.div
              key={activeColor.id}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.34, ease: APPLE_EASE }}
              className="absolute inset-0 flex items-center justify-center px-1 pb-1 pt-5 sm:px-2 sm:pt-6"
            >
              <img
                src={activeColor.image}
                alt={`${product.name} — ${activeColor.name}`}
                loading="lazy"
                decoding="async"
                style={
                  activeColor.imageFilter
                    ? { filter: activeColor.imageFilter }
                    : undefined
                }
                className="ibig-stage-feather aspect-square h-full max-w-full object-contain transition-transform duration-500 ease-out group-hover:scale-[1.035]"
              />
            </motion.div>
          </AnimatePresence>

          {/* Compact Top-Left Editorial Badge */}
          {product.badge && (
            <span
              className={`absolute left-2.5 top-2.5 z-20 inline-flex items-center rounded-full px-2 py-0.5 text-[11px] font-semibold leading-tight sm:left-3 sm:top-3 sm:px-2.5 sm:py-1 ${badgeClass}`}
            >
              {product.badge.text}
            </span>
          )}

          {/* Tactile Wishlist Button */}
          <motion.button
            type="button"
            whileTap={{ scale: 0.8 }}
            transition={SPRING_BOUNCE}
            onClick={handleFav}
            aria-label={isFav ? 'Убрать из избранного' : 'В избранное'}
            className="absolute right-2 top-2 z-20 flex h-8 w-8 items-center justify-center rounded-full bg-white/86 text-[#0F1117] shadow-2xs backdrop-blur-sm transition-colors hover:bg-white sm:right-2.5 sm:top-2.5"
          >
            <Heart
              className={`h-4 w-4 transition-colors ${
                isFav ? 'fill-[#632BF0] text-[#632BF0]' : 'text-[#0F1117]/60'
              }`}
            />
          </motion.button>
        </div>

        {/* Minimalist Storefront Info Block — Equal Height Guaranteed Across Every Row */}
        <div className="flex flex-1 flex-col p-2.5 min-[375px]:p-3.5 sm:p-4">
          {/* Uniform Color Swatch Row (always reserved so every row aligns cleanly) */}
          <div
            className="mb-2 flex h-5 items-center gap-1.5"
            onClick={(e) => e.preventDefault()}
          >
            {product.colors.map((color, idx) => {
              const active = idx === colorIdx
              return (
                <button
                  key={color.id}
                  type="button"
                  onClick={(e) => {
                    e.preventDefault()
                    e.stopPropagation()
                    setColorIdx(idx)
                  }}
                  title={color.name}
                  aria-label={`Цвет ${color.name}`}
                  className={`relative flex h-5 w-5 items-center justify-center rounded-full transition-transform ${
                    active ? 'scale-105' : 'opacity-78 hover:opacity-100'
                  }`}
                >
                  <span
                    className="h-3.5 w-3.5 rounded-full border border-black/15 shadow-inner"
                    style={{ backgroundColor: color.hex }}
                  />
                  {active && (
                    <motion.span
                      layoutId={`swatch-ring-${product.id}`}
                      transition={SPRING_SNAPPY}
                      className="absolute inset-0 rounded-full border-[1.75px] border-[#632BF0]"
                    />
                  )}
                </button>
              )
            })}
            <span className="ml-1 hidden truncate text-[11.5px] text-[#64687A] sm:inline">
              {activeColor.name}
            </span>
          </div>

          {/* Balanced Unclipped Title (identical 2-line height rhythm) */}
          <h3 className="min-h-[2.55em] font-display text-[12.5px] font-semibold leading-[1.26] tracking-[-0.025em] text-[#0F1117] [text-wrap:balance] min-[375px]:text-[13.5px] sm:text-[15px]">
            {product.shortName}
          </h3>

          {/* Single Quiet Configuration & Availability Cue */}
          <div className="mt-1 flex items-center gap-1.5 text-[11.5px] text-[#64687A]">
            <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-[#16A34A]" />
            <span className="truncate">{product.configs[0].label}</span>
          </div>

          {/* Expressive Price + 1-Tap Quick-Add (flawless from 320px to 430px!) */}
          <div className="mt-auto pt-3">
            {/* Full-width discount strip above price+button so 320px never wraps ₽ */}
            <div className="flex min-h-[16px] items-center gap-1.5">
              {product.regularPrice > product.cashPrice && (
                <>
                  <span className="tabular-nums whitespace-nowrap text-[11px] text-[#64687A] line-through">
                    {formatPrice(product.regularPrice)}
                  </span>
                  {product.discountPercent && (
                    <span className="whitespace-nowrap font-mono text-[11px] font-bold text-[#632BF0]">
                      −{product.discountPercent}%
                    </span>
                  )}
                </>
              )}
            </div>

            <div className="mt-0.5 flex items-center justify-between gap-1.5">
              <div className="min-w-0 tabular-nums whitespace-nowrap font-sans text-[15.5px] font-bold tracking-[-0.03em] text-[#0F1117] min-[375px]:text-[17px] sm:text-[19px]">
                {formatPrice(product.cashPrice)}
              </div>

              {/* 1-Tap Cart Button with Crisp White Checkmark & Spring Ripple Burst */}
              <motion.button
                type="button"
                whileTap={{ scale: 0.84 }}
                transition={SPRING_BOUNCE}
                onClick={handleQuickAdd}
                aria-label={`Добавить ${product.shortName} в корзину`}
                className={`relative flex h-8 w-8 shrink-0 items-center justify-center rounded-full text-white transition-colors min-[360px]:h-9 min-[360px]:w-9 min-[390px]:h-10 min-[390px]:w-10 ${
                  justAdded
                    ? 'bg-[#16A34A] shadow-[0_6px_16px_rgba(22,163,74,0.36)]'
                    : 'bg-[#0F1117] hover:bg-[#632BF0]'
                }`}
              >
                <AnimatePresence>
                  {justAdded && (
                    <motion.span
                      initial={{ scale: 0.9, opacity: 0.85 }}
                      animate={{ scale: 1.6, opacity: 0 }}
                      exit={{ opacity: 0 }}
                      transition={{ duration: 0.52, ease: EASE_EDITORIAL }}
                      className="pointer-events-none absolute inset-0 rounded-full border-2 border-[#38BDF8]"
                    />
                  )}
                </AnimatePresence>

                {justAdded ? (
                  <motion.span
                    key="check"
                    initial={{ scale: 0.5, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    transition={SPRING_BOUNCE}
                    className="flex items-center justify-center text-white"
                  >
                    <Check className="h-4 w-4 text-white" strokeWidth={3} />
                  </motion.span>
                ) : (
                  <motion.span
                    key="plus"
                    initial={{ scale: 0.7, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    transition={SPRING_SNAPPY}
                    className="flex items-center justify-center text-white"
                  >
                    <Plus className="h-4 w-4 text-white" strokeWidth={2.5} />
                  </motion.span>
                )}
              </motion.button>
            </div>
          </div>
        </div>
      </Link>
    </motion.article>
  )
}
