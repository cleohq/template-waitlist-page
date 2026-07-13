'use client'

import { useEffect, useRef } from 'react'

export interface ConfirmDialogProps {
  /** Whether the dialog is open. */
  open: boolean
  /** Title shown above the message. */
  title: string
  /** Body copy explaining the action. */
  message: string
  /** Accept-button label. Default `'Confirm'`. */
  acceptLabel?: string
  /** Cancel-button label. Default `'Cancel'`. */
  cancelLabel?: string
  /** Style the accept button as destructive (red). */
  destructive?: boolean
  /** Disable the buttons while the parent runs the action. */
  pending?: boolean
  onAccept: () => void
  onCancel: () => void
}

export default function ConfirmDialog({
  open,
  title,
  message,
  acceptLabel = 'Confirm',
  cancelLabel = 'Cancel',
  destructive = false,
  pending = false,
  onAccept,
  onCancel,
}: ConfirmDialogProps) {
  const acceptRef = useRef<HTMLButtonElement | null>(null)
  const previousFocusRef = useRef<HTMLElement | null>(null)
  const dialogRef = useRef<HTMLDivElement | null>(null)

  // Focus management — capture the previously-focused element on open,
  // restore it on close, focus the accept button when shown.
  useEffect(() => {
    if (open) {
      previousFocusRef.current = (typeof document !== 'undefined'
        ? (document.activeElement as HTMLElement | null)
        : null)
      // Defer focus until after render.
      const timer = setTimeout(() => acceptRef.current?.focus(), 0)
      return () => clearTimeout(timer)
    }
    previousFocusRef.current?.focus?.()
    return undefined
  }, [open])

  // Esc to cancel.
  useEffect(() => {
    if (!open) return undefined
    function onKey(e: KeyboardEvent) {
      if (e.key === 'Escape' && !pending) {
        e.stopPropagation()
        onCancel()
      }
      if (e.key === 'Tab') {
        // Trap focus inside the dialog.
        const focusable = dialogRef.current?.querySelectorAll<HTMLElement>(
          'button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])',
        )
        if (!focusable || focusable.length === 0) return
        const first = focusable[0]
        const last = focusable[focusable.length - 1]
        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault()
          last.focus()
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault()
          first.focus()
        }
      }
    }
    document.addEventListener('keydown', onKey)
    return () => document.removeEventListener('keydown', onKey)
  }, [open, pending, onCancel])

  if (!open) return null

  return (
    <div
      className="fixed inset-0 z-[1000] flex items-center justify-center bg-ink/40 p-4"
      onClick={() => !pending && onCancel()}
      role="presentation"
    >
      <div
        ref={dialogRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby="cleo-confirm-title"
        aria-describedby="cleo-confirm-body"
        onClick={(e) => e.stopPropagation()}
        className="bg-bg rounded-lg shadow-xl border border-ink/10 max-w-md w-full p-5 space-y-4"
      >
        <h2 id="cleo-confirm-title" className="text-lg font-semibold text-ink">{title}</h2>
        <p id="cleo-confirm-body" className="text-sm text-ink-soft">{message}</p>
        <div className="flex justify-end gap-2 pt-2">
          <button
            type="button"
            onClick={onCancel}
            disabled={pending}
            className="px-4 py-2 text-sm rounded-md border border-ink/15 text-ink hover:bg-ink/5 disabled:opacity-50"
          >
            {cancelLabel}
          </button>
          <button
            ref={acceptRef}
            type="button"
            onClick={onAccept}
            disabled={pending}
            className={[
              'px-4 py-2 text-sm rounded-md font-medium disabled:opacity-50',
              destructive
                ? 'bg-red-600 hover:bg-red-700 text-white'
                : 'bg-gold hover:bg-gold/90 text-ink',
            ].join(' ')}
          >
            {pending ? 'Working…' : acceptLabel}
          </button>
        </div>
      </div>
    </div>
  )
}
