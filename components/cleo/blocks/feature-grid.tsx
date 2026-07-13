// FeatureGrid — Cleo template component.
// Three variants: 3-card / 6-card / icon-rows. Mobile-first; collapses
// to a single column under 640px. Each feature can include an inline-SVG
// icon (rendered via the iconKey enum) or render text-only.

import type { ReactElement } from 'react'
import SectionHeader from '../primitives/section-header'

export interface Feature {
  iconKey?: 'bolt' | 'shield' | 'check' | 'star' | 'users' | 'chart' | 'gear' | 'eye' | 'lock' | 'rocket'
  title: string
  body: string
}

export interface FeatureGridProps {
  eyebrow?: string
  headline?: string
  subheadline?: string
  features: Feature[]
  variant?: '3-card' | '6-card' | 'icon-rows'
}

export default function FeatureGrid({
  eyebrow,
  headline,
  subheadline,
  features,
  variant = '3-card',
}: FeatureGridProps) {
  return (
    <section id="features" className="bg-surface-raised">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 py-16 sm:py-20">
        {(eyebrow || headline || subheadline) && (
          <div className="mb-12">
            <SectionHeader eyebrow={eyebrow} title={headline || ''} description={subheadline} align="left" />
          </div>
        )}
        <div
          className={
            variant === 'icon-rows'
              ? 'grid grid-cols-1 sm:grid-cols-2 gap-6'
              : variant === '6-card'
                ? 'grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-5'
                : 'grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6'
          }
        >
          {features.map((feature, i) => (
            <FeatureCard key={i} feature={feature} variant={variant} />
          ))}
        </div>
      </div>
    </section>
  )
}

function FeatureCard({ feature, variant }: { feature: Feature; variant: FeatureGridProps['variant'] }) {
  if (variant === 'icon-rows') {
    return (
      <div className="flex gap-4 items-start">
        <FeatureIcon iconKey={feature.iconKey} />
        <div>
          <h3 className="text-base font-semibold text-ink">{feature.title}</h3>
          <p className="mt-1 text-sm text-ink-soft leading-relaxed">{feature.body}</p>
        </div>
      </div>
    )
  }
  // 6-card is the denser layout: tighter padding + smaller titles so
  // six cards read as a scannable grid rather than three rows of heros.
  if (variant === '6-card') {
    return (
      <div className="rounded-brand bg-surface border border-line p-5">
        <FeatureIcon iconKey={feature.iconKey} />
        <h3 className="mt-3 text-base font-semibold text-ink">{feature.title}</h3>
        <p className="mt-1.5 text-sm text-ink-soft leading-relaxed">{feature.body}</p>
      </div>
    )
  }
  return (
    <div className="rounded-brand bg-surface border border-line p-6">
      <FeatureIcon iconKey={feature.iconKey} />
      <h3 className="mt-4 text-lg font-semibold text-ink">{feature.title}</h3>
      <p className="mt-2 text-sm text-ink-soft leading-relaxed">{feature.body}</p>
    </div>
  )
}

function FeatureIcon({ iconKey }: { iconKey?: Feature['iconKey'] }) {
  if (!iconKey) return null
  const paths: Record<NonNullable<Feature['iconKey']>, ReactElement> = {
    bolt: <path d="M13 2L3 14h7l-1 8 10-12h-7l1-8z" />,
    shield: <path d="M12 2l8 4v6c0 5-3.5 9.4-8 10-4.5-.6-8-5-8-10V6l8-4z" />,
    check: <path d="M5 13l4 4L19 7" />,
    star: <path d="M12 2l2.6 6.4L21 9.3l-4.8 4.7 1.2 6.6L12 17.5 6.6 20.6 7.8 14 3 9.3l6.4-.9L12 2z" />,
    users: <path d="M16 14a4 4 0 10-4-7 4 4 0 014 7zM4 21a8 8 0 0116 0" />,
    chart: <path d="M3 3v18h18M7 16l4-4 4 4 5-5" />,
    gear: <path d="M12 8a4 4 0 100 8 4 4 0 000-8zM21 12h-2.6M5.6 12H3M12 5.6V3m0 18v-2.6m6.4-12.4l-1.8 1.8M7.4 16.6l-1.8 1.8m12.4 0l-1.8-1.8M7.4 7.4L5.6 5.6" />,
    eye: <path d="M2 12s4-7 10-7 10 7 10 7-4 7-10 7-10-7-10-7zM12 9a3 3 0 100 6 3 3 0 000-6z" />,
    lock: <path d="M5 11h14v10H5zM7 11V7a5 5 0 0110 0v4" />,
    rocket: <path d="M5 19l-2-2 8-8 4 4-8 8-2-2zm9-13l5 5m-5-5l-2-2 5-5 2 2-5 5z" />,
  }
  return (
    <span className="inline-flex h-10 w-10 items-center justify-center rounded-md bg-surface-raised text-brand">
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
        {paths[iconKey]}
      </svg>
    </span>
  )
}
