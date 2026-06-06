import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'Auto Vote Bot Detector — Detect Fake Engagement',
  description: 'API service that analyzes voting patterns to detect automated upvoting, fake engagement, and bot manipulation across social platforms.'
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <script defer src="https://umami.microtool.dev/script.js" data-website-id="72f1fa39-b593-4bb3-85b8-adc4e9ffe19b"></script>
      </head>
      <body>{children}</body>
    </html>
  )
}
