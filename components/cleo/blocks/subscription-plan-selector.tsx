'use client'

import { useState } from 'react'

export interface SubscriptionPlan {
  id: string
  name: string
  /** Short tagline under the plan name. */
  tagline?: string
  /** Monthly price in minor units. */
  monthlyAmount: number
  /** Yearly price in minor units. */
  yearlyAmount: number
  /** Stripe price ids per cadence. */
  monthlyPriceId: string
  yearlyPriceId: string
  /** Bullet features. */
  features: string[]
  /** Highlight this plan as the popular choice. */
  popular?: boolean
  /** Disable the plan (sold out / coming soon). */
  disabled?: boolean
  /** ISO 4217 currency. */
  currency?: string
}

export interface SubscriptionPlanSelectorProps {
  plans: readonly SubscriptionPlan[]
  /** Async select handler — receives the chosen priceId. */
  onSelect: (priceId: string, plan: SubscriptionPlan) => Promise<void> | void
  /** Initial cadence — defaults to 'monthly'. */
  initialCadence?: 'monthly' | 'yearly'
  /** Discount label shown next to the yearly toggle. */
  yearlyDiscountLabel?: string
  className?: string
}

export default function SubscriptionPlanSelector({
  plans,
  onSelect,
  initialCadence = 'monthly',
  yearlyDiscountLabel = 'Save 20%',
  className,
}: SubscriptionPlanSelectorProps) {
  const [cadence, setCadence] = useState<'monthly' | 'yearly'>(initialCadence)
  const [busyPlanId, setBusyPlanId] = useState<string | null>(null)

  async function pick(plan: SubscriptionPlan) {
    if (plan.disabled || busyPlanId) return
    const priceId = cadence === 'monthly' ? plan.monthlyPriceId : plan.yearlyPriceId
    setBusyPlanId(plan.id)
    try {
      await onSelect(priceId, plan)
    } finally {
      setBusyPlanId(null)
    }
  }

  return (
    <div className={['cleo-subscription-plan-selector', className].filter(Boolean).join(' ')}>
      <div role="tablist" aria-label="Billing cadence" className="flex justify-center mb-6">
        <div className="inline-flex bg-ink/5 rounded-full p-1">
          {(['monthly', 'yearly'] as const).map((c) => (
            <button
              key={c}
              role="tab"
              aria-selected={cadence === c}
              onClick={() => setCadence(c)}
              className={[
                'px-4 py-1.5 text-sm rounded-full transition-colors',
                cadence === c ? 'bg-bg shadow text-ink' : 'text-ink-soft',
              ].join(' ')}
            >
              {c === 'monthly' ? 'Monthly' : (
                <span className="inline-flex items-center gap-2">
                  Yearly
                  <span className="text-xs px-2 py-0.5 rounded-full bg-emerald-500/10 text-emerald-700">{yearlyDiscountLabel}</span>
                </span>
              )}
            </button>
          ))}
        </div>
      </div>
      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {plans.map((plan) => {
          const amount = cadence === 'monthly' ? plan.monthlyAmount : plan.yearlyAmount
          const currency = plan.currency ?? 'USD'
          return (
            <article
              key={plan.id}
              className={[
                'cleo-card p-6 flex flex-col gap-3 relative',
                plan.popular ? 'border-gold shadow-md ring-1 ring-gold/30' : '',
              ].join(' ')}
            >
              {plan.popular && (
                <span className="absolute -top-3 left-1/2 -translate-x-1/2 text-xs px-2 py-0.5 rounded-full bg-gold text-ink font-medium">
                  Most popular
                </span>
              )}
              <header>
                <h3 className="font-sans font-semibold text-ink text-lg">{plan.name}</h3>
                {plan.tagline && <p className="text-sm text-ink-soft">{plan.tagline}</p>}
              </header>
              <p className="text-2xl font-semibold text-ink">
                {formatCurrency(amount, currency)}
                <span className="text-xs text-ink-soft ml-1">/{cadence === 'monthly' ? 'mo' : 'yr'}</span>
              </p>
              <ul className="flex-1 space-y-1 text-sm">
                {plan.features.map((f, i) => (
                  <li key={i} className="flex items-start gap-2">
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" className="mt-0.5 shrink-0 text-emerald-600" aria-hidden>
                      <polyline points="20 6 9 17 4 12" />
                    </svg>
                    <span>{f}</span>
                  </li>
                ))}
              </ul>
              <button
                type="button"
                onClick={() => pick(plan)}
                disabled={plan.disabled || busyPlanId === plan.id}
                className={plan.popular ? 'cleo-btn-primary' : 'cleo-btn-ghost'}
              >
                {busyPlanId === plan.id ? 'Redirecting…' : `Choose ${plan.name}`}
              </button>
            </article>
          )
        })}
      </div>
    </div>
  )
}

function formatCurrency(cents: number, currency: string): string {
  return new Intl.NumberFormat('en-US', { style: 'currency', currency, minimumFractionDigits: cents % 100 === 0 ? 0 : 2 }).format(cents / 100)
}
