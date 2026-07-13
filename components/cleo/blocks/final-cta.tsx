// FinalCTA — Cleo template component.
// Three variants: simple (centered headline + button), split (text left,
// button right), email-capture (visual-only email field + button — no
// real backend; founder wires it up later).

import { buttonClasses } from '../primitives/button-styles'

export interface FinalCTAProps {
  headline: string
  subheadline?: string
  primaryCta: { label: string; href: string }
  emailPlaceholder?: string
  variant?: 'simple' | 'split' | 'email-capture'
}

export default function FinalCTA({
  headline,
  subheadline,
  primaryCta,
  emailPlaceholder = 'you@example.com',
  variant = 'simple',
}: FinalCTAProps) {
  if (variant === 'split') {
    return (
      <section id="cta" className="bg-brand text-on-brand">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 py-12 sm:py-14 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
          <div>
            <h2 className="text-2xl sm:text-3xl font-bold">{headline}</h2>
            {subheadline && <p className="mt-2 text-on-brand opacity-75">{subheadline}</p>}
          </div>
          <a href={primaryCta.href} className={buttonClasses('inverted', 'lg')}>
            {primaryCta.label}
          </a>
        </div>
      </section>
    )
  }

  if (variant === 'email-capture') {
    return (
      <section id="cta" className="bg-brand text-on-brand">
        <div className="mx-auto max-w-3xl px-4 sm:px-6 py-14 sm:py-16 text-center">
          <h2 className="text-2xl sm:text-3xl font-bold">{headline}</h2>
          {subheadline && <p className="mt-3 text-on-brand opacity-75">{subheadline}</p>}
          <form className="mt-6 flex flex-col sm:flex-row gap-3 max-w-md mx-auto" onSubmit={(e) => e.preventDefault()}>
            <label htmlFor="cleo-email-cta" className="sr-only">Email address</label>
            <input
              id="cleo-email-cta"
              type="email"
              placeholder={emailPlaceholder}
              className="flex-1 rounded-md border border-white/20 bg-white/10 px-4 py-3 text-white placeholder-white/50 focus:outline-none focus:ring-2 focus:ring-white/30 min-h-11"
            />
            <button type="submit" className={buttonClasses('inverted', 'lg')}>
              {primaryCta.label}
            </button>
          </form>
        </div>
      </section>
    )
  }

  // simple (default)
  return (
    <section id="cta" className="bg-brand text-on-brand">
      <div className="mx-auto max-w-3xl px-4 sm:px-6 py-14 sm:py-16 text-center">
        <h2 className="text-2xl sm:text-3xl font-bold">{headline}</h2>
        {subheadline && <p className="mt-3 text-on-brand opacity-75">{subheadline}</p>}
        <a href={primaryCta.href} className={`${buttonClasses('inverted', 'lg')} mt-6`}>
          {primaryCta.label}
        </a>
      </div>
    </section>
  )
}
