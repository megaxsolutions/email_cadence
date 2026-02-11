import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Email Cadence Management',
  description: 'Manage email cadences with Temporal.io',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  )
}
