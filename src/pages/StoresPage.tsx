import { useState } from 'react'
import { AnimatePresence, motion } from 'motion/react'
import {
  ArrowUpRight,
  Check,
  Clock,
  Copy,
  MapPin,
  Navigation,
  Phone,
  Send,
  Sparkles,
  Star,
} from 'lucide-react'
import {
  BRAND_CONTACTS,
  isStoreCurrentlyOpen,
  STORES,
} from '../data/catalog'
import { useStore } from '../context/StoreContext'
import { ReviewsMarquee } from '../components/ReviewsMarquee'
import { RevealSection } from '../components/RevealSection'
import { EASE_EDITORIAL, PAGE_VARIANTS, SPRING_SNAPPY } from '../lib/motion'
import { assetUrl } from '../lib/assets'

export function StoresPage() {
  const [activeId, setActiveId] = useState<'galaxy' | 'forum'>('galaxy')
  const { showToast } = useStore()
  const store = STORES.find((s) => s.id === activeId) ?? STORES[0]
  const status = isStoreCurrentlyOpen()

  const copyText = async (text: string, label: string) => {
    try {
      await navigator.clipboard.writeText(text)
      showToast({ title: `${label} скопирован`, subtitle: text })
    } catch {
      showToast({ title: text })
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
      {/* Hero Banner with Real Loft Interior */}
      <div className="relative overflow-hidden rounded-[30px] bg-[#0F1117] text-white shadow-[0_20px_54px_rgba(15,17,23,0.18)]">
        <div className="relative h-56 sm:h-72">
          <img
            src={assetUrl('images/boutique-interior.jpg')}
            alt="Магазин iBig Store в Улан-Удэ"
            className="h-full w-full object-cover opacity-85"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#0F1117] via-[#0F1117]/40 to-transparent" />

          <div className="absolute bottom-5 left-5 right-5 flex flex-col gap-2 sm:bottom-7 sm:left-7">
            <div className="flex flex-wrap items-center gap-2">
              <span className="inline-flex w-fit items-center gap-2 rounded-full bg-white/14 px-3 py-1 font-mono text-[10.5px] text-white backdrop-blur-md">
                <span
                  className={`h-2 w-2 rounded-full ${
                    status.open ? 'bg-[#4ADE80]' : 'bg-amber-400'
                  }`}
                />
                {status.label}
              </span>
              <span className="bg-ibig-gradient inline-flex items-center gap-1 rounded-full px-3 py-1 font-mono text-[10.5px] font-semibold text-white">
                <Star className="h-3 w-3 fill-white text-white" />
                5.0 в 2ГИС · 1 285 оценок
              </span>
            </div>
            <h1 className="font-display text-[24px] font-semibold leading-tight tracking-[-0.03em] sm:text-[34px]">
              Магазины iBig Store в Улан-Удэ
            </h1>
          </div>
        </div>
      </div>

      {/* Store Switcher + Details */}
      <div className="mt-6 grid gap-6 lg:grid-cols-12">
        <div className="min-w-0 lg:col-span-7">
          <div className="grid grid-cols-2 rounded-2xl border border-[#0F1117]/[0.07] bg-white p-1.5">
            {STORES.map((s) => {
              const active = s.id === activeId
              return (
                <button
                  key={s.id}
                  type="button"
                  onClick={() => setActiveId(s.id)}
                  className={`relative rounded-xl py-3 text-[13.5px] font-semibold transition-colors ${
                    active ? 'text-white' : 'text-[#0F1117]/70'
                  }`}
                >
                  {active && (
                    <motion.span
                      layoutId="store-switcher-pill"
                      transition={SPRING_SNAPPY}
                      className="bg-ibig-gradient absolute inset-0 rounded-xl shadow-sm"
                    />
                  )}
                  <span className="relative z-10 flex items-center justify-center gap-1.5">
                    <span>{s.mall}</span>
                    <span
                      className={`font-mono text-[10.5px] ${
                        active ? 'text-white/85' : 'text-[#632BF0]'
                      }`}
                    >
                      ★ {s.rating2gis}
                    </span>
                  </span>
                </button>
              )
            })}
          </div>

          <AnimatePresence mode="wait">
            <motion.div
              key={store.id}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.25, ease: EASE_EDITORIAL }}
              className="mt-4 rounded-[28px] border border-[#0F1117]/[0.07] bg-white p-5 shadow-2xs sm:p-6"
            >
              <div className="flex items-start justify-between gap-3">
                <div>
                  <span className="font-mono text-[10.5px] uppercase tracking-[0.14em] text-[#632BF0]">
                    {store.landmark} · {store.ratingsCount2gis}
                  </span>
                  <h2 className="mt-1 font-display text-[20px] font-semibold text-[#0F1117] sm:text-[24px]">
                    {store.name}
                  </h2>
                </div>
                <button
                  type="button"
                  onClick={() =>
                    copyText(`${store.address}, ${store.floor}`, 'Адрес')
                  }
                  aria-label="Скопировать адрес"
                  className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#F4F6FB] text-[#0F1117] transition-transform active:scale-90"
                >
                  <Copy className="h-4 w-4" />
                </button>
              </div>

              <div className="mt-4 space-y-2.5 text-[14px]">
                <div className="flex items-start gap-2.5">
                  <MapPin className="mt-0.5 h-4.5 w-4.5 shrink-0 text-[#632BF0]" />
                  <div>
                    <div className="font-semibold text-[#0F1117]">
                      {store.address}
                    </div>
                    <div className="text-[12.5px] text-[#64687A]">
                      {store.floor}
                    </div>
                  </div>
                </div>

                <div className="flex items-center gap-2.5">
                  <Clock className="h-4.5 w-4.5 shrink-0 text-[#38BDF8]" />
                  <span className="font-medium text-[#0F1117]">
                    {store.hours}
                  </span>
                </div>
              </div>

              <div className="mt-5 grid gap-2 border-t border-[#0F1117]/[0.07] pt-4 sm:grid-cols-2">
                {store.features.map((feat) => (
                  <div
                    key={feat}
                    className="flex items-start gap-2 rounded-xl bg-[#F4F6FB] px-3 py-2.5 text-[12px] font-medium text-[#0F1117]"
                  >
                    <Check className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#632BF0]" />
                    <span>{feat}</span>
                  </div>
                ))}
              </div>

              <div className="mt-5 flex flex-wrap gap-2.5">
                <a
                  href={store.twogisUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="bg-ibig-gradient inline-flex flex-1 items-center justify-center gap-2 rounded-full px-5 py-3.5 text-[13px] font-semibold text-white shadow-[0_8px_22px_rgba(99,43,240,0.36)] transition-transform active:scale-96"
                >
                  <Navigation className="h-4 w-4" />
                  Открыть в 2ГИС
                </a>
                <a
                  href={store.yandexMapsUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex flex-1 items-center justify-center gap-2 rounded-full border border-[#0F1117]/15 bg-[#F4F6FB] px-5 py-3.5 text-[13px] font-semibold text-[#0F1117] transition-colors hover:bg-[#E7EBF5]"
                >
                  Яндекс Карты
                  <ArrowUpRight className="h-4 w-4" />
                </a>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>

        {/* Direct Contacts & Socials */}
        <div className="min-w-0 space-y-4 lg:col-span-5">
          <div className="relative overflow-hidden rounded-[28px] bg-[#0F1117] p-5 text-white sm:p-6">
            <div className="bg-obsidian-grid pointer-events-none absolute inset-0 opacity-65" />
            <div className="relative z-10">
              <span className="font-mono text-[10.5px] uppercase tracking-[0.15em] text-[#38BDF8]">
                Единая линия iBig Store
              </span>
              <a
                href={BRAND_CONTACTS.phoneHref}
                className="mt-2 flex items-center gap-3 font-display text-[22px] font-bold tracking-[-0.02em] text-white hover:text-[#38BDF8] sm:text-[26px]"
              >
                <Phone className="h-5 w-5 text-[#38BDF8]" />
                {BRAND_CONTACTS.phone}
              </a>
              <p className="mt-1 font-mono text-[12px] text-white/60">
                Мобильный: {BRAND_CONTACTS.phoneMobile}
              </p>

              <div className="mt-5 space-y-2.5">
                <a
                  href={BRAND_CONTACTS.telegramUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="flex items-center justify-between rounded-2xl border border-white/12 bg-white/[0.07] px-4 py-3.5 transition-colors hover:border-[#38BDF8]/60 hover:bg-white/[0.12] active:scale-[0.98]"
                >
                  <span className="flex items-center gap-3">
                    <Send className="h-4 w-4 text-[#38BDF8]" />
                    <span className="flex flex-col">
                      <span className="text-[10.5px] font-medium text-white/50">
                        Telegram-менеджер
                      </span>
                      <span className="font-mono text-[13.5px] font-semibold text-white">
                        @ibig_bot
                      </span>
                    </span>
                  </span>
                  <ArrowUpRight className="h-4 w-4 text-white/55" />
                </a>

                <a
                  href={BRAND_CONTACTS.instagramUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="flex items-center justify-between rounded-2xl border border-white/12 bg-white/[0.07] px-4 py-3.5 transition-colors hover:border-[#632BF0]/60 hover:bg-white/[0.12] active:scale-[0.98]"
                >
                  <span className="flex items-center gap-3">
                    <svg
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      className="h-4 w-4 text-[#857BFF]"
                    >
                      <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
                      <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
                      <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
                    </svg>
                    <span className="flex flex-col">
                      <span className="text-[10.5px] font-medium text-white/50">
                        Instagram · {BRAND_CONTACTS.instagramFollowers} подписчиков
                      </span>
                      <span className="font-mono text-[13.5px] font-semibold text-white">
                        {BRAND_CONTACTS.instagramHandle}
                      </span>
                    </span>
                  </span>
                  <ArrowUpRight className="h-4 w-4 text-white/55" />
                </a>

                <a
                  href={BRAND_CONTACTS.udsUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="flex items-center justify-between rounded-2xl border border-white/12 bg-white/[0.07] px-4 py-3.5 transition-colors hover:border-[#4ADE80]/60 hover:bg-white/[0.12] active:scale-[0.98]"
                >
                  <span className="flex items-center gap-3">
                    <Sparkles className="h-4 w-4 text-[#4ADE80]" />
                    <span className="flex flex-col">
                      <span className="text-[10.5px] font-medium text-white/50">
                        Бонусная программа UDS
                      </span>
                      <span className="font-mono text-[13.5px] font-semibold text-white">
                        +2 000 бонусов
                      </span>
                    </span>
                  </span>
                  <ArrowUpRight className="h-4 w-4 text-white/55" />
                </a>
              </div>
            </div>
          </div>

          <div className="rounded-[24px] border border-[#0F1117]/[0.07] bg-white p-5 text-[12.5px] text-[#64687A]">
            <div className="font-display text-[13.5px] font-semibold text-[#0F1117]">
              Реквизиты магазина
            </div>
            <div className="mt-2 space-y-1">
              <div>{BRAND_CONTACTS.legalName}</div>
              <div className="font-mono text-[11.5px]">{BRAND_CONTACTS.inn}</div>
              <div>Email: {BRAND_CONTACTS.email}</div>
            </div>
          </div>
        </div>
      </div>

      {/* Real 2GIS Reviews right on Stores page too */}
      <RevealSection>
        <ReviewsMarquee />
      </RevealSection>
    </motion.div>
  )
}
