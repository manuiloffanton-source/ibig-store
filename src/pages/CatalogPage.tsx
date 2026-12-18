import { useEffect, useMemo, useState } from 'react'
import { useSearchParams } from 'react-router-dom'
import { AnimatePresence, motion } from 'motion/react'
import {
  ArrowDownUp,
  Check,
  Heart,
  Search,
  Send,
  SlidersHorizontal,
  X,
} from 'lucide-react'
import {
  BRAND_CONTACTS,
  CATEGORIES,
  PRODUCTS,
  type CategoryId,
} from '../data/catalog'
import { ProductCard } from '../components/ProductCard'
import { RevealSection } from '../components/RevealSection'
import { ModalPortal } from '../components/ModalPortal'
import { useScrollLock } from '../lib/useScrollLock'
import { useStore } from '../context/StoreContext'
import {
  BOTTOM_SHEET,
  PAGE_VARIANTS,
  SHEET_BACKDROP,
  SPRING_SNAPPY,
} from '../lib/motion'

type SortKey = 'featured' | 'price-asc' | 'price-desc' | 'discount'

const SORT_OPTIONS: { id: SortKey; label: string; desc: string }[] = [
  { id: 'featured', label: 'По популярности', desc: 'Флагманы и хиты iBig' },
  { id: 'price-asc', label: 'Сначала дешевле', desc: 'От минимальной цены' },
  { id: 'price-desc', label: 'Сначала дороже', desc: 'Топовые конфигурации' },
  { id: 'discount', label: 'Максимум выгоды', desc: 'Наибольшая скидка за наличные' },
]

