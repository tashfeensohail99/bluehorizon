// Bilingual (EN/FR) foundation — WEBSITE-PLAN.md §15.
// Chrome strings live here; page content is translated per-locale. French
// content should be reviewed by a native speaker before launch.

export const defaultLang = 'en';
export const languages: Record<string, string> = { en: 'EN', fr: 'FR' };

// Paths that have a French equivalent page. Add to this as you translate more
// pages so navigation links to /fr/<page>; everything else gracefully falls
// back to the English page (no broken links).
// NOTE: the Journal (blog) stays English-only for now — its nav link falls back
// to /journal automatically because it is not listed here.
export const frAvailablePaths = new Set<string>([
  '/',
  '/about',
  '/experiences',
  '/accommodation',
  '/sustainability',
  '/contact',
  '/founder',
  '/community-impact',
  '/future-locations',
  '/gallery',
  '/faq',
  '/book',
  '/privacy',
  '/terms',
  '/accessibility',
]);

export const ui = {
  en: {
    'nav.about': 'About',
    'nav.experiences': 'Experiences',
    'nav.accommodation': 'Accommodation',
    'nav.sustainability': 'Sustainability',
    'nav.journal': 'Journal',
    'nav.contact': 'Contact',
    'cta.waitlist': 'Join the Waitlist',
    'cta.explore': 'Explore the Experience',
    'cta.partner': 'Partner With Us',
    'footer.explore': 'Explore',
    'footer.discover': 'Discover',
    'footer.connect': 'Connect',
    'footer.legal': 'Legal',
    'footer.gallery': 'Gallery',
    'footer.community': 'Community Impact',
    'footer.founder': 'Leadership',
    'footer.future': 'Future Locations',
    'footer.faq': 'FAQ',
    'footer.privacy': 'Privacy Policy',
    'footer.terms': 'Terms',
    'footer.accessibility': 'Accessibility',
    'footer.tagline': 'Eco-luxury glamping across British Columbia & Alberta.',
    'footer.newsletter': 'Stay in the loop',
    'footer.subscribe': 'Subscribe',
    'footer.newsletterNote': 'We’ll only email you about Blue Horizon. Unsubscribe anytime.',
    'footer.newsletterSuccess': 'Thanks — you’re on the list.',
    'footer.rights': 'All rights reserved.',
    'footer.compliance':
      'Designed to operate in full compliance with Canadian tourism, safety, environmental, and municipal requirements. Imagery shown is conceptual and representative of the planned guest experience.',
    'skip': 'Skip to content',
  },
  fr: {
    'nav.about': 'À propos',
    'nav.experiences': 'Expériences',
    'nav.accommodation': 'Hébergement',
    'nav.sustainability': 'Durabilité',
    'nav.journal': 'Journal',
    'nav.contact': 'Contact',
    'cta.waitlist': 'Rejoindre la liste',
    'cta.explore': 'Découvrir l’expérience',
    'cta.partner': 'Devenir partenaire',
    'footer.explore': 'Explorer',
    'footer.discover': 'Découvrir',
    'footer.connect': 'Nous joindre',
    'footer.legal': 'Légal',
    'footer.gallery': 'Galerie',
    'footer.community': 'Impact communautaire',
    'footer.founder': 'Direction',
    'footer.future': 'Emplacements futurs',
    'footer.faq': 'FAQ',
    'footer.privacy': 'Confidentialité',
    'footer.terms': 'Conditions',
    'footer.accessibility': 'Accessibilité',
    'footer.tagline': 'Glamping éco-luxueux en Colombie-Britannique et en Alberta.',
    'footer.newsletter': 'Restez informé',
    'footer.subscribe': 'S’abonner',
    'footer.newsletterNote': 'Nous vous écrirons uniquement au sujet de Blue Horizon. Désabonnement à tout moment.',
    'footer.newsletterSuccess': 'Merci — vous êtes sur la liste.',
    'footer.rights': 'Tous droits réservés.',
    'footer.compliance':
      'Conçu pour fonctionner en pleine conformité avec les exigences canadiennes en matière de tourisme, de sécurité, d’environnement et de réglementation municipale. Les images présentées sont conceptuelles et représentatives de l’expérience prévue.',
    'skip': 'Aller au contenu',
  },
} as const;

export type Lang = keyof typeof ui;
export type UiKey = keyof (typeof ui)['en'];

export function getLangFromUrl(url: URL): Lang {
  const [, seg] = url.pathname.split('/');
  if (seg in ui) return seg as Lang;
  return defaultLang as Lang;
}

export function useTranslations(lang: Lang) {
  return function t(key: UiKey): string {
    return ui[lang][key] ?? ui[defaultLang as Lang][key];
  };
}

// Prefix a path with the locale, but only for pages that exist in that locale.
export function localizePath(path: string, lang: Lang): string {
  if (lang === defaultLang) return path;
  const base = path.split('#')[0];
  if (frAvailablePaths.has(base)) {
    return `/${lang}${path === '/' ? '' : path}`;
  }
  return path; // graceful fallback to the English page
}

// The English (un-prefixed) path for the current URL.
export function basePath(url: URL): string {
  const lang = getLangFromUrl(url);
  if (lang === defaultLang) return url.pathname;
  return url.pathname.replace(new RegExp(`^/${lang}`), '') || '/';
}
