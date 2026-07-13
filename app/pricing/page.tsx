// Cleo module: pricing-page (auto-generated starting point)
//
// Materialised at `app/pricing/page.tsx`. The static variant uses
// PricingTable + FAQAccordion only. To wire Stripe, swap in the
// SubscriptionPlanSelector + CheckoutButton imports below and provide
// `STRIPE_SECRET_KEY` + a server route at `app/api/checkout/route.ts`
// (server-only, never expose the secret to the client).
//
// CTAs point at /contact, not /signup — pricing-page's only consumer,
// marketing-site, has no auth-basic and therefore no /signup route; a
// pure marketing site's real conversion path is its contact form.

import PricingTable from '@/components/cleo/blocks/pricing-table'
import FAQAccordion from '@/components/cleo/blocks/faq-accordion'
import FinalCTA from '@/components/cleo/blocks/final-cta'

export default function PricingPage() {
  return (
    <main>
      <PricingTable
        eyebrow="Pricing"
        headline="Plans that scale with you"
        subheadline="Start free. Upgrade when you ship."
        plans={[
          {
            name: 'Starter',
            price: { monthly: 0, yearly: 0, currency: 'USD' },
            tagline: 'Free forever',
            features: ['1 project', 'Community support', 'Basic templates'],
            cta: { label: 'Start free', href: '/contact' },
          },
          {
            name: 'Pro',
            price: { monthly: 29, yearly: 290, currency: 'USD' },
            tagline: '7-day trial included',
            features: ['Unlimited projects', 'Priority support', 'All templates', 'Custom domain'],
            cta: { label: 'Start Pro trial', href: '/contact' },
            featured: true,
          },
          {
            name: 'Studio',
            price: { monthly: 99, yearly: 990, currency: 'USD' },
            tagline: 'For agencies + teams',
            features: ['Everything in Pro', 'Team seats', 'White-label'],
            cta: { label: 'Choose Studio', href: '/contact' },
          },
        ]}
        variant="three-tier"
      />

      <FAQAccordion
        eyebrow="Questions"
        headline="Pricing FAQ"
        items={[
          { q: 'Can I switch plans?', a: 'Yes — change tiers any time from your dashboard.' },
          { q: 'What happens when my trial ends?', a: 'You drop back to Starter unless you upgrade. No charges without your action.' },
          { q: 'Do you offer refunds?', a: 'Yes — within 30 days of payment, no questions asked.' },
          { q: 'Can I pay annually?', a: 'Yes — annual billing is roughly 17% off the monthly price.' },
          { q: 'Is there an enterprise plan?', a: 'Email sales@example.com to discuss custom volume pricing.' },
          { q: 'What payment methods do you accept?', a: 'All major credit cards via Stripe.' },
        ]}
        variant="six-item"
      />

      <FinalCTA
        headline="Try Pro free for 7 days"
        subheadline="No card required to start."
        primaryCta={{ label: 'Start free trial', href: '/contact' }}
        variant="simple"
      />
    </main>
  )
}
