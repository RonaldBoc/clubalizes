import { Metadata } from "next";
import Image from "next/image";
import { PageHero } from "@/components/ui/Hero";
import Section, { SectionHeader } from "@/components/ui/Section";
import { EventCard } from "@/components/ui/Card";
import { events, annualEvents } from "@/data/events";

export const metadata: Metadata = {
  title: "Événements & Tournois",
  description:
    "Découvrez le calendrier des événements, tournois et animations du Tennis Club des Alizés. Open des Alizés, tournois internes, stages et rencontres inter-clubs.",
};

export default function EventsPage() {
  // Séparer les événements à venir et passés
  const upcomingEvents = events.filter((e) => e.isUpcoming);
  const pastEvents = events.filter((e) => !e.isUpcoming);

  return (
    <>
      <PageHero
        title="Événements & Tournois"
        description="Retrouvez tous nos tournois, stages et animations tout au long de l'année."
        breadcrumb={[{ label: "Événements", href: "/evenements" }]}
      />

      {/* Événements à venir */}
      <Section>
        <SectionHeader
          title="Événements à venir"
          subtitle="Ne manquez aucune de nos prochaines manifestations"
        />
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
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
      </Section>

      {/* Calendrier annuel */}
      <Section background="gray">
        <SectionHeader
          title="Notre calendrier annuel"
          subtitle="Les rendez-vous incontournables de la saison au TCAM"
        />
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {annualEvents.map((event) => (
            <div
              key={event.title}
              className="bg-white rounded-2xl p-6 shadow-sm hover:shadow-lg transition-shadow"
            >
              <div className="flex items-center gap-4 mb-4">
                <div className="w-12 h-12 rounded-xl bg-[var(--primary-blue)] flex items-center justify-center">
                  <CategoryIcon category={event.category} className="w-6 h-6 text-white" />
                </div>
                <div>
                  <h3 className="font-bold text-gray-900">{event.title}</h3>
                  <p className="text-sm text-[var(--accent-green)] font-medium">
                    {event.period}
                  </p>
                </div>
              </div>
              <p className="text-gray-600 text-sm">{event.description}</p>
            </div>
          ))}
        </div>
      </Section>

      {/* Focus Open des Alizés */}
      <Section>
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div>
            <span className="text-[var(--accent-green)] font-semibold text-sm uppercase tracking-wide">
              Notre tournoi phare
            </span>
            <h2 className="text-3xl md:text-4xl font-bold text-[var(--primary-blue)] mt-2 mb-6">
              L&apos;Open des Alizés
            </h2>
            <p className="text-gray-600 text-lg mb-6">
              Chaque année au mois de mars, l&apos;Open des Alizés rassemble les meilleurs joueurs 
              de la région pour une semaine de compétition intense et conviviale.
            </p>
            <ul className="space-y-3 mb-8">
              <li className="flex items-center gap-3 text-gray-600">
                <CheckIcon className="w-5 h-5 text-[var(--accent-green)]" />
                Tournoi homologué FFT
              </li>
              <li className="flex items-center gap-3 text-gray-600">
                <CheckIcon className="w-5 h-5 text-[var(--accent-green)]" />
                Catégories simples messieurs et dames
              </li>
              <li className="flex items-center gap-3 text-gray-600">
                <CheckIcon className="w-5 h-5 text-[var(--accent-green)]" />
                Plus de 80 participants chaque année
              </li>
              <li className="flex items-center gap-3 text-gray-600">
                <CheckIcon className="w-5 h-5 text-[var(--accent-green)]" />
                Joueurs de toute la Martinique et des îles voisines
              </li>
            </ul>
            <div className="flex flex-wrap gap-4">
              <div className="px-4 py-2 bg-[var(--primary-blue)]/10 rounded-lg">
                <span className="text-2xl font-bold text-[var(--primary-blue)]">80+</span>
                <span className="text-sm text-gray-600 ml-2">participants</span>
              </div>
              <div className="px-4 py-2 bg-[var(--accent-green)]/10 rounded-lg">
                <span className="text-2xl font-bold text-[var(--accent-green)]">7</span>
                <span className="text-sm text-gray-600 ml-2">jours de compétition</span>
              </div>
            </div>
          </div>
          <div className="relative">
            <div className="relative h-96 rounded-2xl overflow-hidden">
              <Image
                src="/images/maurits-bausenhart-XtcZbSPVJ3A-unsplash.jpg"
                alt="Open des Alizés"
                fill
                className="object-cover"
              />
              <div className="absolute bottom-0 left-0 right-0 p-8 bg-gradient-to-t from-black/60 to-transparent">
                <p className="text-white font-bold text-2xl">Open des Alizés 2026</p>
                <p className="text-white/80">15-22 mars 2026</p>
              </div>
            </div>
          </div>
        </div>
      </Section>

      {/* Événements passés */}
      {pastEvents.length > 0 && (
        <Section background="gray">
          <SectionHeader
            title="Événements passés"
            subtitle="Retour sur nos dernières manifestations"
          />
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {pastEvents.map((event) => (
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
        </Section>
      )}

      {/* Organiser un événement */}
      <Section background="primary">
        <div className="text-center max-w-3xl mx-auto">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-6">
            Vous souhaitez organiser un événement ?
          </h2>
          <p className="text-xl text-white/80 mb-8">
            Le TCAM met ses installations à disposition pour vos événements privés 
            ou d&apos;entreprise. Contactez-nous pour en discuter.
          </p>
          <a
            href="/contact"
            className="inline-flex items-center justify-center px-8 py-3.5 text-lg font-semibold bg-[var(--accent-green)] text-white rounded-full hover:bg-[var(--accent-green-dark)] transition-colors"
          >
            Nous contacter
          </a>
        </div>
      </Section>
    </>
  );
}

function CategoryIcon({ category, className }: { category: string; className?: string }) {
  const icons: Record<string, React.ReactNode> = {
    tournament: (
      <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 3v4M3 5h4M6 17v4m-2-2h4m5-16l2.286 6.857L21 12l-5.714 2.143L13 21l-2.286-6.857L5 12l5.714-2.143L13 3z" />
      </svg>
    ),
    social: (
      <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0z" />
      </svg>
    ),
    training: (
      <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
      </svg>
    ),
    youth: (
      <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14.828 14.828a4 4 0 01-5.656 0M9 10h.01M15 10h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
      </svg>
    ),
  };
  return <>{icons[category] || icons.social}</>;
}

function CheckIcon({ className }: { className?: string }) {
  return (
    <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
    </svg>
  );
}

function TrophyIcon({ className }: { className?: string }) {
  return (
    <svg className={className} fill="currentColor" viewBox="0 0 24 24">
      <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm0 18c-4.41 0-8-3.59-8-8 0-1.85.63-3.55 1.69-4.9L16.9 18.31C15.55 19.37 13.85 20 12 20zm6.31-3.1L7.1 5.69C8.45 4.63 10.15 4 12 4c4.41 0 8 3.59 8 8 0 1.85-.63 3.55-1.69 4.9z" />
    </svg>
  );
}
