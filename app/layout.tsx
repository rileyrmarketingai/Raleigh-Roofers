import type { Metadata } from 'next'
import { Inter } from 'next/font/google'
import './globals.css'

const inter = Inter({ subsets: ['latin'] })

export const metadata: Metadata = {
  title: {
    default: "Raleigh Roofers - 24/7 Emergency Roofing Services | A+ BBB Rated",
    template: "%s | Raleigh Roofers"
  },
  description: "Raleigh's most trusted roofing contractor. A+ BBB rated with 4.8★ from 321+ reviews. 24/7 emergency response, 20+ years experience. Free estimates for residential & commercial roofing.",
  keywords: ["roofing contractor Raleigh NC", "emergency roof repair", "roof replacement", "A+ BBB rated roofer", "24/7 roofing service"],
  openGraph: {
    type: 'website',
    locale: 'en_US',
    url: 'https://raleigh-roofers.com',
    siteName: 'Raleigh Roofers',
    title: "Raleigh Roofers - 24/7 Emergency Roofing Services",
    description: "A+ BBB rated roofing contractor with 4.8★ rating. 20+ years protecting Raleigh homes.",
    images: [
      {
        url: '/og-image.png',
        width: 1200,
        height: 630,
        alt: 'Raleigh Roofers - Professional Roofing Services'
      }
    ]
  },
  twitter: {
    card: 'summary_large_image',
    title: "Raleigh Roofers - 24/7 Emergency Roofing",
    description: "A+ BBB rated. 4.8★ from 321+ reviews. Free estimates.",
    images: ['/og-image.png']
  },
  robots: {
    index: true,
    follow: true
  },
  icons: {
    icon: '/favicon.ico'
  }
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              '@context': 'https://schema.org',
              '@type': 'LocalBusiness',
              name: 'Raleigh Roofers LLC',
              image: 'https://raleigh-roofers.com/images/logo.png',
              description: 'Professional roofing contractor in Raleigh, NC with A+ BBB rating and 4.8★ reviews',
              address: {
                '@type': 'PostalAddress',
                streetAddress: '8805 Ashdown Court',
                addressLocality: 'Raleigh',
                addressRegion: 'NC',
                postalCode: '27613',
                addressCountry: 'US'
              },
              telephone: '+1-919-XXX-XXXX',
              url: 'https://raleigh-roofers.com',
              priceRange: '$$',
              areaServed: ['Raleigh', 'Durham', 'Chapel Hill', 'Wake County'],
              serviceType: ['Roof Repair', 'Roof Replacement', 'Emergency Roofing', 'Gutters', 'Siding'],
              aggregateRating: {
                '@type': 'AggregateRating',
                ratingValue: '4.8',
                reviewCount: '321'
              }
            })
          }}
        />
      </head>
      <body className={inter.className}>
        {children}
      </body>
    </html>
  )
}
