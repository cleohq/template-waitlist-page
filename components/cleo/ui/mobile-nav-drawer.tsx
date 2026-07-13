'use client'

// MobileNavDrawer — Cleo template primitive.
// Standalone slide-in drawer for mobile-only navigation. Three variants
// (left / right / bottom). Esc to close, body-scroll lock, click outside
// to dismiss, focus trap on the close button.
//
// MarketingHeader has its own inlined drawer for self-contained use.
// This standalone drawer is intended for AppShell, tools, and any
// non-marketing surface that needs a mobile drawer.

import { useEffect, useRef } from 'react'

export interface MobileNavDrawerProps {
  open: boolean
  onClose: () => void
  ariaLabel?: string
  children: React.ReactNode
  variant?: 'left' | 'right' | 'bottom'
}

export default function MobileNavDrawer({
  open,
  onClose,
  ariaLabel = 'Navigation',
  children,
  variant = 'left',
}: MobileNavDrawerProps) {
  const closeRef = useRef<HTMLButtonElement | null>(null)

  useEffect(() => {
    if (!open) return
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose()
    }
    document.addEventListener('keydown', onKey)
    const prevOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    closeRef.current?.focus()
    return () => {
      document.removeEventListener('keydown', onKey)
      document.body.style.overflow = prevOverflow
    }
  }, [open, onClose])

  if (!open) return null

  const panelClass =
    variant === 'right'
      ? 'absolute top-0 right-0 bottom-0 w-[88%] max-w-sm bg-surface shadow-xl'
      : variant === 'bottom'
        ? 'absolute left-0 right-0 bottom-0 max-h-[80%] rounded-t-xl bg-surface shadow-xl'
        : 'absolute top-0 left-0 bottom-0 w-[88%] max-w-sm bg-surface shadow-xl'

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={ariaLabel}
      className="fixed inset-0 z-50 md:hidden"
    >
      <button
        type="button"
        aria-label="Close menu backdrop"
        onClick={onClose}
        className="absolute inset-0 bg-black/40"
      />
      <div className={panelClass}>
        <div className="flex items-center justify-between border-b border-line px-4 h-14">
          <span className="text-sm font-semibold text-ink">{ariaLabel}</span>
          <button
            ref={closeRef}
            type="button"
            aria-label="Close menu"
            onClick={onClose}
            className="inline-flex h-11 w-11 items-center justify-center rounded-md text-ink-soft hover:bg-surface-raised transition-colors"
          >
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
              <line x1="18" y1="6" x2="6" y2="18" />
              <line x1="6" y1="6" x2="18" y2="18" />
            </svg>
          </button>
        </div>
        <div className="overflow-y-auto p-4">{children}</div>
      </div>
    </div>
  )
}
