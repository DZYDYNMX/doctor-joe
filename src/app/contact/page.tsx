import { Metadata } from 'next';
import { ContactClient } from '../../components/ContactClient';

export const metadata: Metadata = {
  title: 'Book a Mobile Mechanic | Doctor Joe Mobile Mechanic',
  description: 'Request a free quote or book an onsite mobile mechanic directly to your driveway. Fast, transparent pricing and reliable service.',
  openGraph: {
    title: 'Book a Mobile Mechanic | Doctor Joe Mobile Mechanic',
    description: 'Request a free quote or book an onsite mobile mechanic in Kissimmee, Orlando, or St. Cloud, FL.',
    images: [{ url: '/hero.webp', width: 1200, height: 630 }],
  },
};

export default function ContactPage() {
  return <ContactClient />;
}
