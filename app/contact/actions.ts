// Cleo module: contact-lead-capture — submit helper
//
// Materialised at `app/contact/actions.ts`. Works on BOTH foundations
// without adding a dependency:
//
// - nextjs-supabase (or static-nextjs with Supabase env configured): the
//   lead is INSERTed into `public.leads` via Supabase's REST endpoint with
//   a plain `fetch` — no SDK import, so the static-export foundation's
//   no-supabase-dependency guardrail holds. The table + anon-INSERT-only
//   RLS ship in this module's migration (leads_table.sql).
//
// - static-nextjs with NO Supabase configured: there is nowhere to persist
//   the lead. We fail LOUDLY (console.warn on every submit) and keep a
//   localStorage copy under `cleo:leads` so submissions are recoverable —
//   but this is a stopgap, not lead capture. Connect Supabase (or replace
//   this helper with your CRM/email API) before sending real traffic.
//
// NEVER swallow a failed insert as success — a contact form that looks
// like it worked while discarding the lead is silent data loss.

export interface ContactSubmission {
  name: string
  email: string
  message: string
}

const LEAD_SOURCE = '/contact'
const LOCAL_FALLBACK_KEY = 'cleo:leads'

function trimmed(submission: ContactSubmission): ContactSubmission {
  return {
    name: submission.name.trim().slice(0, 200),
    email: submission.email.trim().slice(0, 320),
    message: submission.message.trim().slice(0, 5000),
  }
}

export async function submitContactForm(submission: ContactSubmission): Promise<void> {
  const lead = trimmed(submission)
  if (!lead.name || !lead.email || !lead.message) {
    throw new Error('Please fill in your name, email, and message.')
  }

  const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL
  const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY

  if (supabaseUrl && supabaseAnonKey) {
    const res = await fetch(`${supabaseUrl}/rest/v1/leads`, {
      method: 'POST',
      headers: {
        'content-type': 'application/json',
        apikey: supabaseAnonKey,
        authorization: `Bearer ${supabaseAnonKey}`,
        prefer: 'return=minimal',
      },
      body: JSON.stringify({ ...lead, source: LEAD_SOURCE }),
    })
    if (!res.ok) {
      // Surface the failure to the form's error state — do not pretend
      // the lead was captured.
      throw new Error('Your message could not be sent right now. Please try again.')
    }
    return
  }

  // No backend configured — recoverable stopgap, loud in the console.
  // eslint-disable-next-line no-console
  console.warn(
    '[contact-lead-capture] No Supabase configured — lead stored in localStorage only. ' +
    'Connect Supabase (leads_table.sql ships with this module) before sending real traffic.',
  )
  try {
    const existing = JSON.parse(window.localStorage.getItem(LOCAL_FALLBACK_KEY) || '[]') as unknown[]
    existing.push({ ...lead, source: LEAD_SOURCE, createdAt: new Date().toISOString() })
    window.localStorage.setItem(LOCAL_FALLBACK_KEY, JSON.stringify(existing.slice(-100)))
  } catch {
    throw new Error('Your message could not be saved. Please email us directly.')
  }
}
