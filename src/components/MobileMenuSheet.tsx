import { useEffect } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { AnimatePresence, motion } from 'motion/react'
import {
  ArrowLeftRight,
  ArrowUpRight,
  CreditCard,
  Heart,
  MapPin,
  Phone,
  Send,
  ShoppingBag,
  Wrench,
  X,
} from 'lucide-react'
import { useStore } from '../context/StoreContext'
import { BRAND_CONTACTS } from '../data/catalog'
import { IBigLogo } from './IBigLogo'
import { APPLE_EASE } from '../lib/motion'
import { useScrollLock } from '../lib/useScrollLock'
import { ModalPortal } from './ModalPortal'

const MENU_ITEMS = [
  {
    to: '/trade-in',
    title: 'Trade-in',
    sub: 'Оценка за 5 минут · бонус до +10 000 ₽',
    icon: ArrowLeftRight,
    grad: 'from-[#632BF0] to-[#38BDF8]',
  },
  {
    to: '/credit',
    title: 'Кредит FINBOX и UDS',
    sub: 'Рассрочка в 5+ банках и 2 000 бонусов',
    icon: CreditCard,
    grad: 'from-[#4640E8] to-[#8B5CF6]',
  },
  {
    to: '/service',
    title: 'ibig-service · Ремонт',
    sub: 'Рейтинг 4.9 ★ · банки iOS · подменный iPhone',
    icon: Wrench,
    grad: 'from-[#0284C7] to-[#38BDF8]',
  },
  {
    to: '/stores',
    title: 'Магазины и 2ГИС',
    sub: 'КТК GALAXY и ТРЦ FORUM · 5.0 ★ в 2ГИС',
    icon: MapPin,
    grad: 'from-[#16A34A] to-[#38BDF8]',
  },
  {
    to: '/favorites',
    title: 'Избранное',
    sub: 'Сохранённые устройства для сравнения',
    icon: Heart,
    grad: 'from-[#7C3AED] to-[#EC4899]',
    badgeKey: 'fav' as const,
  },
  {
    to: '/cart',
    title: 'Корзина',
    sub: 'Резерв и быстрое оформление заказа',
    icon: ShoppingBag,
    grad: 'from-[#3B5AEF] to-[#269CEB]',
    badgeKey: 'cart' as const,
  },
]

/**
 * Apple.com-inspired full-viewport staggered mobile menu curtain.
 */
