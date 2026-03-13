import { Service, Location } from './types';

export const SERVICES: Service[] = [
  {
    id: 'res',
    title: 'Residential Cleaning',
    slug: 'residential-cleaning',
    description: 'Professional home cleaning services tailored to your schedule and needs.',
    longDescription: 'Our residential cleaning service is designed to give you back your time. We cover everything from dusting and vacuuming to deep cleaning kitchens and bathrooms. Our team is vetted, insured, and dedicated to making your home sparkle.',
    icon: 'Home',
    image: 'https://images.unsplash.com/photo-1581578731548-c64695cc6958?auto=format&fit=crop&q=80&w=800',
    features: ['Dusting & Polishing', 'Vacuuming & Mopping', 'Kitchen Deep Clean', 'Bathroom Sanitization']
  },
  {
    id: 'com',
    title: 'Commercial Cleaning',
    slug: 'commercial-cleaning',
    description: 'Keep your workspace productive and professional with our office cleaning.',
    longDescription: 'A clean office is a productive office. We provide comprehensive commercial cleaning services for businesses of all sizes. From daily maintenance to specialized floor care, we ensure your workspace reflects your professional standards.',
    icon: 'Building2',
    image: 'https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&q=80&w=800',
    features: ['Office Desks & Stations', 'Communal Areas', 'Window Cleaning', 'Waste Management']
  },
  {
    id: 'eot',
    title: 'End of Tenancy Cleaning',
    slug: 'end-of-tenancy-cleaning',
    description: 'Guaranteed deposit back cleaning for tenants and landlords.',
    longDescription: 'Moving is stressful enough. Let us handle the cleaning. Our end of tenancy service follows a rigorous checklist approved by major letting agents to ensure you get your full deposit back.',
    icon: 'Key',
    image: 'https://images.unsplash.com/photo-1527515637462-cff94eecc1ac?auto=format&fit=crop&q=80&w=800',
    features: ['Deep Carpet Cleaning', 'Oven & Appliance Cleaning', 'Inside Window Cleaning', 'Wall Spot Cleaning']
  }
];

export const LOCATIONS: Location[] = [
  {
    id: 'west',
    name: 'Westminster',
    slug: 'westminster',
    description: 'Premium cleaning services in the heart of London, serving Westminster and surrounding areas.',
    image: 'https://images.unsplash.com/photo-1513635269975-59663e0ac1ad?auto=format&fit=crop&q=80&w=800',
    neighborhoods: ['Mayfair', 'Belgravia', 'Pimlico', 'Marylebone']
  },
  {
    id: 'cam',
    name: 'Camden',
    slug: 'camden',
    description: 'Reliable and thorough cleaning solutions for residents and businesses in Camden.',
    image: 'https://images.unsplash.com/photo-1534430480872-3498386e7a56?auto=format&fit=crop&q=80&w=800',
    neighborhoods: ['Hampstead', 'Highgate', 'Kentish Town', 'Belsize Park']
  }
];

export const CONTACT_INFO = {
  phone: '020 7946 0000',
  email: 'info@rankandrent.co.uk',
  address: '123 Cleaning Way, London, SW1A 1AA'
};
