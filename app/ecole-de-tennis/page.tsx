import { Metadata } from "next";
import { PageHero } from "@/components/ui/Hero";
import Section, { SectionHeader } from "@/components/ui/Section";
import { ProgramCard } from "@/components/ui/Card";
import Button from "@/components/ui/Button";
import { programs, trainingPhilosophy, weeklySchedule } from "@/data/programs";

export const metadata: Metadata = {
  title: "École de Tennis",
  description:
    "Découvrez nos programmes de tennis pour enfants, adolescents et adultes. Cours de tennis adaptés à tous les niveaux au Tennis Club des Alizés en Martinique.",
};

export default function TennisSchoolPage() {
  // Séparer les programmes par catégorie
  const kidsPrograms = programs.filter((p) =>
    ["mini-tennis", "club-junior"].includes(p.id)
  );
  const teensPrograms = programs.filter((p) =>
    ["ados-loisir", "ados-competition"].includes(p.id)
  );
  const adultsPrograms = programs.filter((p) =>
    ["adultes-loisir", "adultes-perfectionnement"].includes(p.id)
  );

  return (
    <>
      <PageHero
        title="École de Tennis"
        description="Des programmes adaptés à chaque âge et chaque niveau, encadrés par nos moniteurs diplômés d'État."
        breadcrumb={[{ label: "École de Tennis", href: "/ecole-de-tennis" }]}
      />

      {/* Philosophie */}
      <Section>
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-[var(--primary-blue)] mb-6">
              {trainingPhilosophy.title}
            </h2>
            <p className="text-lg text-gray-600">{trainingPhilosophy.intro}</p>
          </div>

          <div className="grid sm:grid-cols-2 gap-6">
            {trainingPhilosophy.principles.map((principle, index) => (
              <div
                key={principle.title}
                className="flex gap-4 p-6 bg-gray-50 rounded-2xl"
              >
                <div className="flex-shrink-0">
                  <div className="w-10 h-10 rounded-full bg-[var(--accent-green)] flex items-center justify-center text-white font-bold">
                    {index + 1}
                  </div>
                </div>
                <div>
                  <h3 className="font-bold text-gray-900 mb-2">{principle.title}</h3>
                  <p className="text-gray-600 text-sm">{principle.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </Section>

      {/* Programmes Enfants */}
      <Section background="gray" id="enfants">
        <SectionHeader
          title="Enfants (5-10 ans)"
          subtitle="L'apprentissage du tennis par le jeu, dans un cadre ludique et bienveillant."
        />
        <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto">
          {kidsPrograms.map((program) => (
            <ProgramCard
              key={program.id}
              title={program.title}
              ageRange={program.ageRange}
              description={program.description}
              schedule={program.schedule}
              price={program.price}
              image={program.image}
            />
          ))}
        </div>

        {/* Objectifs enfants */}
        <div className="mt-12 max-w-4xl mx-auto">
          <h3 className="text-xl font-bold text-[var(--primary-blue)] mb-6 text-center">
            Les objectifs pour nos jeunes joueurs
          </h3>
          <div className="grid sm:grid-cols-2 md:grid-cols-4 gap-4">
            {kidsPrograms[0]?.objectives.map((objective) => (
              <div
                key={objective}
                className="flex items-center gap-3 p-4 bg-white rounded-xl shadow-sm"
              >
                <CheckIcon className="w-5 h-5 text-[var(--accent-green)] flex-shrink-0" />
                <span className="text-sm text-gray-700">{objective}</span>
              </div>
            ))}
          </div>
        </div>
      </Section>

      {/* Programmes Ados */}
      <Section id="ados">
        <SectionHeader
          title="Adolescents (11-17 ans)"
          subtitle="Perfectionnement et compétition pour les jeunes passionnés."
        />
        <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto">
          {teensPrograms.map((program) => (
            <ProgramCard
              key={program.id}
              title={program.title}
              ageRange={program.ageRange}
              description={program.description}
              schedule={program.schedule}
              price={program.price}
              image={program.image}
            />
          ))}
        </div>
      </Section>

      {/* Programmes Adultes */}
      <Section background="gray" id="adultes">
        <SectionHeader
          title="Adultes (18+ ans)"
          subtitle="Loisir ou perfectionnement, il n'est jamais trop tard pour progresser."
        />
        <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto">
          {adultsPrograms.map((program) => (
            <ProgramCard
              key={program.id}
              title={program.title}
              ageRange={program.ageRange}
              description={program.description}
              schedule={program.schedule}
              price={program.price}
              image={program.image}
            />
          ))}
        </div>
      </Section>

      {/* Planning hebdomadaire */}
      <Section id="planning">
        <SectionHeader
          title="Planning hebdomadaire"
          subtitle="Retrouvez tous nos créneaux de cours pour organiser votre semaine."
        />
        <div className="max-w-5xl mx-auto overflow-x-auto">
          <table className="w-full min-w-[600px]">
            <thead>
              <tr className="border-b-2 border-[var(--primary-blue)]">
                <th className="py-4 px-4 text-left font-bold text-[var(--primary-blue)]">
                  Jour
                </th>
                <th className="py-4 px-4 text-left font-bold text-[var(--primary-blue)]">
                  Créneaux
                </th>
              </tr>
            </thead>
            <tbody>
              {weeklySchedule.map((day, index) => (
                <tr
                  key={day.day}
                  className={index % 2 === 0 ? "bg-gray-50" : "bg-white"}
                >
                  <td className="py-4 px-4 font-semibold text-gray-900 align-top">
                    {day.day}
                  </td>
                  <td className="py-4 px-4">
                    <div className="space-y-2">
                      {day.sessions.map((session) => (
                        <div
                          key={`${day.day}-${session.time}`}
                          className="flex items-center gap-4"
                        >
                          <span className="inline-block px-3 py-1 bg-[var(--light-blue)]/20 text-[var(--primary-blue)] rounded-full text-sm font-medium min-w-[120px]">
                            {session.time}
                          </span>
                          <span className="text-gray-700">{session.program}</span>
                        </div>
                      ))}
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <p className="text-center text-gray-500 text-sm mt-8">
          * Les horaires peuvent être modifiés en fonction des effectifs. 
          Contactez-nous pour plus d&apos;informations.
        </p>
      </Section>

      {/* Stages vacances */}
      <Section background="primary">
        <div className="text-center max-w-3xl mx-auto">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-6">
            Stages pendant les vacances
          </h2>
          <p className="text-xl text-white/80 mb-8">
            Profitez des vacances scolaires pour progresser intensivement ! 
            Nous proposons des stages de 5 jours pour tous les âges et tous les niveaux.
          </p>
          <div className="flex flex-wrap gap-4 justify-center mb-8">
            <span className="px-4 py-2 bg-white/20 rounded-full text-white">
              🎾 Toussaint
            </span>
            <span className="px-4 py-2 bg-white/20 rounded-full text-white">
              🎄 Noël
            </span>
            <span className="px-4 py-2 bg-white/20 rounded-full text-white">
              🌸 Pâques
            </span>
            <span className="px-4 py-2 bg-white/20 rounded-full text-white">
              ☀️ Été
            </span>
          </div>
          <Button href="/contact" variant="primary" size="lg">
            Renseignements et inscriptions
          </Button>
        </div>
      </Section>

      {/* CTA Inscription */}
      <Section>
        <div className="text-center max-w-3xl mx-auto">
          <h2 className="text-3xl md:text-4xl font-bold text-[var(--primary-blue)] mb-6">
            Prêt à commencer ?
          </h2>
          <p className="text-lg text-gray-600 mb-8">
            Rejoignez notre école de tennis et bénéficiez d&apos;un encadrement de qualité. 
            Séance d&apos;essai gratuite pour les nouveaux inscrits !
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button href="/adhesion" size="lg">
              Voir les tarifs
            </Button>
            <Button href="/contact" variant="outline" size="lg">
              Demander une séance d&apos;essai
            </Button>
          </div>
        </div>
      </Section>
    </>
  );
}

function CheckIcon({ className }: { className?: string }) {
  return (
    <svg
      className={className}
      fill="none"
      stroke="currentColor"
      viewBox="0 0 24 24"
    >
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth={2}
        d="M5 13l4 4L19 7"
      />
    </svg>
  );
}