export function MobileMenuSheet() {
  const { isMenuOpen, setMenuOpen, favorites, cartCount } = useStore()
  const { pathname } = useLocation()

  useScrollLock(isMenuOpen)

  useEffect(() => {
    setMenuOpen(false)
  }, [pathname, setMenuOpen])

  useEffect(() => {
    if (!isMenuOpen) return
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMenuOpen(false)
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [isMenuOpen, setMenuOpen])

  return (
    <ModalPortal>
      <AnimatePresence>
        {isMenuOpen && (
          <motion.div
            key="apple-mobile-menu"
            role="dialog"
            aria-modal="true"
            aria-label="Меню разделов iBig Store"
            initial={{
              opacity: 0,
              clipPath: 'inset(0% 0% 100% 0% round 0px)',
            }}
            animate={{
              opacity: 1,
              clipPath: 'inset(0% 0% 0% 0% round 0px)',
            }}
            exit={{
              opacity: 0,
              clipPath: 'inset(0% 0% 100% 0% round 0px)',
              transition: { duration: 0.34, ease: APPLE_EASE },
            }}
            transition={{ duration: 0.44, ease: APPLE_EASE }}
            className="no-scrollbar fixed inset-0 z-[60] flex flex-col overflow-x-hidden overflow-y-auto overscroll-contain bg-[#0A0C12]/97 px-4 pb-8 pt-5 text-white backdrop-blur-2xl lg:hidden"
          >
          {/* Ambient glow */}
          <div
            className="pointer-events-none fixed -right-20 -top-20 h-64 w-64 rounded-full opacity-40 blur-3xl"
            style={{
              background:
                'radial-gradient(circle, rgba(99,43,240,0.6), rgba(56,189,248,0.25) 60%, transparent)',
            }}
          />

          {/* Top Bar inside Menu */}
          <div className="relative z-10 flex items-center justify-between">
            <IBigLogo inverted size="md" />
            <motion.button
              type="button"
              whileTap={{ scale: 0.88 }}
              onClick={() => setMenuOpen(false)}
              aria-label="Закрыть меню"
              className="flex h-10 w-10 items-center justify-center rounded-full border border-white/15 bg-white/10 text-white"
            >
              <X className="h-5 w-5" />
            </motion.button>
          </div>

          <span className="relative z-10 mt-5 font-mono text-[11px] uppercase tracking-[0.16em] text-[#7DD3FC]">
            Разделы iBig Store
          </span>

          {/* Staggered Cascade Menu Links */}
          <nav className="relative z-10 mt-3 space-y-2.5">
            {MENU_ITEMS.map((item, idx) => {
              const Icon = item.icon
              const active = pathname === item.to
              const badgeVal =
                item.badgeKey === 'fav'
                  ? favorites.length
                  : item.badgeKey === 'cart'
                    ? cartCount
                    : 0

              return (
                <motion.div
                  key={item.to}
                  initial={{ opacity: 0, y: 18 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{
                    duration: 0.38,
                    delay: 0.08 + idx * 0.045,
                    ease: APPLE_EASE,
                  }}
                >
                  <Link
                    to={item.to}
                    onClick={() => setMenuOpen(false)}
                    className={`group flex items-center gap-3.5 rounded-[22px] border p-3.5 transition-all active:scale-[0.98] ${
                      active
                        ? 'border-[#632BF0]/70 bg-white/12'
                        : 'border-white/10 bg-white/[0.05] hover:bg-white/[0.09]'
                    }`}
                  >
                    <span
                      className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br ${item.grad} text-white shadow-md`}
                    >
                      <Icon className="h-5 w-5" />
                    </span>
                    <div className="min-w-0 flex-1">
                      <div className="flex items-center gap-2">
                        <span className="font-display text-[15px] font-semibold tracking-[-0.02em] text-white">
                          {item.title}
                        </span>
                        {badgeVal > 0 && (
                          <span className="rounded-full bg-[#38BDF8] px-2 py-0.5 font-mono text-[11px] font-bold text-[#0F1117]">
                            {badgeVal}
                          </span>
                        )}
                      </div>
                      <p className="mt-0.5 text-[12px] leading-snug text-white/62">
                        {item.sub}
                      </p>
                    </div>
                    <ArrowUpRight className="h-4.5 w-4.5 shrink-0 text-white/40 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-white" />
                  </Link>
                </motion.div>
              )
            })}
          </nav>

          {/* Unified Quick Contacts Row */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.42, delay: 0.36, ease: APPLE_EASE }}
            className="relative z-10 mt-6 grid grid-cols-2 gap-2.5"
          >
            <a
              href={BRAND_CONTACTS.phoneHref}
              className="flex flex-col rounded-2xl border border-white/10 bg-white/[0.06] px-3.5 py-3 transition-transform active:scale-96"
            >
              <span className="flex items-center gap-1.5 font-mono text-[11px] uppercase tracking-[0.08em] text-white/55">
                <Phone className="h-3 w-3 text-[#38BDF8]" />
                Позвонить
              </span>
              <span className="mt-1 font-mono text-[12.5px] font-semibold text-white">
                {BRAND_CONTACTS.phone}
              </span>
            </a>

            <a
              href={BRAND_CONTACTS.telegramUrl}
              target="_blank"
              rel="noreferrer"
              className="flex flex-col rounded-2xl border border-white/10 bg-white/[0.06] px-3.5 py-3 transition-transform active:scale-96"
            >
              <span className="flex items-center gap-1.5 font-mono text-[11px] uppercase tracking-[0.08em] text-white/55">
                <Send className="h-3 w-3 text-[#38BDF8]" />
                Telegram
              </span>
              <span className="mt-1 font-mono text-[12.5px] font-semibold text-white">
                @ibig_bot
              </span>
            </a>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
    </ModalPortal>
  )
}
