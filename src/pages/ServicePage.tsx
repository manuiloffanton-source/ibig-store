import { useState } from 'react'
import { motion } from 'motion/react'
import {
  Check,
  Send,
  ShieldCheck,
  Smartphone,
  Star,
  Wrench,
} from 'lucide-react'
import {
  ADDON_SERVICES,
  BRAND_CONTACTS,
  formatPrice,
  REPAIR_SERVICES,
} from '../data/catalog'
import { RevealSection } from '../components/RevealSection'
import { PAGE_VARIANTS, SPRING_SNAPPY } from '../lib/motion'

export function ServicePage() {
  const [repairFilter, setRepairFilter] = useState<'all' | 'iPhone' | 'MacBook'>('all')

  const repairs =
    repairFilter === 'all'
      ? REPAIR_SERVICES
      : REPAIR_SERVICES.filter(
          (r) => r.device === repairFilter || r.device === 'Все устройства'
        )

  return (
    <motion.div
      variants={PAGE_VARIANTS}
      initial="initial"
      animate="animate"
      exit="exit"
      className="mx-auto max-w-6xl px-3.5 pt-4 sm:px-6 sm:pt-7"
    >
      {/* Header */}
      <div className="max-w-2xl">
        <span className="inline-flex items-center gap-1.5 rounded-full bg-[#38BDF8]/15 px-3 py-1 font-mono text-[10.5px] font-semibold uppercase tracking-[0.12em] text-[#0284C7]">
          <Wrench className="h-3.5 w-3.5" />
          ibig-service ·{' '}
          <Star className="inline h-3 w-3 fill-[#0284C7] text-[#0284C7]" /> 4.9 в 2ГИС
        </span>
        <h1 className="mt-2 font-display text-[24px] font-semibold leading-[1.14] tracking-[-0.03em] text-[#0F1117] sm:text-[34px]">
          Сервисный центр ibig-service
        </h1>
        <p className="mt-2 text-[13.5px] leading-relaxed text-[#64687A]">
          Ремонт техники Apple любой сложности в КТК GALAXY (3 этаж), гарантия до 12 месяцев, подменный iPhone и установка банковских приложений за 15 минут.
        </p>
      </div>

      {/* Signature Loaner iPhone + Fast Diagnostics Hero Banner */}
      <div className="mt-6 grid gap-4 lg:grid-cols-12">
        <div className="relative overflow-hidden rounded-[28px] bg-[#0B0D14] p-5 text-white shadow-[0_20px_50px_rgba(11,13,20,0.2)] sm:p-6 lg:col-span-7">
          <div
            className="animate-aura-slow pointer-events-none absolute -right-12 -top-12 h-48 w-48 rounded-full blur-3xl"
            style={{
              background:
                'radial-gradient(circle, rgba(56,189,248,0.45), rgba(99,43,240,0.24) 65%, transparent)',
            }}
          />
          <div className="bg-obsidian-grid pointer-events-none absolute inset-0 opacity-65" />

          <div className="relative z-10 flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
            <div>
              <span className="inline-flex items-center gap-1.5 rounded-full border border-[#38BDF8]/30 bg-[#38BDF8]/14 px-3 py-1 font-mono text-[10.5px] text-[#7DD3FC]">
                <Smartphone className="h-3.5 w-3.5" />
                Подменный iPhone бесплатно
              </span>
              <h2 className="mt-3 font-display text-[20px] font-semibold leading-snug sm:text-[23px]">
                Не оставим без связи во время ремонта
              </h2>
              <p className="mt-1.5 max-w-md text-[13px] leading-relaxed text-white/68">
                Если ремонт занимает больше часа, выдаём подменный iPhone на всё время работ. Бесплатная первичная диагностика в КТК GALAXY.
              </p>
            </div>

            <a
              href={BRAND_CONTACTS.telegramUrl}
              target="_blank"
              rel="noreferrer"
              className="bg-ibig-gradient inline-flex shrink-0 items-center justify-center gap-2 rounded-full px-5 py-3.5 text-[13px] font-semibold text-white shadow-[0_8px_22px_rgba(99,43,240,0.42)] transition-transform active:scale-95"
            >
              <Send className="h-4 w-4" />
              Записаться
            </a>
          </div>
        </div>

        <div className="grid grid-cols-2 gap-3 lg:col-span-5">
          {[
            { title: 'до 12 мес', sub: 'Гарантия на детали и работу' },
            { title: 'от 30 мин', sub: 'Замена АКБ и экрана день в день' },
            { title: '15 мин', sub: 'Установка банковских приложений' },
            { title: '4.9 ★', sub: '184 оценки в 2ГИС Улан-Удэ' },
          ].map((stat) => (
            <div
              key={stat.title}
              className="flex flex-col justify-between rounded-[22px] border border-[#0F1117]/[0.07] bg-white p-4 shadow-2xs"
            >
              <div className="font-display text-[20px] font-bold tracking-[-0.02em] text-[#632BF0]">
                {stat.title}
              </div>
              <div className="mt-1 text-[11.5px] leading-snug text-[#64687A]">
                {stat.sub}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Repair Price List */}
      <RevealSection className="mt-10 sm:mt-14">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <span className="font-mono text-[10.5px] uppercase tracking-[0.14em] text-[#632BF0]">
              Прайс-лист ремонта · КТК GALAXY, 3 этаж
            </span>
            <h2 className="mt-1 font-display text-[21px] font-semibold tracking-[-0.02em] text-[#0F1117] sm:text-[26px]">
              Ремонт техники Apple
            </h2>
          </div>

          <div className="flex gap-1.5">
            {(['all', 'iPhone', 'MacBook'] as const).map((tab) => (
              <button
                key={tab}
                type="button"
                onClick={() => setRepairFilter(tab)}
                className={`rounded-full px-3.5 py-2 text-[12px] font-semibold transition-colors ${
                  repairFilter === tab
                    ? 'bg-ibig-gradient text-white shadow-xs'
                    : 'border border-[#0F1117]/10 bg-white text-[#0F1117]/75'
                }`}
              >
                {tab === 'all' ? 'Все услуги' : tab}
              </button>
            ))}
          </div>
        </div>

        <div className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {repairs.map((item) => (
            <motion.div
              key={item.id}
              whileHover={{ y: -3 }}
              transition={SPRING_SNAPPY}
              className="flex flex-col justify-between rounded-[24px] border border-[#0F1117]/[0.07] bg-white p-4.5 shadow-2xs"
            >
              <div>
                <div className="flex items-center justify-between gap-2">
                  <span className="rounded-full bg-[#632BF0]/10 px-2.5 py-0.5 font-mono text-[10px] font-semibold text-[#632BF0]">
                    {item.device}
                  </span>
                  <span className="font-mono text-[10.5px] text-[#64687A]">
                    {item.time}
                  </span>
                </div>
                <h3 className="mt-3 text-[14.5px] font-semibold leading-snug text-[#0F1117]">
                  {item.title}
                </h3>
              </div>

              <div className="mt-4 border-t border-[#0F1117]/[0.06] pt-3.5">
                <div className="flex items-baseline justify-between">
                  <span className="font-display text-[17px] font-bold text-[#0F1117]">
                    от {formatPrice(item.priceFrom)}
                  </span>
                  <span className="inline-flex items-center gap-1 text-[11px] font-medium text-[#16A34A]">
                    <ShieldCheck className="h-3.5 w-3.5" />
                    {item.warranty}
                  </span>
                </div>
                {item.loaner && (
                  <div className="mt-2 flex items-center gap-1.5 rounded-xl bg-[#F4F6FB] px-2.5 py-1.5 text-[11px] font-medium text-[#0F1117]/80">
                    <Check className="h-3.5 w-3.5 text-[#632BF0]" />
                    Доступен подменный iPhone
                  </div>
                )}
              </div>
            </motion.div>
          ))}
        </div>
      </RevealSection>

      {/* In-Store Setup & Protection Services */}
      <RevealSection className="mt-10 sm:mt-14">
        <div>
          <span className="font-mono text-[10.5px] uppercase tracking-[0.16em] text-[#632BF0]">
            Готовый к работе гаджет за 15 минут
          </span>
          <h2 className="mt-1 font-display text-[20px] font-semibold tracking-[-0.02em] text-[#0F1117] sm:text-[25px]">
            Настройка, банки и защита экрана
          </h2>
        </div>

        <div className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-5">
          {ADDON_SERVICES.map((srv) => (
            <motion.div
              key={srv.id}
              whileHover={{ y: -3 }}
              transition={SPRING_SNAPPY}
              className="flex flex-col justify-between rounded-[22px] border border-[#0F1117]/[0.07] bg-white p-4 shadow-2xs"
            >
              <div>
                <div className="flex items-center justify-between gap-2">
                  <span className="rounded-full bg-[#632BF0]/10 px-2.5 py-0.5 font-mono text-[10px] font-semibold text-[#632BF0]">
                    {srv.tag}
                  </span>
                  <span className="font-mono text-[10px] text-[#64687A]">
                    {srv.duration}
                  </span>
                </div>
                <h3 className="mt-2.5 text-[13.5px] font-semibold leading-snug text-[#0F1117]">
                  {srv.name}
                </h3>
                <p className="mt-1 text-[11.5px] leading-relaxed text-[#64687A]">
                  {srv.shortDesc}
                </p>
              </div>
              <div className="mt-4 flex items-center justify-between border-t border-[#0F1117]/[0.06] pt-3">
                <span className="tabular-nums font-display text-[14px] font-bold text-[#0F1117]">
                  {formatPrice(srv.price)}
                </span>
                <span className="font-mono text-[10px] text-[#64687A]">
                  в магазине
                </span>
              </div>
            </motion.div>
          ))}
        </div>
      </RevealSection>
    </motion.div>
  )
}
