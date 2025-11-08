import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'Compositional Generalization in CARS',
  description: 'Neuro-Symbolic AI for Contextual Awareness Recommender Systems with Habit Modeling',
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
