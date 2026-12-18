import type { ReactNode } from 'react'
import { motion } from 'motion/react'
import { EASE_EDITORIAL } from '../lib/motion'

interface RevealSectionProps {
  children: ReactNode
  className?: string
  delay?: number
  y?: number
}

export function RevealSection({
  children,
  className = '',
  delay = 0,
  y = 18,
}: RevealSectionProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.1 }}
      transition={{
        duration: 0.52,
        delay,
        ease: EASE_EDITORIAL,
      }}
      className={className}
    >
      {children}
    </motion.div>
  )
}
