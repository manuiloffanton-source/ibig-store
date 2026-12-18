import type { ReactNode } from 'react'
import { createPortal } from 'react-dom'

/**
 * Mounts overlays directly onto document.body so fixed modals, drawers, and
 * bottom sheets can never be trapped inside ancestor transform / opacity /
 * clip-path stacking contexts (e.g. Framer Motion route transitions).
 */
export function ModalPortal({ children }: { children: ReactNode }) {
  if (typeof document === 'undefined') return null
  return createPortal(children, document.body)
}
