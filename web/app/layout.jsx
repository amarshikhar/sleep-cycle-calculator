import './globals.css'

export const metadata = {
  title: 'Sleep Cycle Calculator | Calculate Optimal Sleep Times',
  description: 'Science-based sleep calculator. Calculate when to sleep for a fresh wake, or when to wake if sleeping now. Based on 90-minute sleep cycles.',
  keywords: 'sleep calculator, sleep cycles, sleep science, circadian rhythm, rest',
  authors: [{ name: 'Sleep Science' }],
  openGraph: {
    title: 'Sleep Cycle Calculator',
    description: 'Calculate optimal sleep and wake times based on sleep science',
    type: 'website',
  },
}

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <head>
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <link rel="icon" href="data:image/svg+xml,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 100 100'><text y='75' font-size='75'>🌙</text></svg>" />
      </head>
      <body>
        {children}
      </body>
    </html>
  )
}
