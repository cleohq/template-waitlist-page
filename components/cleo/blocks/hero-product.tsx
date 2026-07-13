// HeroProduct — Cleo template component.
// Three variants: centered (centered headline + CTA), left-copy
// (copy left, optional media right), media-background (full-width
// media with overlay copy). All static-export safe.

import { buttonClasses } from '../primitives/button-styles'
import SectionHeader from '../primitives/section-header'

export interface HeroProductProps {
  eyebrow?: string
  headline: string
  subheadline?: string
  primaryCta: { label: string; href: string }
  secondaryCta?: { label: string; href: string }
  socialProof?: string
  mediaSlot?: React.ReactNode
  variant?: 'centered' | 'left-copy' | 'media-background'
}

export default function HeroProduct({
  eyebrow,
  headline,
  subheadline,
  primaryCta,
  secondaryCta,
  socialProof,
  mediaSlot,
  variant = 'centered',
}: HeroProductProps) {
  if (variant === 'media-background') {
    return (
      <section className="relative min-h-[520px] flex items-center bg-brand text-on-brand">
        {mediaSlot && <div className="absolute inset-0 opacity-30">{mediaSlot}</div>}
        <div className="relative mx-auto max-w-4xl px-6 py-20 text-center">
          {eyebrow && <p className="mb-3 text-sm font-medium uppercase tracking-wider text-on-brand opacity-75">{eyebrow}</p>}
          <h1 className="text-4xl sm:text-5xl md:text-6xl font-bold leading-tight">{headline}</h1>
          {subheadline && <p className="mt-6 text-lg text-on-brand opacity-90 max-w-2xl mx-auto">{subheadline}</p>}
          <div className="mt-8 flex flex-col sm:flex-row gap-3 items-center justify-center">
            <Cta {...primaryCta} primary inverted />
            {secondaryCta && <Cta {...secondaryCta} inverted />}
          </div>
          {socialProof && <p className="mt-6 text-sm text-on-brand opacity-75">{socialProof}</p>}
        </div>
      </section>
    )
  }

  if (variant === 'left-copy') {
    return (
      <section className="bg-surface">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 py-16 sm:py-20 grid md:grid-cols-2 gap-10 items-center">
          <div>
            {eyebrow && <p className="mb-3 text-sm font-medium uppercase tracking-wider text-ink-soft">{eyebrow}</p>}
            <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold leading-tight text-ink">{headline}</h1>
            {subheadline && <p className="mt-5 text-lg text-ink-soft">{subheadline}</p>}
            <div className="mt-7 flex flex-col sm:flex-row gap-3">
              <Cta {...primaryCta} primary />
              {secondaryCta && <Cta {...secondaryCta} />}
            </div>
            {socialProof && <p className="mt-5 text-sm text-ink-soft">{socialProof}</p>}
          </div>
          {mediaSlot && <div>{mediaSlot}</div>}
        </div>
      </section>
    )
  }

  // centered (default)
  return (
    <section className="bg-surface">
      <div className="mx-auto max-w-4xl px-4 sm:px-6 py-16 sm:py-24 text-center">
        <SectionHeader eyebrow={eyebrow} title={headline} description={subheadline} align="center" size="lg" titleAs="h1" />
        <div className="mt-8 flex flex-col sm:flex-row gap-3 items-center justify-center">
          <Cta {...primaryCta} primary />
          {secondaryCta && <Cta {...secondaryCta} />}
        </div>
        {socialProof && <p className="mt-6 text-sm text-ink-soft">{socialProof}</p>}
        {mediaSlot && <div className="mt-12">{mediaSlot}</div>}
      </div>
    </section>
  )
}

function Cta({
  label,
  href,
  primary,
  inverted,
}: {
  label: string
  href: string
  primary?: boolean
  inverted?: boolean
}) {
  // Secondary-on-dark keeps white-alpha translucency (token colours
  // can't carry alpha modifiers); the other three route through the
  // shared token-based buttonClasses.
  const styles =
    !primary && inverted
      ? 'inline-flex items-center justify-center rounded-md px-6 py-3 text-base font-medium transition-colors min-h-11 border border-white/30 text-white hover:bg-white/10'
      : buttonClasses(primary ? (inverted ? 'inverted' : 'primary') : 'secondary', 'lg')
  return (
    <a href={href} className={styles}>
      {label}
    </a>
  )
}
