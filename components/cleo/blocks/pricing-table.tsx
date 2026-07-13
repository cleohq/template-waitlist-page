'use client'

// PricingTable — Cleo template component.
// Three tiers, optional monthly/yearly toggle. Each tier highlights one
// "popular" plan via a `featured` flag. Static-export safe; the toggle
// uses a client component because of useState.

import { useState } from 'react'

import { buttonClasses } from '../primitives/button-styles'
import SectionHeader from '../primitives/section-header'

export interface PricingPlan {
  name: string
  price: { monthly: number; yearly: number; currency?: string }
  tagline?: string
  features: string[]
  cta: { label: string; href: string }
  featured?: boolean
}

export interface PricingTableProps {
  eyebrow?: string
  headline?: string
  subheadline?: string
  plans: PricingPlan[]
  variant?: 'three-tier' | 'monthly-yearly-toggle'
}

export default function PricingTable({
  eyebrow,
  headline,
  subheadline,
  plans,
  variant = 'three-tier',
}: PricingTableProps) {
  const [yearly, setYearly] = useState(false)
  const showToggle = variant === 'monthly-yearly-toggle'

  return (
    <section id="pricing" className="bg-surface">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 py-16 sm:py-20">
        {(eyebrow || headline || subheadline) && (
          <div className="mb-10">
            <SectionHeader eyebrow={eyebrow} title={headline || ''} description={subheadline} align="center" />
          </div>
        )}

        {showToggle && (
          <div className="flex items-center justify-center gap-3 mb-10">
            <span className={`text-sm ${!yearly ? 'text-ink font-semibold' : 'text-ink-soft'}`}>Monthly</span>
            <button
              type="button"
              role="switch"
              aria-checked={yearly}
              aria-label="Switch billing cadence"
              onClick={() => setYearly((v) => !v)}
              className="relative inline-flex h-7 w-12 shrink-0 items-center rounded-full bg-line transition-colors data-[on=true]:bg-brand"
              data-on={yearly}
            >
              <span
                className={`inline-block h-5 w-5 transform rounded-full bg-surface shadow transition-transform ${yearly ? 'translate-x-6' : 'translate-x-1'}`}
              />
            </button>
            <span className={`text-sm ${yearly ? 'text-ink font-semibold' : 'text-ink-soft'}`}>
              Yearly
              <span className="ml-1 inline-block rounded-md bg-emerald-100 px-2 py-0.5 text-xs text-emerald-700 font-medium">2 months free</span>
            </span>
          </div>
        )}

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {plans.map((plan, i) => (
            <PricingCard key={i} plan={plan} yearly={yearly} />
          ))}
        </div>
      </div>
    </section>
  )
}

function PricingCard({ plan, yearly }: { plan: PricingPlan; yearly: boolean }) {
  const price = yearly ? plan.price.yearly : plan.price.monthly
  const cadence = yearly ? '/year' : '/month'
  const currency = plan.price.currency || '$'
  return (
    <div
      className={
        plan.featured
          ? 'relative rounded-brand border-2 border-brand bg-surface p-8 shadow-sm'
          : 'rounded-brand border border-line bg-surface p-8'
      }
    >
      {plan.featured && (
        <span className="absolute -top-3 left-1/2 -translate-x-1/2 rounded-full bg-brand px-3 py-1 text-xs font-medium text-on-brand">
          Most popular
        </span>
      )}
      <h3 className="text-xl font-semibold text-ink">{plan.name}</h3>
      {plan.tagline && <p className="mt-1 text-sm text-ink-soft">{plan.tagline}</p>}
      <div className="mt-5 flex items-baseline gap-1">
        <span className="text-4xl font-bold text-ink">{currency}{price}</span>
        <span className="text-sm text-ink-soft">{cadence}</span>
      </div>
      <ul className="mt-6 space-y-3">
        {plan.features.map((feature, i) => (
          <li key={i} className="flex items-start gap-3 text-sm text-ink-soft">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" className="mt-0.5 shrink-0 text-emerald-600" aria-hidden>
              <polyline points="20 6 9 17 4 12" />
            </svg>
            <span>{feature}</span>
          </li>
        ))}
      </ul>
      <a
        href={plan.cta.href}
        className={`${buttonClasses(plan.featured ? 'primary' : 'secondary')} mt-7 w-full`}
      >
        {plan.cta.label}
      </a>
    </div>
  )
}
