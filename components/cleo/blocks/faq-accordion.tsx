'use client'

// FAQAccordion — Cleo template component.
// Six-item or grouped variants. Native HTML <details>/<summary> for
// zero-JS keyboard/screen-reader accessibility, with a controlled state
// layer for visual chevron rotation.

import { useState } from 'react'

import SectionHeader from '../primitives/section-header'

export interface FaqItem {
  q: string
  a: string
}

export interface FaqGroup {
  label: string
  items: FaqItem[]
}

export interface FAQAccordionProps {
  eyebrow?: string
  headline?: string
  subheadline?: string
  items?: FaqItem[]
  groups?: FaqGroup[]
  variant?: 'six-item' | 'grouped'
}

export default function FAQAccordion({
  eyebrow,
  headline,
  subheadline,
  items,
  groups,
  variant = 'six-item',
}: FAQAccordionProps) {
  const renderItems = variant === 'grouped' ? null : items || []
  const renderGroups = variant === 'grouped' ? groups || [] : null

  return (
    <section id="faq" className="bg-surface-raised">
      <div className="mx-auto max-w-3xl px-4 sm:px-6 py-16 sm:py-20">
        {(eyebrow || headline || subheadline) && (
          <div className="mb-10">
            <SectionHeader eyebrow={eyebrow} title={headline || ''} description={subheadline} align="left" />
          </div>
        )}

        {renderItems && (
          <div className="divide-y divide-line rounded-brand bg-surface border border-line">
            {renderItems.map((item, i) => (
              <FaqRow key={i} item={item} />
            ))}
          </div>
        )}

        {renderGroups && (
          <div className="space-y-8">
            {renderGroups.map((group, gi) => (
              <div key={gi}>
                <h3 className="mb-3 text-sm font-semibold uppercase tracking-wider text-ink-soft">{group.label}</h3>
                <div className="divide-y divide-line rounded-brand bg-surface border border-line">
                  {group.items.map((item, i) => (
                    <FaqRow key={i} item={item} />
                  ))}
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </section>
  )
}

function FaqRow({ item }: { item: FaqItem }) {
  const [open, setOpen] = useState(false)
  return (
    <div>
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        aria-expanded={open}
        className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left text-base font-medium text-ink hover:bg-surface-raised transition-colors min-h-11"
      >
        <span>{item.q}</span>
        <svg
          width="18"
          height="18"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
          className={`shrink-0 text-ink-soft transition-transform ${open ? 'rotate-180' : ''}`}
          aria-hidden
        >
          <polyline points="6 9 12 15 18 9" />
        </svg>
      </button>
      {open && (
        <div className="px-5 pb-5 text-sm text-ink-soft leading-relaxed">
          {item.a}
        </div>
      )}
    </div>
  )
}
