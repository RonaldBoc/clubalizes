import Image from "next/image";
import Link from "next/link";
import Button from "./Button";

interface HeroProps {
  title: string;
  subtitle?: string;
  description?: string;
  primaryCta?: {
    label: string;
    href: string;
  };
  secondaryCta?: {
    label: string;
    href: string;
  };
  backgroundImage?: string;
  showLogo?: boolean;
  centered?: boolean;
  size?: "sm" | "md" | "lg";
}

/**
 * Composant Hero pour les pages principales
 * Avec image de fond, logo optionnel et boutons d'action
 */
export default function Hero({
  title,
  subtitle,
  description,
  primaryCta,
  secondaryCta,
  backgroundImage,
  showLogo = false,
  centered = true,
  size = "lg",
}: HeroProps) {
  const sizeClasses = {
    sm: "py-16 md:py-20",
    md: "py-20 md:py-28",
    lg: "py-24 md:py-32 lg:py-40",
  };

  return (
    <section className={`relative ${sizeClasses[size]} overflow-hidden`}>
      {/* Image de fond */}
      <div className="absolute inset-0 z-0">
        {backgroundImage ? (
          <Image
            src={backgroundImage}
            alt=""
            fill
            className="object-cover"
            priority
          />
        ) : (
          <div className="w-full h-full bg-gradient-to-br from-[var(--primary-blue)] to-[var(--primary-blue-dark)]" />
        )}
        {/* Overlay */}
        <div className="absolute inset-0 bg-[var(--primary-blue)]/80" />
        {/* Motif décoratif */}
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-1/4 left-1/4 w-96 h-96 rounded-full border-[40px] border-white" />
          <div className="absolute bottom-1/4 right-1/4 w-64 h-64 rounded-full border-[30px] border-white" />
        </div>
      </div>

      {/* Contenu */}
      <div className={`relative z-10 container mx-auto px-4 ${centered ? "text-center" : ""}`}>
        <div className={centered ? "max-w-4xl mx-auto" : "max-w-2xl"}>
          {/* Logo */}
          {showLogo && (
            <div className={`mb-8 ${centered ? "" : ""}`}>
              <Image
                src="/images/logo/logoalizes.png"
                alt="Tennis Club des Alizés"
                width={120}
                height={120}
                className={`h-24 md:h-32 w-auto ${centered ? "mx-auto" : ""}`}
              />
            </div>
          )}

          {/* Sous-titre */}
          {subtitle && (
            <p className="text-[var(--accent-green)] font-semibold text-lg md:text-xl mb-4">
              {subtitle}
            </p>
          )}

          {/* Titre */}
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-6 text-balance">
            {title}
          </h1>

          {/* Description */}
          {description && (
            <p className="text-lg md:text-xl text-white/90 mb-8 max-w-2xl mx-auto">
              {description}
            </p>
          )}

          {/* Boutons CTA */}
          {(primaryCta || secondaryCta) && (
            <div className={`flex flex-col sm:flex-row gap-4 ${centered ? "justify-center" : ""}`}>
              {primaryCta && (
                <Button href={primaryCta.href} variant="primary" size="lg">
                  {primaryCta.label}
                </Button>
              )}
              {secondaryCta && (
                <Link
                  href={secondaryCta.href}
                  className="inline-flex items-center justify-center gap-2 px-8 py-3.5 text-lg font-semibold text-white border-2 border-white rounded-full hover:bg-white hover:text-[var(--primary-blue)] transition-colors"
                >
                  {secondaryCta.label}
                </Link>
              )}
            </div>
          )}
        </div>
      </div>

      {/* Vague décorative en bas */}
      <div className="absolute bottom-0 left-0 right-0 z-10">
        <svg
          viewBox="0 0 1440 100"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="w-full h-auto"
          preserveAspectRatio="none"
        >
          <path
            d="M0 100V50C240 16.67 480 0 720 0C960 0 1200 16.67 1440 50V100H0Z"
            fill="white"
          />
        </svg>
      </div>
    </section>
  );
}

interface PageHeroProps {
  title: string;
  description?: string;
  breadcrumb?: { label: string; href: string }[];
}

/**
 * Hero simplifié pour les pages intérieures
 */
export function PageHero({ title, description, breadcrumb }: PageHeroProps) {
  return (
    <section className="relative py-16 md:py-20 overflow-hidden bg-gradient-to-br from-[var(--primary-blue)] to-[var(--primary-blue-dark)]">
      {/* Motif décoratif */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute -top-20 -right-20 w-80 h-80 rounded-full border-[30px] border-white" />
        <div className="absolute -bottom-10 -left-10 w-60 h-60 rounded-full border-[20px] border-white" />
      </div>

      <div className="relative z-10 container mx-auto px-4">
        {/* Breadcrumb */}
        {breadcrumb && breadcrumb.length > 0 && (
          <nav aria-label="Fil d'Ariane" className="mb-6">
            <ol className="flex items-center gap-2 text-sm text-white/70">
              <li>
                <Link href="/" className="hover:text-white transition-colors">
                  Accueil
                </Link>
              </li>
              {breadcrumb.map((item, index) => (
                <li key={item.href} className="flex items-center gap-2">
                  <span>/</span>
                  {index === breadcrumb.length - 1 ? (
                    <span className="text-white">{item.label}</span>
                  ) : (
                    <Link href={item.href} className="hover:text-white transition-colors">
                      {item.label}
                    </Link>
                  )}
                </li>
              ))}
            </ol>
          </nav>
        )}

        <h1 className="text-3xl md:text-4xl lg:text-5xl font-bold text-white mb-4">
          {title}
        </h1>
        
        {description && (
          <p className="text-lg md:text-xl text-white/80 max-w-2xl">
            {description}
          </p>
        )}
      </div>
    </section>
  );
}
