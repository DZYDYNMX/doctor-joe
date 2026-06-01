import type { Metadata } from 'next';
import '../index.css';
import ClientLayout from './ClientLayout';

export const metadata: Metadata = {
  title: 'Doctor Joe Mobile Mechanic | Kissimmee & Orlando, FL',
  description: 'Your trusted mobile mechanic serving Kissimmee, Orlando, St. Cloud, and Celebration in Central Florida. We come directly to you for mobile auto repair, brake pad replacement, check engine light diagnostics, alternator replacement, and routine maintenance.',
  openGraph: {
    title: 'Doctor Joe Mobile Mechanic | Kissimmee & Orlando, FL',
    description: 'Your trusted mobile mechanic in Central Florida. We come directly to your driveway for professional auto repair in Kissimmee, Orlando, and Celebration.',
    url: 'https://doctorjoemechanic.com',
    siteName: 'Doctor Joe Mobile Mechanic',
    images: [{ url: '/hero.webp', width: 1200, height: 630 }],
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Doctor Joe Mobile Mechanic | Kissimmee & Orlando, FL',
    description: 'Your trusted mobile mechanic in Central Florida. We come directly to your driveway for professional auto repair in Kissimmee, Orlando, and Celebration.',
    images: ['/hero.webp'],
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'LocalBusiness',
    name: 'Doctor Joe Mobile Mechanic',
    image: 'https://doctorjoemechanic.com/hero.webp',
    description: 'Your trusted mobile mechanic in the Kissimmee area. We come to you for brakes, diagnostics, maintenance, and more.',
    url: 'https://doctorjoemechanic.com',
    telephone: '+1-321-746-4220',
    areaServed: {
      '@type': 'GeoCircle',
      geoMidpoint: {
        '@type': 'GeoCoordinates',
        latitude: 28.2919,
        longitude: -81.4075
      },
      geoRadius: 40000
    },
    priceRange: '$$'
  };

  return (
    <html lang="en">
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body className="antialiased">
        <ClientLayout>
          {children}
        </ClientLayout>
      </body>
    </html>
  );
}
