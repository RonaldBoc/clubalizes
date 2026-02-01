import { Metadata } from "next";
import { PageHero } from "@/components/ui/Hero";
import Section, { SectionHeader } from "@/components/ui/Section";
import Button from "@/components/ui/Button";
import { membershipOptions, membershipBenefits, faq } from "@/data/membership";

export const metadata: Metadata = {
  title: "Adhésion",
  description:
    "Découvrez nos formules d'adhésion et tarifs pour rejoindre le Tennis Club des Alizés. Cotisations pour enfants, adolescents et adultes.",
};

export default function MembershipPage() {
  return (
    <>
      <PageHero
        title="Adhésion"
        description="Rejoignez notre club et profitez de nos installations et de notre encadrement professionnel."
        breadcrumb={[{ label: "Adhésion", href: "/adhesion" }]}
      />

      {/* Formules d'adhésion */}
      <Section>
        <SectionHeader
          title="Nos formules d'adhésion"
          subtitle="Choisissez la formule adaptée à votre profil et commencez à jouer !"
        />
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {membershipOptions.map((option) => (
            <div
              key={option.id}
              className={`relative rounded-2xl overflow-hidden ${
                option.highlighted
                  ? "border-2 border-[var(--accent-green)] shadow-lg"
                  : "border border-gray-200 shadow-sm"
              }`}
            >
              {/* Badge populaire */}
              {option.highlighted && (
                <div className="absolute top-0 right-0 bg-[var(--accent-green)] text-white text-xs font-bold px-3 py-1 rounded-bl-lg">
                  Populaire
                </div>
              )}

              {/* Header */}
              <div
                className={`p-6 ${
                  option.highlighted
                    ? "bg-[var(--accent-green)]/10"
                    : "bg-gray-50"
                }`}
              >
                <h3 className="text-xl font-bold text-[var(--primary-blue)]">
                  {option.title}
                </h3>
                <p className="text-gray-600 text-sm">{option.subtitle}</p>
                <div className="mt-4">
                  <span className="text-4xl font-bold text-[var(--primary-blue)]">
                    {option.price}€
                  </span>
                  <span className="text-gray-500 text-sm">/{option.period}</span>
                </div>
              </div>

              {/* Features */}
              <div className="p-6">
                <ul className="space-y-3">
                  {option.features.map((feature) => (
                    <li key={feature} className="flex items-start gap-3 text-sm">
                      <CheckIcon className="w-5 h-5 text-[var(--accent-green)] flex-shrink-0 mt-0.5" />
                      <span className="text-gray-600">{feature}</span>
                    </li>
                  ))}
                </ul>

                <Button
                  href="/contact"
                  variant={option.highlighted ? "primary" : "outline"}
                  fullWidth
                  className="mt-6"
                >
                  {option.ctaText}
                </Button>
              </div>
            </div>
          ))}
        </div>

        <p className="text-center text-gray-500 text-sm mt-8">
          * Les tarifs des cours sont en supplément de la cotisation.
          Consultez la page École de Tennis pour les détails.
        </p>
      </Section>

      {/* Avantages */}
      <Section background="gray">
        <SectionHeader
          title="Les avantages membres"
          subtitle="En rejoignant le TCAM, vous bénéficiez de nombreux avantages"
        />
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {membershipBenefits.map((benefit) => (
            <div
              key={benefit.title}
              className="bg-white rounded-2xl p-6 shadow-sm text-center"
            >
              <div className="w-16 h-16 rounded-full bg-[var(--primary-blue)]/10 flex items-center justify-center mx-auto mb-4">
                <BenefitIcon icon={benefit.icon} className="w-8 h-8 text-[var(--primary-blue)]" />
              </div>
              <h3 className="text-lg font-bold text-gray-900 mb-2">
                {benefit.title}
              </h3>
              <p className="text-gray-600 text-sm">{benefit.description}</p>
            </div>
          ))}
        </div>
      </Section>

      {/* Comment s'inscrire */}
      <Section>
        <div className="max-w-4xl mx-auto">
          <SectionHeader
            title="Comment s'inscrire ?"
            subtitle="Trois étapes simples pour rejoindre notre club"
          />
          <div className="grid md:grid-cols-3 gap-8">
            <div className="text-center">
              <div className="w-16 h-16 rounded-full bg-[var(--accent-green)] flex items-center justify-center mx-auto mb-4">
                <span className="text-2xl font-bold text-white">1</span>
              </div>
              <h3 className="text-lg font-bold text-gray-900 mb-2">
                Contactez-nous
              </h3>
              <p className="text-gray-600 text-sm">
                Par téléphone, email ou en remplissant notre formulaire de contact.
                Nous répondons sous 48h.
              </p>
            </div>
            <div className="text-center">
              <div className="w-16 h-16 rounded-full bg-[var(--accent-green)] flex items-center justify-center mx-auto mb-4">
                <span className="text-2xl font-bold text-white">2</span>
              </div>
              <h3 className="text-lg font-bold text-gray-900 mb-2">
                Visitez le club
              </h3>
              <p className="text-gray-600 text-sm">
                Venez découvrir nos installations et rencontrer notre équipe.
                Séance d&apos;essai gratuite possible.
              </p>
            </div>
            <div className="text-center">
              <div className="w-16 h-16 rounded-full bg-[var(--accent-green)] flex items-center justify-center mx-auto mb-4">
                <span className="text-2xl font-bold text-white">3</span>
              </div>
              <h3 className="text-lg font-bold text-gray-900 mb-2">
                Finalisez l&apos;inscription
              </h3>
              <p className="text-gray-600 text-sm">
                Remplissez le dossier d&apos;inscription et réglez votre cotisation.
                Bienvenue au TCAM !
              </p>
            </div>
          </div>
        </div>
      </Section>

      {/* Documents nécessaires */}
      <Section background="primary">
        <div className="max-w-3xl mx-auto">
          <h2 className="text-3xl font-bold text-white mb-8 text-center">
            Documents nécessaires
          </h2>
          <div className="grid sm:grid-cols-2 gap-4">
            <div className="flex items-center gap-4 bg-white/10 rounded-xl p-4">
              <DocumentIcon className="w-8 h-8 text-white flex-shrink-0" />
              <span className="text-white">Certificat médical de non contre-indication au tennis</span>
            </div>
            <div className="flex items-center gap-4 bg-white/10 rounded-xl p-4">
              <DocumentIcon className="w-8 h-8 text-white flex-shrink-0" />
              <span className="text-white">Photo d&apos;identité</span>
            </div>
            <div className="flex items-center gap-4 bg-white/10 rounded-xl p-4">
              <DocumentIcon className="w-8 h-8 text-white flex-shrink-0" />
              <span className="text-white">Justificatif de domicile</span>
            </div>
            <div className="flex items-center gap-4 bg-white/10 rounded-xl p-4">
              <DocumentIcon className="w-8 h-8 text-white flex-shrink-0" />
              <span className="text-white">Règlement (chèque, CB ou virement)</span>
            </div>
          </div>
        </div>
      </Section>

      {/* FAQ */}
      <Section>
        <SectionHeader
          title="Questions fréquentes"
          subtitle="Tout ce que vous devez savoir sur l'adhésion"
        />
        <div className="max-w-3xl mx-auto space-y-4">
          {faq.map((item) => (
            <details
              key={item.question}
              className="group bg-gray-50 rounded-xl overflow-hidden"
            >
              <summary className="flex items-center justify-between p-6 cursor-pointer list-none">
                <span className="font-semibold text-gray-900">{item.question}</span>
                <ChevronIcon className="w-5 h-5 text-gray-500 group-open:rotate-180 transition-transform" />
              </summary>
              <div className="px-6 pb-6 text-gray-600">
                {item.answer}
              </div>
            </details>
          ))}
        </div>
      </Section>

      {/* CTA */}
      <Section background="gray">
        <div className="text-center max-w-3xl mx-auto">
          <h2 className="text-3xl md:text-4xl font-bold text-[var(--primary-blue)] mb-6">
            Prêt à nous rejoindre ?
          </h2>
          <p className="text-lg text-gray-600 mb-8">
            Contactez-nous dès maintenant pour plus d&apos;informations ou pour 
            planifier une visite du club.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button href="/contact" size="lg">
              Nous contacter
            </Button>
            <Button href="tel:0596724589" variant="outline" size="lg">
              Appeler le club
            </Button>
          </div>
        </div>
      </Section>
    </>
  );
}

function CheckIcon({ className }: { className?: string }) {
  return (
    <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
    </svg>
  );
}

function BenefitIcon({ icon, className }: { icon: string; className?: string }) {
  const icons: Record<string, React.ReactNode> = {
    court: (
      <svg className={className} fill="currentColor" viewBox="0 0 24 24">
        <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm0 18c-4.41 0-8-3.59-8-8 0-1.85.63-3.55 1.69-4.9L16.9 18.31C15.55 19.37 13.85 20 12 20zm6.31-3.1L7.1 5.69C8.45 4.63 10.15 4 12 4c4.41 0 8 3.59 8 8 0 1.85-.63 3.55-1.69 4.9z" />
      </svg>
    ),
    coach: (
      <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
      </svg>
    ),
    community: (
      <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0z" />
      </svg>
    ),
    facilities: (
      <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
      </svg>
    ),
  };
  return <>{icons[icon] || icons.facilities}</>;
}

function DocumentIcon({ className }: { className?: string }) {
  return (
    <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
    </svg>
  );
}

function ChevronIcon({ className }: { className?: string }) {
  return (
    <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
    </svg>
  );
}
