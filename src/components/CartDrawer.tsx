import { useEffect } from 'react'
import { AnimatePresence, motion, useDragControls } from 'motion/react'
import { Link } from 'react-router-dom'
import {
  ArrowRight,
  Minus,
  Plus,
  ShoppingBag,
  Sparkles,
  Trash2,
  X,
} from 'lucide-react'
import { useStore } from '../context/StoreContext'
import { formatPrice } from '../data/catalog'
import { BOTTOM_SHEET, SHEET_BACKDROP, SPRING_SNAPPY } from '../lib/motion'
import { useScrollLock } from '../lib/useScrollLock'
import { ModalPortal } from './ModalPortal'
import { AnimatedPrice } from './AnimatedPrice'

export function CartDrawer() {
  const {
    cart,
    cartCount,
    cartCashSubtotal,
    cartRegularSubtotal,
    addonsTotal,
    tradeIn,
    isCartDrawerOpen,
    setCartDrawerOpen,
    updateQuantity,
    removeFromCart,
  } = useStore()

  const dragControls = useDragControls()

  useScrollLock(isCartDrawerOpen)

  useEffect(() => {
    if (!isCartDrawerOpen) return
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setCartDrawerOpen(false)
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [isCartDrawerOpen, setCartDrawerOpen])

  const tradeInDeduction = tradeIn
    ? Math.min(tradeIn.totalDiscount, Math.max(0, cartCashSubtotal - 5000))
    : 0
  const grandTotal = Math.max(0, cartCashSubtotal + addonsTotal - tradeInDeduction)
  const cashSavings = Math.max(0, cartRegularSubtotal - cartCashSubtotal)

  return (
    <ModalPortal>
      <AnimatePresence>
        {isCartDrawerOpen && (
        <div
          role="dialog"
          aria-modal="true"
          className="fixed inset-0 z-[65] flex items-end justify-end sm:items-stretch"
        >
          <motion.div
            variants={SHEET_BACKDROP}
            initial="hidden"
            animate="visible"
            exit="exit"
            onClick={() => setCartDrawerOpen(false)}
            className="absolute inset-0 touch-none bg-[#0F1117]/60 backdrop-blur-[5px]"
          />

          <motion.aside
            variants={BOTTOM_SHEET}
            initial="hidden"
            animate="visible"
            exit="exit"
            drag="y"
            dragControls={dragControls}
            dragListener={false}
            dragConstraints={{ top: 0, bottom: 0 }}
            dragElastic={{ top: 0, bottom: 0.35 }}
            onDragEnd={(_, info) => {
              if (info.offset.y > 120 || info.velocity.y > 550) {
                setCartDrawerOpen(false)
              }
            }}
            className="relative z-10 flex max-h-[88dvh] w-full flex-col rounded-t-[30px] bg-[#F4F6FB] shadow-2xl sm:max-h-dvh sm:max-w-[430px] sm:rounded-none sm:rounded-l-[30px]"
          >
            <div
              onPointerDown={(e) => dragControls.start(e)}
              aria-label="Потяните вниз, чтобы закрыть корзину"
              className="flex cursor-grab touch-none justify-center pb-2 pt-3 active:cursor-grabbing sm:hidden"
            >
              <span className="h-1 w-11 rounded-full bg-[#0F1117]/20" />
            </div>

            <div className="flex items-center justify-between border-b border-[#0F1117]/[0.08] px-5 py-4">
              <div className="flex items-center gap-2.5">
                <h2 className="font-display text-[17px] font-semibold tracking-[-0.02em] text-[#0F1117]">
                  Корзина
                </h2>
                <span className="bg-ibig-gradient inline-flex h-6 min-w-6 items-center justify-center rounded-full px-2 font-mono text-[11px] font-semibold text-white">
                  {cartCount}
                </span>
              </div>
              <button
                type="button"
                onClick={() => setCartDrawerOpen(false)}
                aria-label="Закрыть корзину"
                className="flex h-9 w-9 items-center justify-center rounded-full bg-white text-[#0F1117] shadow-xs transition-transform active:scale-90"
              >
                <X className="h-4.5 w-4.5" />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto overscroll-contain px-4 py-4">
              {cart.length === 0 ? (
                <div className="flex flex-col items-center justify-center py-14 text-center">
                  <div className="flex h-16 w-16 items-center justify-center rounded-full bg-white shadow-xs">
                    <ShoppingBag className="h-7 w-7 text-[#632BF0]/55" />
                  </div>
                  <p className="mt-4 font-display text-[16px] font-medium text-[#0F1117]">
                    Корзина пока пуста
                  </p>
                  <p className="mt-1.5 max-w-[260px] text-[13px] text-[#64687A]">
                    Выберите iPhone, MacBook, Dyson или консоль — зарезервируем за 15 минут.
                  </p>
                  <Link
                    to="/catalog"
                    onClick={() => setCartDrawerOpen(false)}
                    className="bg-ibig-gradient mt-5 inline-flex items-center gap-2 rounded-full px-5 py-3 text-[13px] font-semibold text-white shadow-md transition-transform active:scale-95"
                  >
                    Перейти в каталог
                    <ArrowRight className="h-4 w-4" />
                  </Link>
                </div>
              ) : (
                <div className="space-y-3">
                  <AnimatePresence initial={false}>
                    {cart.map((item) => (
                      <motion.div
                        key={item.key}
                        layout
                        initial={{ opacity: 0, y: 12 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, x: 40, transition: { duration: 0.2 } }}
                        transition={SPRING_SNAPPY}
                        className="flex gap-3 rounded-[22px] border border-[#0F1117]/[0.06] bg-white p-3"
                      >
                        <Link
                          to={`/product/${item.slug}`}
                          onClick={() => setCartDrawerOpen(false)}
                          className="h-20 w-20 shrink-0 overflow-hidden rounded-2xl bg-[#F2F1ED]"
                        >
                          <img
                            src={item.image}
                            alt={item.name}
                            style={
                              item.imageFilter
                                ? { filter: item.imageFilter }
                                : undefined
                            }
                            className="h-full w-full object-cover"
                          />
                        </Link>
                        <div className="flex min-w-0 flex-1 flex-col">
                          <div className="flex items-start justify-between gap-2">
                            <Link
                              to={`/product/${item.slug}`}
                              onClick={() => setCartDrawerOpen(false)}
                              className="truncate font-display text-[13px] font-semibold text-[#0F1117]"
                            >
                              {item.name}
                            </Link>
                            <button
                              type="button"
                              onClick={() => removeFromCart(item.key)}
                              aria-label="Удалить товар"
                              className="p-1 text-[#64687A] transition-colors hover:text-[#632BF0]"
                            >
                              <Trash2 className="h-3.5 w-3.5" />
                            </button>
                          </div>
                          <p className="mt-0.5 truncate text-[11px] text-[#64687A]">
                            {item.colorName} · {item.configLabel}
                            {item.simLabel ? ` · ${item.simLabel}` : ''}
                          </p>
                          {item.addonIds.length > 0 && (
                            <span className="mt-1 inline-flex w-fit items-center gap-1 rounded-full bg-[#632BF0]/10 px-2 py-0.5 text-[11px] font-semibold text-[#632BF0]">
                              + {item.addonIds.length} усл. настройки
                            </span>
                          )}
                          <div className="mt-auto flex items-center justify-between pt-2">
                            <span className="tabular-nums text-[14px] font-bold text-[#0F1117]">
                              {formatPrice(item.unitCashPrice * item.quantity)}
                            </span>
                            <div className="flex items-center gap-1 rounded-full bg-[#F4F6FB] p-1">
                              <button
                                type="button"
                                onClick={() => updateQuantity(item.key, -1)}
                                className="flex h-6 w-6 items-center justify-center rounded-full bg-white text-[#0F1117] shadow-2xs active:scale-90"
                              >
                                <Minus className="h-3 w-3" />
                              </button>
                              <span className="w-5 text-center font-mono text-[12px] font-semibold">
                                {item.quantity}
                              </span>
                              <button
                                type="button"
                                onClick={() => updateQuantity(item.key, 1)}
                                className="flex h-6 w-6 items-center justify-center rounded-full bg-white text-[#0F1117] shadow-2xs active:scale-90"
                              >
                                <Plus className="h-3 w-3" />
                              </button>
                            </div>
                          </div>
                        </div>
                      </motion.div>
                    ))}
                  </AnimatePresence>

                  {tradeIn && (
                    <div className="flex items-center justify-between rounded-2xl bg-[#0F1117] px-3.5 py-2.5 text-white">
                      <div className="flex items-center gap-2 text-[12px]">
                        <Sparkles className="h-4 w-4 text-[#38BDF8]" />
                        <span>Trade-in ({tradeIn.deviceLabel})</span>
                      </div>
                      <span className="font-mono text-[12px] font-semibold text-[#38BDF8]">
                        −{formatPrice(tradeInDeduction)}
                      </span>
                    </div>
                  )}
                </div>
              )}
            </div>

            {cart.length > 0 && (
              <div className="border-t border-[#0F1117]/[0.08] bg-white px-5 pt-4 pb-safe">
                {cashSavings > 0 && (
                  <div className="mb-2 flex items-center justify-between text-[12px]">
                    <span className="text-[#64687A]">Выгода за наличные</span>
                    <span className="font-mono font-semibold text-[#16A34A]">
                      −{formatPrice(cashSavings)}
                    </span>
                  </div>
                )}
                <div className="mb-3.5 flex items-baseline justify-between">
                  <span className="text-[13px] font-medium text-[#64687A]">
                    Итого за наличные
                  </span>
                  <AnimatedPrice
                    value={grandTotal}
                    className="font-display text-[20px] font-bold tracking-[-0.02em] text-[#0F1117]"
                  />
                </div>
                <Link
                  to="/cart"
                  onClick={() => setCartDrawerOpen(false)}
                  className="bg-ibig-gradient flex w-full items-center justify-center gap-2 rounded-full py-3.5 text-[14px] font-semibold text-white shadow-[0_10px_24px_rgba(99,43,240,0.34)] transition-transform active:scale-[0.98]"
                >
                  Оформить заказ
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </div>
            )}
          </motion.aside>
        </div>
      )}
    </AnimatePresence>
    </ModalPortal>
  )
}
