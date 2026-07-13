// Cleo module: testimonials-social-proof (auto-generated starting point)
//
// Materialised at `components/cleo/sections/testimonials-section.tsx`.
// This is a section component — drop it inside your marketing page
// wherever proof belongs (typically after the hero or before pricing).
//
// Usage:
//   import TestimonialsSection from '@/components/cleo/sections/testimonials-section'
//   <TestimonialsSection />

import SocialProofStrip from '@/components/cleo/blocks/social-proof-strip'

export default function TestimonialsSection() {
  return (
    <>
      <SocialProofStrip
        eyebrow="Logos"
        logos={[
          { name: 'Acme' },
          { name: 'Globex' },
          { name: 'Soylent' },
          { name: 'Initech' },
          { name: 'Hooli' },
          { name: 'Pied Piper' },
        ]}
        variant="logos"
      />

      <SocialProofStrip
        eyebrow="What customers say"
        quotes={[
          { body: 'It paid for itself in the first week.', author: 'Sam Patel', role: 'Founder, Acme' },
          { body: 'Our launch went from blocked to shipped in two days.', author: 'Riya Chen', role: 'CTO, Globex' },
          { body: 'I would have happily paid 10x more for this.', author: 'Jordan Smith', role: 'Solo dev' },
        ]}
        variant="quotes"
      />

      <SocialProofStrip
        eyebrow="By the numbers"
        metrics={[
          { value: '12,500+', label: 'Apps shipped' },
          { value: '4.9 / 5', label: 'Customer rating' },
          { value: '< 90s', label: 'Avg. time to first deploy' },
        ]}
        variant="metrics"
      />
    </>
  )
}
