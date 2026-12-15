/** JSON-LD builders (schema.org) for rich results and local SEO. */
import { SITE } from '../config/site';
import { FOUNDER } from '../data/company';
import { SERVICES } from '../data/services';

const url = (path = '/') => new URL(path, SITE.url).href;
export const ORG_ID = url('/#organization');
export const WEBSITE_ID = url('/#website');
export const FOUNDER_ID = url('/about/#founder');

export function organizationSchema() {
  const a = SITE.address;
  return {
    '@context': 'https://schema.org',
    '@type': ['ProfessionalService', 'LocalBusiness'],
    '@id': ORG_ID,
    name: SITE.name,
    alternateName: 'Tekfound',
    slogan: SITE.tagline,
    description: SITE.description,
    url: url('/'),
    logo: url('/icon-512.png'),
    image: url('/icon-512.png'),
    email: SITE.email.general,
    telephone: SITE.phone.tel,
    priceRange: '₹₹',
    address: {
      '@type': 'PostalAddress',
      streetAddress: `${a.building}, ${a.street}`,
      addressLocality: a.city,
      addressRegion: a.region,
      postalCode: a.postalCode,
      addressCountry: a.countryCode,
    },
    hasMap: SITE.maps.open,
    openingHoursSpecification: [
      {
        '@type': 'OpeningHoursSpecification',
        dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'],
        opens: '09:00',
        closes: '18:00',
      },
    ],
    contactPoint: [
      {
        '@type': 'ContactPoint',
        contactType: 'sales',
        telephone: SITE.phone.tel,
        email: SITE.email.general,
        areaServed: 'IN',
        availableLanguage: ['English', 'Hindi', 'Gujarati'],
      },
      {
        '@type': 'ContactPoint',
        contactType: 'technical support',
        email: SITE.email.technical,
        telephone: SITE.phone.tel,
        areaServed: 'IN',
      },
    ],
    areaServed: SITE.serviceAreas.map((name) => ({ '@type': 'Place', name })),
    founder: { '@id': FOUNDER_ID },
    taxID: SITE.registrations.gstin,
    ...(SITE.social.some((s) => s.href) && { sameAs: SITE.social.filter((s) => s.href).map((s) => s.href) }),
    knowsAbout: [
      'Hardware design',
      'Multi-layer PCB design',
      'Power electronics',
      'SMPS design',
      'Embedded systems',
      'EMC / EMI design',
      'Industrial PCB repair',
      'Reverse engineering',
      'Component obsolescence management',
    ],
    hasOfferCatalog: {
      '@type': 'OfferCatalog',
      name: 'Electronics engineering services',
      itemListElement: SERVICES.map((s) => ({
        '@type': 'Offer',
        itemOffered: {
          '@type': 'Service',
          name: s.title,
          description: s.summary,
          url: url(`/services/#${s.id}`),
        },
      })),
    },
  };
}

export function websiteSchema() {
  return {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    '@id': WEBSITE_ID,
    url: url('/'),
    name: SITE.name,
    description: SITE.description,
    publisher: { '@id': ORG_ID },
    inLanguage: 'en-IN',
  };
}

export function founderSchema() {
  return {
    '@context': 'https://schema.org',
    '@type': 'Person',
    '@id': FOUNDER_ID,
    name: FOUNDER.name,
    jobTitle: FOUNDER.role,
    worksFor: { '@id': ORG_ID },
    url: url('/about/#founder'),
    knowsAbout: FOUNDER.specializations,
    description: FOUNDER.bio[0],
  };
}

export function breadcrumbSchema(items: { name: string; path: string }[]) {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: items.map((item, i) => ({
      '@type': 'ListItem',
      position: i + 1,
      name: item.name,
      item: url(item.path),
    })),
  };
}

export function faqSchema(faqs: { q: string; a: string }[]) {
  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: faqs.map((f) => ({
      '@type': 'Question',
      name: f.q,
      acceptedAnswer: { '@type': 'Answer', text: f.a },
    })),
  };
}

export function serviceListSchema() {
  return SERVICES.map((s) => ({
    '@context': 'https://schema.org',
    '@type': 'Service',
    '@id': url(`/services/#${s.id}`),
    name: s.title,
    serviceType: s.short,
    description: s.summary,
    provider: { '@id': ORG_ID },
    areaServed: SITE.serviceAreas.map((name) => ({ '@type': 'Place', name })),
    hasOfferCatalog: {
      '@type': 'OfferCatalog',
      name: s.title,
      itemListElement: s.items.map((it) => ({
        '@type': 'Offer',
        itemOffered: { '@type': 'Service', name: it.title, description: it.text },
      })),
    },
  }));
}

export function articleSchema(opts: {
  title: string;
  description: string;
  path: string;
  image: string;
  published: Date;
  updated?: Date;
  type?: 'BlogPosting' | 'Article';
  keywords?: string[];
}) {
  return {
    '@context': 'https://schema.org',
    '@type': opts.type ?? 'BlogPosting',
    headline: opts.title,
    description: opts.description,
    image: opts.image,
    url: url(opts.path),
    mainEntityOfPage: url(opts.path),
    datePublished: opts.published.toISOString(),
    dateModified: (opts.updated ?? opts.published).toISOString(),
    author: { '@id': FOUNDER_ID, '@type': 'Person', name: FOUNDER.name },
    publisher: { '@id': ORG_ID },
    keywords: opts.keywords?.join(', '),
    inLanguage: 'en-IN',
  };
}
