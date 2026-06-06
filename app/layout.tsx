import type { Metadata } from 'next'
import { Inter } from 'next/font/google'
import './globals.css'

const inter = Inter({ subsets: ['latin'] })

export const metadata: Metadata = {
  title: 'Shubhviah Invites - Digital Event Invitations',
  description: 'Create, customize, and share beautiful digital event invitations with ease.',
  openGraph: {
    type: 'website',
    locale: 'en_US',
    url: 'https://invite.shubhviah.com',
    siteName: 'Shubhviah Invites',
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body className={inter.className}>
        {children}
      </body>
    </html>
  )
}
