// Données des programmes de l'école de tennis

export interface Program {
  id: string;
  title: string;
  ageRange: string;
  description: string;
  objectives: string[];
  schedule: string;
  price: string;
  image: string;
}

export const programs: Program[] = [
  {
    id: "mini-tennis",
    title: "Mini Tennis",
    ageRange: "5-7 ans",
    description:
      "Découverte ludique du tennis avec des balles adaptées et des raquettes légères. L'accent est mis sur la coordination, l'équilibre et le plaisir du jeu.",
    objectives: [
      "Développer la motricité et la coordination",
      "Apprendre les bases du tennis par le jeu",
      "Favoriser la socialisation et le fair-play",
      "Créer une relation positive avec le sport",
    ],
    schedule: "Mercredi 14h-15h, Samedi 10h-11h",
    price: "280€/an",
    image: "/images/marcos-paulo-prado-nIz3Er4bk3U-unsplash.jpg",
  },
  {
    id: "club-junior",
    title: "Club Junior",
    ageRange: "8-10 ans",
    description:
      "Apprentissage des fondamentaux techniques dans un cadre structuré mais toujours ludique. Premiers matchs et découverte de la compétition.",
    objectives: [
      "Maîtriser les coups de base (coup droit, revers, service)",
      "Comprendre les règles et le comptage",
      "Développer l'esprit sportif",
      "Participer aux premières compétitions",
    ],
    schedule: "Mercredi 15h-16h30, Samedi 11h-12h30",
    price: "350€/an",
    image: "/images/marcos-paulo-prado-nIz3Er4bk3U-unsplash.jpg",
  },
  {
    id: "ados-loisir",
    title: "Ados Loisir",
    ageRange: "11-17 ans",
    description:
      "Perfectionnement technique et tactique pour les adolescents souhaitant progresser à leur rythme, dans une ambiance décontractée.",
    objectives: [
      "Perfectionner les coups et varier le jeu",
      "Développer la tactique de simple et double",
      "Améliorer la condition physique",
      "Participer aux tournois internes",
    ],
    schedule: "Mardi 17h30-19h, Jeudi 17h30-19h",
    price: "380€/an",
    image: "/images/renith-r-MLU_X1d3ofQ-unsplash.jpg",
  },
  {
    id: "ados-competition",
    title: "Ados Compétition",
    ageRange: "11-17 ans",
    description:
      "Programme intensif pour les jeunes compétiteurs motivés. Entraînement physique, technique avancée et suivi personnalisé.",
    objectives: [
      "Atteindre un classement compétitif",
      "Maîtriser les situations de match",
      "Développer la préparation mentale",
      "Participer aux tournois régionaux",
    ],
    schedule: "Lundi, Mercredi, Vendredi 17h-19h",
    price: "580€/an",
    image: "/images/maurits-bausenhart-XtcZbSPVJ3A-unsplash.jpg",
  },
  {
    id: "adultes-loisir",
    title: "Adultes Loisir",
    ageRange: "18+ ans",
    description:
      "Cours collectifs pour adultes débutants ou intermédiaires. Progressez à votre rythme dans une ambiance conviviale.",
    objectives: [
      "Acquérir ou renforcer les bases techniques",
      "Pratiquer régulièrement dans un cadre encadré",
      "Rencontrer d'autres passionnés",
      "Participer aux animations du club",
    ],
    schedule: "Mardi 19h-20h30, Samedi 9h-10h30",
    price: "420€/an",
    image: "/images/jeffery-erhunse-6D2Lmtv_X8A-unsplash.jpg",
  },
  {
    id: "adultes-perfectionnement",
    title: "Adultes Perfectionnement",
    ageRange: "18+ ans",
    description:
      "Pour les joueurs classés souhaitant améliorer leur niveau. Travail technique, tactique et physique adapté aux adultes.",
    objectives: [
      "Affiner la technique des coups",
      "Développer des stratégies de jeu avancées",
      "Améliorer la condition physique spécifique",
      "Préparer les compétitions régionales",
    ],
    schedule: "Lundi 19h-20h30, Jeudi 19h-20h30",
    price: "480€/an",
    image: "/images/j-schiemann-Z4Sxy1_3wdY-unsplash.jpg",
  },
];

export const trainingPhilosophy = {
  title: "Notre philosophie d'enseignement",
  intro:
    "Au TCAM, nous croyons que chaque joueur est unique. Notre approche pédagogique s'adapte à chacun pour garantir progression et plaisir.",
  principles: [
    {
      title: "Progression individualisée",
      description:
        "Chaque élève bénéficie d'un suivi adapté à son niveau, ses objectifs et son rythme d'apprentissage.",
    },
    {
      title: "Apprentissage par le jeu",
      description:
        "Nous privilégions une approche ludique, surtout pour les plus jeunes, car le plaisir est le moteur de la progression.",
    },
    {
      title: "Technique et tactique",
      description:
        "Un équilibre entre maîtrise technique et intelligence de jeu pour former des joueurs complets.",
    },
    {
      title: "Valeurs sportives",
      description:
        "Fair-play, respect de l'adversaire et persévérance sont au cœur de notre enseignement.",
    },
  ],
};

export const weeklySchedule = [
  {
    day: "Lundi",
    sessions: [
      { time: "17h-19h", program: "Ados Compétition" },
      { time: "19h-20h30", program: "Adultes Perfectionnement" },
    ],
  },
  {
    day: "Mardi",
    sessions: [
      { time: "17h30-19h", program: "Ados Loisir" },
      { time: "19h-20h30", program: "Adultes Loisir" },
    ],
  },
  {
    day: "Mercredi",
    sessions: [
      { time: "14h-15h", program: "Mini Tennis" },
      { time: "15h-16h30", program: "Club Junior" },
      { time: "17h-19h", program: "Ados Compétition" },
    ],
  },
  {
    day: "Jeudi",
    sessions: [
      { time: "17h30-19h", program: "Ados Loisir" },
      { time: "19h-20h30", program: "Adultes Perfectionnement" },
    ],
  },
  {
    day: "Vendredi",
    sessions: [{ time: "17h-19h", program: "Ados Compétition" }],
  },
  {
    day: "Samedi",
    sessions: [
      { time: "9h-10h30", program: "Adultes Loisir" },
      { time: "10h-11h", program: "Mini Tennis" },
      { time: "11h-12h30", program: "Club Junior" },
    ],
  },
];
