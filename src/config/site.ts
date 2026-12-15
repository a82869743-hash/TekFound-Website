/**
 * Single source of truth for all business details used across the website,
 * structured data (JSON-LD), the footer, the contact page and the brochure.
 * Update values here — every page picks them up automatically.
 */

const ADDRESS_QUERY =
  'Tekfound System, 306 Sahajanand Arcade, Near Hanuman Temple, Makarpura GIDC, Vadodara, Gujarat 390014';

export const SITE = {
  name: 'Tekfound System',
  shortName: 'Tekfound',
  url: 'https://tekfound.com',
  locale: 'en_IN',
  /** Brand line printed under the logo on the business card. */
  tagline: 'Found a Way to Deliver',
  /** Home page tagline requested by the client. */
  vision: "Our vision is to fulfill our customers' vision.",
  description:
    'Tekfound System is a hardware design and electronics engineering company in Makarpura GIDC, Vadodara, Gujarat. We deliver custom hardware design, multi-layer PCB layout, prototyping, reverse engineering, production support and component-level industrial PCB repair.',
  foundedBy: 'Jagdish Ramchandani',

  phone: { display: '+91 87992 36273', tel: '+918799236273' },
  phoneAlt: { display: '+91 89802 82482', tel: '+918980282482' },
  whatsapp: {
    number: '918799236273',
    display: '+91 87992 36273',
    message: 'Hello Tekfound System, I would like to discuss a hardware / PCB requirement.',
  },
  email: {
    general: 'info@tekfound.com',
    technical: 'support@tekfound.com',
  },

  address: {
    building: '306, Sahajanand Arcade',
    street: 'Near Hanuman Temple, Makarpura GIDC',
    locality: 'Makarpura',
    city: 'Vadodara',
    region: 'Gujarat',
    postalCode: '390014',
    country: 'India',
    countryCode: 'IN',
  },

  hours: {
    summary: 'Mon – Sat · 9:00 AM – 6:00 PM',
    rows: [
      { days: 'Monday – Saturday', time: '9:00 AM – 6:00 PM' },
      { days: 'Sunday', time: 'Closed' },
    ],
    /** Used by the live "open now" indicator (IST, 24h clock). Sunday = 0. */
    schedule: { days: [1, 2, 3, 4, 5, 6], open: 9, close: 18, timeZone: 'Asia/Kolkata' },
  },

  registrations: {
    gstin: '24BXHPR8539Q2ZF',
    udyam: 'UDYAM-GJ-24-0234621',
    iec: 'BXHPR8539Q',
  },

  maps: {
    embed: `https://www.google.com/maps?q=${encodeURIComponent(ADDRESS_QUERY)}&output=embed`,
    open: `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(ADDRESS_QUERY)}`,
    directions: `https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(ADDRESS_QUERY)}`,
  },

  brochure: {
    href: '/downloads/Tekfound-System-Company-Profile.pdf',
    label: 'Download Brochure',
  },

  /**
   * Where the inquiry form posts. On Vercel this is the serverless function in
   * src/pages/api/contact.ts (emails via Resend). For a classic PHP host, copy
   * deploy/php-hosting/contact-handler.php into public/ and set this to '/contact-handler.php'.
   */
  formEndpoint: '/api/contact/',
  /** Largest attachment the form accepts (Vercel Functions take request bodies up to 4.5 MB). */
  maxUploadMB: 4,

  /** Areas mentioned in local SEO copy and structured data. */
  serviceAreas: ['Vadodara', 'Ahmedabad', 'Surat', 'Rajkot', 'Bharuch', 'Ankleshwar', 'Halol', 'Gujarat', 'India'],

  /**
   * "Follow us" links, shown as logos in the footer. Paste each profile URL into `href`;
   * a logo with an empty href shows but isn't clickable (and is left out of structured data).
   */
  social: [
    { label: 'LinkedIn', icon: 'linkedin', href: '' },
    { label: 'YouTube', icon: 'youtube', href: '' },
    { label: 'Instagram', icon: 'instagram', href: '' },
    { label: 'X (Twitter)', icon: 'x', href: '' },
    { label: 'Facebook', icon: 'facebook', href: '' },
  ] as { label: string; icon: string; href: string }[],
} as const;

export const whatsappLink = (message: string = SITE.whatsapp.message) =>
  `https://wa.me/${SITE.whatsapp.number}?text=${encodeURIComponent(message)}`;

export const fullAddress = () => {
  const a = SITE.address;
  return `${a.building}, ${a.street}, ${a.locality}, ${a.city} – ${a.postalCode}, ${a.region}, ${a.country}`;
};

export const NAV = [
  { label: 'Home', href: '/' },
  { label: 'About', href: '/about/' },
  { label: 'Services', href: '/services/' },
  { label: 'Process', href: '/process/' },
  { label: 'Portfolio', href: '/portfolio/' },
  { label: 'Gallery', href: '/gallery/' },
  { label: 'Blog', href: '/blog/' },
  { label: 'Contact', href: '/contact/' },
] as const;

export const LEGAL_NAV = [
  { label: 'Privacy Policy', href: '/privacy-policy/' },
  { label: 'Terms & Conditions', href: '/terms-and-conditions/' },
  { label: 'Repair, Design & Service Policy', href: '/repair-service-policy/' },
] as const;
