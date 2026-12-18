import { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'motion/react'
import { IBigLogo } from './IBigLogo'
import { ModalPortal } from './ModalPortal'

const APPLE_EASE: [number, number, number, number] = [0.16, 1, 0.3, 1]

interface SiteIntroVeilProps {
  onComplete?: () => void
}

/**
 * Expensive, theatrical ~1.15s Apple-inspired site opening choreography:
 * Soft violet-cyan luminance swell -> crisp brand-colored ibig mark reveal ->
 * upward clip-path veil lift revealing the storefront below.
 */
export function SiteIntroVeil({ onComplete }: SiteIntroVeilProps) {
  const [visible, setVisible] = useState(true)

  useEffect(() => {
    // Respect reduced motion immediately
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      setVisible(false)
      onComplete?.()
      return
    }

    const hideTimer = window.setTimeout(() => {
      setVisible(false)
      onComplete?.()
    }, 1050)

    return () => window.clearTimeout(hideTimer)
  }, [onComplete])

  return (
    <ModalPortal>
      <AnimatePresence>
        {visible && (
        <motion.div
          key="site-intro-veil"
          initial={{ clipPath: 'inset(0% 0% 0% 0% round 0px)' }}
          exit={{
            clipPath: 'inset(0% 0% 100% 0% round 0px 0px 36px 36px)',
            transition: { duration: 0.68, ease: APPLE_EASE },
          }}
          className="fixed inset-0 z-[100] flex flex-col items-center justify-center overflow-hidden bg-[#07080D] px-6 text-white"
        >
          {/* Ambient radial luminance bloom (pure GPU transform/opacity) */}
          <motion.div
            initial={{ opacity: 0, scale: 0.65 }}
            animate={{ opacity: 0.9, scale: 1.12 }}
            exit={{ opacity: 0, scale: 1.3 }}
            transition={{ duration: 0.9, ease: APPLE_EASE }}
            className="pointer-events-none absolute h-[320px] w-[320px] rounded-full blur-3xl sm:h-[420px] sm:w-[420px]"
            style={{
              background:
                'radial-gradient(circle, rgba(99,43,240,0.48) 0%, rgba(56,189,248,0.28) 46%, transparent 72%)',
            }}
          />

          {/* Subtle dot grid */}
          <div className="bg-obsidian-grid pointer-events-none absolute inset-0 opacity-60" />

          {/* Enlarged Brand Logo Reveal */}
          <motion.div
            initial={{ opacity: 0, scale: 0.88, y: 14 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, y: -22, scale: 0.96 }}
            transition={{ duration: 0.62, ease: APPLE_EASE }}
            className="relative z-10 flex flex-col items-center"
          >
            <IBigLogo inverted size="xl" />

            <motion.div
              initial={{ opacity: 0, y: 8, letterSpacing: '0.32em' }}
              animate={{ opacity: 0.78, y: 0, letterSpacing: '0.2em' }}
              transition={{ duration: 0.65, delay: 0.18, ease: APPLE_EASE }}
              className="mt-4 font-mono text-[11px] uppercase text-[#7DD3FC]"
            >
              Главный по Яблокам · Улан-Удэ
            </motion.div>

            {/* Whisper-thin progress line */}
            <div className="mt-6 h-[2px] w-28 overflow-hidden rounded-full bg-white/12">
              <motion.div
                initial={{ scaleX: 0 }}
                animate={{ scaleX: 1 }}
                transition={{ duration: 0.95, ease: APPLE_EASE }}
                className="bg-ibig-gradient h-full w-full origin-left rounded-full"
              />
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
    </ModalPortal>
  )
}
