'use client'

import { createContext, useCallback, useContext, useEffect, useId, useRef, useState } from 'react'

export type ToastVariant = 'success' | 'error' | 'info'

export interface Toast {
  id: string
  message: string
  variant: ToastVariant
  durationMs: number
}

interface ToastContextValue {
  push: (message: string, opts?: { variant?: ToastVariant; durationMs?: number }) => string
  success: (message: string, durationMs?: number) => string
  error: (message: string, durationMs?: number) => string
  info: (message: string, durationMs?: number) => string
  dismiss: (id: string) => void
  clear: () => void
}

const ToastContext = createContext<ToastContextValue | null>(null)
const DEFAULT_DURATION = 4000

export function useToast(): ToastContextValue {
  const ctx = useContext(ToastContext)
  if (!ctx) {
    throw new Error('useToast must be used inside <ToastProvider>')
  }
  return ctx
}

export interface ToastProviderProps {
  children: React.ReactNode
  /** Where to render the toast stack. Default `'bottom-right'`. */
  position?: 'top-right' | 'top-left' | 'bottom-right' | 'bottom-left' | 'top-center' | 'bottom-center'
  /** Maximum visible toasts before older ones are evicted. Default 5. */
  max?: number
}

export default function ToastProvider({ children, position = 'bottom-right', max = 5 }: ToastProviderProps) {
  const [toasts, setToasts] = useState<Toast[]>([])
  const counterRef = useRef(0)
  const idPrefix = useId()
  const timersRef = useRef(new Map<string, ReturnType<typeof setTimeout>>())

  const dismiss = useCallback((id: string) => {
    setToasts((prev) => prev.filter((t) => t.id !== id))
    const timer = timersRef.current.get(id)
    if (timer) {
      clearTimeout(timer)
      timersRef.current.delete(id)
    }
  }, [])

  const push = useCallback(
    (message: string, opts?: { variant?: ToastVariant; durationMs?: number }) => {
      counterRef.current += 1
      const id = `${idPrefix}-toast-${counterRef.current}`
      const variant = opts?.variant ?? 'info'
      const durationMs = opts?.durationMs ?? DEFAULT_DURATION
      setToasts((prev) => [...prev.slice(-(max - 1)), { id, message, variant, durationMs }])
      const timer = setTimeout(() => dismiss(id), durationMs)
      timersRef.current.set(id, timer)
      return id
    },
    [dismiss, idPrefix, max],
  )

  const success = useCallback((m: string, d?: number) => push(m, { variant: 'success', durationMs: d }), [push])
  const error   = useCallback((m: string, d?: number) => push(m, { variant: 'error',   durationMs: d }), [push])
  const info    = useCallback((m: string, d?: number) => push(m, { variant: 'info',    durationMs: d }), [push])

  const clear = useCallback(() => {
    for (const t of timersRef.current.values()) clearTimeout(t)
    timersRef.current.clear()
    setToasts([])
  }, [])

  useEffect(() => () => {
    for (const t of timersRef.current.values()) clearTimeout(t)
    timersRef.current.clear()
  }, [])

  const positionClass = positionToClass(position)

  return (
    <ToastContext.Provider value={{ push, success, error, info, dismiss, clear }}>
      {children}
      <div
        className={['fixed z-[1000] flex flex-col gap-2 pointer-events-none', positionClass].join(' ')}
        aria-live="polite"
        aria-atomic="false"
      >
        {toasts.map((t) => (
          <div
            key={t.id}
            role={t.variant === 'error' ? 'alert' : 'status'}
            className={[
              'pointer-events-auto rounded-md shadow-lg text-sm px-4 py-3 max-w-sm flex items-start gap-3',
              variantStyles(t.variant),
            ].join(' ')}
          >
            <span aria-hidden="true">{variantIcon(t.variant)}</span>
            <span className="flex-1">{t.message}</span>
            <button
              type="button"
              aria-label="Dismiss notification"
              onClick={() => dismiss(t.id)}
              className="opacity-70 hover:opacity-100 transition-opacity"
            >
              ×
            </button>
          </div>
        ))}
      </div>
    </ToastContext.Provider>
  )
}

function positionToClass(p: ToastProviderProps['position']): string {
  switch (p) {
    case 'top-right':    return 'top-4 right-4 items-end'
    case 'top-left':     return 'top-4 left-4 items-start'
    case 'bottom-left':  return 'bottom-4 left-4 items-start'
    case 'top-center':   return 'top-4 left-1/2 -translate-x-1/2 items-center'
    case 'bottom-center': return 'bottom-4 left-1/2 -translate-x-1/2 items-center'
    case 'bottom-right':
    default:             return 'bottom-4 right-4 items-end'
  }
}

function variantStyles(v: ToastVariant): string {
  switch (v) {
    case 'success': return 'bg-emerald-50 text-emerald-900 border border-emerald-200'
    case 'error':   return 'bg-red-50 text-red-900 border border-red-200'
    case 'info':
    default:        return 'bg-surface-raised text-ink border border-line'
  }
}

function variantIcon(v: ToastVariant): string {
  switch (v) {
    case 'success': return '✓'
    case 'error':   return '⚠'
    case 'info':
    default:        return 'ℹ'
  }
}
