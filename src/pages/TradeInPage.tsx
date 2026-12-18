import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { motion } from 'motion/react'
import {
  ArrowLeftRight,
  ArrowRight,
  BatteryCharging,
  Box,
  Check,
  Clock,
  ShieldCheck,
  Sparkles,
} from 'lucide-react'
import { formatPrice, PRODUCTS, TRADE_IN_MODELS } from '../data/catalog'
import { useStore } from '../context/StoreContext'
import { AnimatedPrice } from '../components/AnimatedPrice'
import { PAGE_VARIANTS, SPRING_BOUNCE, SPRING_SNAPPY } from '../lib/motion'

const CONDITIONS = [
  {
    id: 'mint',
    label: 'Идеальное',
    desc: 'Без царапин и сколов, экран чистый',
    factor: 1,
    bonus: 10000,
  },
  {
    id: 'good',
    label: 'Хорошее',
    desc: 'Микроследы эксплуатации, всё работает',
    factor: 0.88,
    bonus: 8000,
  },
  {
    id: 'used',
    label: 'Есть царапины',
    desc: 'Потёртости граней или экрана',
    factor: 0.74,
    bonus: 5000,
  },
  {
    id: 'repair',
    label: 'Нужен ремонт',
    desc: 'Трещина стекла или изношенная АКБ',
    factor: 0.52,
    bonus: 3000,
  },
]

