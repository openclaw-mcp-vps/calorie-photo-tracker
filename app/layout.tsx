import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'CalorieSnap – Log Calories by Photo',
  description: 'AI analyzes your meal photos to estimate calories and macros instantly. Track your daily nutrition effortlessly.'
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <script defer src="https://umami.microtool.dev/script.js" data-website-id="0d40c9ba-8043-4254-a65e-7aea3e28a0f1"></script>
      </head>
      <body>{children}</body>
    </html>
  )
}
