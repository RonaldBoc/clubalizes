// Données des actualités du club

export interface NewsArticle {
  id: string;
  title: string;
  date: string;
  excerpt: string;
  content: string;
  image: string;
  category: "club" | "competition" | "events" | "youth";
  author: string;
}

export const newsArticles: NewsArticle[] = [
  {
    id: "ouverture-inscriptions-2026",
    title: "Les inscriptions 2026-2027 sont ouvertes !",
    date: "2026-01-15",
    excerpt:
      "La nouvelle saison se prépare ! Découvrez nos programmes et inscrivez-vous dès maintenant pour bénéficier du tarif early bird.",
    content: `La saison 2026-2027 s'annonce riche en nouveautés au Tennis Club des Alizés. Les inscriptions sont désormais ouvertes pour tous nos programmes.

Cette année, nous proposons un nouveau créneau pour les adultes débutants le samedi matin, ainsi qu'un groupe supplémentaire pour les jeunes compétiteurs.

Les membres actuels bénéficient d'une priorité d'inscription jusqu'au 28 février. À partir du 1er mars, les inscriptions seront ouvertes à tous.

N'hésitez pas à nous contacter pour toute question ou pour planifier une séance d'essai gratuite.`,
    image: "/images/jeffery-erhunse-6D2Lmtv_X8A-unsplash.jpg",
    category: "club",
    author: "Marie-Claire Dorlipo",
  },
  {
    id: "resultats-open-2025",
    title: "Retour sur l'Open des Alizés 2025",
    date: "2026-01-05",
    excerpt:
      "Belle édition avec 85 participants ! Félicitations à tous les finalistes et merci aux bénévoles qui ont rendu cet événement possible.",
    content: `L'Open des Alizés 2025 a tenu toutes ses promesses avec une édition record de 85 participants venus de toute la Martinique et de Guadeloupe.

Chez les messieurs, c'est Lucas Térèse (15/2) qui s'impose en finale face à Pierre-André Michaux (15/3) en trois sets accrochés. Chez les dames, Anaïs Célimène (15/4) remporte le titre face à Sophie Lamentin (15/5).

Un grand merci à nos sponsors et à l'équipe de bénévoles sans qui cet événement ne serait pas possible. Rendez-vous en mars 2026 pour la prochaine édition !`,
    image: "/images/maurits-bausenhart-XtcZbSPVJ3A-unsplash.jpg",
    category: "competition",
    author: "Fabrice Rosalie",
  },
  {
    id: "renovation-clubhouse",
    title: "Travaux de rénovation du club-house",
    date: "2025-12-10",
    excerpt:
      "Le club-house fait peau neuve ! Les travaux de rénovation ont débuté et s'achèveront fin janvier.",
    content: `Nous sommes heureux de vous annoncer le début des travaux de rénovation de notre club-house. Ces travaux, financés en partie par une subvention de la Collectivité Territoriale de Martinique, permettront de moderniser nos installations.

Au programme : nouvelle terrasse couverte, rénovation des vestiaires, et installation d'un système de climatisation écologique.

Pendant les travaux, le club reste ouvert et les courts accessibles normalement. Seul l'accès aux vestiaires sera temporairement limité.

La fin des travaux est prévue pour fin janvier 2026. Nous avons hâte de vous faire découvrir le nouveau visage de notre club !`,
    image: "/images/renith-r-MLU_X1d3ofQ-unsplash.jpg",
    category: "club",
    author: "Jean-Philippe Alamelle",
  },
  {
    id: "champion-regional-jeunes",
    title: "Mathéo Roseau, champion régional cadets !",
    date: "2025-11-20",
    excerpt:
      "Notre jeune espoir Mathéo Roseau (14 ans) remporte le championnat régional cadets. Une belle récompense pour son travail assidu.",
    content: `Quelle fierté pour le TCAM ! Mathéo Roseau, membre du club depuis ses 7 ans, vient de remporter le championnat régional cadets à Fort-de-France.

Entraîné par Fabrice Rosalie depuis ses débuts, Mathéo a dominé la compétition en ne perdant qu'un seul set sur l'ensemble du tournoi. En finale, il s'impose face au Lamentin Tennis Club 6-2, 6-4.

"Mathéo est un exemple de persévérance et de travail. Ce titre est mérité et ce n'est que le début pour lui", a déclaré son entraîneur.

Mathéo représentera la Martinique aux championnats de France en janvier. Toute la famille TCAM lui souhaite bonne chance !`,
    image: "/images/marcos-paulo-prado-nIz3Er4bk3U-unsplash.jpg",
    category: "youth",
    author: "Fabrice Rosalie",
  },
  {
    id: "fete-noel-2025",
    title: "Succès pour la fête de Noël du club",
    date: "2025-12-22",
    excerpt:
      "Plus de 120 personnes réunies pour notre traditionnelle fête de fin d'année. Un moment de partage inoubliable !",
    content: `La fête de Noël 2025 du TCAM restera dans les mémoires ! Plus de 120 membres et leurs familles se sont réunis samedi dernier pour célébrer la fin d'année.

Au programme : tournoi de double mixte déguisé, animations pour les enfants, et le traditionnel repas créole préparé par nos bénévoles. Le Père Noël a même fait une apparition pour distribuer des cadeaux aux plus jeunes !

Un grand merci à Stéphanie et toute l'équipe d'organisation pour ce moment de convivialité qui illustre parfaitement l'esprit de notre club.

Joyeuses fêtes à tous et rendez-vous en 2026 pour de nouvelles aventures tennistiques !`,
    image: "/images/j-schiemann-Z4Sxy1_3wdY-unsplash.jpg",
    category: "events",
    author: "Stéphanie Bélance",
  },
  {
    id: "partenariat-ecoles",
    title: "Nouveau partenariat avec les écoles du Lamentin",
    date: "2025-10-15",
    excerpt:
      "Le TCAM lance un programme d'initiation gratuit dans les écoles primaires de la commune. Le tennis accessible à tous !",
    content: `Dans le cadre de notre engagement pour le développement du tennis auprès des jeunes, nous sommes fiers d'annoncer un nouveau partenariat avec la mairie du Lamentin.

Dès janvier 2026, nos moniteurs interviendront dans 5 écoles primaires de la commune pour proposer des séances d'initiation gratuites. L'objectif : faire découvrir le tennis à plus de 500 enfants dans l'année.

"Ce partenariat s'inscrit dans nos valeurs d'accessibilité et d'engagement local. Le tennis doit être ouvert à tous, quel que soit le milieu social", souligne Marie-Claire Dorlipo, présidente du club.

Les enfants intéressés pourront ensuite bénéficier d'un tarif découverte pour rejoindre notre école de tennis.`,
    image: "/images/marcos-paulo-prado-nIz3Er4bk3U-unsplash.jpg",
    category: "youth",
    author: "Marie-Claire Dorlipo",
  },
];
