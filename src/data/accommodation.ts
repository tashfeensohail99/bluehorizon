// Three accommodation tiers (the plan's own model, business plan p.75).
// NOTE: no fixed nightly prices are published — three different ranges appear
// in the source document. Pricing is "on request / join the waitlist for
// launch rates." See WEBSITE-PLAN.md §2 (item 5) and §8.4.
// `_fr` fields hold French translations (review by a native speaker before launch).
// `img` is representative glamping photography (Unsplash, free licence).
import type { ImageMetadata } from 'astro';
import imgStandard from '@/assets/regions/tent-cozy.jpg';
import imgDeluxe from '@/assets/regions/tent-view.jpg';
import imgSignature from '@/assets/regions/tent-interior.jpg';

export type Tier = {
  name: string;
  name_fr: string;
  tagline: string;
  tagline_fr: string;
  description: string;
  description_fr: string;
  features: string[];
  features_fr: string[];
  tone: 'twilight' | 'lake' | 'bonfire';
  featured?: boolean;
  img: ImageMetadata;
};

export const tiers: Tier[] = [
  {
    name: 'Standard',
    name_fr: 'Standard',
    tagline: 'Essential comfort in nature',
    tagline_fr: 'Le confort essentiel en nature',
    description:
      'A serene, beautifully appointed tent with everything you need for a restful stay close to the wild.',
    description_fr:
      'Une tente sereine et magnifiquement aménagée, avec tout le nécessaire pour un séjour reposant au plus près de la nature.',
    features: [
      'Private en-suite bathroom',
      'Premium bedding & linens',
      'Climate control (heating & cooling)',
      'Curated, locally sourced interiors',
    ],
    features_fr: [
      'Salle de bain privée attenante',
      'Literie et linge haut de gamme',
      'Climatisation (chauffage et refroidissement)',
      'Intérieurs d’inspiration locale',
    ],
    tone: 'lake',
    img: imgStandard,
  },
  {
    name: 'Deluxe',
    name_fr: 'Deluxe',
    tagline: 'Elevated space & views',
    tagline_fr: 'Espace et vues rehaussés',
    description:
      'More room, a private deck, and elevated finishes for travellers who want a little more indulgence.',
    description_fr:
      'Plus d’espace, une terrasse privée et des finitions soignées pour les voyageurs en quête d’un peu plus d’indulgence.',
    features: [
      'Everything in Standard',
      'Private deck with seating',
      'Enhanced scenic positioning',
      'Upgraded furnishings & amenities',
    ],
    features_fr: [
      'Tout ce qui est inclus dans Standard',
      'Terrasse privée avec coin salon',
      'Emplacement panoramique amélioré',
      'Mobilier et commodités rehaussés',
    ],
    tone: 'twilight',
    featured: true,
    img: imgDeluxe,
  },
  {
    name: 'Signature Suite',
    name_fr: 'Suite Signature',
    tagline: 'The full Blue Horizon',
    tagline_fr: 'L’expérience Blue Horizon complète',
    description:
      'Our most private, panoramic accommodation — designed for couples, honeymooners, and special escapes.',
    description_fr:
      'Notre hébergement le plus privé et panoramique — conçu pour les couples, les voyages de noces et les escapades d’exception.',
    features: [
      'Everything in Deluxe',
      'Panoramic, low-density siting',
      'Premium wellness touches',
      'Priority concierge service',
    ],
    features_fr: [
      'Tout ce qui est inclus dans Deluxe',
      'Emplacement panoramique à faible densité',
      'Touches bien-être haut de gamme',
      'Service de conciergerie prioritaire',
    ],
    tone: 'bonfire',
    img: imgSignature,
  },
];
