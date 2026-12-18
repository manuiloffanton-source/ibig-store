import { Link } from 'react-router-dom'
import { AnimatePresence, motion } from 'motion/react'
import { ArrowRight, Heart, ShoppingBag, Trash2 } from 'lucide-react'
import { useStore } from '../context/StoreContext'
import { PRODUCTS } from '../data/catalog'
import { ProductCard } from '../components/ProductCard'
import { AnimatedPrice } from '../components/AnimatedPrice'
import { PAGE_VARIANTS, SPRING_BOUNCE, SPRING_SNAPPY } from '../lib/motion'

export function FavoritesPage() {
  const { favorites, clearFavorites, quickAddProduct, setCartDrawerOpen } =
    useStore()

  const savedProducts = PRODUCTS.filter((p) => favorites.includes(p.id))
  const totalCash = savedProducts.reduce((sum, p) => sum + p.cashPrice, 0)

  const handleAddAllToCart = () => {
    for (const prod of savedProducts) {
      quickAddProduct(prod.id)
    }
    setCartDrawerOpen(true)
  }

  return (
    <motion.div
      variants={PAGE_VARIANTS}
      initial="initial"
      animate="animate"
      exit="exit"
      className="mx-auto max-w-6xl px-3.5 pt-4 sm:px-6 sm:pt-7"
    >
      <div className="flex flex-wrap items-end justify-between gap-3">
        <div>
          <span className="inline-flex items-center gap-1.5 font-mono text-[11px] uppercase tracking-[0.15em] text-[#632BF0]">
            <Heart className="h-3.5 w-3.5 fill-[#632BF0]" />
            Сохранённые устройства
          </span>
          <h1 className="mt-1 font-display text-[24px] font-semibold tracking-[-0.03em] text-[#0F1117] sm:text-[34px]">
            Избранное
          </h1>
        </div>

        {savedProducts.length > 0 && (
          <button
            type="button"
            onClick={clearFavorites}
            className="inline-flex items-center gap-1.5 rounded-full border border-[#0F1117]/10 bg-white px-3.5 py-2 text-[12px] font-medium text-[#64687A] transition-colors hover:border-[#632BF0]/30 hover:text-[#0F1117]"
          >
            <Trash2 className="h-3.5 w-3.5" />
            Очистить ({savedProducts.length})
          </button>
        )}
      </div>

      {savedProducts.length === 0 ? (
        <>
          <div className="mt-6 rounded-[30px] border border-[#0F1117]/[0.07] bg-white p-8 text-center sm:p-12">
            <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-[#632BF0]/10">
              <Heart className="h-7 w-7 text-[#632BF0]" />
            </div>
            <h2 className="mt-4 font-display text-[20px] font-semibold text-[#0F1117]">
              Список избранного пока пуст
            </h2>
            <p className="mx-auto mt-2 max-w-sm text-[13.5px] text-[#64687A]">
              Нажимайте на сердечко ♥ на любых карточках — все понравившиеся устройства соберутся здесь, чтобы удобно сравнить цены и оформить заказ.
            </p>
            <Link
              to="/catalog"
              className="bg-ibig-gradient mt-5 inline-flex items-center gap-2 rounded-full px-6 py-3.5 text-[13.5px] font-semibold text-white shadow-[0_8px_22px_rgba(99,43,240,0.34)] transition-transform active:scale-95"
            >
              Перейти в каталог
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          <section className="mt-10">
            <h2 className="font-display text-[19px] font-semibold text-[#0F1117]">
              Часто добавляют в избранное
            </h2>
            <div className="mt-4 grid grid-cols-2 gap-2.5 min-[375px]:gap-3 sm:gap-5 lg:grid-cols-3">
              {PRODUCTS.slice(0, 3).map((p) => (
                <ProductCard key={p.id} product={p} compact />
              ))}
            </div>
          </section>
        </>
      ) : (
        <>
          {/* Summary Action Bar */}
          <div className="mt-5 flex flex-col gap-3 rounded-[24px] bg-[#0B0D14] p-4 text-white shadow-lg sm:flex-row sm:items-center sm:justify-between sm:p-5">
            <div>
              <span className="font-mono text-[11px] uppercase tracking-[0.14em] text-[#7DD3FC]">
                Отложено товаров: {savedProducts.length} · за наличные
              </span>
              <AnimatedPrice
                value={totalCash}
                className="mt-0.5 block font-display text-[22px] font-bold text-white"
              />
            </div>

            <motion.button
              type="button"
              whileTap={{ scale: 0.95 }}
              transition={SPRING_BOUNCE}
              onClick={handleAddAllToCart}
              className="bg-ibig-gradient inline-flex items-center justify-center gap-2 rounded-full px-5 py-3 text-[13px] font-semibold text-white shadow-[0_8px_22px_rgba(99,43,240,0.4)]"
            >
              <ShoppingBag className="h-4 w-4" />
              Добавить всё в корзину
            </motion.button>
          </div>

          {/* Saved Products Grid */}
          <motion.div
            layout
            className="mt-5 grid grid-cols-2 gap-2.5 min-[375px]:gap-3 sm:gap-5 lg:grid-cols-3"
          >
            <AnimatePresence mode="popLayout">
              {savedProducts.map((product) => (
                <motion.div
                  key={product.id}
                  layout
                  initial={{ opacity: 0, scale: 0.94 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.88 }}
                  transition={SPRING_SNAPPY}
                >
                  <ProductCard product={product} compact />
                </motion.div>
              ))}
            </AnimatePresence>
          </motion.div>
        </>
      )}
    </motion.div>
  )
}
