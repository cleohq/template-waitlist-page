'use client'

// EnquiryForm — Cleo template block.
// Customer enquiry form for product pages. Two variants: modal (opens
// in a dialog when triggered), inline (renders the form inline beneath
// product details). Includes optional product context line.

import { useState } from 'react'

export interface EnquiryFormProps {
  productName?: string
  trigger?: { label: string }
  onSubmit: (values: { name: string; email: string; message: string }) => void | Promise<void>
  variant?: 'modal' | 'inline'
}

export default function EnquiryForm({ productName, trigger = { label: 'Enquire about this product' }, onSubmit, variant = 'modal' }: EnquiryFormProps) {
  const [open, setOpen] = useState(false)
  const [submitting, setSubmitting] = useState(false)
  const [done, setDone] = useState(false)
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [message, setMessage] = useState('')

  const submit = async (e: React.FormEvent) => {
    e.preventDefault()
    setSubmitting(true)
    try {
      await onSubmit({ name, email, message })
      setDone(true)
    } finally {
      setSubmitting(false)
    }
  }

  const formBody = (
    done ? (
      <div className="rounded-md border border-emerald-200 bg-emerald-50 p-4 text-sm text-emerald-700">
        Thanks — we’ll be in touch shortly.
      </div>
    ) : (
      <form onSubmit={submit} className="space-y-3">
        {productName && <p className="text-sm text-ink-soft">Enquiring about: <span className="font-medium text-ink">{productName}</span></p>}
        <div>
          <label htmlFor="enq-name" className="block text-sm font-medium text-ink-soft mb-1.5">Name</label>
          <input id="enq-name" type="text" required value={name} onChange={(e) => setName(e.target.value)} className="w-full rounded-md border border-line bg-surface px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-brand" />
        </div>
        <div>
          <label htmlFor="enq-email" className="block text-sm font-medium text-ink-soft mb-1.5">Email</label>
          <input id="enq-email" type="email" required value={email} onChange={(e) => setEmail(e.target.value)} className="w-full rounded-md border border-line bg-surface px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-brand" />
        </div>
        <div>
          <label htmlFor="enq-message" className="block text-sm font-medium text-ink-soft mb-1.5">Message</label>
          <textarea id="enq-message" rows={4} required value={message} onChange={(e) => setMessage(e.target.value)} className="w-full rounded-md border border-line bg-surface px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-brand" />
        </div>
        <button
          type="submit"
          disabled={submitting}
          className="w-full inline-flex items-center justify-center rounded-md bg-brand px-5 py-2.5 text-sm font-medium text-on-brand hover:bg-brand-strong disabled:opacity-40 min-h-11"
        >
          {submitting ? 'Sending…' : 'Send enquiry'}
        </button>
      </form>
    )
  )

  if (variant === 'inline') {
    return <div className="rounded-brand border border-line bg-surface p-5">{formBody}</div>
  }

  return (
    <>
      <button type="button" onClick={() => setOpen(true)} className="inline-flex items-center justify-center rounded-md bg-brand px-5 py-2.5 text-sm font-medium text-on-brand hover:bg-brand-strong min-h-11">
        {trigger.label}
      </button>
      {open && (
        <div role="dialog" aria-modal="true" aria-label="Enquiry" className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <button type="button" aria-label="Close backdrop" onClick={() => { setOpen(false); setDone(false) }} className="absolute inset-0 bg-black/50" />
          <div className="relative w-full max-w-md rounded-brand bg-surface p-5 shadow-xl">
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-base font-semibold text-ink">Enquire</h2>
              <button type="button" aria-label="Close" onClick={() => { setOpen(false); setDone(false) }} className="inline-flex h-9 w-9 items-center justify-center rounded-md text-ink-soft hover:bg-surface-raised">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden><line x1="18" y1="6" x2="6" y2="18" /><line x1="6" y1="6" x2="18" y2="18" /></svg>
              </button>
            </div>
            {formBody}
          </div>
        </div>
      )}
    </>
  )
}
