// SocialProofStrip — Cleo template component.
// Three variants: logos (text-based logo wall), quotes (3 testimonial
// cards), metrics (3 stat cards).

export interface ProofLogo {
  name: string
}

export interface ProofQuote {
  body: string
  author: string
  role?: string
}

export interface ProofMetric {
  value: string
  label: string
}

export interface SocialProofStripProps {
  eyebrow?: string
  logos?: ProofLogo[]
  quotes?: ProofQuote[]
  metrics?: ProofMetric[]
  variant?: 'logos' | 'quotes' | 'metrics'
}

export default function SocialProofStrip({
  eyebrow,
  logos,
  quotes,
  metrics,
  variant = 'logos',
}: SocialProofStripProps) {
  return (
    <section className="bg-surface border-y border-line">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 py-10 sm:py-12">
        {eyebrow && (
          <p className="mb-6 text-center text-sm font-medium uppercase tracking-wider text-ink-soft">{eyebrow}</p>
        )}
        {variant === 'logos' && logos && (
          <div className="flex flex-wrap items-center justify-center gap-x-10 gap-y-4">
            {logos.map((logo, i) => (
              <span key={i} className="text-base font-semibold text-ink-faint">{logo.name}</span>
            ))}
          </div>
        )}
        {variant === 'quotes' && quotes && (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {quotes.map((quote, i) => (
              <figure key={i} className="rounded-brand border border-line bg-surface-raised p-6">
                <blockquote className="text-ink-soft text-sm leading-relaxed">
                  &ldquo;{quote.body}&rdquo;
                </blockquote>
                <figcaption className="mt-4 text-sm text-ink-soft">
                  <span className="font-medium text-ink">{quote.author}</span>
                  {quote.role && <span> · {quote.role}</span>}
                </figcaption>
              </figure>
            ))}
          </div>
        )}
        {variant === 'metrics' && metrics && (
          <div className="grid grid-cols-3 gap-6 text-center">
            {metrics.map((metric, i) => (
              <div key={i}>
                <div className="text-3xl sm:text-4xl font-bold text-ink">{metric.value}</div>
                <div className="mt-1 text-sm text-ink-soft">{metric.label}</div>
              </div>
            ))}
          </div>
        )}
      </div>
    </section>
  )
}
