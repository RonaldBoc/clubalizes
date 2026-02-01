// Données des sponsors et partenaires

export interface Sponsor {
  id: string;
  name: string;
  logo: string;
  website?: string;
  tier: "gold" | "silver" | "bronze";
}

export const sponsors: Sponsor[] = [
  {
    id: "credit-mutuel",
    name: "Crédit Mutuel",
    logo: "/images/sponsors/credit_mutuel_logo.svg",
    website: "https://www.creditmutuel.fr",
    tier: "gold",
  },
  {
    id: "wilson",
    name: "Wilson",
    logo: "/images/sponsors/Wilson-logo.svg",
    website: "https://www.wilson.com",
    tier: "gold",
  },
  {
    id: "ea7",
    name: "EA7 Emporio Armani",
    logo: "/images/sponsors/Logo-EA7.png",
    website: "https://www.armani.com",
    tier: "silver",
  },
  {
    id: "jcdecaux",
    name: "JCDecaux",
    logo: "/images/sponsors/JCDecaux.svg",
    website: "https://www.jcdecaux.com",
    tier: "silver",
  },
  {
    id: "mairie-lamentin",
    name: "Mairie du Lamentin",
    logo: "/images/sponsors/Logo_Arrondissement_de_Paris_-_Mairie_16_-_Passy-1.svg",
    tier: "silver",
  },
  {
    id: "tennis-pro",
    name: "Tennis Pro Shop",
    logo: "/images/sponsors/tennis_pro.svg",
    tier: "bronze",
  },
];
