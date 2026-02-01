import { ReactNode } from "react";

interface SectionProps {
  children: ReactNode;
  className?: string;
  id?: string;
  background?: "white" | "gray" | "primary" | "accent";
}

/**
 * Composant Section réutilisable
 * Wrapper avec espacement et couleurs de fond cohérents
 */
export default function Section({
  children,
  className = "",
  id,
  background = "white",
}: SectionProps) {
  const bgClasses = {
    white: "bg-white",
    gray: "bg-gray-50",
    primary: "bg-[var(--primary-blue)] text-white",
    accent: "bg-[var(--accent-green)] text-white",
  };

  return (
    <section
      id={id}
      className={`py-16 md:py-20 lg:py-24 ${bgClasses[background]} ${className}`}
    >
      <div className="container mx-auto px-4">{children}</div>
    </section>
  );
}

interface SectionHeaderProps {
  title: string;
  subtitle?: string;
  centered?: boolean;
  light?: boolean;
}

/**
 * En-tête de section avec titre et sous-titre
 */
export function SectionHeader({
  title,
  subtitle,
  centered = true,
  light = false,
}: SectionHeaderProps) {
  return (
    <div className={`mb-12 ${centered ? "text-center" : ""}`}>
      <h2
        className={`text-3xl md:text-4xl lg:text-5xl font-bold mb-4 ${
          light ? "text-white" : "text-[var(--primary-blue)]"
        }`}
      >
        {title}
      </h2>
      {subtitle && (
        <p
          className={`text-lg md:text-xl max-w-3xl ${
            centered ? "mx-auto" : ""
          } ${light ? "text-white/80" : "text-gray-600"}`}
        >
          {subtitle}
        </p>
      )}
    </div>
  );
}
