import Image from "next/image";
import Link from "next/link";
import { ReactNode } from "react";

interface CardProps {
  children: ReactNode;
  className?: string;
  hover?: boolean;
}

/**
 * Composant Card de base
 */
export default function Card({ children, className = "", hover = true }: CardProps) {
  return (
    <div
      className={`bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden ${
        hover ? "hover:shadow-lg transition-shadow duration-300" : ""
      } ${className}`}
    >
      {children}
    </div>
  );
}

interface EventCardProps {
  title: string;
  date: string;
  description: string;
  category: string;
  image?: string;
  href?: string;
}

/**
 * Card pour les événements
 */
export function EventCard({
  title,
  date,
  description,
  category,
  image,
  href,
}: EventCardProps) {
  const categoryColors: Record<string, string> = {
    tournament: "bg-[var(--primary-blue)]",
    social: "bg-[var(--accent-green)]",
    training: "bg-[var(--light-blue)]",
    youth: "bg-orange-500",
  };

  const content = (
    <Card className="h-full flex flex-col">
      {/* Image */}
      <div className="relative h-48 bg-gray-200">
        {image ? (
          <Image
            src={image}
            alt={title}
            fill
            className="object-cover"
          />
        ) : (
          <div className="w-full h-full flex items-center justify-center text-gray-400">
            <TennisIcon className="w-16 h-16" />
          </div>
        )}
        {/* Badge catégorie */}
        <span
          className={`absolute top-4 left-4 px-3 py-1 rounded-full text-white text-xs font-semibold ${
            categoryColors[category] || "bg-gray-500"
          }`}
        >
          {getCategoryLabel(category)}
        </span>
      </div>

      {/* Contenu */}
      <div className="p-6 flex flex-col flex-grow">
        <p className="text-sm text-[var(--accent-green)] font-semibold mb-2">
          {formatDate(date)}
        </p>
        <h3 className="text-xl font-bold text-gray-900 mb-3">{title}</h3>
        <p className="text-gray-600 text-sm flex-grow">{description}</p>
      </div>
    </Card>
  );

  if (href) {
    return <Link href={href} className="block h-full">{content}</Link>;
  }

  return content;
}

interface ProgramCardProps {
  title: string;
  ageRange: string;
  description: string;
  schedule: string;
  price: string;
  image?: string;
}

/**
 * Card pour les programmes de tennis
 */
export function ProgramCard({
  title,
  ageRange,
  description,
  schedule,
  price,
  image,
}: ProgramCardProps) {
  return (
    <Card className="h-full flex flex-col">
      {/* Image */}
      <div className="relative h-48 bg-gray-200">
        {image ? (
          <Image
            src={image}
            alt={title}
            fill
            className="object-cover"
          />
        ) : (
          <div className="w-full h-full flex items-center justify-center text-gray-400">
            <TennisIcon className="w-16 h-16" />
          </div>
        )}
        {/* Badge âge */}
        <span className="absolute top-4 right-4 px-3 py-1 rounded-full bg-white text-[var(--primary-blue)] text-sm font-semibold shadow-sm">
          {ageRange}
        </span>
      </div>

      {/* Contenu */}
      <div className="p-6 flex flex-col flex-grow">
        <h3 className="text-xl font-bold text-[var(--primary-blue)] mb-3">{title}</h3>
        <p className="text-gray-600 text-sm mb-4 flex-grow">{description}</p>

        {/* Infos */}
        <div className="pt-4 border-t border-gray-100 space-y-2">
          <div className="flex items-center gap-2 text-sm text-gray-600">
            <ClockIcon className="w-4 h-4" />
            <span>{schedule}</span>
          </div>
          <div className="flex items-center justify-between">
            <span className="text-2xl font-bold text-[var(--accent-green)]">{price}</span>
          </div>
        </div>
      </div>
    </Card>
  );
}

interface TeamMemberCardProps {
  name: string;
  role: string;
  description: string;
  image?: string;
}

