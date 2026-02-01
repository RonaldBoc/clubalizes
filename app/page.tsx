import Image from "next/image";
import Link from "next/link";
import Hero from "@/components/ui/Hero";
import Section, { SectionHeader } from "@/components/ui/Section";
import Button from "@/components/ui/Button";
import { EventCard } from "@/components/ui/Card";
import { clubInfo, clubValues } from "@/data/club";
import { events } from "@/data/events";
import { sponsors } from "@/data/sponsors";

export default function HomePage() {
  // Filtrer les 3 prochains événements
  const upcomingEvents = events
    .filter((e) => e.isUpcoming)
    .slice(0, 3);

  return (
    <>
      {/* Hero Section */}
      <Hero
        showLogo
        subtitle={clubInfo.slogan}
        title="Tennis Club des Alizés"
        description="Depuis 1998, le tennis pour tous en Martinique. Rejoignez notre communauté de passionnés au Lamentin !"
        backgroundImage="/images/j-schiemann-Z4Sxy1_3wdY-unsplash.jpg"
        primaryCta={{
          label: "Rejoindre le club",
          href: "/adhesion",
        }}
        secondaryCta={{
          label: "Découvrir nos événements",
          href: "/evenements",
        }}
      />

      {/* Présentation du club */}
      <Section>
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div>
            <span className="text-[var(--accent-green)] font-semibold text-sm uppercase tracking-wide">
              Bienvenue au TCAM
            </span>
            <h2 className="text-3xl md:text-4xl font-bold text-[var(--primary-blue)] mt-2 mb-6">
              Plus qu&apos;un club,<br />une famille de passionnés
            </h2>
            <p className="text-gray-600 text-lg mb-6">
              Niché au cœur du Lamentin en Martinique, le Tennis Club des Alizés est bien plus qu&apos;un simple lieu de pratique sportive. Depuis {new Date().getFullYear() - clubInfo.founded} ans, nous cultivons l&apos;amour du tennis dans une ambiance conviviale et familiale.
            </p>
            <p className="text-gray-600 mb-8">
              Que vous soyez débutant souhaitant découvrir le tennis, joueur loisir cherchant des partenaires, ou compétiteur visant l&apos;excellence, notre équipe d&apos;encadrement passionnée vous accompagne dans votre progression.
            </p>
            <Button href="/le-club" variant="outline">
              Découvrir notre histoire
            </Button>
          </div>
          <div className="relative">
            <div className="relative h-96 rounded-2xl overflow-hidden shadow-xl">
              <div className="absolute inset-0 bg-gradient-to-br from-[var(--primary-blue)]/20 to-transparent z-10" />
              <Image
                src="/images/jeffery-erhunse-6D2Lmtv_X8A-unsplash.jpg"
                alt="Courts de tennis du TCAM"
                fill
                className="object-cover"
              />
            </div>
            {/* Badge flottant */}
            <div className="absolute -bottom-6 -left-6 bg-white rounded-2xl shadow-lg p-6 z-20">
              <p className="text-4xl font-bold text-[var(--accent-green)]">{clubInfo.members}+</p>
              <p className="text-gray-600">membres actifs</p>
            </div>
          </div>
        </div>
      </Section>

      {/* Chiffres clés */}
      <Section background="primary">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
          <KeyNumber number={clubInfo.founded} label="Année de création" />
          <KeyNumber number={`${clubInfo.members}+`} label="Membres" />
          <KeyNumber number={clubInfo.courts} label="Courts extérieurs" />
          <KeyNumber number="6" label="Programmes tennis" />
        </div>
      </Section>

      {/* Nos valeurs */}
      <Section background="gray">
        <SectionHeader
          title="Nos valeurs"
          subtitle="Ce qui nous anime au quotidien et fait la force de notre club depuis plus de 25 ans."
        />
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {clubValues.map((value) => (
            <div
              key={value.title}
              className="bg-white rounded-2xl p-6 shadow-sm hover:shadow-lg transition-shadow"
            >
              <div className="w-14 h-14 rounded-xl bg-[var(--accent-green)]/10 flex items-center justify-center mb-4">
                <ValueIcon icon={value.icon} className="w-7 h-7 text-[var(--accent-green)]" />
              </div>
              <h3 className="text-xl font-bold text-[var(--primary-blue)] mb-3">
                {value.title}
              </h3>
              <p className="text-gray-600 text-sm">{value.description}</p>
            </div>
          ))}
        </div>
      </Section>

      {/* Événements à venir */}
      <Section>
        <SectionHeader
          title="Événements à venir"
          subtitle="Ne manquez aucun de nos tournois, stages et animations tout au long de l'année."
        />
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 mb-10">
          {upcomingEvents.map((event) => (
            <EventCard
              key={event.id}
              title={event.title}
              date={event.date}
              description={event.description}
              category={event.category}
              image={event.image}
            />
          ))}
        </div>
        <div className="text-center">
          <Button href="/evenements" variant="outline">
            Voir tous les événements
          </Button>
        </div>
      </Section>

      {/* École de tennis */}
      <Section background="gray">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div className="order-2 lg:order-1">
            <div className="grid grid-cols-2 gap-4">
              <div className="bg-[var(--primary-blue)] rounded-2xl p-6 text-white">
                <ChildIcon className="w-10 h-10 mb-4" />
                <h4 className="font-bold text-lg mb-2">Enfants</h4>
                <p className="text-white/80 text-sm">5-10 ans</p>
              </div>
              <div className="bg-[var(--accent-green)] rounded-2xl p-6 text-white">
                <TeenIcon className="w-10 h-10 mb-4" />
                <h4 className="font-bold text-lg mb-2">Ados</h4>
                <p className="text-white/80 text-sm">11-17 ans</p>
              </div>
              <div className="bg-[var(--light-blue)] rounded-2xl p-6 text-white">
                <AdultIcon className="w-10 h-10 mb-4" />
                <h4 className="font-bold text-lg mb-2">Adultes</h4>
                <p className="text-white/80 text-sm">Loisir</p>
              </div>
              <div className="bg-[var(--primary-blue-dark)] rounded-2xl p-6 text-white">
                <TrophyIcon className="w-10 h-10 mb-4" />
                <h4 className="font-bold text-lg mb-2">Compétition</h4>
                <p className="text-white/80 text-sm">Tous âges</p>
              </div>
            </div>
          </div>
          <div className="order-1 lg:order-2">
            <span className="text-[var(--accent-green)] font-semibold text-sm uppercase tracking-wide">
              École de Tennis
            </span>
            <h2 className="text-3xl md:text-4xl font-bold text-[var(--primary-blue)] mt-2 mb-6">
              Des programmes adaptés<br />à chaque âge
            </h2>
            <p className="text-gray-600 text-lg mb-6">
              Notre école de tennis accueille tous les profils, des plus jeunes découvrant la raquette aux compétiteurs confirmés. Nos moniteurs diplômés d&apos;État vous proposent un enseignement de qualité dans une ambiance bienveillante.
            </p>
            <ul className="space-y-3 mb-8">
              <li className="flex items-center gap-3 text-gray-600">
                <CheckIcon className="w-5 h-5 text-[var(--accent-green)]" />
                Mini tennis et club junior pour les enfants
              </li>
              <li className="flex items-center gap-3 text-gray-600">
                <CheckIcon className="w-5 h-5 text-[var(--accent-green)]" />
                Cours loisir et compétition pour les ados
              </li>
              <li className="flex items-center gap-3 text-gray-600">
                <CheckIcon className="w-5 h-5 text-[var(--accent-green)]" />
                Perfectionnement et initiation pour les adultes
              </li>
            </ul>
            <Button href="/ecole-de-tennis">
              Découvrir nos programmes
            </Button>
          </div>
        </div>
      </Section>

      {/* CTA Adhésion */}
      <Section background="primary">
        <div className="text-center max-w-3xl mx-auto">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-6">
            Rejoignez l&apos;aventure TCAM
          </h2>
          <p className="text-xl text-white/80 mb-8">
            Inscriptions ouvertes pour la saison {new Date().getFullYear()}-{new Date().getFullYear() + 1}. 
            Profitez de nos installations et de notre encadrement professionnel.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button href="/adhesion" variant="primary" size="lg">
              Voir les tarifs
            </Button>
            <Link
              href="/contact"
              className="inline-flex items-center justify-center gap-2 px-8 py-3.5 text-lg font-semibold text-white border-2 border-white rounded-full hover:bg-white hover:text-[var(--primary-blue)] transition-colors"
            >
              Nous contacter
            </Link>
          </div>
        </div>
      </Section>

      {/* Sponsors */}
      <Section>
        <SectionHeader
          title="Nos partenaires"
          subtitle="Merci à nos sponsors qui nous accompagnent et soutiennent le développement du tennis en Martinique."
        />
        <div className="flex flex-wrap items-center justify-center gap-8 md:gap-12">
          {sponsors.map((sponsor) => (
            <div
              key={sponsor.id}
              className="relative h-12 w-32 md:h-16 md:w-40 grayscale hover:grayscale-0 opacity-60 hover:opacity-100 transition-all"
            >
              <Image
                src={sponsor.logo}
                alt={sponsor.name}
                fill
                className="object-contain"
              />
            </div>
          ))}
        </div>
      </Section>
    </>
  );
}