export function TradeInPage() {
  const navigate = useNavigate()
  const { applyTradeIn, addToCart } = useStore()

  const [modelIdx, setModelIdx] = useState(1) // iPhone 16 Pro Max
  const [storageIdx, setStorageIdx] = useState(0)
  const [conditionId, setConditionId] = useState('mint')
  const [goodBattery, setGoodBattery] = useState(true)
  const [hasBox, setHasBox] = useState(true)
  const [targetProductIdx, setTargetProductIdx] = useState(0)

  const model = TRADE_IN_MODELS[modelIdx] ?? TRADE_IN_MODELS[0]
  const safeStorageIdx = Math.min(storageIdx, model.storages.length - 1)
  const storage = model.storages[safeStorageIdx] ?? model.storages[0]
  const condition =
    CONDITIONS.find((c) => c.id === conditionId) ?? CONDITIONS[0]
  const targetProduct = PRODUCTS[targetProductIdx] ?? PRODUCTS[0]

  const deviceValue =
    Math.round(
      (model.baseValue * storage.multiplier * condition.factor +
        (goodBattery ? 3000 : 0) +
        (hasBox ? 2000 : 0)) /
        500
    ) * 500

  const ibigBonus = condition.bonus
  const totalDiscount = deviceValue + ibigBonus
  const netToPay = Math.max(5000, targetProduct.cashPrice - totalDiscount)
  const coverageRatio = Math.min(
    0.9,
    Math.max(0.15, totalDiscount / targetProduct.cashPrice)
  )

  const handleApplyAndBuy = (alsoAddTarget: boolean) => {
    applyTradeIn({
      deviceLabel: `${model.name} ${storage.label}`,
      deviceValue,
      ibigBonus,
      totalDiscount,
    })

    if (alsoAddTarget) {
      const firstColor = targetProduct.colors[0]
      const firstConfig = targetProduct.configs[0]
      const firstSim = targetProduct.simOptions?.[0]
      addToCart({
        productId: targetProduct.id,
        slug: targetProduct.slug,
        name: targetProduct.shortName,
        image: firstColor.image,
        imageFilter: firstColor.imageFilter,
        colorName: firstColor.name,
        configLabel: firstConfig.label,
        simLabel: firstSim?.label,
        unitCashPrice:
          targetProduct.cashPrice +
          firstConfig.cashDelta +
          (firstSim?.cashDelta ?? 0),
        unitRegularPrice:
          targetProduct.regularPrice +
          firstConfig.regularDelta +
          (firstSim?.regularDelta ?? 0),
        addonIds: [],
      })
      navigate('/cart')
    } else {
      navigate(`/product/${targetProduct.slug}`)
    }
  }

  return (
    <motion.div
      variants={PAGE_VARIANTS}
      initial="initial"
      animate="animate"
      exit="exit"
      className="mx-auto max-w-6xl px-3.5 pt-4 sm:px-6 sm:pt-7"
    >
      <div className="max-w-2xl">
        <span className="inline-flex items-center gap-1.5 rounded-full bg-[#632BF0]/12 px-3 py-1 font-mono text-[11px] font-semibold uppercase tracking-[0.1em] text-[#632BF0]">
          <ArrowLeftRight className="h-3.5 w-3.5" />
          Trade-in · бонус до +10 000 ₽
        </span>
        <h1 className="mt-2.5 font-display text-[24px] font-semibold leading-[1.14] tracking-[-0.03em] text-[#0F1117] sm:text-[34px]">
          Сколько доплатить при обмене?
        </h1>
        <p className="mt-2 text-[13.5px] leading-relaxed text-[#64687A]">
          Оцените ваш текущий iPhone или MacBook, добавьте дополнительный бонус iBig и сразу примените скидку к новому устройству в корзине.
        </p>
      </div>

      <div className="mt-6 grid gap-6 lg:grid-cols-12 lg:items-start">
        {/* LEFT: Steps */}
        <div className="min-w-0 space-y-5 lg:col-span-7">
          {/* Step 1 */}
          <section className="rounded-[26px] border border-[#0F1117]/[0.07] bg-white p-4 sm:p-5">
            <div className="flex items-center justify-between">
              <h2 className="font-display text-[15px] font-semibold text-[#0F1117]">
                1. Что сдаёте в обмен?
              </h2>
              <span className="font-mono text-[11px] text-[#632BF0]">
                {model.category}
              </span>
            </div>
            <div className="mt-3 grid grid-cols-2 gap-2 sm:grid-cols-3">
              {TRADE_IN_MODELS.map((m, idx) => {
                const active = idx === modelIdx
                return (
                  <motion.button
                    key={m.id}
                    type="button"
                    whileTap={{ scale: 0.96 }}
                    onClick={() => {
                      setModelIdx(idx)
                      setStorageIdx(0)
                    }}
                    className={`rounded-2xl border p-3 text-left transition-all ${
                      active
                        ? 'border-[#632BF0] bg-[#0F1117] text-white shadow-sm'
                        : 'border-[#0F1117]/10 bg-[#F4F6FB]/80 text-[#0F1117] hover:border-[#632BF0]/35'
                    }`}
                  >
                    <div className="text-[12.5px] font-semibold leading-snug">
                      {m.name}
                    </div>
                    <div
                      className={`mt-1 font-mono text-[11px] ${
                        active ? 'text-[#38BDF8]' : 'text-[#64687A]'
                      }`}
                    >
                      до {formatPrice(m.baseValue + 10000)}
                    </div>
                  </motion.button>
                )
              })}
            </div>
          </section>

          {/* Step 2 */}
          <section className="rounded-[26px] border border-[#0F1117]/[0.07] bg-white p-4 sm:p-5">
            <h2 className="font-display text-[15px] font-semibold text-[#0F1117]">
              2. Объём памяти
            </h2>
            <div className="mt-3 flex flex-wrap gap-2">
              {model.storages.map((s, idx) => {
                const active = idx === safeStorageIdx
                return (
                  <button
                    key={s.label}
                    type="button"
                    onClick={() => setStorageIdx(idx)}
                    className={`relative rounded-full px-4 py-2.5 text-[13px] font-semibold transition-colors ${
                      active
                        ? 'text-white'
                        : 'border border-[#0F1117]/10 bg-[#F4F6FB] text-[#0F1117]'
                    }`}
                  >
                    {active && (
                      <motion.span
                        layoutId="tradein-storage-pill"
                        transition={SPRING_SNAPPY}
                        className="bg-ibig-gradient absolute inset-0 rounded-full shadow-sm"
                      />
                    )}
                    <span className="relative z-10">{s.label}</span>
                  </button>
                )
              })}
            </div>
          </section>

          {/* Step 3 */}
          <section className="rounded-[26px] border border-[#0F1117]/[0.07] bg-white p-4 sm:p-5">
            <h2 className="font-display text-[15px] font-semibold text-[#0F1117]">
              3. Состояние и комплект
            </h2>
            <div className="mt-3 grid grid-cols-2 gap-2">
              {CONDITIONS.map((c) => {
                const active = conditionId === c.id
                return (
                  <motion.button
                    key={c.id}
                    type="button"
                    whileTap={{ scale: 0.96 }}
                    onClick={() => setConditionId(c.id)}
                    className={`rounded-2xl border p-3 text-left transition-all ${
                      active
                        ? 'border-[#632BF0] bg-[#0F1117] text-white'
                        : 'border-[#0F1117]/10 bg-[#F4F6FB]/80 text-[#0F1117]'
                    }`}
                  >
                    <div className="text-[13px] font-semibold">{c.label}</div>
                    <div
                      className={`mt-1 text-[11px] leading-snug ${
                        active ? 'text-white/65' : 'text-[#64687A]'
                      }`}
                    >
                      {c.desc}
                    </div>
                  </motion.button>
                )
              })}
            </div>

            <div className="mt-3 grid gap-2 sm:grid-cols-2">
              <button
                type="button"
                onClick={() => setGoodBattery((v) => !v)}
                className={`flex items-center justify-between rounded-2xl border px-3.5 py-3 text-left transition-colors ${
                  goodBattery
                    ? 'border-[#16A34A]/35 bg-[#16A34A]/8 text-[#0F1117]'
                    : 'border-[#0F1117]/10 bg-white text-[#64687A]'
                }`}
              >
                <span className="flex items-center gap-2 text-[12.5px] font-medium">
                  <BatteryCharging className="h-4 w-4 text-[#16A34A]" />
                  АКБ выше 85%
                </span>
                <span className="whitespace-nowrap font-mono text-[11.5px] font-semibold text-[#16A34A]">
                  +3 000 ₽
                </span>
              </button>

              <button
                type="button"
                onClick={() => setHasBox((v) => !v)}
                className={`flex items-center justify-between rounded-2xl border px-3.5 py-3 text-left transition-colors ${
                  hasBox
                    ? 'border-[#16A34A]/35 bg-[#16A34A]/8 text-[#0F1117]'
                    : 'border-[#0F1117]/10 bg-white text-[#64687A]'
                }`}
              >
                <span className="flex items-center gap-2 text-[12.5px] font-medium">
                  <Box className="h-4 w-4 text-[#16A34A]" />
                  Коробка и кабель
                </span>
                <span className="whitespace-nowrap font-mono text-[11.5px] font-semibold text-[#16A34A]">
                  +2 000 ₽
                </span>
              </button>
            </div>
          </section>

          {/* Step 4 */}
          <section className="overflow-hidden rounded-[26px] border border-[#0F1117]/[0.07] bg-white p-4 sm:p-5">
            <h2 className="font-display text-[15px] font-semibold text-[#0F1117]">
              4. На что хотите обменять?
            </h2>
            <div className="rail-fade-right mt-3 flex max-w-full gap-2.5 overflow-x-auto pb-1 pr-6 no-scrollbar">
              {PRODUCTS.map((p, idx) => {
                const active = idx === targetProductIdx
                return (
                  <motion.button
                    key={p.id}
                    type="button"
                    whileTap={{ scale: 0.95 }}
                    onClick={() => setTargetProductIdx(idx)}
                    className={`flex w-[142px] shrink-0 flex-col rounded-2xl border p-2.5 text-left transition-all ${
                      active
                        ? 'border-[#632BF0] bg-[#0F1117] text-white'
                        : 'border-[#0F1117]/10 bg-[#F4F6FB]/80 text-[#0F1117]'
                    }`}
                  >
                    <img
                      src={p.colors[0].image}
                      alt={p.shortName}
                      className="aspect-square w-full rounded-xl bg-[#F2F1ED] object-cover"
                    />
                    <span className="mt-2 truncate text-[12px] font-semibold">
                      {p.shortName}
                    </span>
                    <span
                      className={`font-mono text-[11px] ${
                        active ? 'text-[#38BDF8]' : 'text-[#64687A]'
                      }`}
                    >
                      {formatPrice(p.cashPrice)}
                    </span>
                  </motion.button>
                )
              })}
            </div>
          </section>
        </div>

        {/* RIGHT: Live Graphite Valuation Ticket */}
        <div className="min-w-0 lg:sticky lg:top-22 lg:col-span-5">
          <div className="relative overflow-hidden rounded-[30px] bg-[#0F1117] p-5 text-white shadow-[0_24px_60px_rgba(15,17,23,0.22)] sm:p-6">
            <div
              className="animate-aura-slow pointer-events-none absolute -right-12 -top-12 h-48 w-48 rounded-full blur-3xl"
              style={{
                background:
                  'radial-gradient(circle, rgba(99,43,240,0.45), rgba(56,189,248,0.18) 65%, transparent)',
              }}
            />
            <div className="bg-obsidian-grid pointer-events-none absolute inset-0 opacity-65" />

            <div className="relative z-10">
              <div className="flex items-center justify-between gap-2">
                <span className="inline-flex items-center gap-1.5 rounded-full border border-[#38BDF8]/25 bg-[#38BDF8]/12 px-3 py-1 font-mono text-[11px] text-[#7DD3FC]">
                  <Sparkles className="h-3.5 w-3.5" />
                  Предварительный расчёт
                </span>
                <span className="font-mono text-[11px] text-white/50">
                  5 мин в магазине
                </span>
              </div>

              <div className="mt-5 space-y-2.5 border-b border-white/10 pb-4 text-[13px]">
                <div className="flex items-center justify-between gap-2">
                  <span className="truncate text-white/65">
                    {model.name} · {storage.label}
                  </span>
                  <AnimatedPrice
                    value={deviceValue}
                    className="shrink-0 font-mono font-semibold text-white"
                  />
                </div>
                <div className="flex items-center justify-between gap-2">
                  <span className="text-white/65">Бонус Trade-in от iBig</span>
                  <AnimatedPrice
                    value={ibigBonus}
                    prefix="+"
                    className="shrink-0 font-mono font-semibold text-[#38BDF8]"
                  />
                </div>
              </div>

              <div className="mt-4 flex items-baseline justify-between gap-2">
                <div>
                  <span className="block font-mono text-[11px] uppercase tracking-[0.12em] text-white/55">
                    Ваша итоговая скидка
                  </span>
                  <AnimatedPrice
                    value={totalDiscount}
                    prefix="−"
                    className="mt-0.5 block font-display text-[28px] font-bold tracking-[-0.03em] text-white sm:text-[34px]"
                  />
                </div>
                <span className="font-mono text-[12px] font-semibold text-[#38BDF8]">
                  {Math.round(coverageRatio * 100)}%
                </span>
              </div>

              {/* Animated Split Progress Bar */}
              <div className="mt-2.5 h-2 w-full overflow-hidden rounded-full bg-white/12">
                <motion.div
                  initial={false}
                  animate={{ scaleX: coverageRatio }}
                  transition={SPRING_SNAPPY}
                  className="bg-ibig-gradient h-full w-full origin-left rounded-full"
                />
              </div>

              {/* Target Swap Preview */}
              <div className="mt-4 flex items-center gap-3 rounded-2xl border border-white/10 bg-white/[0.06] p-3">
                <img
                  src={targetProduct.colors[0].image}
                  alt={targetProduct.shortName}
                  className="h-14 w-14 shrink-0 rounded-xl bg-[#F2F1ED] object-cover"
                />
                <div className="min-w-0 flex-1">
                  <div className="truncate text-[12px] text-white/65">
                    Доплата за {targetProduct.shortName}
                  </div>
                  <AnimatedPrice
                    value={netToPay}
                    className="font-display text-[20px] font-bold text-[#38BDF8]"
                  />
                </div>
              </div>

              {/* Actions */}
              <div className="mt-5 space-y-2.5">
                <motion.button
                  type="button"
                  whileTap={{ scale: 0.96 }}
                  transition={SPRING_BOUNCE}
                  onClick={() => handleApplyAndBuy(true)}
                  className="bg-ibig-gradient flex w-full items-center justify-center gap-2 rounded-full py-4 text-[13.5px] font-semibold text-white shadow-[0_10px_28px_rgba(99,43,240,0.44)]"
                >
                  <span>Оформить обмен в корзине</span>
                  <ArrowRight className="h-4 w-4" />
                </motion.button>

                <button
                  type="button"
                  onClick={() => handleApplyAndBuy(false)}
                  className="flex w-full items-center justify-center gap-2 rounded-full border border-white/15 bg-white/8 py-3.5 text-[13px] font-semibold text-white transition-colors hover:bg-white/15"
                >
                  Применить скидку и выбрать цвет
                </button>
              </div>

              <div className="mt-5 grid grid-cols-2 gap-2 border-t border-white/10 pt-4 text-[11px] text-white/65">
                <div className="flex items-center gap-1.5">
                  <Clock className="h-3.5 w-3.5 text-[#38BDF8]" />
                  <span>Оценка за 5 мин</span>
                </div>
                <div className="flex items-center gap-1.5">
                  <ShieldCheck className="h-3.5 w-3.5 text-[#38BDF8]" />
                  <span>Сброс данных при вас</span>
                </div>
                <div className="col-span-2 flex items-center gap-1.5">
                  <Check className="h-3.5 w-3.5 text-[#38BDF8]" />
                  <span>Можно объединить Trade-in с кредитом FINBOX на остаток</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </motion.div>
  )
}
