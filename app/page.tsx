// @ts-nocheck — imports `@/components/cleo/sections/testimonials-section`,
// materialized by the separate testimonials-social-proof module. Only
// `@/components/cleo/{blocks,ui}/*` are path-mapped in cleo-hq's own
// tsconfig.json (so this repo's own components resolve for type-checking);
// `sections/*` is a founder-repo-only path that exists once materialized,
// same reasoning as the `@/lib/supabase/server` @ts-nocheck convention
// used throughout these template sources.
//
// Cleo module: marketing-page (auto-generated starting point)
//
// This file is materialised into your repo at `app/page.tsx` when the
// `marketing-page` module is installed. Edit slot data inline — the
// imports point at canonical Cleo blocks under `components/cleo/blocks/`
// and you should NOT edit those component sources.

import MarketingHeader from '@/components/cleo/blocks/marketing-header'
import HeroProduct from '@/components/cleo/blocks/hero-product'
import FeatureGrid from '@/components/cleo/blocks/feature-grid'
import TestimonialsSection from '@/components/cleo/sections/testimonials-section'
import PricingTable from '@/components/cleo/blocks/pricing-table'
import FAQAccordion from '@/components/cleo/blocks/faq-accordion'
import FinalCTA from '@/components/cleo/blocks/final-cta'
import Footer from '@/components/cleo/blocks/footer'

export default function HomePage() {
  return (
    <main>
      <MarketingHeader
        brand={{ name: 'Acme', href: '/' }}
        nav={[
          { label: 'Features', href: '#features' },
          { label: 'Pricing', href: '#pricing' },
          { label: 'FAQ', href: '#faq' },
          { label: 'Contact', href: '/contact' },
        ]}
        cta={{ label: 'Get started', href: '#cta' }}
        variant="sticky"
      />

      <HeroProduct
        eyebrow="New"
        headline="Ship the thing you keep talking about."
        subheadline="A short, concrete promise. One sentence — what changes for the visitor in the next 90 seconds."
        primaryCta={{ label: 'Get started', href: '#cta' }}
        secondaryCta={{ label: 'See pricing', href: '#pricing' }}
        variant="centered"
      />

      <FeatureGrid
        eyebrow="What you get"
        headline="The three things that matter"
        features={[
          { title: 'Set up in minutes', body: 'Deploy in one click. No configuration files. No CLI.' },
          { title: 'Built-in best practices', body: 'Auth, payments, and data layer ship correct on day one.' },
          { title: 'Yours forever', body: 'You own the code. Eject anytime — no lock-in, no licence fees.' },
        ]}
        variant="3-card"
      />

      <TestimonialsSection />

      <PricingTable
        eyebrow="Pricing"
        headline="Pay for what you use"
        plans={[
          {
            name: 'Starter',
            price: { monthly: 0, yearly: 0, currency: 'USD' },
            tagline: 'For solo builders',
            features: ['1 project', 'Community support', 'Basic templates'],
            cta: { label: 'Start free', href: '#cta' },
          },
          {
            name: 'Pro',
            price: { monthly: 29, yearly: 290, currency: 'USD' },
            tagline: 'For working teams',
            features: ['Unlimited projects', 'Priority support', 'All templates', 'Custom domain'],
            cta: { label: 'Choose Pro', href: '#cta' },
            featured: true,
          },
          {
            name: 'Studio',
            price: { monthly: 99, yearly: 990, currency: 'USD' },
            tagline: 'For agencies',
            features: ['Everything in Pro', 'Team seats', 'White-label option'],
            cta: { label: 'Choose Studio', href: '#cta' },
          },
        ]}
        variant="three-tier"
      />

      <FAQAccordion
        eyebrow="Questions"
        headline="Frequently asked"
        items={[
          { q: 'Do I need a credit card?', a: 'No — the Starter tier is free forever.' },
          { q: 'Can I cancel anytime?', a: 'Yes. Cancel from your dashboard at any time.' },
          { q: 'Do I own my code?', a: 'Yes. You can export and self-host at any point.' },
          { q: 'Is there a free trial?', a: 'Pro includes a 7-day free trial; no card required.' },
          { q: 'How does support work?', a: 'Pro and Studio include priority email support.' },
          { q: 'Can I bring my own domain?', a: 'Yes — connect any custom domain on Pro and above.' },
        ]}
        variant="six-item"
      />

      <FinalCTA
        headline="Ready to ship?"
        subheadline="Start in under 90 seconds. No card required."
        primaryCta={{ label: 'Get started', href: '#cta' }}
        variant="simple"
      />

      <Footer
        brand={{ name: 'Acme', tagline: 'Ship faster.' }}
        copyright={`© ${new Date().getFullYear()} Acme.`}
        variant="simple"
      />
    </main>
  )
}
