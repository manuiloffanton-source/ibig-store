import { useState } from 'react'
import { motion } from 'motion/react'
import {
  ArrowUpRight,
  Check,
  Clock,
  CreditCard,
  FileCheck2,
  Send,
  Sparkles,
} from 'lucide-react'
import {
  BRAND_CONTACTS,
  calcFinboxMonthly,
  FINBOX_TERMS,
  formatPrice,
  PRODUCTS,
} from '../data/catalog'
import { AnimatedPrice } from '../components/AnimatedPrice'
import { RevealSection } from '../components/RevealSection'
import { PAGE_VARIANTS, SPRING_SNAPPY } from '../lib/motion'

const CREDIT_STEPS = [
  {
    num: '01',
    title: 'Выбираете устройство',
    desc: 'В магазине или онлайн — зафиксируем цену и наличие.',
  },
  {
    num: '02',
    title: 'Заявка сразу в 5+ банков',
    desc: 'Т-Банк, Альфа-Банк, Почта Банк и партнёры через FINBOX по одному паспорту.',
  },
  {
    num: '03',
    title: 'Забираете через 10 минут',
    desc: 'Выбираете лучшее предложение без навязанных страховок и забираете технику.',
  },
]

export function CreditPage() {
  const [creditAmount, setCreditAmount] = useState(147995)
  const [months, setMonths] = useState(12)

  const activeTerm =
    FINBOX_TERMS.find((t) => t.months === months) ?? FINBOX_TERMS[3]
  const monthlyPayment = calcFinboxMonthly(creditAmount, months)
  const totalWithInterest = Math.round(
    creditAmount * (1 + activeTerm.ratePercent / 100)
  )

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
          <CreditCard className="h-3.5 w-3.5" />
          FINBOX · Рассрочка, кредит и UDS
        </span>
        <h1 className="mt-2 font-display text-[24px] font-semibold leading-[1.14] tracking-[-0.03em] text-[#0F1117] sm:text-[34px]">
          Кредит FINBOX и бонусы UDS
        </h1>
        <p className="mt-2 text-[13.5px] leading-relaxed text-[#64687A]">
          Прозрачный расчёт платежа по ставкам FINBOX в 5+ банках за 10 минут и программа кэшбэка UDS до 30% в магазинах iBig Store.
        </p>
      </div>

      {/* Main Split: FINBOX Calculator + UDS Digital Card */}
      <div className="mt-6 grid gap-5 lg:grid-cols-12">
        <section className="min-w-0 rounded-[28px] border border-[#0F1117]/[0.07] bg-white p-5 shadow-2xs sm:p-6 lg:col-span-7">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <span className="inline-flex shrink-0 items-center gap-1.5 whitespace-nowrap rounded-full bg-[#632BF0]/10 px-3 py-1 font-mono text-[11px] font-semibold uppercase tracking-[0.1em] text-[#632BF0]">
              <CreditCard className="h-3.5 w-3.5" />
              Калькулятор FINBOX
            </span>
            <span className="whitespace-nowrap text-[11.5px] text-[#64687A]">
              Т-Банк · Альфа · Почта Банк
            </span>
          </div>

          {/* Preset Product Pills with Soft Edge Fade */}
          <div className="rail-fade-right mt-4 flex gap-1.5 overflow-x-auto pb-1 pr-6 no-scrollbar">
            {PRODUCTS.slice(0, 4).map((p) => (
              <button
                key={p.id}
                type="button"
                onClick={() => setCreditAmount(p.regularPrice)}
                className={`shrink-0 rounded-full px-3 py-1.5 text-[11.5px] font-medium transition-colors ${
                  creditAmount === p.regularPrice
                    ? 'bg-ibig-gradient text-white shadow-xs'
                    : 'bg-[#F4F6FB] text-[#0F1117]/80 hover:bg-[#E7EBF5]'
                }`}
              >
                {p.shortName}
              </button>
            ))}
          </div>

          {/* Amount Slider */}
          <div className="mt-5">
            <div className="flex items-baseline justify-between">
              <span className="text-[12.5px] text-[#64687A]">Сумма покупки</span>
              <AnimatedPrice
                value={creditAmount}
                className="font-display text-[20px] font-bold text-[#0F1117]"
              />
            </div>
            <input
              type="range"
              min={20000}
              max={250000}
              step={1000}
              value={creditAmount}
              onChange={(e) => setCreditAmount(Number(e.target.value))}
              className="ibig-slider mt-3"
              aria-label="Сумма кредита FINBOX"
            />
            <div className="mt-1.5 flex justify-between font-mono text-[11px] text-[#64687A]">
              <span>20 000 ₽</span>
              <span>135 000 ₽</span>
              <span>250 000 ₽</span>
            </div>
          </div>

          {/* Term Selector */}
          <div className="mt-5">
            <span className="block text-[12.5px] text-[#64687A]">
              Срок кредита (ставка платформы FINBOX)
            </span>
            <div className="mt-2.5 grid grid-cols-3 gap-2 sm:grid-cols-6">
              {FINBOX_TERMS.map((t) => {
                const active = t.months === months
                return (
                  <button
                    key={t.months}
                    type="button"
                    onClick={() => setMonths(t.months)}
                    className={`relative rounded-2xl border py-2.5 text-center transition-colors ${
                      active
                        ? 'border-transparent text-white'
                        : 'border-[#0F1117]/10 bg-[#F4F6FB]/80 text-[#0F1117]'
                    }`}
                  >
                    {active && (
                      <motion.span
                        layoutId="finbox-term-pill"
                        transition={SPRING_SNAPPY}
                        className="bg-ibig-gradient absolute inset-0 rounded-2xl shadow-sm"
                      />
                    )}
                    <div className="relative z-10 font-display text-[13px] font-semibold">
                      {t.months} мес
                    </div>
                    <div
                      className={`relative z-10 font-mono text-[11px] ${
                        active ? 'text-white/80' : 'text-[#64687A]'
                      }`}
                    >
                      +{t.ratePercent}%
                    </div>
                  </button>
                )
              })}
            </div>
          </div>

          {/* Result Row */}
          <div className="mt-5 flex flex-col gap-3 rounded-2xl bg-[#F4F6FB] p-4 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <span className="block text-[11.5px] text-[#64687A]">
                Ежемесячный платёж · итого {formatPrice(totalWithInterest)}
              </span>
              <AnimatedPrice
                value={monthlyPayment}
                suffix=" ₽ / мес"
                className="font-display text-[24px] font-bold text-[#0F1117]"
              />
            </div>
            <a
              href={BRAND_CONTACTS.telegramUrl}
              target="_blank"
              rel="noreferrer"
              className="bg-ibig-gradient inline-flex items-center justify-center gap-2 rounded-full px-5 py-3 text-[13px] font-semibold text-white shadow-[0_8px_22px_rgba(99,43,240,0.34)] transition-transform active:scale-95"
            >
              <Send className="h-4 w-4" />
              Подать заявку
            </a>
          </div>

          <div className="mt-4 flex flex-wrap gap-x-5 gap-y-1.5 text-[12px] text-[#64687A]">
            <span className="inline-flex items-center gap-1.5">
              <Check className="h-3.5 w-3.5 text-[#16A34A]" />
              Нужен только паспорт РФ
            </span>
            <span className="inline-flex items-center gap-1.5">
              <Check className="h-3.5 w-3.5 text-[#16A34A]" />
              Можно с неофициальной работой
            </span>
            <span className="inline-flex items-center gap-1.5">
              <Check className="h-3.5 w-3.5 text-[#16A34A]" />
              Без скрытых страховок
            </span>
          </div>
        </section>

        {/* UDS Shimmering Digital Loyalty Card */}
        <section className="flex min-w-0 flex-col justify-between gap-4 lg:col-span-5">
          <motion.div
            whileHover={{ y: -4 }}
            whileTap={{ scale: 0.985 }}
            transition={SPRING_SNAPPY}
            className="relative overflow-hidden rounded-[28px] bg-[#0B0D14] p-6 text-white shadow-[0_22px_54px_rgba(99,43,240,0.22)]"
          >
            <div
              className="animate-aura-slow pointer-events-none absolute -right-10 -top-10 h-44 w-44 rounded-full blur-3xl"
              style={{
                background:
                  'radial-gradient(circle, rgba(56,189,248,0.45), rgba(99,43,240,0.28) 60%, transparent)',
              }}
            />
            <div className="animate-shimmer-slow pointer-events-none absolute inset-y-0 w-1/2 bg-gradient-to-r from-transparent via-white/12 to-transparent" />
            <div className="bg-obsidian-grid pointer-events-none absolute inset-0 opacity-65" />

            <div className="relative z-10">
              <div className="flex items-center justify-between">
                <span className="inline-flex items-center gap-1.5 rounded-full bg-[#16A34A] px-3 py-1 font-mono text-[11px] font-bold uppercase tracking-[0.12em] text-white">
                  <Sparkles className="h-3 w-3" />
                  UDS · iBig Club
                </span>
                <span className="font-mono text-[11px] text-[#38BDF8]">
                  до 10.01.2027
                </span>
              </div>

              <div className="mt-7">
                <span className="font-mono text-[11px] uppercase tracking-[0.12em] text-white/60">
                  Бонус за покупку от 5 000 ₽
                </span>
                <div className="mt-1 font-display text-[32px] font-bold tracking-[-0.03em] text-white">
                  2 000 ₽
                </div>
              </div>

              <p className="mt-3 text-[12.5px] leading-relaxed text-white/70">
                Списывайте бонусы UDS до <strong className="text-white">30% стоимости товаров</strong> на аксессуары, чехлы, зарядки и следующие покупки в обоих филиалах iBig Store.
              </p>

              <a
                href={BRAND_CONTACTS.udsUrl}
                target="_blank"
                rel="noreferrer"
                className="bg-ibig-gradient mt-5 inline-flex items-center gap-2 rounded-full px-5 py-3 text-[13px] font-semibold text-white shadow-[0_8px_22px_rgba(99,43,240,0.4)] transition-transform active:scale-95"
              >
                Подключить карту UDS
                <ArrowUpRight className="h-4 w-4" />
              </a>
            </div>
          </motion.div>

          <div className="grid grid-cols-2 gap-3">
            <div className="rounded-[22px] border border-[#0F1117]/[0.07] bg-white p-4">
              <Clock className="h-5 w-5 text-[#632BF0]" />
              <div className="mt-2 font-display text-[15px] font-semibold text-[#0F1117]">
                10 минут
              </div>
              <p className="mt-0.5 text-[11.5px] text-[#64687A]">
                Среднее время одобрения в КТК GALAXY
              </p>
            </div>
            <div className="rounded-[22px] border border-[#0F1117]/[0.07] bg-white p-4">
              <FileCheck2 className="h-5 w-5 text-[#38BDF8]" />
              <div className="mt-2 font-display text-[15px] font-semibold text-[#0F1117]">
                Без справок
              </div>
              <p className="mt-0.5 text-[11.5px] text-[#64687A]">
                Только паспорт РФ и место работы
              </p>
            </div>
          </div>
        </section>
      </div>

      {/* 3 Steps */}
      <RevealSection className="mt-10 sm:mt-14">
        <h2 className="font-display text-[19px] font-semibold tracking-[-0.02em] text-[#0F1117] sm:text-[24px]">
          Как оформить за 3 шага
        </h2>
        <div className="mt-4 grid gap-3 sm:grid-cols-3">
          {CREDIT_STEPS.map((st) => (
            <div
              key={st.num}
              className="rounded-[24px] border border-[#0F1117]/[0.07] bg-white p-5 shadow-2xs"
            >
              <span className="font-mono text-[11px] font-bold text-[#632BF0]">
                ШАГ {st.num}
              </span>
              <h3 className="mt-2 font-display text-[15px] font-semibold text-[#0F1117]">
                {st.title}
              </h3>
              <p className="mt-1.5 text-[12.5px] leading-relaxed text-[#64687A]">
                {st.desc}
              </p>
            </div>
          ))}
        </div>
      </RevealSection>
    </motion.div>
  )
}
