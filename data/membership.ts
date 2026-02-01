// Données des cotisations et adhésions

export interface MembershipOption {
  id: string;
  title: string;
  subtitle: string;
  price: number;
  period: string;
  features: string[];
  highlighted?: boolean;
  ctaText: string;
}

export const membershipOptions: MembershipOption[] = [
  {
    id: "enfant",
    title: "Enfant",
    subtitle: "5-10 ans",
    price: 150,
    period: "par an",
    features: [
      "Accès aux cours Mini Tennis ou Club Junior",
      "Accès libre aux courts (hors cours)",
      "Participation aux événements jeunes",
      "Licence FFT jeune incluse",
      "Assurance incluse",
    ],
    ctaText: "Inscrire mon enfant",
  },
  {
    id: "ado",
    title: "Adolescent",
    subtitle: "11-17 ans",
    price: 200,
    period: "par an",
    features: [
      "Accès aux cours Ados Loisir ou Compétition",
      "Accès libre aux courts",
      "Participation aux tournois internes",
      "Tarif préférentiel stages vacances",
      "Licence FFT jeune incluse",
      "Assurance incluse",
    ],
    highlighted: true,
    ctaText: "Inscrire mon ado",
  },
  {
    id: "adulte",
    title: "Adulte",
    subtitle: "18+ ans",
    price: 280,
    period: "par an",
    features: [
      "Accès aux cours Adultes Loisir ou Perfectionnement",
      "Accès libre aux courts 7j/7",
      "Réservation en ligne des courts",
      "Participation aux tournois et animations",
      "Accès au club-house",
      "Assurance incluse",
    ],
    ctaText: "Devenir membre",
  },
  {
    id: "competition",
    title: "Licence Compétition",
    subtitle: "Supplément annuel",
    price: 80,
    period: "par an",
    features: [
      "Licence FFT compétition",
      "Inscription aux tournois homologués",
      "Classement officiel FFT",
      "Accès aux interclubs",
      "Couverture compétitions incluse",
    ],
    ctaText: "Ajouter la licence",
  },
];

export const membershipBenefits = [
  {
    title: "Accès aux courts",
    description:
      "Profitez de nos 4 courts éclairés de 7h à 21h, 7 jours sur 7. Réservation en ligne simple et rapide.",
    icon: "court",
  },
  {
    title: "Encadrement professionnel",
    description:
      "Nos moniteurs diplômés d'État vous accompagnent avec des programmes adaptés à tous les niveaux.",
    icon: "coach",
  },
  {
    title: "Vie de club",
    description:
      "Participez à nos tournois, animations et événements tout au long de l'année. Une vraie communauté de passionnés.",
    icon: "community",
  },
  {
    title: "Équipements",
    description:
      "Vestiaires, club-house avec terrasse, mur d'entraînement et pro-shop à votre disposition.",
    icon: "facilities",
  },
];

export const faq = [
  {
    question: "Comment s'inscrire au club ?",
    answer:
      "Remplissez le formulaire de pré-inscription en ligne ou venez directement au club-house. Vous pouvez également nous contacter par téléphone pour prendre rendez-vous.",
  },
  {
    question: "Quand ont lieu les inscriptions ?",
    answer:
      "Les inscriptions pour la nouvelle saison ouvrent début août. Les réinscriptions des membres actuels sont prioritaires jusqu'à fin août.",
  },
  {
    question: "Puis-je essayer avant de m'inscrire ?",
    answer:
      "Bien sûr ! Nous proposons une séance d'essai gratuite pour découvrir le club et rencontrer nos moniteurs. Contactez-nous pour réserver.",
  },
  {
    question: "Le matériel est-il fourni pour les débutants ?",
    answer:
      "Pour les cours d'initiation et les séances d'essai, nous pouvons prêter des raquettes adaptées. Nous vous conseillerons ensuite pour l'achat de votre propre équipement.",
  },
  {
    question: "Peut-on payer en plusieurs fois ?",
    answer:
      "Oui, nous proposons un paiement en 3 fois sans frais pour les cotisations annuelles. Règlement par chèque, virement ou carte bancaire.",
  },
];
