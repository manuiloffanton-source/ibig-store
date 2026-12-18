import { useEffect, useMemo, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import { AnimatePresence, motion } from 'motion/react'
import { ArrowUpRight, Search, Sparkles, X } from 'lucide-react'
import { useStore } from '../context/StoreContext'
import { formatPrice, PRODUCTS } from '../data/catalog'
import { EASE_EDITORIAL, SHEET_BACKDROP } from '../lib/motion'
import { useScrollLock } from '../lib/useScrollLock'
import { ModalPortal } from './ModalPortal'

const QUICK_TAGS = ['iPhone 18', 'MacBook M5', 'Dyson', 'Watch Ultra', 'PS5', 'Steam Deck']

export function SearchSheet() {
  const { isSearchOpen, setSearchOpen } = useStore()
  const [query, setQuery] = useState('')
  const inputRef = useRef<HTMLInputElement>(null)

  useScrollLock(isSearchOpen)

  useEffect(() => {
    if (isSearchOpen) {
      const t = window.setTimeout(() => inputRef.current?.focus(), 80)
      return () => window.clearTimeout(t)
    } else {
      setQuery('')
    }
  }, [isSearchOpen])

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault()
        setSearchOpen(!isSearchOpen)
      }
      if (e.key === 'Escape' && isSearchOpen) {
        setSearchOpen(false)
      }
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [isSearchOpen, setSearchOpen])

  const results = useMemo(() => {
    const q = query.trim().toLowerCase()
    if (!q) return PRODUCTS
    return PRODUCTS.filter(
      (p) =>
        p.name.toLowerCase().includes(q) ||
        p.brand.toLowerCase().includes(q) ||
        p.tagline.toLowerCase().includes(q) ||
        p.categoryLabel.toLowerCase().includes(q)
    )
  }, [query])

  return (
    <ModalPortal>
      <AnimatePresence>
        {isSearchOpen && (
          <div
            role="dialog"
            aria-modal="true"
            aria-label="Поиск по каталогу"
            className="fixed inset-0 z-[60] flex items-start justify-center p-3 pt-4 sm:pt-14"
          >
          <motion.div
            variants={SHEET_BACKDROP}
            initial="hidden"
            animate="visible"
            exit="exit"
            onClick={() => setSearchOpen(false)}
            className="absolute inset-0 bg-[#0F1117]/58 backdrop-blur-[5px]"
          />

          <motion.div
            initial={{ opacity: 0, y: -18, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -14, scale: 0.97 }}
            transition={{ duration: 0.25, ease: EASE_EDITORIAL }}
            className="relative z-10 flex max-h-[82dvh] w-full max-w-[580px] flex-col overflow-hidden rounded-[28px] border border-[#632BF0]/20 bg-[#F4F6FB] shadow-2xl"
          >
            <div className="flex items-center gap-3 border-b border-[#0F1117]/[0.08] bg-white px-4 py-3.5">
              <Search className="h-5 w-5 shrink-0 text-[#632BF0]" />
              <input
                ref={inputRef}
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Найти iPhone, MacBook, Dyson, консоль..."
                className="w-full bg-transparent text-[15px] text-[#0F1117] placeholder:text-[#64687A]/80 focus:outline-none"
              />
              <button
                type="button"
                onClick={() => setSearchOpen(false)}
                aria-label="Закрыть поиск"
                className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[#F4F6FB] text-[#0F1117]"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="flex gap-1.5 overflow-x-auto px-4 py-3 no-scrollbar">
              {QUICK_TAGS.map((tag) => (
                <button
                  key={tag}
                  type="button"
                  onClick={() => setQuery(tag)}
                  className="shrink-0 rounded-full border border-[#632BF0]/16 bg-white px-3 py-1.5 text-[12px] font-medium text-[#0F1117] transition-colors hover:bg-[#632BF0] hover:text-white active:scale-95"
                >
                  {tag}
                </button>
              ))}
            </div>

            <div className="flex-1 overflow-y-auto px-4 pb-4">
              {results.length === 0 ? (
                <div className="rounded-2xl bg-white p-6 text-center">
                  <p className="font-display text-[14px] font-semibold">
                    Ничего не найдено по запросу «{query}»
                  </p>
                  <p className="mt-1 text-[12px] text-[#64687A]">
                    Напишите в Telegram @ibig_bot — привезём любую модель в Улан-Удэ за 1–3 дня.
                  </p>
                </div>
              ) : (
                <div className="space-y-2">
                  {results.map((product) => (
                    <Link
                      key={product.id}
                      to={`/product/${product.slug}`}
                      onClick={() => setSearchOpen(false)}
                      className="flex items-center gap-3 rounded-2xl bg-white p-2.5 transition-transform hover:scale-[1.01] active:scale-[0.985]"
                    >
                      <img
                        src={product.colors[0].image}
                        alt={product.name}
                        className="h-14 w-14 shrink-0 rounded-xl bg-[#F2F1ED] object-cover"
                      />
                      <div className="min-w-0 flex-1">
                        <div className="truncate font-display text-[13px] font-semibold text-[#0F1117]">
                          {product.name}
                        </div>
                        <div className="truncate text-[11px] text-[#64687A]">
                          {product.tagline}
                        </div>
                      </div>
                      <div className="shrink-0 text-right">
                        <div className="tabular-nums text-[13px] font-bold text-[#0F1117]">
                          {formatPrice(product.cashPrice)}
                        </div>
                        <span className="font-mono text-[11px] text-[#16A34A]">
                          в наличии
                        </span>
                      </div>
                    </Link>
                  ))}
                </div>
              )}

              <div className="mt-3 grid grid-cols-2 gap-2">
                <Link
                  to="/trade-in"
                  onClick={() => setSearchOpen(false)}
                  className="bg-ibig-gradient flex items-center justify-between rounded-2xl px-3.5 py-3 text-white shadow-sm"
                >
                  <span className="flex items-center gap-2 whitespace-nowrap text-[12px] font-semibold">
                    <Sparkles className="h-3.5 w-3.5 shrink-0" />
                    Trade-in
                  </span>
                  <ArrowUpRight className="h-4 w-4 opacity-80" />
                </Link>
                <Link
                  to="/credit"
                  onClick={() => setSearchOpen(false)}
                  className="flex items-center justify-between rounded-2xl border border-[#0F1117]/10 bg-white px-3.5 py-3 text-[#0F1117]"
                >
                  <span className="text-[12px] font-semibold">
                    Кредит FINBOX
                  </span>
                  <ArrowUpRight className="h-4 w-4 opacity-50" />
                </Link>
              </div>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
    </ModalPortal>
  )
}
