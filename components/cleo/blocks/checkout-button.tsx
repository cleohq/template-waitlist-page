'use client'

import { useState } from 'react'

export interface CheckoutButtonProps {
  /**
   * Async checkout-creation handler. Caller wires this to your server
   * route that calls `stripe.checkout.sessions.create(…)`. Resolve with
   * the Stripe Checkout URL (or call `redirectToCheckout` yourself and
   * resolve `void` — in which case the component just shows pending).
   */
  onCreateSession: () => Promise<{ url?: string } | void>
  /** Button label. */
  label?: string
  /** Disable the button — e.g. when the cart is empty. */
  disabled?: boolean
  /** Style variant. */
  variant?: 'primary' | 'secondary'
  /** Optional icon node — rendered before the label. */
  icon?: React.ReactNode
  className?: string
}

export default function CheckoutButton({
  onCreateSession,
  label = 'Checkout',
  disabled,
  variant = 'primary',
  icon,
  className,
}: CheckoutButtonProps) {
  const [pending, setPending] = useState(false)
  const [error, setError] = useState<string | null>(null)

  async function handleClick() {
    setError(null)
    setPending(true)
    try {
      const result = await onCreateSession()
      if (result && typeof result.url === 'string') {
        window.location.href = result.url
      }
    } catch (e) {
      setError(e instanceof Error ? e.message : 'Checkout failed')
    } finally {
      setPending(false)
    }
  }

  return (
    <div className={['cleo-checkout-button', className].filter(Boolean).join(' ')}>
      <button
        type="button"
        disabled={disabled || pending}
        onClick={handleClick}
        className={[
          variant === 'primary' ? 'cleo-btn-primary' : 'cleo-btn-ghost',
          'inline-flex items-center justify-center gap-2',
        ].join(' ')}
      >
        {icon && <span aria-hidden="true">{icon}</span>}
        {pending ? 'Redirecting…' : label}
      </button>
      {error && <p role="alert" className="text-xs text-red-600 mt-1">{error}</p>}
    </div>
  )
}
