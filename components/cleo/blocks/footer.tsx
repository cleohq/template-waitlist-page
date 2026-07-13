// Footer — Cleo template component.
// Three variants: simple (single line), columns (link columns + brand),
// social (columns plus inline social links).

export interface FooterColumn {
  heading: string
  links: Array<{ label: string; href: string }>
}

export interface FooterSocial {
  name: 'twitter' | 'github' | 'linkedin' | 'youtube' | 'instagram' | 'discord'
  href: string
}

export interface FooterProps {
  brand: { name: string; tagline?: string }
  copyright?: string
  columns?: FooterColumn[]
  social?: FooterSocial[]
  variant?: 'simple' | 'columns' | 'social'
}

export default function Footer({
  brand,
  copyright,
  columns,
  social,
  variant = 'simple',
}: FooterProps) {
  const year = new Date().getFullYear()
  const copy = copyright || `© ${year} ${brand.name}. All rights reserved.`

  if (variant === 'simple') {
    return (
      <footer className="bg-surface border-t border-line">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 py-8 flex flex-col sm:flex-row items-center justify-between gap-3 text-sm text-ink-soft">
          <span>{copy}</span>
          {brand.tagline && <span>{brand.tagline}</span>}
        </div>
      </footer>
    )
  }

  return (
    <footer className="bg-surface border-t border-line">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 py-12">
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-8">
          <div className="col-span-2 sm:col-span-1">
            <p className="text-base font-semibold text-ink">{brand.name}</p>
            {brand.tagline && <p className="mt-2 text-sm text-ink-soft">{brand.tagline}</p>}
          </div>
          {(columns || []).map((col, i) => (
            <div key={i}>
              <h3 className="text-sm font-semibold text-ink">{col.heading}</h3>
              <ul className="mt-3 space-y-2">
                {col.links.map((link, li) => (
                  <li key={li}>
                    <a href={link.href} className="text-sm text-ink-soft hover:text-ink transition-colors">
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
        <div className="mt-10 pt-6 border-t border-line flex flex-col sm:flex-row items-center justify-between gap-4 text-sm text-ink-soft">
          <span>{copy}</span>
          {variant === 'social' && social && social.length > 0 && (
            <div className="flex items-center gap-3">
              {social.map((s, i) => (
                <a
                  key={i}
                  href={s.href}
                  aria-label={s.name}
                  className="inline-flex h-9 w-9 items-center justify-center rounded-md text-ink-soft hover:bg-surface-raised hover:text-ink transition-colors"
                >
                  <SocialIcon name={s.name} />
                </a>
              ))}
            </div>
          )}
        </div>
      </div>
    </footer>
  )
}

function SocialIcon({ name }: { name: FooterSocial['name'] }) {
  const props = { width: 18, height: 18, viewBox: '0 0 24 24', fill: 'currentColor', 'aria-hidden': true } as const
  switch (name) {
    case 'twitter':
      return <svg {...props}><path d="M18.244 2H21.5l-7.43 8.49L23 22h-6.79l-5.32-6.96L4.8 22H1.54l7.95-9.08L1 2h6.92l4.81 6.36L18.244 2zm-1.19 18h1.88L7.04 4H5.05l12 16z" /></svg>
    case 'github':
      return <svg {...props}><path d="M12 .5C5.65.5.5 5.65.5 12c0 5.08 3.29 9.39 7.86 10.91.58.11.79-.25.79-.56v-2.21c-3.2.7-3.88-1.37-3.88-1.37-.52-1.32-1.27-1.67-1.27-1.67-1.04-.71.08-.7.08-.7 1.15.08 1.76 1.18 1.76 1.18 1.02 1.75 2.68 1.24 3.34.95.1-.74.4-1.24.73-1.53-2.55-.29-5.24-1.27-5.24-5.66 0-1.25.45-2.27 1.18-3.07-.12-.29-.51-1.46.11-3.04 0 0 .96-.31 3.16 1.17a10.99 10.99 0 0 1 5.76 0c2.2-1.48 3.16-1.17 3.16-1.17.62 1.58.23 2.75.11 3.04.74.8 1.18 1.82 1.18 3.07 0 4.4-2.69 5.37-5.25 5.65.41.36.78 1.06.78 2.14v3.17c0 .31.21.68.8.56C20.21 21.39 23.5 17.08 23.5 12 23.5 5.65 18.35.5 12 .5z" /></svg>
    case 'linkedin':
      return <svg {...props}><path d="M4.98 3.5C4.98 4.88 3.87 6 2.5 6S0 4.88 0 3.5 1.12 1 2.5 1s2.48 1.12 2.48 2.5zM0 8h5v16H0V8zm7.5 0h4.79v2.18h.07c.67-1.27 2.31-2.6 4.76-2.6 5.09 0 6.03 3.35 6.03 7.7V24h-5v-7.27c0-1.74-.03-3.97-2.42-3.97-2.42 0-2.79 1.89-2.79 3.85V24h-5V8z" /></svg>
    case 'youtube':
      return <svg {...props}><path d="M23.5 6.2a3 3 0 0 0-2.1-2.12C19.5 3.5 12 3.5 12 3.5s-7.5 0-9.4.58A3 3 0 0 0 .5 6.2C0 8.1 0 12 0 12s0 3.9.5 5.8a3 3 0 0 0 2.1 2.12c1.9.58 9.4.58 9.4.58s7.5 0 9.4-.58a3 3 0 0 0 2.1-2.12c.5-1.9.5-5.8.5-5.8s0-3.9-.5-5.8zM9.6 15.6V8.4l6.2 3.6-6.2 3.6z" /></svg>
    case 'instagram':
      return <svg {...props}><path d="M12 2.16c3.2 0 3.58.01 4.85.07 1.17.05 1.8.25 2.23.41.56.22.96.48 1.38.9.42.42.68.82.9 1.38.16.43.36 1.06.41 2.23.06 1.27.07 1.65.07 4.85s-.01 3.58-.07 4.85c-.05 1.17-.25 1.8-.41 2.23-.22.56-.48.96-.9 1.38a3.7 3.7 0 0 1-1.38.9c-.43.16-1.06.36-2.23.41-1.27.06-1.65.07-4.85.07s-3.58-.01-4.85-.07c-1.17-.05-1.8-.25-2.23-.41a3.7 3.7 0 0 1-1.38-.9 3.7 3.7 0 0 1-.9-1.38c-.16-.43-.36-1.06-.41-2.23C2.17 15.58 2.16 15.2 2.16 12s.01-3.58.07-4.85c.05-1.17.25-1.8.41-2.23.22-.56.48-.96.9-1.38.42-.42.82-.68 1.38-.9.43-.16 1.06-.36 2.23-.41C8.42 2.17 8.8 2.16 12 2.16zM12 0C8.74 0 8.33.01 7.05.07 5.78.13 4.9.33 4.14.63a5.86 5.86 0 0 0-2.13 1.38A5.86 5.86 0 0 0 .63 4.14C.33 4.9.13 5.78.07 7.05.01 8.33 0 8.74 0 12s.01 3.67.07 4.95c.06 1.27.26 2.15.56 2.91.32.8.74 1.48 1.38 2.13a5.86 5.86 0 0 0 2.13 1.38c.76.3 1.64.5 2.91.56C8.33 23.99 8.74 24 12 24s3.67-.01 4.95-.07c1.27-.06 2.15-.26 2.91-.56a5.86 5.86 0 0 0 2.13-1.38 5.86 5.86 0 0 0 1.38-2.13c.3-.76.5-1.64.56-2.91.06-1.28.07-1.69.07-4.95s-.01-3.67-.07-4.95c-.06-1.27-.26-2.15-.56-2.91a5.86 5.86 0 0 0-1.38-2.13A5.86 5.86 0 0 0 19.86.63C19.1.33 18.22.13 16.95.07 15.67.01 15.26 0 12 0zm0 5.84a6.16 6.16 0 1 0 0 12.32 6.16 6.16 0 0 0 0-12.32zM12 16a4 4 0 1 1 0-8 4 4 0 0 1 0 8zm6.4-11.85a1.44 1.44 0 1 0 0 2.88 1.44 1.44 0 0 0 0-2.88z" /></svg>
    case 'discord':
      return <svg {...props}><path d="M20.32 4.37A19.79 19.79 0 0 0 16.5 3.2a.07.07 0 0 0-.07.04c-.16.3-.34.68-.46.99a18.27 18.27 0 0 0-5.94 0c-.13-.32-.31-.7-.47-.99a.07.07 0 0 0-.07-.04c-1.34.23-2.62.62-3.81 1.17a.06.06 0 0 0-.03.03C2.16 9.05 1.51 13.6 1.83 18.1a.08.08 0 0 0 .03.05 19.93 19.93 0 0 0 5.99 3.03.07.07 0 0 0 .08-.03c.46-.63.87-1.3 1.22-2a.07.07 0 0 0-.04-.1 13.13 13.13 0 0 1-1.88-.9.07.07 0 0 1-.01-.12c.13-.1.25-.2.37-.3a.07.07 0 0 1 .07-.01c3.94 1.8 8.2 1.8 12.1 0a.07.07 0 0 1 .07.01c.12.1.25.2.37.3a.07.07 0 0 1 0 .12c-.6.35-1.23.65-1.88.9a.07.07 0 0 0-.04.1c.36.7.77 1.36 1.22 2a.07.07 0 0 0 .08.03 19.85 19.85 0 0 0 6-3.03.07.07 0 0 0 .03-.05c.38-5.21-.66-9.71-3.05-13.7a.06.06 0 0 0-.03-.03zM8.52 15.5c-1.18 0-2.15-1.08-2.15-2.42 0-1.33.95-2.42 2.15-2.42 1.21 0 2.17 1.1 2.15 2.42 0 1.34-.95 2.42-2.15 2.42zm6.97 0c-1.18 0-2.15-1.08-2.15-2.42 0-1.33.95-2.42 2.15-2.42 1.21 0 2.17 1.1 2.15 2.42 0 1.34-.94 2.42-2.15 2.42z" /></svg>
    default:
      return null
  }
}
