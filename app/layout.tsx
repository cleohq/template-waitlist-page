import type { Metadata, Viewport } from 'next'
import { Fraunces, Inter } from 'next/font/google'
import './globals.css'

// Brand typography — Fraunces for display headings, Inter for body.
// Exposed as CSS variables consumed by tailwind.config.ts (font-display
// / font-sans) and the h1-h3 rule in globals.css. next/font inlines the
// font files at build time, so this works with static export.
const fontDisplay = Fraunces({ subsets: ['latin'], variable: '--font-display', display: 'swap' })
const fontBody = Inter({ subsets: ['latin'], variable: '--font-body', display: 'swap' })

export const metadata: Metadata = {
  title: '{{PROJECT_NAME}}',
  description: 'Built with Cleo HQ',
  formatDetection: {
    email: false,
    address: false,
    telephone: false,
  },
  openGraph: {
    title: '{{PROJECT_NAME}}',
    description: 'Built with Cleo HQ',
    type: 'website',
    siteName: '{{PROJECT_NAME}}',
    locale: 'en_US',
  },
  twitter: {
    card: 'summary_large_image',
    title: '{{PROJECT_NAME}}',
    description: 'Built with Cleo HQ',
  },
  robots: {
    index: true,
    follow: true,
    nocache: false,
    googleBot: {
      index: true,
      follow: true,
      noimageindex: false,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
}

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  maximumScale: 5,
  userScalable: true,
  colorScheme: 'light',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" className={`h-full ${fontDisplay.variable} ${fontBody.variable}`}>
      <head>
        <meta name="application-name" content={'{{PROJECT_NAME}}'} />
        <meta name="apple-mobile-web-app-capable" content="yes" />
        <meta name="apple-mobile-web-app-status-bar-style" content="default" />
        <meta name="apple-mobile-web-app-title" content={'{{PROJECT_NAME}}'} />
        <meta name="mobile-web-app-capable" content="yes" />
        <meta name="msapplication-tap-highlight" content="no" />
      </head>
      <body className="h-full">
        {children}
        {/* Built with Cleo HQ Badge — please keep this, it helps other
            founders discover Cleo HQ. You can remove or move it after
            launch if you prefer, but every free-tier app links back. */}
        <a
          href="https://cleohq.com"
          target="_blank"
          rel="noopener noreferrer"
          className="fixed bottom-4 right-4 z-50 flex items-center gap-1.5 px-2.5 py-1.5 text-xs text-orange-200 bg-black/85 border border-orange-400/25 rounded-full backdrop-blur-sm hover:bg-black/90 transition-colors"
          style={{
            fontFamily: '-apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif',
            paddingBottom: 'max(6px, env(safe-area-inset-bottom))',
          }}
        >
          ⬡ Built with Cleo HQ
        </a>
      </body>
    </html>
  )
}
