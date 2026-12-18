import { useState } from 'react'
import { Link } from 'react-router-dom'
import { AnimatePresence, motion } from 'motion/react'
import { Check, Heart, Plus } from 'lucide-react'
import {
  calcFinboxMonthly,
  formatPrice,
  type Product,
} from '../data/catalog'
import { useStore } from '../context/StoreContext'
import { EASE_EDITORIAL, SPRING_BOUNCE, SPRING_SNAPPY } from '../lib/motion'

interface ProductCardProps {
  product: Product
  compact?: boolean
}

export function ProductCard({ product, compact = false }: ProductCardProps) {
  const { addToCart, favorites, toggleFavorite } = useStore()
  const [colorIdx, setColorIdx] = useState(0)
  const [justAdded, setJustAdded] = useState(false)

  const activeColor = product.colors[colorIdx] ?? product.colors[0]
  const isFav = favorites.includes(product.id)
  const monthlyFrom = calcFinboxMonthly(product.regularPrice, 12)
  const inStockCount = product.stock.filter((s) => s.inStock).length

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
      ? 'bg-ibig-gradient text-white shadow-[0_4px_12px_rgba(99,43,240,0.3)]'
      : product.badge?.tone === 'graphite'
        ? 'bg-[#0F1117] text-white'
        : product.badge?.tone === 'emerald'
          ? 'bg-[#16A34A] text-white'
          : 'bg-white/92 text-[#0F1117] shadow-xs backdrop-blur-xs'

  return (
    <motion.article
      layout
      whileHover={{ y: -4 }}
      whileTap={{ scale: 0.98 }}
      transition={SPRING_SNAPPY}
      className="group relative flex h-full flex-col overflow-hidden rounded-[26px] border border-[#0F1117]/[0.07] bg-white shadow-[0_3px_14px_rgba(15,17,23,0.035)] transition-shadow duration-300 hover:border-[#632BF0]/25 hover:shadow-[0_18px_38px_rgba(99,43,240,0.1)]"
    >
      <Link
        to={`/product/${product.slug}`}
        className="flex flex-1 flex-col focus:outline-none"
      >
        {/* Studio Image Plinth */}
        <div className="relative aspect-square w-full overflow-hidden bg-[#F2F1ED]">
          <AnimatePresence mode="wait" initial={false}>
            <motion.img
              key={activeColor.id}
              src={activeColor.image}
              alt={`${product.name} — ${activeColor.name}`}
              loading="lazy"
              decoding="async"
              style={
                activeColor.imageFilter
                  ? { filter: activeColor.imageFilter }
                  : undefined
              }
              initial={{ opacity: 0.35, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0.35, scale: 1.03 }}
              transition={{ duration: 0.3, ease: EASE_EDITORIAL }}
              className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.05]"
            />
          </AnimatePresence>

          {product.badge && (
            <span
              className={`absolute left-3 top-3 inline-flex items-center rounded-full px-2.5 py-1 text-[10px] font-semibold uppercase tracking-[0.08em] ${badgeClass}`}
            >
              {product.badge.text}
            </span>
          )}

          {/* Wishlist Button with Spring Pop */}
          <motion.button
            type="button"
            whileTap={{ scale: 0.78 }}
            transition={SPRING_BOUNCE}
            onClick={handleFav}
            aria-label={isFav ? 'Убрать из избранного' : 'В избранное'}
            className="absolute right-2.5 top-2.5 flex h-8 w-8 items-center justify-center rounded-full bg-white/88 text-[#0F1117] shadow-xs backdrop-blur-xs transition-colors hover:bg-white"
          >
            <Heart
              className={`h-4 w-4 transition-colors ${
                isFav ? 'fill-[#632BF0] text-[#632BF0]' : 'text-[#0F1117]/60'
              }`}
            />
          </motion.button>

          {/* Live Stock Badge */}
          <div className="absolute bottom-2.5 left-3 inline-flex items-center gap-1.5 rounded-full bg-white/90 px-2.5 py-1 text-[10px] font-medium text-[#0F1117]/85 backdrop-blur-xs">
            <span className="h-1.5 w-1.5 rounded-full bg-[#16A34A]" />
            <span>{inStockCount === 2 ? 'GALAXY · FORUM' : 'КТК GALAXY'}</span>
          </div>
        </div>

        {/* Product Details */}
        <div className={`flex flex-1 flex-col ${compact ? 'p-3.5' : 'p-4'}`}>
          {product.colors.length > 1 && (
            <div
              className="mb-2.5 flex items-center gap-1.5"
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
                      active ? 'scale-108' : 'opacity-80 hover:opacity-100'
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
              <span
                className={`ml-1 truncate text-[11px] text-[#64687A] ${
                  compact ? 'hidden sm:inline' : ''
                }`}
              >
                {activeColor.name}
              </span>
            </div>
          )}

          <span className="truncate font-mono text-[10px] uppercase tracking-[0.11em] text-[#64687A]">
            {product.brand} · {product.configs[0].label}
          </span>

          <h3 className="mt-1 font-display text-[13px] font-semibold leading-[1.28] tracking-[-0.02em] text-[#0F1117] sm:text-[15px]">
            {product.shortName}
          </h3>

          {!compact && (
            <p className="mt-1 line-clamp-2 text-[12px] leading-snug text-[#64687A]">
              {product.tagline}
            </p>
          )}

          <div className="mt-auto flex items-end justify-between gap-2 pt-3.5">
            <div className="min-w-0">
              {product.regularPrice > product.cashPrice && (
                <div className="flex items-center gap-1.5">
                  <span className="tabular-nums text-[11px] text-[#64687A] line-through">
                    {formatPrice(product.regularPrice)}
                  </span>
                  {product.discountPercent && (
                    <span className="font-mono text-[10px] font-bold text-[#632BF0]">
                      −{product.discountPercent}%
                    </span>
                  )}
                </div>
              )}
              <div className="tabular-nums text-[16px] font-bold tracking-[-0.02em] text-[#0F1117] sm:text-[18px]">
                {formatPrice(product.cashPrice)}
              </div>
              <div className="mt-0.5 font-mono text-[10px] text-[#64687A]">
                FINBOX от {new Intl.NumberFormat('ru-RU').format(monthlyFrom)} ₽/мес
              </div>
            </div>

            {/* 1-Tap Cart Button with Spring Ripple Burst */}
            <motion.button
              type="button"
              whileTap={{ scale: 0.84 }}
              transition={SPRING_BOUNCE}
              onClick={handleQuickAdd}
              aria-label={`Добавить ${product.shortName} в корзину`}
              className={`relative flex h-10 w-10 shrink-0 items-center justify-center rounded-full transition-colors ${
                justAdded
                  ? 'bg-[#16A34A] text-white shadow-[0_6px_16px_rgba(22,163,74,0.38)]'
                  : 'bg-[#0F1117] text-white hover:bg-[#632BF0]'
              }`}
            >
              <AnimatePresence>
                {justAdded && (
                  <motion.span
                    initial={{ scale: 0.9, opacity: 0.85 }}
                    animate={{ scale: 1.65, opacity: 0 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.55, ease: EASE_EDITORIAL }}
                    className="pointer-events-none absolute inset-0 rounded-full border-2 border-[#38BDF8]"
                  />
                )}
              </AnimatePresence>

              <AnimatePresence mode="wait" initial={false}>
                {justAdded ? (
                  <motion.span
                    key="check"
                    initial={{ scale: 0.3, opacity: 0, rotate: -40 }}
                    animate={{ scale: 1, opacity: 1, rotate: 0 }}
                    exit={{ scale: 0.4, opacity: 0 }}
                    transition={SPRING_BOUNCE}
                  >
                    <Check className="h-4.5 w-4.5" strokeWidth={2.7} />
                  </motion.span>
                ) : (
                  <motion.span
                    key="plus"
                    initial={{ scale: 0.5, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    exit={{ scale: 0.5, opacity: 0 }}
                    transition={SPRING_SNAPPY}
                  >
                    <Plus className="h-4.5 w-4.5" strokeWidth={2.4} />
                  </motion.span>
                )}
              </AnimatePresence>
            </motion.button>
          </div>
        </div>
      </Link>
    </motion.article>
  )
}
