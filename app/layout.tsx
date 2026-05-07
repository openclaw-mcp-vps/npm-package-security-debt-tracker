import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'npm Security Debt Tracker — Track & Fix Vulnerabilities',
  description: 'Monitor npm packages for security vulnerabilities, calculate technical debt cost, and prioritize fixes by business impact. Built for engineering teams and CTOs.',
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <meta charSet="utf-8" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <script defer src="https://umami.microtool.dev/script.js" data-website-id="bcea21a9-38cb-4d54-8d2f-01fab7cd73e1"></script>
      </head>
      <body className="bg-[#0d1117] text-[#c9d1d9] antialiased">{children}</body>
    </html>
  )
}
