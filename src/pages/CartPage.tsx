import { useState } from 'react'
import { Link } from 'react-router-dom'
import { AnimatePresence, motion } from 'motion/react'
import {
  ArrowLeftRight,
  ArrowRight,
  Banknote,
  Check,
  CheckCircle2,
  Clock,
  MapPin,
  Minus,
  Navigation,
  Plus,
  Send,
  ShieldCheck,
  ShoppingBag,
  Sparkles,
  Trash2,
  X,
} from 'lucide-react'
import { useStore } from '../context/StoreContext'
import {
  ADDON_SERVICES,
  BRAND_CONTACTS,
  formatPrice,
  PRODUCTS,
  STORES,
} from '../data/catalog'
import { AnimatedPrice } from '../components/AnimatedPrice'
import { ProductCard } from '../components/ProductCard'
import { PAGE_VARIANTS, SPRING_BOUNCE, SPRING_SNAPPY } from '../lib/motion'

type PickupStoreId = 'galaxy' | 'forum'

export function CartPage() {
  const {
    cart,
    cartCashSubtotal,
    cartRegularSubtotal,
    addonsTotal,
    tradeIn,
    applyTradeIn,
    useUdsBonus,
    setUseUdsBonus,
    updateQuantity,
    removeFromCart,
    toggleAddonInCart,
    clearCart,
  } = useStore()

  const [pickupStoreId, setPickupStoreId] = useState<PickupStoreId>('galaxy')
  const [name, setName] = useState('')
  const [phone, setPhone] = useState('+7 ')
  const [contactVia, setContactVia] = useState<'telegram' | 'call'>('telegram')
  const [orderDone, setOrderDone] = useState<{
    orderNumber: string
    total: number
    storeId: PickupStoreId
    customerName: string
    itemsCount: number
  } | null>(null)

  const selectedStore =
    STORES.find((s) => s.id === pickupStoreId) ?? STORES[0]

  const tradeInDeduction = tradeIn
    ? Math.min(tradeIn.totalDiscount, Math.max(0, cartCashSubtotal - 5000))
    : 0
  const udsDiscount = useUdsBonus
    ? Math.min(2000, Math.round(cartCashSubtotal * 0.3))
    : 0

  const grandTotal = Math.max(
    0,
    cartCashSubtotal + addonsTotal - tradeInDeduction - udsDiscount
  )
  const cashSavings = Math.max(0, cartRegularSubtotal - cartCashSubtotal)

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (cart.length === 0) return

    const orderNumber = `IBG-${Math.floor(1000 + Math.random() * 9000)}`
    const totalQty = cart.reduce((acc, item) => acc + item.quantity, 0)

    setOrderDone({
      orderNumber,
      total: grandTotal,
      storeId: pickupStoreId,
      customerName: name.trim() || 'Покупатель iBig',
      itemsCount: totalQty,
    })
    clearCart()
  }

  // Redesigned Apple Wallet-Style In-Store Pickup Reserve Pass
  if (orderDone) {
    const pickupStore =
      STORES.find((s) => s.id === orderDone.storeId) ?? STORES[0]

    return (
      <motion.div
        variants={PAGE_VARIANTS}
        initial="initial"
        animate="animate"
        exit="exit"
        className="mx-auto max-w-xl px-4 pt-6 sm:pt-12"
      >
        <div className="relative overflow-hidden rounded-[32px] bg-[#0B0D14] p-6 text-white shadow-[0_26px_70px_rgba(11,13,20,0.3)] sm:p-8">
          <div
            className="animate-aura-slow pointer-events-none absolute -top-16 left-1/2 h-48 w-64 -translate-x-1/2 rounded-full blur-3xl"
            style={{
              background:
                'radial-gradient(circle, rgba(56,189,248,0.45), rgba(99,43,240,0.28) 65%, transparent)',
            }}
          />
          <div className="bg-obsidian-grid pointer-events-none absolute inset-0 opacity-65" />

          <div className="relative z-10">
            <div className="text-center">
              <motion.div
                initial={{ scale: 0.35, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                transition={SPRING_BOUNCE}
                className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-[#16A34A] text-white shadow-[0_10px_28px_rgba(22,163,74,0.45)]"
              >
                <CheckCircle2 className="h-8 w-8" />
              </motion.div>

              <span className="mt-4 inline-block rounded-full border border-[#38BDF8]/30 bg-[#38BDF8]/12 px-3 py-1 font-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-[#7DD3FC]">
                Талон на самовывоз · #{orderDone.orderNumber}
              </span>
              <h1 className="mt-3 font-display text-[23px] font-semibold tracking-[-0.02em] sm:text-[26px]">
                Резерв оформлен, {orderDone.customerName}!
              </h1>
              <p className="mt-2 text-[13px] leading-relaxed text-white/68">
                Менеджер проверит наличие и подтвердит готовность выдачи в течение 5 минут. Оплачиваете только после проверки запечатанного устройства в магазине.
              </p>
            </div>

            {/* Pickup Store Highlight Card */}
            <div className="mt-6 rounded-2xl border border-white/12 bg-white/[0.06] p-4">
              <div className="flex items-start gap-3">
                <span className="bg-ibig-gradient flex h-10 w-10 shrink-0 items-center justify-center rounded-xl text-white">
                  <MapPin className="h-5 w-5" />
                </span>
                <div className="min-w-0">
                  <div className="font-mono text-[10px] uppercase tracking-[0.14em] text-[#7DD3FC]">
                    Самовывоз из магазина
                  </div>
                  <div className="mt-0.5 font-display text-[15px] font-semibold text-white">
                    {pickupStore.mall}
                  </div>
                  <div className="text-[12.5px] text-white/75">
                    {pickupStore.address}, {pickupStore.floor}
                  </div>
                  <div className="mt-1 flex items-center gap-1.5 font-mono text-[11px] text-[#4ADE80]">
                    <Clock className="h-3.5 w-3.5" />
                    {pickupStore.hours}
                  </div>
                </div>
              </div>
            </div>

            {/* Ticket Details */}
            <div className="mt-3 space-y-2.5 rounded-2xl border border-white/10 bg-white/[0.04] p-4 text-[13px]">
              <div className="flex justify-between gap-2">
                <span className="text-white/55">Номер резерва</span>
                <span className="font-mono font-semibold text-white">
                  #{orderDone.orderNumber}
                </span>
              </div>
              <div className="flex justify-between gap-2">
                <span className="text-white/55">Оплата</span>
                <span className="text-right font-semibold text-white">
                  Наличными в магазине
                </span>
              </div>
              <div className="flex justify-between gap-2">
                <span className="text-white/55">Срок резерва</span>
                <span className="font-mono text-[12px] text-[#4ADE80]">
                  24 часа · без предоплаты
                </span>
              </div>
              <div className="flex items-baseline justify-between gap-2 border-t border-white/10 pt-3">
                <span className="text-white/65">К оплате наличными</span>
                <span className="shrink-0 whitespace-nowrap font-display text-[18px] font-bold text-[#38BDF8] sm:text-[19px]">
                  {formatPrice(orderDone.total)}
                </span>
              </div>
            </div>

            {/* Actions */}
            <div className="mt-6 space-y-2.5">
              <a
                href={pickupStore.twogisUrl}
                target="_blank"
                rel="noreferrer"
                className="bg-ibig-gradient flex w-full items-center justify-center gap-2 rounded-full py-3.5 text-[13.5px] font-semibold text-white shadow-[0_8px_24px_rgba(99,43,240,0.42)]"
              >
                <Navigation className="h-4 w-4" />
                Построить маршрут в 2ГИС
              </a>

              <div className="grid grid-cols-2 gap-2.5">
                <a
                  href={BRAND_CONTACTS.telegramUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="flex items-center justify-center gap-1.5 rounded-full border border-white/15 bg-white/8 py-3 text-[12.5px] font-semibold text-white"
                >
                  <Send className="h-3.5 w-3.5 text-[#38BDF8]" />
                  @ibig_bot
                </a>
                <Link
                  to="/"
                  className="flex items-center justify-center rounded-full bg-white py-3 text-[12.5px] font-semibold text-[#0F1117]"
                >
                  На витрину
                </Link>
              </div>
            </div>
          </div>
        </div>
      </motion.div>
    )
  }

  // Empty Cart State
  if (cart.length === 0) {
    return (
      <motion.div
        variants={PAGE_VARIANTS}
        initial="initial"
        animate="animate"
        exit="exit"
        className="mx-auto max-w-6xl px-3.5 pt-6 sm:px-6"
      >
        <div className="rounded-[30px] border border-[#0F1117]/[0.07] bg-white p-8 text-center sm:p-12">
          <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-[#F4F6FB]">
            <ShoppingBag className="h-7 w-7 text-[#632BF0]/55" />
          </div>
          <h1 className="mt-4 font-display text-[22px] font-semibold text-[#0F1117]">
            Ваша корзина пуста
          </h1>
          <p className="mx-auto mt-2 max-w-sm text-[13.5px] text-[#64687A]">
            Добавьте любой товар в 1 касание — зарезервируем его в КТК GALAXY или ТРЦ FORUM с оплатой наличными при проверке.
          </p>
          <Link
            to="/catalog"
            className="bg-ibig-gradient mt-5 inline-flex items-center gap-2 rounded-full px-6 py-3.5 text-[13.5px] font-semibold text-white shadow-[0_8px_22px_rgba(99,43,240,0.34)] transition-transform active:scale-95"
          >
            Открыть каталог
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>

        <section className="mt-10">
          <h2 className="font-display text-[19px] font-semibold text-[#0F1117]">
            Популярно сегодня в iBig
          </h2>
          <div className="mt-4 grid grid-cols-2 gap-3 sm:gap-5 lg:grid-cols-3">
            {PRODUCTS.slice(0, 3).map((p) => (
              <ProductCard key={p.id} product={p} compact />
            ))}
          </div>
        </section>
      </motion.div>
    )
  }

  return (
    <motion.div
      variants={PAGE_VARIANTS}
      initial="initial"
      animate="animate"
      exit="exit"
      className="mx-auto max-w-6xl px-3.5 pt-4 sm:px-6 sm:pt-7"
    >
      <div className="flex items-end justify-between">
        <div>
          <span className="font-mono text-[10.5px] uppercase tracking-[0.15em] text-[#632BF0]">
            Бесплатный резерв на 24 часа
          </span>
          <h1 className="mt-1 font-display text-[24px] font-semibold tracking-[-0.03em] text-[#0F1117] sm:text-[32px]">
            Корзина
          </h1>
        </div>
        <button
          type="button"
          onClick={clearCart}
          className="text-[12px] font-medium text-[#64687A] hover:text-[#632BF0]"
        >
          Очистить
        </button>
      </div>

      <form
        onSubmit={handleSubmit}
        className="mt-5 grid gap-6 lg:grid-cols-12 lg:items-start"
      >
        {/* LEFT */}
        <div className="min-w-0 space-y-5 lg:col-span-7">
          <div className="space-y-3">
            <AnimatePresence initial={false}>
              {cart.map((item) => (
                <motion.div
                  key={item.key}
                  layout
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, x: 40 }}
                  transition={SPRING_SNAPPY}
                  className="rounded-[24px] border border-[#0F1117]/[0.07] bg-white p-3.5 sm:p-4"
                >
                  <div className="flex gap-3.5">
                    <Link
                      to={`/product/${item.slug}`}
                      className="h-22 w-22 shrink-0 overflow-hidden rounded-2xl bg-[#F2F1ED]"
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
                          className="font-display text-[14px] font-semibold text-[#0F1117]"
                        >
                          {item.name}
                        </Link>
                        <button
                          type="button"
                          onClick={() => removeFromCart(item.key)}
                          aria-label="Удалить товар"
                          className="p-1 text-[#64687A] hover:text-[#632BF0]"
                        >
                          <Trash2 className="h-4 w-4" />
                        </button>
                      </div>
                      <p className="mt-0.5 text-[12px] text-[#64687A]">
                        {item.colorName} · {item.configLabel}
                        {item.simLabel ? ` · ${item.simLabel}` : ''}
                      </p>

                      <div className="mt-auto flex items-center justify-between pt-3">
                        <span className="tabular-nums font-display text-[16px] font-bold text-[#0F1117]">
                          {formatPrice(item.unitCashPrice * item.quantity)}
                        </span>

                        <div className="flex items-center gap-1 rounded-full bg-[#F4F6FB] p-1">
                          <button
                            type="button"
                            onClick={() => updateQuantity(item.key, -1)}
                            className="flex h-7 w-7 items-center justify-center rounded-full bg-white text-[#0F1117] shadow-2xs active:scale-90"
                          >
                            <Minus className="h-3.5 w-3.5" />
                          </button>
                          <span className="w-6 text-center font-mono text-[13px] font-semibold">
                            {item.quantity}
                          </span>
                          <button
                            type="button"
                            onClick={() => updateQuantity(item.key, 1)}
                            className="flex h-7 w-7 items-center justify-center rounded-full bg-white text-[#0F1117] shadow-2xs active:scale-90"
                          >
                            <Plus className="h-3.5 w-3.5" />
                          </button>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Quick Setup Add-ons */}
                  <div className="mt-3 flex flex-wrap gap-1.5 border-t border-[#0F1117]/[0.06] pt-3">
                    {ADDON_SERVICES.slice(0, 3).map((addon) => {
                      const active = item.addonIds.includes(addon.id)
                      return (
                        <button
                          key={addon.id}
                          type="button"
                          onClick={() => toggleAddonInCart(item.key, addon.id)}
                          className={`inline-flex items-center gap-1 rounded-full px-2.5 py-1 text-[11px] font-medium transition-colors ${
                            active
                              ? 'bg-[#0F1117] text-white'
                              : 'bg-[#F4F6FB] text-[#0F1117]/75 hover:bg-[#E7EBF5]'
                          }`}
                        >
                          {active ? (
                            <Check className="h-3 w-3 text-[#38BDF8]" />
                          ) : (
                            <Plus className="h-3 w-3" />
                          )}
                          <span>
                            {addon.tag}: {formatPrice(addon.price)}
                          </span>
                        </button>
                      )
                    })}
                  </div>
                </motion.div>
              ))}
            </AnimatePresence>
          </div>

          {/* Strictly In-Store Pickup (No Delivery!) */}
          <section className="rounded-[26px] border border-[#0F1117]/[0.07] bg-white p-4 sm:p-5">
            <h2 className="flex items-center gap-2 font-display text-[15px] font-semibold text-[#0F1117]">
              <MapPin className="h-4 w-4 text-[#632BF0]" />
              Выберите магазин для самовывоза
            </h2>
            <div className="mt-3 grid grid-cols-2 gap-2.5">
              {STORES.map((store) => {
                const active = pickupStoreId === store.id
                return (
                  <button
                    key={store.id}
                    type="button"
                    onClick={() => setPickupStoreId(store.id)}
                    className={`rounded-2xl border p-3.5 text-left transition-all active:scale-97 ${
                      active
                        ? 'border-[#632BF0] bg-[#0F1117] text-white shadow-sm'
                        : 'border-[#0F1117]/10 bg-[#F4F6FB]/80 text-[#0F1117]'
                    }`}
                  >
                    <div className="flex items-center justify-between gap-1">
                      <span className="font-display text-[13px] font-semibold">
                        {store.mall}
                      </span>
                      <span
                        className={`shrink-0 font-mono text-[10px] ${
                          active ? 'text-[#4ADE80]' : 'text-[#16A34A]'
                        }`}
                      >
                        ★ {store.rating2gis}
                      </span>
                    </div>
                    <div
                      className={`mt-1 text-[11px] leading-snug ${
                        active ? 'text-white/70' : 'text-[#64687A]'
                      }`}
                    >
                      {store.address.replace('г. Улан-Удэ, ', '')} · {store.floor}
                    </div>
                    <div
                      className={`mt-1.5 font-mono text-[10px] ${
                        active ? 'text-[#38BDF8]' : 'text-[#632BF0]'
                      }`}
                    >
                      {store.hours.replace('Ежедневно ', '')}
                    </div>
                  </button>
                )
              })}
            </div>
          </section>

          {/* Cash-Only In-Store Payment Clarity */}
          <section className="rounded-[26px] border border-[#0F1117]/[0.07] bg-white p-4 sm:p-5">
            <div className="flex items-start gap-3">
              <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-2xl bg-[#16A34A]/12 text-[#16A34A]">
                <Banknote className="h-5 w-5" />
              </span>
              <div>
                <h2 className="font-display text-[15px] font-semibold text-[#0F1117]">
                  Оплата наличными в магазине
                </h2>
                <p className="mt-1 text-[12.5px] leading-relaxed text-[#64687A]">
                  Онлайн-оплаты нет — вы ничем не рискуете. Приезжаете в{' '}
                  <strong className="text-[#0F1117]">{selectedStore.mall}</strong>,
                  проверяете запечатанное устройство и серийный номер вместе с менеджером и оплачиваете наличными на месте.
                </p>
              </div>
            </div>
          </section>

          {/* Contacts */}
          <section className="rounded-[26px] border border-[#0F1117]/[0.07] bg-white p-4 sm:p-5">
            <h2 className="font-display text-[15px] font-semibold text-[#0F1117]">
              Контакты для резерва
            </h2>
            <div className="mt-3 grid gap-3 sm:grid-cols-2">
              <div>
                <label className="mb-1 block text-[11.5px] font-medium text-[#64687A]">
                  Ваше имя
                </label>
                <input
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Алексей"
                  className="w-full rounded-2xl border border-[#0F1117]/12 bg-[#F4F6FB]/75 px-3.5 py-3 text-[14px] text-[#0F1117] focus:border-[#632BF0] focus:bg-white focus:outline-none"
                />
              </div>
              <div>
                <label className="mb-1 block text-[11.5px] font-medium text-[#64687A]">
                  Телефон
                </label>
                <input
                  type="tel"
                  required
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  placeholder="+7 (983) 000-00-00"
                  className="w-full rounded-2xl border border-[#0F1117]/12 bg-[#F4F6FB]/75 px-3.5 py-3 font-mono text-[14px] text-[#0F1117] focus:border-[#632BF0] focus:bg-white focus:outline-none"
                />
              </div>
            </div>

            <div className="mt-3 flex items-center gap-2">
              <span className="text-[12px] text-[#64687A]">Удобнее связь:</span>
              {[
                { id: 'telegram' as const, label: 'Telegram' },
                { id: 'call' as const, label: 'Звонок' },
              ].map((ch) => (
                <button
                  key={ch.id}
                  type="button"
                  onClick={() => setContactVia(ch.id)}
                  className={`rounded-full px-3 py-1 text-[12px] font-semibold transition-colors ${
                    contactVia === ch.id
                      ? 'bg-ibig-gradient text-white'
                      : 'bg-[#F4F6FB] text-[#0F1117]/75'
                  }`}
                >
                  {ch.label}
                </button>
              ))}
            </div>
          </section>
        </div>

        {/* RIGHT: Sticky Reserve Summary */}
        <div className="min-w-0 lg:sticky lg:top-22 lg:col-span-5">
          <div className="rounded-[28px] border border-[#0F1117]/[0.08] bg-white p-5 shadow-xs sm:p-6">
            <h2 className="font-display text-[16px] font-semibold text-[#0F1117]">
              Ваш резерв
            </h2>

            <div className="mt-4">
              {tradeIn ? (
                <div className="flex items-center justify-between gap-2 rounded-2xl bg-[#0F1117] px-3.5 py-3 text-white">
                  <div className="min-w-0">
                    <div className="flex items-center gap-1.5 text-[12px] font-semibold">
                      <Sparkles className="h-3.5 w-3.5 text-[#38BDF8]" />
                      <span className="truncate">
                        Trade-in: {tradeIn.deviceLabel}
                      </span>
                    </div>
                    <div className="font-mono text-[11px] text-[#38BDF8]">
                      −{formatPrice(tradeInDeduction)}
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={() => applyTradeIn(null)}
                    aria-label="Убрать Trade-in"
                    className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-white/12 text-white"
                  >
                    <X className="h-3.5 w-3.5" />
                  </button>
                </div>
              ) : (
                <Link
                  to="/trade-in"
                  className="flex items-center justify-between rounded-2xl bg-[#F4F6FB] px-3.5 py-3 text-[12.5px] font-medium text-[#0F1117] hover:bg-[#E7EBF5]"
                >
                  <span className="flex items-center gap-2">
                    <ArrowLeftRight className="h-4 w-4 text-[#632BF0]" />
                    Применить Trade-in
                  </span>
                  <ArrowRight className="h-4 w-4 text-[#64687A]" />
                </Link>
              )}
            </div>

            <button
              type="button"
              onClick={() => setUseUdsBonus(!useUdsBonus)}
              className={`mt-2.5 flex w-full items-center justify-between rounded-2xl border px-3.5 py-3 text-left transition-colors ${
                useUdsBonus
                  ? 'border-[#16A34A]/40 bg-[#16A34A]/8'
                  : 'border-[#0F1117]/10 bg-white'
              }`}
            >
              <div>
                <div className="text-[12.5px] font-semibold text-[#0F1117]">
                  Списать бонусы UDS (2 000 ₽)
                </div>
                <div className="text-[11px] text-[#64687A]">
                  Оплата до 30% стоимости товаров
                </div>
              </div>
              <span
                className={`flex h-6 w-11 items-center rounded-full p-0.5 transition-colors ${
                  useUdsBonus ? 'bg-[#16A34A]' : 'bg-[#0F1117]/15'
                }`}
              >
                <span
                  className={`h-5 w-5 rounded-full bg-white shadow-xs transition-transform ${
                    useUdsBonus ? 'translate-x-5' : 'translate-x-0'
                  }`}
                />
              </span>
            </button>

            <div className="mt-4 space-y-2 border-t border-[#0F1117]/[0.07] pt-4 text-[13px]">
              <div className="flex justify-between">
                <span className="text-[#64687A]">Товары (за наличные)</span>
                <span className="tabular-nums font-semibold">
                  {formatPrice(cartCashSubtotal)}
                </span>
              </div>
              {addonsTotal > 0 && (
                <div className="flex justify-between">
                  <span className="text-[#64687A]">Услуги настройки</span>
                  <span className="tabular-nums font-semibold">
                    {formatPrice(addonsTotal)}
                  </span>
                </div>
              )}
              <div className="flex justify-between">
                <span className="text-[#64687A]">Самовывоз</span>
                <span className="font-semibold text-[#0F1117]">
                  {selectedStore.mall}
                </span>
              </div>
              {cashSavings > 0 && (
                <div className="flex justify-between text-[#16A34A]">
                  <span>Ваша выгода за наличные</span>
                  <span className="font-mono font-semibold">
                    −{formatPrice(cashSavings)}
                  </span>
                </div>
              )}
              {tradeInDeduction > 0 && (
                <div className="flex justify-between text-[#632BF0]">
                  <span>Скидка Trade-in</span>
                  <span className="font-mono font-semibold">
                    −{formatPrice(tradeInDeduction)}
                  </span>
                </div>
              )}
              {udsDiscount > 0 && (
                <div className="flex justify-between text-[#16A34A]">
                  <span>Бонусы UDS</span>
                  <span className="font-mono font-semibold">
                    −{formatPrice(udsDiscount)}
                  </span>
                </div>
              )}
            </div>

            <div className="mt-4 flex items-baseline justify-between border-t border-[#0F1117]/[0.08] pt-4">
              <span className="text-[14px] font-semibold text-[#0F1117]">
                К оплате в магазине
              </span>
              <AnimatedPrice
                value={grandTotal}
                className="font-display text-[24px] font-bold tracking-[-0.02em] text-[#0F1117]"
              />
            </div>

            <motion.button
              type="submit"
              whileTap={{ scale: 0.96 }}
              transition={SPRING_BOUNCE}
              className="bg-ibig-gradient mt-5 flex w-full items-center justify-center gap-2 rounded-full py-4 text-[14px] font-semibold text-white shadow-[0_10px_28px_rgba(99,43,240,0.4)]"
            >
              Зарезервировать в магазине
              <ArrowRight className="h-4 w-4" />
            </motion.button>

            <div className="mt-3 flex items-center justify-center gap-1.5 text-[11px] text-[#64687A]">
              <ShieldCheck className="h-3.5 w-3.5 shrink-0 text-[#16A34A]" />
              <span>Оплата наличными в магазине после полной проверки</span>
            </div>
          </div>
        </div>
      </form>
    </motion.div>
  )
}
