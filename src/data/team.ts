// Leadership roles from the business plan's management structure (Roles &
// Responsibilities). The CEO is a real, named person (Chaudhary Ameer). The
// other senior roles are presented as positions/mandates — NOT invented people
// — to stay truthful for a pre-launch business. Swap in real names/bios here
// once those executives are appointed.

export type Role = {
  title: string;
  title_fr: string;
  mandate: string;
  mandate_fr: string;
  icon: string; // SVG path
};

export const leadershipRoles: Role[] = [
  {
    title: 'Director of Operations',
    title_fr: 'Directeur des opérations',
    mandate:
      'Leads day-to-day site operations — guest experience, housekeeping, maintenance, safety, and quality control — keeping every stay seamless.',
    mandate_fr:
      'Dirige les opérations quotidiennes du site — expérience client, entretien, maintenance, sécurité et contrôle qualité — pour des séjours sans accroc.',
    icon: 'M4 4h6v6H4z M14 4h6v6h-6z M4 14h6v6H4z M14 14h6v6h-6z',
  },
  {
    title: 'Chief Marketing Officer',
    title_fr: 'Directeur du marketing',
    mandate:
      'Owns brand, digital marketing, social media, and travel-platform partnerships — building awareness and driving direct bookings.',
    mandate_fr:
      'Responsable de la marque, du marketing numérique, des réseaux sociaux et des partenariats avec les plateformes de voyage — notoriété et réservations directes.',
    icon: 'M3 10v4l12 4V6L3 10z M15 9a3 3 0 010 6 M8 15v2.5a2 2 0 003 1.7',
  },
  {
    title: 'Chief Financial Officer',
    title_fr: 'Directeur financier',
    mandate:
      'Oversees budgeting, cash flow, payroll, and reporting — with full compliance with Canadian tax and financial regulations.',
    mandate_fr:
      'Supervise la budgétisation, la trésorerie, la paie et les rapports — en pleine conformité avec les lois fiscales et financières canadiennes.',
    icon: 'M4 20h16 M7 20v-7 M12 20V6 M17 20v-10',
  },
];
