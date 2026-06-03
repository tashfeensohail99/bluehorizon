// Central brand + navigation constants. Edit here to update site-wide.

export const site = {
  name: 'Blue Horizon Glamping',
  shortName: 'Blue Horizon',
  tagline: 'Where Luxury Meets the Wild',
  domain: 'https://www.bluehorizonglamping.ca',
  email: 'hello@bluehorizonglamping.ca',
  region: 'British Columbia & Alberta, Canada',
  description:
    'Blue Horizon Glamping blends boutique comfort, guided adventure, and sustainable hospitality into unforgettable nature-based stays across Canada’s most inspiring landscapes.',
} as const;

// `key` is an i18n dictionary key (see src/i18n/ui.ts); labels resolve per-locale.
export type NavItem = { key: string; href: string };

export const mainNav: NavItem[] = [
  { key: 'nav.about', href: '/about' },
  { key: 'nav.experiences', href: '/experiences' },
  { key: 'nav.accommodation', href: '/accommodation' },
  { key: 'nav.sustainability', href: '/sustainability' },
  { key: 'nav.journal', href: '/journal' },
  { key: 'nav.contact', href: '/contact' },
];

export const footerNav: { headingKey: string; items: NavItem[] }[] = [
  {
    headingKey: 'footer.explore',
    items: [
      { key: 'nav.about', href: '/about' },
      { key: 'nav.experiences', href: '/experiences' },
      { key: 'nav.accommodation', href: '/accommodation' },
      { key: 'footer.gallery', href: '/gallery' },
    ],
  },
  {
    headingKey: 'footer.discover',
    items: [
      { key: 'nav.sustainability', href: '/sustainability' },
      { key: 'footer.community', href: '/community-impact' },
      { key: 'footer.founder', href: '/founder' },
      { key: 'footer.future', href: '/future-locations' },
    ],
  },
  {
    headingKey: 'footer.connect',
    items: [
      { key: 'nav.journal', href: '/journal' },
      { key: 'cta.waitlist', href: '/contact#waitlist' },
      { key: 'cta.partner', href: '/contact#partner' },
      { key: 'footer.faq', href: '/faq' },
    ],
  },
  {
    headingKey: 'footer.legal',
    items: [
      { key: 'footer.privacy', href: '/privacy' },
      { key: 'footer.terms', href: '/terms' },
      { key: 'footer.accessibility', href: '/accessibility' },
    ],
  },
];

export const socials = [
  { label: 'Instagram', href: '#' },
  { label: 'Facebook', href: '#' },
  { label: 'YouTube', href: '#' },
];
