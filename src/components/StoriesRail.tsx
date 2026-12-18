import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { AnimatePresence, motion } from 'motion/react'
import { ArrowRight, ChevronLeft, ChevronRight, X } from 'lucide-react'
import { STORY_HIGHLIGHTS } from '../data/catalog'
import { EASE_EDITORIAL, SHEET_BACKDROP, SPRING_SNAPPY } from '../lib/motion'
import { useScrollLock } from '../lib/useScrollLock'
import { ModalPortal } from './ModalPortal'

const STORY_DURATION_MS = 5800

export function StoriesRail() {
  const [activeIdx, setActiveIdx] = useState<number | null>(null)
  const [seenIds, setSeenIds] = useState<string[]>([])

  useScrollLock(activeIdx !== null)

  const activeStory =
    activeIdx !== null ? STORY_HIGHLIGHTS[activeIdx] ?? null : null

  const openStory = (idx: number) => {
    setActiveIdx(idx)
    const id = STORY_HIGHLIGHTS[idx]?.id
    if (id) {
      setSeenIds((prev) => (prev.includes(id) ? prev : [...prev, id]))
    }
  }

  const nextStory = () => {
    setActiveIdx((prev) => {
      if (prev === null) return null
      if (prev + 1 >= STORY_HIGHLIGHTS.length) return null
      const next = prev + 1
      const id = STORY_HIGHLIGHTS[next]?.id
      if (id) setSeenIds((s) => (s.includes(id) ? s : [...s, id]))
      return next
    })
  }

  const prevStory = () => {
    setActiveIdx((prev) => {
      if (prev === null) return null
      return Math.max(0, prev - 1)
    })
  }

  useEffect(() => {
    if (activeIdx === null) return
    const timer = window.setTimeout(nextStory, STORY_DURATION_MS)
    return () => window.clearTimeout(timer)
  }, [activeIdx])

  useEffect(() => {
    if (activeIdx === null) return
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setActiveIdx(null)
      if (e.key === 'ArrowRight') nextStory()
      if (e.key === 'ArrowLeft') prevStory()
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [activeIdx])

  return (
    <>
      {/* Tactile Instagram-Style Highlights Bar with Soft Edge Fade */}
      <div className="rail-fade-right mb-2.5 flex gap-2.5 overflow-x-auto py-0.5 pr-6 no-scrollbar sm:mb-3 sm:gap-3">
        {STORY_HIGHLIGHTS.map((story, idx) => {
          const seen = seenIds.includes(story.id)
          return (
            <motion.button
              key={story.id}
              type="button"
              whileTap={{ scale: 0.91 }}
              transition={SPRING_SNAPPY}
              onClick={() => openStory(idx)}
              className="group flex w-[62px] shrink-0 flex-col items-center gap-1 focus:outline-none sm:w-[68px] sm:gap-1.5"
            >
              <span
                className={`relative flex h-[54px] w-[54px] items-center justify-center rounded-full p-[2.5px] transition-transform duration-300 group-hover:scale-105 sm:h-[62px] sm:w-[62px] ${
                  seen ? 'bg-[#CBD2E1]' : 'bg-ibig-story-ring shadow-[0_6px_18px_rgba(99,43,240,0.22)]'
                }`}
              >
                <span className="flex h-full w-full items-center justify-center overflow-hidden rounded-full border-2 border-[#F4F6FB] bg-[#0F1117]">
                  <img
                    src={story.image}
                    alt={story.label}
                    className="h-full w-full object-cover"
                    loading="eager"
                  />
                </span>
              </span>
              <span className="w-full truncate text-center text-[11px] font-medium text-[#0F1117]/85">
                {story.label}
              </span>
            </motion.button>
          )
        })}
      </div>

      {/* Fullscreen Fluid Story Viewer Modal (Portaled to document.body) */}
      <ModalPortal>
        <AnimatePresence>
          {activeStory && activeIdx !== null && (
            <div
              role="dialog"
              aria-modal="true"
              aria-label={activeStory.title}
              className="fixed inset-0 z-[65] flex items-center justify-center p-2.5 sm:p-5"
            >
            <motion.div
              variants={SHEET_BACKDROP}
              initial="hidden"
              animate="visible"
              exit="exit"
              onClick={() => setActiveIdx(null)}
              className="absolute inset-0 bg-[#0F1117]/84 backdrop-blur-md"
            />

            <motion.div
              key={activeStory.id}
              initial={{ opacity: 0, scale: 0.92, y: 24 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.93, y: 20 }}
              transition={{ duration: 0.3, ease: EASE_EDITORIAL }}
              drag="y"
              dragConstraints={{ top: 0, bottom: 0 }}
              dragElastic={{ top: 0.08, bottom: 0.45 }}
              onDragEnd={(_, info) => {
                if (info.offset.y > 100 || info.velocity.y > 420) {
                  setActiveIdx(null)
                }
              }}
              className="relative z-10 flex h-[min(84dvh,680px)] w-full max-w-[390px] flex-col overflow-hidden rounded-[32px] bg-[#0F1117] text-white shadow-[0_28px_80px_rgba(0,0,0,0.65)]"
            >
              {/* Background Image with Slow Ken Burns */}
              <motion.img
                key={`img-${activeStory.id}`}
                src={activeStory.image}
                alt={activeStory.title}
                initial={{ scale: 1.09, opacity: 0.7 }}
                animate={{ scale: 1, opacity: 1 }}
                transition={{ duration: 5.8, ease: 'linear' }}
                className="absolute inset-0 h-full w-full object-cover"
              />
              <div
                className="pointer-events-none absolute inset-0"
                style={{
                  background: `linear-gradient(180deg, rgba(15,17,23,0.72) 0%, rgba(15,17,23,0.12) 40%, rgba(15,17,23,0.92) 82%, rgba(15,17,23,0.98) 100%)`,
                }}
              />

              {/* Top Progress Bars */}
              <div className="relative z-20 px-4 pt-3.5">
                <div className="grid grid-cols-6 gap-1.5">
                  {STORY_HIGHLIGHTS.map((s, idx) => (
                    <div
                      key={s.id}
                      className="h-[3px] overflow-hidden rounded-full bg-white/25"
                    >
                      {idx < activeIdx ? (
                        <div className="h-full w-full bg-white" />
                      ) : idx === activeIdx ? (
                        <motion.div
                          key={`prog-${activeStory.id}`}
                          initial={{ scaleX: 0 }}
                          animate={{ scaleX: 1 }}
                          transition={{
                            duration: STORY_DURATION_MS / 1000,
                            ease: 'linear',
                          }}
                          className="h-full w-full origin-left bg-white"
                        />
                      ) : null}
                    </div>
                  ))}
                </div>

                {/* Story Header */}
                <div className="mt-3 flex items-center justify-between">
                  <div className="flex items-center gap-2.5">
                    <span
                      className="flex h-8 w-8 items-center justify-center rounded-full text-[12px] font-bold text-white shadow-sm"
                      style={{
                        backgroundImage: `linear-gradient(135deg, ${activeStory.accentFrom}, ${activeStory.accentTo})`,
                      }}
                    >
                      iB
                    </span>
                    <div>
                      <div className="text-[12.5px] font-semibold leading-tight">
                        ibigstore.ru
                      </div>
                      <div className="font-mono text-[11px] text-white/75">
                        {activeStory.badge}
                      </div>
                    </div>
                  </div>

                  <button
                    type="button"
                    onClick={() => setActiveIdx(null)}
                    aria-label="Закрыть историю"
                    className="flex h-9 w-9 items-center justify-center rounded-full bg-white/14 text-white backdrop-blur-xs active:scale-90"
                  >
                    <X className="h-4.5 w-4.5" />
                  </button>
                </div>
              </div>

              {/* Tap Left / Right Invisible Zones */}
              <div className="relative z-10 flex flex-1">
                <button
                  type="button"
                  onClick={prevStory}
                  aria-label="Предыдущая история"
                  className="flex flex-1 items-center justify-start pl-2 text-white/0 transition-colors hover:text-white/70 focus:outline-none"
                >
                  <ChevronLeft className="h-7 w-7" />
                </button>
                <button
                  type="button"
                  onClick={nextStory}
                  aria-label="Следующая история"
                  className="flex flex-1 items-center justify-end pr-2 text-white/0 transition-colors hover:text-white/70 focus:outline-none"
                >
                  <ChevronRight className="h-7 w-7" />
                </button>
              </div>

              {/* Bottom Editorial Caption + Conversion CTA */}
              <motion.div
                key={`txt-${activeStory.id}`}
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.34, ease: EASE_EDITORIAL }}
                className="relative z-20 px-5 pb-6"
              >
                <span
                  className="inline-flex rounded-full px-3 py-1 font-mono text-[11px] font-semibold uppercase tracking-[0.1em] text-white"
                  style={{
                    backgroundImage: `linear-gradient(120deg, ${activeStory.accentFrom}, ${activeStory.accentTo})`,
                  }}
                >
                  {activeStory.label}
                </span>
                <h3 className="mt-2.5 font-display text-[21px] font-semibold leading-[1.18] tracking-[-0.02em] text-white">
                  {activeStory.title}
                </h3>
                <p className="mt-2 text-[13px] leading-relaxed text-white/78">
                  {activeStory.description}
                </p>

                <Link
                  to={activeStory.ctaTo}
                  onClick={() => setActiveIdx(null)}
                  className="bg-ibig-gradient mt-5 flex w-full items-center justify-center gap-2 rounded-full py-3.5 text-[13.5px] font-semibold text-white shadow-[0_10px_28px_rgba(99,43,240,0.42)] transition-transform active:scale-96"
                >
                  {activeStory.ctaLabel}
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </motion.div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
      </ModalPortal>
    </>
  )
}
