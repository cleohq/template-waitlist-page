// Cleo module: notifications-toasts (auto-generated starting point)
//
// Materialised at `components/cleo/providers/notifications-providers.tsx`.
// Mount once near the root of your layout tree (typically in
// `app/layout.tsx`):
//
//   import NotificationsProviders from '@/components/cleo/providers/notifications-providers'
//
//   export default function RootLayout({ children }) {
//     return (
//       <html lang="en">
//         <body>
//           <NotificationsProviders>
//             {children}
//           </NotificationsProviders>
//         </body>
//       </html>
//     )
//   }

'use client'

import ToastProvider from '@/components/cleo/ui/toast-provider'

export interface NotificationsProvidersProps {
  children: React.ReactNode
  /** Toast stack position. Default `'bottom-right'`. */
  toastPosition?: 'top-right' | 'top-left' | 'bottom-right' | 'bottom-left' | 'top-center' | 'bottom-center'
}

export default function NotificationsProviders({
  children,
  toastPosition = 'bottom-right',
}: NotificationsProvidersProps) {
  return (
    <ToastProvider position={toastPosition}>
      {children}
    </ToastProvider>
  )
}
