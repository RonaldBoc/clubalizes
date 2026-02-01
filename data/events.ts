// Données des événements et tournois

export interface Event {
  id: string;
  title: string;
  date: string;
  endDate?: string;
  description: string;
  category: "tournament" | "social" | "training" | "youth";
  image: string;
  location: string;
  isUpcoming: boolean;
}

export const events: Event[] = [
  {
    id: "open-alizes-2026",
    title: "Open des Alizés 2026",
    date: "2026-03-15",
    endDate: "2026-03-22",
    description:
      "Notre tournoi phare ! Compétition régionale ouverte aux joueurs classés de 4ème série et plus. Plus de 80 participants attendus cette année.",
    category: "tournament",
    image: "/images/maurits-bausenhart-XtcZbSPVJ3A-unsplash.jpg",
    location: "Tennis Club des Alizés",
    isUpcoming: true,
  },
  {
    id: "fete-tennis-jeunes-2026",
    title: "Fête du Tennis Jeunes",
    date: "2026-04-12",
    description:
      "Journée portes ouvertes dédiée aux enfants de 5 à 12 ans. Initiations gratuites, jeux et goûter offert. Venez découvrir le tennis en famille !",
    category: "youth",
    image: "/images/marcos-paulo-prado-nIz3Er4bk3U-unsplash.jpg",
    location: "Tennis Club des Alizés",
    isUpcoming: true,
  },
  {
    id: "tournoi-interne-ete-2026",
    title: "Tournoi Interne d'Été",
    date: "2026-07-05",
    endDate: "2026-07-12",
    description:
      "Le rendez-vous convivial de l'été ! Tournoi réservé aux membres du club, toutes catégories confondues. Remise des prix et barbecue de clôture.",
    category: "tournament",
    image: "/images/renith-r-MLU_X1d3ofQ-unsplash.jpg",
    location: "Tennis Club des Alizés",
    isUpcoming: true,
  },
  {
    id: "interclub-caraibe-2026",
    title: "Rencontres Inter-clubs Caraïbe",
    date: "2026-09-20",
    endDate: "2026-09-21",
    description:
      "Matchs amicaux contre les clubs partenaires de Guadeloupe et Sainte-Lucie. Un week-end de sport et d'échanges culturels.",
    category: "social",
    image: "/images/jeffery-erhunse-6D2Lmtv_X8A-unsplash.jpg",
    location: "Tennis Club des Alizés",
    isUpcoming: true,
  },
  {
    id: "stage-toussaint-2026",
    title: "Stage de la Toussaint",
    date: "2026-10-26",
    endDate: "2026-10-30",
    description:
      "Stage intensif pour les jeunes compétiteurs. 5 jours d'entraînement avec nos moniteurs diplômés. Places limitées à 16 participants.",
    category: "training",
    image: "/images/j-schiemann-Z4Sxy1_3wdY-unsplash.jpg",
    location: "Tennis Club des Alizés",
    isUpcoming: true,
  },
  {
    id: "tournoi-noel-2025",
    title: "Tournoi de Noël 2025",
    date: "2025-12-20",
    description:
      "Tournoi festif de fin d'année en double mixte. Ambiance décontractée, déguisements encouragés !",
    category: "social",
    image: "/images/maurits-bausenhart-XtcZbSPVJ3A-unsplash.jpg",
    location: "Tennis Club des Alizés",
    isUpcoming: false,
  },
];

export const annualEvents = [
  {
    title: "Open des Alizés",
    period: "Mars",
    description:
      "Tournoi régional homologué FFT ouvert aux joueurs classés. Le plus grand événement annuel du club avec plus de 80 participants.",
    category: "tournament",
  },
  {
    title: "Fête du Tennis Jeunes",
    period: "Avril",
    description:
      "Journée découverte gratuite pour les enfants. Initiations, jeux, et animations pour faire découvrir le tennis aux plus jeunes.",
    category: "youth",
  },
  {
    title: "Tournoi Interne d'Été",
    period: "Juillet",
    description:
      "Compétition amicale réservée aux membres. L'occasion de mesurer sa progression dans une ambiance détendue.",
    category: "tournament",
  },
  {
    title: "Rencontres Inter-clubs",
    period: "Septembre",
    description:
      "Matchs amicaux contre les clubs partenaires de la Caraïbe. Sport, échanges et convivialité au programme.",
    category: "social",
  },
  {
    title: "Stages vacances scolaires",
    period: "Toussaint, Noël, Pâques",
    description:
      "Stages intensifs pour les jeunes pendant les vacances. Perfectionnement technique et préparation aux compétitions.",
    category: "training",
  },
  {
    title: "Tournoi de Noël",
    period: "Décembre",
    description:
      "Tournoi festif en double mixte pour clôturer l'année. Ambiance conviviale et déguisements bienvenus !",
    category: "social",
  },
];
