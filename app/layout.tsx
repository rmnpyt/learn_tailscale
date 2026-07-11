import type { Metadata } from 'next'
import Sidebar from '@/components/Sidebar'
import './globals.css'

export const metadata: Metadata = {
  title: 'Learn Tailscale — Interactive Networking Guide',
  description:
    'An interactive, self-paced guide to learning networking fundamentals and Tailscale mastery.',
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className="dark">
      <body>
        <Sidebar />
        <main className="lg:ml-72 min-h-screen">{children}</main>
      </body>
    </html>
  )
}
