import { Metadata } from "next";
import Image from "next/image";
import { PageHero } from "@/components/ui/Hero";
import Section, { SectionHeader } from "@/components/ui/Section";
import { TeamMemberCard } from "@/components/ui/Card";
import { clubInfo, clubValues, clubHistory, facilities, boardMembers } from "@/data/club";

export const metadata: Metadata = {
  title: "Le Club",
  description:
    "Découvrez l'histoire du Tennis Club des Alizés, nos valeurs, nos installations et notre équipe dirigeante. Un club de tennis en Martinique depuis 1998.",
};

export default function ClubPage() {
  return (
    <>
      <PageHero
        title="Le Club"
        description="Découvrez notre histoire, nos valeurs et notre équipe passionnée depuis 1998."
        breadcrumb={[{ label: "Le Club", href: "/le-club" }]}
      />

      {/* Introduction */}
      <Section>
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-[var(--primary-blue)] mb-6">
            {clubInfo.slogan}
          </h2>
          <p className="text-lg text-gray-600 mb-4">
            Le Tennis Club des Alizés, c&apos;est avant tout une histoire de passion partagée. 
            Fondé en 1998 par un groupe d&apos;amoureux du tennis, notre club est devenu au fil 
            des années un lieu incontournable de la pratique du tennis en Martinique.
          </p>
          <p className="text-gray-600">
            Avec nos {clubInfo.courts} courts extérieurs, notre mur d&apos;entraînement et notre 
            équipe d&apos;encadrement diplômée, nous accueillons aujourd&apos;hui plus de {clubInfo.members} membres 
            de tous âges et de tous niveaux dans une ambiance chaleureuse et bienveillante.
          </p>
        </div>
      </Section>

      {/* Histoire */}
      <Section background="gray" id="histoire">
        <SectionHeader
          title="Notre histoire"
          subtitle="Plus de 25 ans d'aventure tennistique en Martinique"
        />
        <div className="max-w-4xl mx-auto">
          <div className="relative">
            {/* Ligne verticale */}
            <div className="absolute left-4 md:left-1/2 top-0 bottom-0 w-0.5 bg-[var(--accent-green)] transform md:-translate-x-1/2" />
            
            {/* Événements historiques */}
            <div className="space-y-12">
              {clubHistory.map((event, index) => (
                <div
                  key={event.year}
                  className={`relative flex flex-col md:flex-row gap-8 ${
                    index % 2 === 0 ? "md:flex-row" : "md:flex-row-reverse"
                  }`}
                >
                  {/* Point sur la timeline */}
                  <div className="absolute left-4 md:left-1/2 w-4 h-4 rounded-full bg-[var(--accent-green)] border-4 border-white shadow transform -translate-x-1/2 mt-1" />
                  
                  {/* Contenu */}
                  <div className={`flex-1 ml-12 md:ml-0 ${index % 2 === 0 ? "md:pr-12 md:text-right" : "md:pl-12"}`}>
                    <span className="inline-block px-4 py-1 bg-[var(--primary-blue)] text-white rounded-full text-sm font-bold mb-3">
                      {event.year}
                    </span>
                    <h3 className="text-xl font-bold text-gray-900 mb-2">{event.title}</h3>
                    <p className="text-gray-600">{event.description}</p>
                  </div>
                  
                  {/* Espace pour l'autre côté */}
                  <div className="hidden md:block flex-1" />
                </div>
              ))}
            </div>
          </div>
        </div>
      </Section>

      {/* Valeurs */}
      <Section>
        <SectionHeader
          title="Nos valeurs"
          subtitle="Les principes qui guident notre action au quotidien"
        />
        <div className="grid md:grid-cols-2 gap-8">
          {clubValues.map((value) => (
            <div
              key={value.title}
              className="flex gap-6 p-6 bg-gray-50 rounded-2xl"
            >
              <div className="flex-shrink-0">
                <div className="w-16 h-16 rounded-xl bg-[var(--accent-green)] flex items-center justify-center">
                  <ValueIcon icon={value.icon} className="w-8 h-8 text-white" />
                </div>
              </div>
              <div>
                <h3 className="text-xl font-bold text-[var(--primary-blue)] mb-2">
                  {value.title}
                </h3>
                <p className="text-gray-600">{value.description}</p>
              </div>
            </div>
          ))}
        </div>
      </Section>

      {/* Installations */}
      <Section background="gray" id="installations">
        <SectionHeader
          title="Nos installations"
          subtitle="Des équipements de qualité pour pratiquer dans les meilleures conditions"
        />
        <div className="grid md:grid-cols-2 gap-8">
          {facilities.map((facility) => (
            <div
              key={facility.title}
              className="bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-lg transition-shadow"
            >
              {/* Image */}
              <div className="relative h-48 bg-gray-200">
                <Image
                  src={facility.image}
                  alt={facility.title}
                  fill
                  className="object-cover"
                />
              </div>
              <div className="p-6">
                <h3 className="text-xl font-bold text-[var(--primary-blue)] mb-3">
                  {facility.title}
                </h3>
                <p className="text-gray-600">{facility.description}</p>
              </div>
            </div>
          ))}
        </div>
      </Section>

      {/* Équipe dirigeante */}
      <Section id="equipe">
        <SectionHeader
          title="L'équipe dirigeante"
          subtitle="Des bénévoles passionnés au service du club et de ses membres"
        />
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {boardMembers.map((member) => (
            <TeamMemberCard
              key={member.name}
              name={member.name}
              role={member.role}
              description={member.description}
              image={member.image}
            />
          ))}
        </div>
      </Section>

      {/* CTA */}
      <Section background="primary">
        <div className="text-center max-w-3xl mx-auto">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-6">
            Envie de nous rejoindre ?
          </h2>
          <p className="text-xl text-white/80 mb-8">
            Le TCAM vous accueille toute l&apos;année. Venez découvrir nos installations 
            et rencontrer notre équipe lors d&apos;une visite ou d&apos;une séance d&apos;essai gratuite.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a
              href="/adhesion"
              className="inline-flex items-center justify-center px-8 py-3.5 text-lg font-semibold bg-[var(--accent-green)] text-white rounded-full hover:bg-[var(--accent-green-dark)] transition-colors"
            >
              Découvrir les tarifs
            </a>
            <a
              href="/contact"
              className="inline-flex items-center justify-center px-8 py-3.5 text-lg font-semibold text-white border-2 border-white rounded-full hover:bg-white hover:text-[var(--primary-blue)] transition-colors"
            >
              Nous contacter
            </a>
          </div>
        </div>
      </Section>
    </>
  );
}

