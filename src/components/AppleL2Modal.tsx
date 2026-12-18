import { useEffect } from 'react'
import { AnimatePresence, motion } from 'motion/react'
import { X } from 'lucide-react'
import { useScrollLock } from '../lib/useScrollLock'
import { ModalPortal } from './ModalPortal'

const APPLE_EASE: [number, number, number, number] = [0.16, 1, 0.3, 1]

interface AppleL2ModalProps {
  open: boolean
  onClose: () => void
  eyebrow: string
  title: string
  children: React.ReactNode
}

/**
 * Inspired directly by Apple's /ipad-pro/ L2Modal:
 * Blurred dark scrim + clip-path inset morphing card (round 28px) +
 * floating circular × dismiss button anchored at bottom-center.
 */
export function AppleL2Modal({
  open,
  onClose,
  eyebrow,
  title,
  children,
}: AppleL2ModalProps) {
  useScrollLock(open)

  useEffect(() => {
    if (!open) return
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose()
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [open, onClose])

  return (
    <ModalPortal>
      <AnimatePresence>
        {open && (
          <div
            role="dialog"
            aria-modal="true"
            className="fixed inset-0 z-[60] flex items-center justify-center p-3 sm:p-6"
          >
          {/* Blurred Scrim */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.28 }}
            onClick={onClose}
            className="absolute inset-0 bg-[#07080D]/76 backdrop-blur-xl"
          />

          {/* Clip-Path Morphing Sheet */}
          <motion.div
            initial={{
              opacity: 0,
              scale: 0.92,
              y: 28,
              clipPath: 'inset(10% 6% 10% 6% round 32px)',
            }}
            animate={{
              opacity: 1,
              scale: 1,
              y: 0,
              clipPath: 'inset(0% 0% 0% 0% round 28px)',
            }}
            exit={{
              opacity: 0,
              scale: 0.94,
              y: 24,
              clipPath: 'inset(8% 5% 8% 5% round 32px)',
            }}
            transition={{ duration: 0.44, ease: APPLE_EASE }}
            className="relative z-10 flex max-h-[82dvh] w-full max-w-[480px] flex-col overflow-hidden rounded-[28px] border border-white/12 bg-[#12141D] text-white shadow-[0_28px_80px_rgba(0,0,0,0.65)]"
          >
            <div className="no-scrollbar flex-1 overflow-y-auto overscroll-contain p-5 pb-28 sm:p-7 sm:pb-32">
              <span className="inline-flex items-center gap-1.5 font-mono text-[11px] uppercase tracking-[0.14em] text-[#38BDF8]">
                <span className="h-1.5 w-1.5 rounded-full bg-[#38BDF8]" />
                {eyebrow}
              </span>
              <h3 className="mt-2 font-display text-[22px] font-semibold leading-[1.16] tracking-[-0.03em] text-white sm:text-[26px]">
                {title}
              </h3>

              <div className="mt-4">{children}</div>
            </div>

            {/* Apple Floating Bottom-Center Circular × Button with deep soft fade mask */}
            <div className="pointer-events-none absolute bottom-0 left-0 right-0 flex justify-center bg-gradient-to-t from-[#12141D] via-[#12141D]/96 to-transparent pb-4 pt-14">
              <motion.button
                type="button"
                whileHover={{ scale: 1.08 }}
                whileTap={{ scale: 0.88 }}
                onClick={onClose}
                aria-label="Закрыть окно"
                className="pointer-events-auto flex h-12 w-12 items-center justify-center rounded-full border border-white/18 bg-[#242633]/95 text-white shadow-[0_10px_28px_rgba(0,0,0,0.55)] backdrop-blur-xl"
              >
                <X className="h-5 w-5" />
              </motion.button>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
    </ModalPortal>
  )
}
