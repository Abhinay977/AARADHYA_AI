import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  metadataBase: new URL('https://aaradhya-ai.vercel.app'),
  title: {
    default: 'AARADHYA AI — A Smarter AI Companion For Everyday Life',
    template: '%s | AARADHYA AI',
  },
  description:
    'AARADHYA AI is a next-generation intelligent assistant that combines conversational AI, voice interaction, OCR, productivity tools, and automation into one unified experience.',
  keywords: [
    'AARADHYA AI',
    'AI assistant',
    'voice assistant',
    'OCR scanner',
    'productivity AI',
    'smart automation',
    'AI companion',
    'Abhinay Pradhan',
  ],
  authors: [{ name: 'Abhinay Pradhan' }],
  creator: 'Abhinay Pradhan',
  publisher: 'AARADHYA AI',
  openGraph: {
    type: 'website',
    locale: 'en_US',
    url: 'https://aaradhya-ai.vercel.app',
    siteName: 'AARADHYA AI',
    title: 'AARADHYA AI — A Smarter AI Companion For Everyday Life',
    description:
      'Next-generation AI assistant with voice, OCR, automation and more. Built for everyday productivity.',
    images: [
      {
        url: '/images/Aaradhya_Ai_Logo.png',
        width: 1200,
        height: 630,
        alt: 'AARADHYA AI — A Smarter AI Companion',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'AARADHYA AI — A Smarter AI Companion For Everyday Life',
    description: 'Next-gen AI assistant with voice, OCR, automation and more.',
    images: ['/images/Aaradhya_Ai_Logo.png'],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
  icons: {
    icon: '/images/Aaradhya_Ai_Logo.png',
    apple: '/images/Aaradhya_Ai_Logo.png',
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" className="scroll-smooth">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Space+Grotesk:wght@300;400;500;600;700&family=Inter:wght@300;400;500;600;700&display=swap"
          rel="stylesheet"
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              '@context': 'https://schema.org',
              '@type': 'SoftwareApplication',
              name: 'AARADHYA AI',
              applicationCategory: 'ProductivityApplication',
              description:
                'AARADHYA AI is a next-generation AI assistant combining conversational intelligence, voice interaction, OCR capabilities, and automation.',
              author: {
                '@type': 'Person',
                name: 'Abhinay Pradhan',
              },
              offers: {
                '@type': 'Offer',
                price: '0',
                priceCurrency: 'USD',
              },
              operatingSystem: 'Windows, macOS, Linux',
            }),
          }}
        />
      </head>
      <body className="antialiased">{children}</body>
    </html>
  )
}
