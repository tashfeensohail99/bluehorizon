// The six CORRECTED service categories (see WEBSITE-PLAN.md §9).
// These replace the car-detailing copy and the stray "Upholstery & Fabric
// Treatment" heading found in the source business plan.
// `_fr` fields hold French translations (review by a native speaker before launch).
// `img` is representative BC/Alberta photography (Unsplash, free licence).
import type { ImageMetadata } from 'astro';
import imgAccommodation from '@/assets/regions/glamping-tent.jpg';
import imgDining from '@/assets/regions/dining.jpg';
import imgAdventure from '@/assets/regions/kayak.jpg';
import imgWellness from '@/assets/regions/yoga.jpg';
import imgEvents from '@/assets/regions/hiking.jpg';
import imgCulture from '@/assets/regions/artisan.jpg';

export type Experience = {
  title: string;
  blurb: string;
  title_fr: string;
  blurb_fr: string;
  tone: 'horizon' | 'pine' | 'twilight' | 'bonfire' | 'lake';
  img: ImageMetadata;
};

export const experiences: Experience[] = [
  {
    title: 'Luxury Glamping Accommodation',
    blurb:
      'Spacious, elegantly furnished safari-style tents with private en-suite bathrooms, premium bedding, climate control, and curated interiors — a boutique stay immersed in nature.',
    title_fr: 'Hébergement glamping de luxe',
    blurb_fr:
      'Des tentes de style safari spacieuses et élégamment meublées, avec salle de bain privée, literie haut de gamme, climatisation et intérieurs soignés — un séjour boutique au cœur de la nature.',
    tone: 'horizon',
    img: imgAccommodation,
  },
  {
    title: 'Gourmet Farm-to-Table Dining',
    blurb:
      'Seasonal menus crafted from locally sourced Canadian ingredients, with private dining, group options, and regional culinary experiences.',
    title_fr: 'Cuisine gastronomique de la ferme à la table',
    blurb_fr:
      'Des menus saisonniers élaborés à partir d’ingrédients canadiens locaux, avec repas privés, options de groupe et expériences culinaires régionales.',
    tone: 'bonfire',
    img: imgDining,
  },
  {
    title: 'Outdoor Adventure Activities',
    blurb:
      'Guided hiking, kayaking, fishing, wildlife observation, and stargazing led by trained local guides who know the land intimately.',
    title_fr: 'Activités d’aventure en plein air',
    blurb_fr:
      'Randonnée, kayak, pêche, observation de la faune et des étoiles, guidées par des experts locaux qui connaissent intimement le territoire.',
    tone: 'pine',
    img: imgAdventure,
  },
  {
    title: 'Wellness & Relaxation',
    blurb:
      'Yoga, meditation, bonfire evenings, spa-style treatments, and quiet nature-based retreats that restore both body and mind.',
    title_fr: 'Bien-être et détente',
    blurb_fr:
      'Yoga, méditation, soirées au coin du feu, soins de type spa et retraites paisibles en pleine nature pour ressourcer le corps et l’esprit.',
    tone: 'lake',
    img: imgWellness,
  },
  {
    title: 'Events & Group Packages',
    blurb:
      'Corporate retreats, small weddings, wellness camps, and family getaways that pair luxury hospitality with the outdoors.',
    title_fr: 'Événements et forfaits de groupe',
    blurb_fr:
      'Retraites d’entreprise, petits mariages, camps de bien-être et escapades familiales alliant hospitalité de luxe et grand air.',
    tone: 'twilight',
    img: imgEvents,
  },
  {
    title: 'Cultural & Local Experiences',
    blurb:
      'Indigenous-led storytelling, artisan workshops, regional food experiences, and community-led activities that connect guests to place and people.',
    title_fr: 'Expériences culturelles et locales',
    blurb_fr:
      'Récits autochtones, ateliers d’artisans, expériences gastronomiques régionales et activités communautaires qui relient les visiteurs au lieu et à ses habitants.',
    tone: 'horizon',
    img: imgCulture,
  },
];
