import type { Metadata, Viewport } from 'next'
import { Inter, Playfair_Display } from 'next/font/google'
import { Analytics } from '@vercel/analytics/next'
import './globals.css'
import { Footer } from '@/components/footer'
import { GoogleAnalytics } from '@/components/google-analytics'
import { Header } from '@/components/header'
import { MobileCtaBar } from '@/components/mobile-cta-bar'
import { BUSINESS, MAPS_URL, SITE_URL } from '@/lib/business'
import { intensiveSitewidePromoActive } from '@/lib/intensive-promo'
import { baseOpenGraph } from '@/lib/seo'

const organizationSchema = {
  '@context': 'https://schema.org',
  '@type': ['EducationalOrganization', 'LocalBusiness'],
  '@id': `${SITE_URL}/#organization`,
  name: BUSINESS.name,
  url: SITE_URL,
  logo: `${SITE_URL}/ahmedprep-logo-512.png`,
  image: `${SITE_URL}/ahmedprep-hero.jpg`,
  description:
    'In-person SHSAT preparation in Astoria, Queens, plus live online and in-person Digital SAT classes and live online Hunter College High School entrance exam preparation, led by Tariq Ahmed.',
  telephone: BUSINESS.phoneE164,
  email: BUSINESS.email,
  hasMap: MAPS_URL,
  founder: { '@type': 'Person', name: 'Tariq Ahmed', jobTitle: 'Founder & Lead Instructor' },
  address: {
    '@type': 'PostalAddress',
    streetAddress: BUSINESS.address.street,
    addressLocality: BUSINESS.address.city,
    addressRegion: BUSINESS.address.region,
    postalCode: BUSINESS.address.postalCode,
    addressCountry: BUSINESS.address.country,
  },
  areaServed: [
    { '@type': 'Place', name: 'Astoria, Queens' },
    { '@type': 'Place', name: 'Queens, NY' },
    { '@type': 'City', name: 'New York City' },
    { '@type': 'Place', name: 'Brooklyn, NY' },
    { '@type': 'Place', name: 'Manhattan, NY' },
    { '@type': 'Place', name: 'Bronx, NY' },
    { '@type': 'Place', name: 'Staten Island, NY' },
    { '@type': 'Place', name: 'Long Island, NY' },
  ],
  knowsAbout: ['SHSAT preparation', 'Digital SAT preparation', 'Hunter College High School entrance exam preparation', 'Test preparation'],
}

const inter = Inter({ subsets: ['latin'], variable: '--font-inter', display: 'swap' })
// Only used by a few secondary sections, so it shouldn't compete with the hero for bandwidth.
const playfair = Playfair_Display({ subsets: ['latin'], variable: '--font-playfair', display: 'swap', preload: false })

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: 'SHSAT & Digital SAT Prep in Astoria, Queens | AhmedPrep',
    template: '%s | AhmedPrep',
  },
  description:
    'In-person SHSAT prep in Astoria, Queens, with live online and in-person Digital SAT classes. Small groups and free diagnostics at AhmedPrep.',
  keywords: [
    'SHSAT prep Queens',
    'SHSAT tutoring Astoria',
    'SHSAT prep NYC',
    'Digital SAT prep Queens',
    'SAT tutoring Astoria',
    'Digital SAT prep NYC',
    'test prep Astoria Queens',
  ],
  openGraph: baseOpenGraph,
  alternates: {
    types: { 'application/atom+xml': [{ url: '/updates/feed.xml', title: 'AhmedPrep SHSAT & SAT Updates' }] },
  },
  other: {
    'business:contact_data:street_address': BUSINESS.address.street,
    'business:contact_data:locality': BUSINESS.address.city,
    'business:contact_data:region': BUSINESS.address.region,
    'business:contact_data:postal_code': BUSINESS.address.postalCode,
    'business:contact_data:country_name': 'United States',
    'business:contact_data:phone_number': BUSINESS.phoneE164,
  },
  icons: {
    icon: [
      { url: '/favicon.ico', sizes: '16x16 32x32 48x48' },
      { url: '/favicon-192x192.png', type: 'image/png', sizes: '192x192' },
      { url: '/favicon-96x96.png', type: 'image/png', sizes: '96x96' },
      { url: '/favicon-48x48.png', type: 'image/png', sizes: '48x48' },
      { url: '/favicon-32x32.png', type: 'image/png', sizes: '32x32' },
      { url: '/favicon-16x16.png', type: 'image/png', sizes: '16x16' },
    ],
    shortcut: '/favicon.ico',
    apple: [{ url: '/apple-touch-icon.png', type: 'image/png', sizes: '180x180' }],
  },
}

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  themeColor: '#08264a',
}

export default async function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  const showIntensive = await intensiveSitewidePromoActive()
  return (
    <html lang="en" className="bg-site-canvas">
      <body className={`${inter.variable} ${playfair.variable} font-sans antialiased`}>
        <a href="#main" className="skip-link">
          Skip to content
        </a>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationSchema) }}
        />
        <Header />
        <main id="main">{children}</main>
        <Footer />
        <MobileCtaBar showIntensive={showIntensive} />
        {process.env.NODE_ENV === 'production' && <Analytics />}
        <GoogleAnalytics />
      </body>
    </html>
  )
}