/**
 * Card pour les membres de l'équipe
 */
export function TeamMemberCard({
  name,
  role,
  description,
  image,
}: TeamMemberCardProps) {
  return (
    <Card className="text-center">
      {/* Photo */}
      <div className="relative w-32 h-32 mx-auto mt-8 rounded-full overflow-hidden bg-gray-200">
        {image ? (
          <Image
            src={image}
            alt={name}
            fill
            className="object-cover"
          />
        ) : (
          <div className="w-full h-full flex items-center justify-center text-gray-400">
            <UserIcon className="w-16 h-16" />
          </div>
        )}
      </div>

      {/* Infos */}
      <div className="p-6">
        <h3 className="text-xl font-bold text-gray-900 mb-1">{name}</h3>
        <p className="text-[var(--accent-green)] font-semibold mb-4">{role}</p>
        <p className="text-gray-600 text-sm">{description}</p>
      </div>
    </Card>
  );
}

interface NewsCardProps {
  title: string;
  date: string;
  excerpt: string;
  category: string;
  image?: string;
  href: string;
}

/**
 * Card pour les actualités
 */
export function NewsCard({
  title,
  date,
  excerpt,
  category,
  image,
  href,
}: NewsCardProps) {
  return (
    <Link href={href}>
      <Card className="h-full flex flex-col md:flex-row">
        {/* Image */}
        <div className="relative w-full md:w-48 h-48 md:h-auto flex-shrink-0 bg-gray-200">
          {image ? (
            <Image
              src={image}
              alt={title}
              fill
              className="object-cover"
            />
          ) : (
            <div className="w-full h-full flex items-center justify-center text-gray-400">
              <TennisIcon className="w-12 h-12" />
            </div>
          )}
        </div>

        {/* Contenu */}
        <div className="p-6 flex flex-col flex-grow">
          <div className="flex items-center gap-3 mb-3">
            <span className="text-xs font-semibold text-[var(--accent-green)] uppercase">
              {getCategoryLabel(category)}
            </span>
            <span className="text-xs text-gray-400">{formatDate(date)}</span>
          </div>
          <h3 className="text-lg font-bold text-gray-900 mb-2 line-clamp-2">{title}</h3>
          <p className="text-gray-600 text-sm line-clamp-2 flex-grow">{excerpt}</p>
          <span className="text-[var(--primary-blue)] text-sm font-semibold mt-4 inline-flex items-center gap-1">
            Lire la suite
            <ArrowRightIcon className="w-4 h-4" />
          </span>
        </div>
      </Card>
    </Link>
  );
}

// Fonctions utilitaires
function formatDate(dateString: string): string {
  const date = new Date(dateString);
  return date.toLocaleDateString("fr-FR", {
    day: "numeric",
    month: "long",
    year: "numeric",
  });
}

function getCategoryLabel(category: string): string {
  const labels: Record<string, string> = {
    tournament: "Tournoi",
    social: "Événement",
    training: "Stage",
    youth: "Jeunes",
    club: "Club",
    competition: "Compétition",
    events: "Événement",
  };
  return labels[category] || category;
}

// Icônes
function TennisIcon({ className }: { className?: string }) {
  return (
    <svg className={className} fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
      <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm0 18c-4.41 0-8-3.59-8-8 0-1.85.63-3.55 1.69-4.9L16.9 18.31C15.55 19.37 13.85 20 12 20zm6.31-3.1L7.1 5.69C8.45 4.63 10.15 4 12 4c4.41 0 8 3.59 8 8 0 1.85-.63 3.55-1.69 4.9z" />
    </svg>
  );
}

function ClockIcon({ className }: { className?: string }) {
  return (
    <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
    </svg>
  );
}

function UserIcon({ className }: { className?: string }) {
  return (
    <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
    </svg>
  );
}

function ArrowRightIcon({ className }: { className?: string }) {
  return (
    <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
    </svg>
  );
}
