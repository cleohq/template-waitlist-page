// Cleo module: contact-lead-capture (auto-generated starting point)
//
// Materialised at `app/contact/page.tsx`. Static variant — the form
// runs a client-side submit handler so it works with `output: 'export'`.
// To persist leads to a database, convert `app/contact/actions.ts` to a
// server action or route handler and wire it to Supabase.

'use client'

import EnquiryForm from '@/components/cleo/blocks/enquiry-form'
import { submitContactForm } from './actions'

export default function ContactPage() {
  return (
    <main className="mx-auto max-w-2xl px-4 py-16 sm:px-6 sm:py-20">
      <header className="mb-8">
        <h1 className="text-3xl font-semibold tracking-tight">Contact us</h1>
        <p className="mt-2 text-sm text-ink-dim">
          Tell us what you need. We reply within one business day.
        </p>
      </header>

      <EnquiryForm
        productName="Acme"
        onSubmit={async (values) => {
          await submitContactForm(values)
        }}
        variant="inline"
      />
    </main>
  )
}
