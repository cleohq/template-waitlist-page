// SectionHeader — Cleo template primitive.
// The shared eyebrow / title / description stanza used at the top of
// marketing and section blocks (HeroProduct, FeatureGrid, PricingTable,
// FAQAccordion, …). One source of truth for section-heading rhythm so
// blocks never copy-paste the stanza again.
//
// Spacing between the header and the section body stays in the parent
// block — this component only owns the text stack. Blocks import it
// relatively (`../primitives/section-header`) so the same import path
// resolves both in this repo and in the materialized founder repo
// (components/cleo/blocks/ → components/cleo/primitives/).

export interface SectionHeaderProps {
  eyebrow?: string
  title: string
  description?: string
  align?: 'left' | 'center'
  size?: 'md' | 'lg'
  /** Heading level — 'h1' for hero usage, 'h2' (default) for sections. */
  titleAs?: 'h1' | 'h2'
}

export default function SectionHeader({
  eyebrow,
  title,
  description,
  align = 'left',
  size = 'md',
  titleAs = 'h2',
}: SectionHeaderProps) {
  const centered = align === 'center'
  const Title = titleAs
  const titleClass =
    size === 'lg'
      ? 'text-3xl sm:text-5xl md:text-6xl font-bold leading-tight text-ink'
      : 'text-3xl sm:text-4xl font-bold text-ink'
  const descriptionClass = [
    size === 'lg' ? 'mt-6' : 'mt-4',
    'text-lg text-ink-soft max-w-2xl',
    centered ? 'mx-auto' : '',
  ]
    .filter(Boolean)
    .join(' ')

  return (
    <div className={centered ? 'text-center' : 'text-left'}>
      {eyebrow && (
        <p className="mb-3 text-sm font-medium uppercase tracking-wider text-brand">{eyebrow}</p>
      )}
      {title && <Title className={titleClass}>{title}</Title>}
      {description && <p className={descriptionClass}>{description}</p>}
    </div>
  )
}