// Composants locaux

function KeyNumber({ number, label }: { number: string | number; label: string }) {
  return (
    <div className="text-center">
      <p className="text-4xl md:text-5xl font-bold text-white mb-2">{number}</p>
      <p className="text-white/70">{label}</p>
    </div>
  );
}

function ValueIcon({ icon, className }: { icon: string; className?: string }) {
  const icons: Record<string, React.ReactNode> = {
    accessibility: (
      <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
      </svg>
    ),
    trophy: (
      <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 3v4M3 5h4M6 17v4m-2-2h4m5-16l2.286 6.857L21 12l-5.714 2.143L13 21l-2.286-6.857L5 12l5.714-2.143L13 3z" />
      </svg>
    ),
    heart: (
      <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
      </svg>
    ),
    map: (
      <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
      </svg>
    ),
  };
  return <>{icons[icon] || icons.heart}</>;
}

function TennisCourtIcon({ className }: { className?: string }) {
  return (
    <svg className={className} fill="currentColor" viewBox="0 0 24 24">
      <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm0 18c-4.41 0-8-3.59-8-8 0-1.85.63-3.55 1.69-4.9L16.9 18.31C15.55 19.37 13.85 20 12 20zm6.31-3.1L7.1 5.69C8.45 4.63 10.15 4 12 4c4.41 0 8 3.59 8 8 0 1.85-.63 3.55-1.69 4.9z" />
    </svg>
  );
}

function ChildIcon({ className }: { className?: string }) {
  return (
    <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14.828 14.828a4 4 0 01-5.656 0M9 10h.01M15 10h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
    </svg>
  );
}

function TeenIcon({ className }: { className?: string }) {
  return (
    <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
    </svg>
  );
}

function AdultIcon({ className }: { className?: string }) {
  return (
    <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0z" />
    </svg>
  );
}

function TrophyIcon({ className }: { className?: string }) {
  return (
    <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 3v4M3 5h4M6 17v4m-2-2h4m5-16l2.286 6.857L21 12l-5.714 2.143L13 21l-2.286-6.857L5 12l5.714-2.143L13 3z" />
    </svg>
  );
}

function CheckIcon({ className }: { className?: string }) {
  return (
    <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
    </svg>
  );
}
