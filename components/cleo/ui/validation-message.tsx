// ValidationMessage — Cleo template primitive.
// Inline validation feedback for forms and tools. Two variants: inline
// (single message under an input) and summary (list of all messages
// at the top of a form).

import type { ReactElement } from 'react'

export type ValidationLevel = 'error' | 'warning' | 'info' | 'success'

export interface ValidationItem {
  level: ValidationLevel
  message: string
  fieldId?: string
}

export interface ValidationMessageProps {
  items?: ValidationItem[]
  message?: string
  level?: ValidationLevel
  variant?: 'inline' | 'summary'
}

const LEVEL_STYLES: Record<ValidationLevel, { bg: string; text: string; border: string; icon: ReactElement }> = {
  error: {
    bg: 'bg-rose-50',
    text: 'text-rose-700',
    border: 'border-rose-200',
    icon: (
      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
        <circle cx="12" cy="12" r="10" />
        <line x1="12" y1="8" x2="12" y2="12" />
        <line x1="12" y1="16" x2="12.01" y2="16" />
      </svg>
    ),
  },
  warning: {
    bg: 'bg-amber-50',
    text: 'text-amber-700',
    border: 'border-amber-200',
    icon: (
      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
        <path d="M10.29 3.86 1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z" />
        <line x1="12" y1="9" x2="12" y2="13" />
        <line x1="12" y1="17" x2="12.01" y2="17" />
      </svg>
    ),
  },
  info: {
    bg: 'bg-sky-50',
    text: 'text-sky-700',
    border: 'border-sky-200',
    icon: (
      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
        <circle cx="12" cy="12" r="10" />
        <line x1="12" y1="16" x2="12" y2="12" />
        <line x1="12" y1="8" x2="12.01" y2="8" />
      </svg>
    ),
  },
  success: {
    bg: 'bg-emerald-50',
    text: 'text-emerald-700',
    border: 'border-emerald-200',
    icon: (
      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
        <polyline points="20 6 9 17 4 12" />
      </svg>
    ),
  },
}

export default function ValidationMessage(props: ValidationMessageProps) {
  const { items, message, level = 'error', variant = 'inline' } = props

  if (variant === 'summary' && items && items.length > 0) {
    return (
      <div role="alert" aria-live="polite" className="space-y-2">
        {items.map((item, i) => (
          <Row key={i} item={item} />
        ))}
      </div>
    )
  }

  if (!message) return null

  const styles = LEVEL_STYLES[level]
  return (
    <p
      role={level === 'error' || level === 'warning' ? 'alert' : 'status'}
      className={`mt-1.5 inline-flex items-start gap-1.5 text-sm ${styles.text}`}
    >
      <span aria-hidden className="mt-0.5 shrink-0">{styles.icon}</span>
      <span>{message}</span>
    </p>
  )
}

function Row({ item }: { item: ValidationItem }) {
  const styles = LEVEL_STYLES[item.level]
  return (
    <div className={`flex items-start gap-2 rounded-md border ${styles.border} ${styles.bg} px-3 py-2 text-sm ${styles.text}`}>
      <span aria-hidden className="mt-0.5 shrink-0">{styles.icon}</span>
      <span>
        {item.fieldId && <span className="font-medium">{item.fieldId}: </span>}
        {item.message}
      </span>
    </div>
  )
}