// Icônes pour les valeurs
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

// Icônes pour les installations
function FacilityIcon({ facility, className }: { facility: string; className?: string }) {
  if (facility.includes("Court")) {
    return (
      <svg className={className} fill="currentColor" viewBox="0 0 24 24">
        <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm0 18c-4.41 0-8-3.59-8-8 0-1.85.63-3.55 1.69-4.9L16.9 18.31C15.55 19.37 13.85 20 12 20zm6.31-3.1L7.1 5.69C8.45 4.63 10.15 4 12 4c4.41 0 8 3.59 8 8 0 1.85-.63 3.55-1.69 4.9z" />
      </svg>
    );
  }
  if (facility.includes("Mur")) {
    return (
      <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 5a1 1 0 011-1h14a1 1 0 011 1v2a1 1 0 01-1 1H5a1 1 0 01-1-1V5zM4 13a1 1 0 011-1h6a1 1 0 011 1v6a1 1 0 01-1 1H5a1 1 0 01-1-1v-6zM16 13a1 1 0 011-1h2a1 1 0 011 1v6a1 1 0 01-1 1h-2a1 1 0 01-1-1v-6z" />
      </svg>
    );
  }
  if (facility.includes("Club-house")) {
    return (
      <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6" />
      </svg>
    );
  }
  return (
    <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z" />
    </svg>
  );
}
