import type { Transition, Variants } from 'motion/react'

// Apple-calibrated buttery spring & bezier tokens (strictly GPU transform/opacity/clip-path)
export const APPLE_EASE: [number, number, number, number] = [0.16, 1, 0.3, 1]
export const EASE_EDITORIAL: [number, number, number, number] = [0.22, 1, 0.36, 1]

export const SPRING_SNAPPY: Transition = {
  type: 'spring',
  stiffness: 420,
  damping: 32,
  mass: 0.8,
}

export const SPRING_FLUID: Transition = {
  type: 'spring',
  stiffness: 240,
  damping: 28,
  mass: 0.95,
}

export const SPRING_BOUNCE: Transition = {
  type: 'spring',
  stiffness: 480,
  damping: 22,
  mass: 0.7,
}

export const SPRING_VELVET: Transition = {
  duration: 0.54,
  ease: APPLE_EASE,
}

export const PAGE_VARIANTS: Variants = {
  initial: {
    opacity: 0,
    y: 18,
    scale: 0.99,
  },
  animate: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: {
      duration: 0.44,
      ease: APPLE_EASE,
    },
  },
  exit: {
    opacity: 0,
    y: -10,
    scale: 0.994,
    transition: {
      duration: 0.22,
      ease: [0.4, 0, 1, 1],
    },
  },
}

export const STAGGER_CONTAINER: Variants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.065,
      delayChildren: 0.05,
    },
  },
}

export const FADE_UP_ITEM: Variants = {
  hidden: { opacity: 0, y: 22, scale: 0.97 },
  visible: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: {
      duration: 0.52,
      ease: APPLE_EASE,
    },
  },
}

export const SHEET_BACKDROP: Variants = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { duration: 0.28, ease: 'easeOut' } },
  exit: { opacity: 0, transition: { duration: 0.2 } },
}

export const BOTTOM_SHEET: Variants = {
  hidden: { y: '100%' },
  visible: {
    y: 0,
    transition: SPRING_FLUID,
  },
  exit: {
    y: '100%',
    transition: { duration: 0.26, ease: [0.4, 0, 1, 1] },
  },
}