export function CatalogPage() {
  const [searchParams, setSearchParams] = useSearchParams()
  const initialCat = (searchParams.get('category') as CategoryId) || 'all'
  const [category, setCategory] = useState<CategoryId>(
    CATEGORIES.some((c) => c.id === initialCat) ? initialCat : 'all'
  )
  const [query, setQuery] = useState('')
  const [sort, setSort] = useState<SortKey>('featured')
  const [onlyBothStores, setOnlyBothStores] = useState(false)
  const [onlyFavorites, setOnlyFavorites] = useState(false)
  const [sortSheetOpen, setSortSheetOpen] = useState(false)

  const { favorites } = useStore()

  useScrollLock(sortSheetOpen)

  useEffect(() => {
    if (!sortSheetOpen) return
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setSortSheetOpen(false)
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [sortSheetOpen])

  const handleCategoryChange = (next: CategoryId) => {
    setCategory(next)
    if (next === 'all') {
      searchParams.delete('category')
    } else {
      searchParams.set('category', next)
    }
    setSearchParams(searchParams, { replace: true })
  }

  const filtered = useMemo(() => {
    let list = [...PRODUCTS]

    if (category !== 'all') {
      list = list.filter((p) => p.category === category)
    }
    if (query.trim()) {
      const q = query.trim().toLowerCase()
      list = list.filter(
        (p) =>
          p.name.toLowerCase().includes(q) ||
          p.brand.toLowerCase().includes(q) ||
          p.tagline.toLowerCase().includes(q)
      )
    }
    if (onlyBothStores) {
      list = list.filter((p) => p.stock.every((s) => s.inStock))
    }
    if (onlyFavorites) {
      list = list.filter((p) => favorites.includes(p.id))
    }

    switch (sort) {
      case 'price-asc':
        list.sort((a, b) => a.cashPrice - b.cashPrice)
        break
      case 'price-desc':
        list.sort((a, b) => b.cashPrice - a.cashPrice)
        break
      case 'discount':
        list.sort((a, b) => (b.discountPercent ?? 0) - (a.discountPercent ?? 0))
        break
      default:
        break
    }

    return list
  }, [category, query, onlyBothStores, onlyFavorites, sort, favorites])

  const activeSortLabel =
    SORT_OPTIONS.find((s) => s.id === sort)?.label ?? 'Сортировка'

  return (
    <motion.div
      variants={PAGE_VARIANTS}
      initial="initial"
      animate="animate"
      exit="exit"
      className="mx-auto max-w-6xl px-3.5 pt-4 sm:px-6 sm:pt-7"
    >
      <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <span className="font-mono text-[11px] uppercase tracking-[0.14em] text-[#632BF0]">
            Демо-витрина · {PRODUCTS.length} флагманских позиций
          </span>
          <h1 className="mt-1 font-display text-[24px] font-semibold tracking-[-0.03em] text-[#0F1117] sm:text-[34px]">
            Каталог iBig
          </h1>
        </div>

        <div className="relative w-full sm:w-72">
          <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#632BF0]" />
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Поиск по каталогу..."
            className="w-full rounded-full border border-[#0F1117]/10 bg-white py-2.5 pl-10 pr-9 text-[13.5px] text-[#0F1117] placeholder:text-[#64687A]/80 focus:border-[#632BF0]/50 focus:outline-none"
          />
          {query && (
            <button
              type="button"
              onClick={() => setQuery('')}
              aria-label="Очистить поиск"
              className="absolute right-2.5 top-1/2 flex h-6 w-6 -translate-y-1/2 items-center justify-center rounded-full bg-[#F4F6FB] text-[#0F1117]"
            >
              <X className="h-3.5 w-3.5" />
            </button>
          )}
        </div>
      </div>

      {/* Category Pills */}
      <div className="mt-4 flex gap-2 overflow-x-auto pb-1 no-scrollbar">
        {CATEGORIES.map((cat) => {
          const active = category === cat.id
          return (
            <button
              key={cat.id}
              type="button"
              onClick={() => handleCategoryChange(cat.id)}
              className={`relative shrink-0 rounded-full px-4 py-2 text-[12.5px] font-medium transition-colors ${
                active
                  ? 'text-white'
                  : 'border border-[#0F1117]/[0.08] bg-white text-[#0F1117]/80 hover:border-[#632BF0]/35'
              }`}
            >
              {active && (
                <motion.span
                  layoutId="catalog-cat-pill"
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

      {/* Filter & Sort Controls */}
      <div className="mt-3 flex flex-wrap items-center justify-between gap-2">
        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={() => setSortSheetOpen(true)}
            className="inline-flex items-center gap-1.5 rounded-full border border-[#632BF0]/20 bg-white px-3.5 py-2 text-[12px] font-semibold text-[#0F1117] shadow-2xs transition-transform active:scale-95"
          >
            <ArrowDownUp className="h-3.5 w-3.5 text-[#632BF0]" />
            <span>{activeSortLabel}</span>
          </button>

          <button
            type="button"
            onClick={() => setOnlyBothStores((v) => !v)}
            className={`inline-flex items-center gap-1.5 rounded-full px-3.5 py-2 text-[12px] font-medium transition-all active:scale-95 ${
              onlyBothStores
                ? 'bg-[#0F1117] text-white'
                : 'border border-[#0F1117]/10 bg-white text-[#0F1117]/80'
            }`}
          >
            <span
              className={`h-1.5 w-1.5 rounded-full ${
                onlyBothStores ? 'bg-[#4ADE80]' : 'bg-[#16A34A]'
              }`}
            />
            В обоих филиалах
          </button>

          <button
            type="button"
            onClick={() => setOnlyFavorites((v) => !v)}
            className={`inline-flex items-center gap-1.5 rounded-full px-3.5 py-2 text-[12px] font-medium transition-all active:scale-95 ${
              onlyFavorites
                ? 'bg-ibig-gradient text-white shadow-sm'
                : 'border border-[#0F1117]/10 bg-white text-[#0F1117]/80'
            }`}
          >
            <Heart
              className={`h-3.5 w-3.5 ${
                onlyFavorites ? 'fill-white text-white' : 'text-[#632BF0]'
              }`}
            />
            Избранное
            {favorites.length > 0 && (
              <span className="font-mono text-[11px]">({favorites.length})</span>
            )}
          </button>
        </div>

        <span className="font-mono text-[11px] text-[#64687A]">
          Показано: {filtered.length}
        </span>
      </div>

      {/* Product Grid */}
      {filtered.length === 0 ? (
        <div className="mt-8 rounded-[28px] border border-[#0F1117]/[0.07] bg-white p-8 text-center">
          <SlidersHorizontal className="mx-auto h-8 w-8 text-[#632BF0]/60" />
          <h2 className="mt-3 font-display text-[17px] font-semibold">
            Нет товаров по выбранным фильтрам
          </h2>
          <p className="mt-1.5 text-[13px] text-[#64687A]">
            Сбросьте фильтры, чтобы снова увидеть всю демонстрационную подборку iBig Store.
          </p>
          <button
            type="button"
            onClick={() => {
              handleCategoryChange('all')
              setQuery('')
              setOnlyBothStores(false)
              setOnlyFavorites(false)
              setSort('featured')
            }}
            className="bg-ibig-gradient mt-4 rounded-full px-5 py-2.5 text-[13px] font-semibold text-white active:scale-95"
          >
            Сбросить фильтры
          </button>
        </div>
      ) : (
        <motion.div
          layout
          className="mt-5 grid grid-cols-2 gap-2.5 min-[375px]:gap-3 sm:gap-5 lg:grid-cols-3"
        >
          <AnimatePresence mode="popLayout">
            {filtered.map((product) => (
              <motion.div
                key={product.id}
                layout
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0 }}
                transition={SPRING_SNAPPY}
                className="h-full min-w-0"
              >
                <ProductCard product={product} />
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
      )}

      {/* Custom Order Banner */}
      <RevealSection className="mt-10">
        <div className="relative flex flex-col items-start justify-between gap-4 overflow-hidden rounded-[28px] bg-[#0F1117] p-5 text-white sm:flex-row sm:items-center sm:p-7">
          <div className="bg-obsidian-grid pointer-events-none absolute inset-0 opacity-65" />
          <div className="relative z-10">
            <span className="font-mono text-[11px] uppercase tracking-[0.13em] text-[#38BDF8]">
              Полный ассортимент · 793+ позиции в 2ГИС
            </span>
            <h3 className="mt-1.5 font-display text-[18px] font-semibold tracking-[-0.02em] sm:text-[21px]">
              Нужен редкий цвет, iPad, iMac или Vision Pro?
            </h3>
            <p className="mt-1 max-w-xl text-[13px] text-white/65">
              В демо-витрине показаны 6 ключевых хитов. Напишите нашему менеджеру в Telegram — зафиксируем актуальную цену и привезём нужную модель в Улан-Удэ за 1–3 дня.
            </p>
          </div>
          <a
            href={BRAND_CONTACTS.telegramUrl}
            target="_blank"
            rel="noreferrer"
            className="bg-ibig-gradient relative z-10 inline-flex shrink-0 items-center gap-2 rounded-full px-5 py-3 text-[13px] font-semibold text-white shadow-[0_8px_24px_rgba(99,43,240,0.4)] transition-transform active:scale-95"
          >
            <Send className="h-4 w-4" />
            Написать в @ibig_bot
          </a>
        </div>
      </RevealSection>

      {/* Mobile Sort Bottom Sheet (Portaled to document.body above BottomNav) */}
      <ModalPortal>
        <AnimatePresence>
          {sortSheetOpen && (
            <div
              role="dialog"
              aria-modal="true"
              aria-label="Сортировка витрины"
              className="fixed inset-0 z-[60] flex items-end justify-center sm:items-center sm:p-4"
            >
              <motion.div
                variants={SHEET_BACKDROP}
                initial="hidden"
                animate="visible"
                exit="exit"
                onClick={() => setSortSheetOpen(false)}
                className="absolute inset-0 touch-none bg-[#0F1117]/58 backdrop-blur-[5px]"
              />
              <motion.div
                variants={BOTTOM_SHEET}
                initial="hidden"
                animate="visible"
                exit="exit"
                drag="y"
                dragConstraints={{ top: 0, bottom: 0 }}
                dragElastic={{ top: 0, bottom: 0.4 }}
                onDragEnd={(_, info) => {
                  if (info.offset.y > 90) setSortSheetOpen(false)
                }}
                className="relative z-10 w-full max-w-md rounded-t-[28px] bg-[#F4F6FB] p-5 pb-[max(24px,env(safe-area-inset-bottom))] shadow-2xl sm:rounded-[28px] sm:pb-6"
              >
                <div className="mx-auto mb-3 h-1 w-10 rounded-full bg-[#0F1117]/15 sm:hidden" />
                <div className="flex items-center justify-between">
                  <h3 className="font-display text-[16px] font-semibold">
                    Сортировка витрины
                  </h3>
                  <button
                    type="button"
                    onClick={() => setSortSheetOpen(false)}
                    aria-label="Закрыть сортировку"
                    className="flex h-8 w-8 items-center justify-center rounded-full bg-white text-[#0F1117] shadow-2xs"
                  >
                    <X className="h-4 w-4" />
                  </button>
                </div>
                <div className="mt-4 space-y-2">
                  {SORT_OPTIONS.map((opt) => {
                    const active = sort === opt.id
                    return (
                      <button
                        key={opt.id}
                        type="button"
                        onClick={() => {
                          setSort(opt.id)
                          setSortSheetOpen(false)
                        }}
                        className={`flex w-full items-center justify-between rounded-2xl p-3.5 text-left transition-colors ${
                          active
                            ? 'bg-[#0F1117] text-white'
                            : 'bg-white text-[#0F1117] hover:bg-white/80'
                        }`}
                      >
                        <div>
                          <div className="text-[14px] font-semibold">
                            {opt.label}
                          </div>
                          <div
                            className={`text-[12px] ${
                              active ? 'text-white/68' : 'text-[#64687A]'
                            }`}
                          >
                            {opt.desc}
                          </div>
                        </div>
                        {active && (
                          <span className="bg-ibig-gradient flex h-6 w-6 shrink-0 items-center justify-center rounded-full text-white">
                            <Check className="h-3.5 w-3.5" />
                          </span>
                        )}
                      </button>
                    )
                  })}
                </div>
              </motion.div>
            </div>
          )}
        </AnimatePresence>
      </ModalPortal>
    </motion.div>
  )
}
