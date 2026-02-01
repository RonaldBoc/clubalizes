import { Metadata } from "next";
import Link from "next/link";
import { PageHero } from "@/components/ui/Hero";
import Section from "@/components/ui/Section";
import { NewsCard } from "@/components/ui/Card";
import { newsArticles } from "@/data/news";

export const metadata: Metadata = {
  title: "Actualités",
  description:
    "Retrouvez toutes les actualités du Tennis Club des Alizés : résultats de tournois, événements du club, nouveautés et vie associative.",
};

export default function NewsPage() {
  // Trier les actualités par date décroissante
  const sortedNews = [...newsArticles].sort(
    (a, b) => new Date(b.date).getTime() - new Date(a.date).getTime()
  );

  // Séparer la une des autres actualités
  const featuredNews = sortedNews[0];
  const otherNews = sortedNews.slice(1);

  return (
    <>
      <PageHero
        title="Actualités"
        description="Toutes les nouvelles du club, résultats et événements marquants."
        breadcrumb={[{ label: "Actualités", href: "/actualites" }]}
      />

      {/* Article à la une */}
      <Section>
        <div className="max-w-4xl mx-auto">
          <span className="text-[var(--accent-green)] font-semibold text-sm uppercase tracking-wide">
            À la une
          </span>
          <Link href={`/actualites/${featuredNews.id}`} className="group block mt-4">
            <article className="grid md:grid-cols-2 gap-8 bg-gray-50 rounded-2xl overflow-hidden">
              {/* Image */}
              <div className="relative h-64 md:h-full bg-gray-200">
                <div className="w-full h-full flex items-center justify-center text-gray-400">
                  <NewspaperIcon className="w-20 h-20" />
                </div>
                <div className="absolute top-4 left-4">
                  <span className="px-3 py-1 bg-[var(--primary-blue)] text-white text-xs font-semibold rounded-full">
                    {getCategoryLabel(featuredNews.category)}
                  </span>
                </div>
              </div>

              {/* Contenu */}
              <div className="p-8 flex flex-col justify-center">
                <p className="text-sm text-gray-500 mb-3">
                  {formatDate(featuredNews.date)}
                </p>
                <h2 className="text-2xl md:text-3xl font-bold text-gray-900 mb-4 group-hover:text-[var(--primary-blue)] transition-colors">
                  {featuredNews.title}
                </h2>
                <p className="text-gray-600 mb-6">{featuredNews.excerpt}</p>
                <span className="text-[var(--primary-blue)] font-semibold inline-flex items-center gap-2">
                  Lire l&apos;article
                  <ArrowRightIcon className="w-4 h-4" />
                </span>
              </div>
            </article>
          </Link>
        </div>
      </Section>

      {/* Autres actualités */}
      <Section background="gray">
        <h2 className="text-2xl font-bold text-[var(--primary-blue)] mb-8">
          Toutes les actualités
        </h2>
        <div className="space-y-6">
          {otherNews.map((article) => (
            <NewsCard
              key={article.id}
              title={article.title}
              date={article.date}
              excerpt={article.excerpt}
              category={article.category}
              image={article.image}
              href={`/actualites/${article.id}`}
            />
          ))}
        </div>
      </Section>

      {/* Newsletter CTA */}
      <Section>
        <div className="max-w-2xl mx-auto text-center">
          <h2 className="text-3xl font-bold text-[var(--primary-blue)] mb-4">
            Restez informés
          </h2>
          <p className="text-gray-600 mb-8">
            Suivez-nous sur les réseaux sociaux pour ne rien manquer de l&apos;actualité du club.
          </p>
          <div className="flex justify-center gap-4">
            <a
              href="https://facebook.com/tcam-martinique"
              target="_blank"
              rel="noopener noreferrer"
              className="w-12 h-12 rounded-full bg-[var(--primary-blue)] flex items-center justify-center text-white hover:bg-[var(--primary-blue-dark)] transition-colors"
            >
              <FacebookIcon className="w-6 h-6" />
            </a>
            <a
              href="https://instagram.com/tcam_martinique"
              target="_blank"
              rel="noopener noreferrer"
              className="w-12 h-12 rounded-full bg-[var(--primary-blue)] flex items-center justify-center text-white hover:bg-[var(--primary-blue-dark)] transition-colors"
            >
              <InstagramIcon className="w-6 h-6" />
            </a>
          </div>
        </div>
      </Section>
    </>
  );
}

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
    club: "Club",
    competition: "Compétition",
    events: "Événement",
    youth: "Jeunes",
  };
  return labels[category] || category;
}

function NewspaperIcon({ className }: { className?: string }) {
  return (
    <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 20H5a2 2 0 01-2-2V6a2 2 0 012-2h10a2 2 0 012 2v1m2 13a2 2 0 01-2-2V7m2 13a2 2 0 002-2V9a2 2 0 00-2-2h-2m-4-3H9M7 16h6M7 8h6v4H7V8z" />
    </svg>
  );
}

function ArrowRightIcon({ className }: { className?: string }) {
  return (
    <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
    </svg>
  );
}

function FacebookIcon({ className }: { className?: string }) {
  return (
    <svg className={className} fill="currentColor" viewBox="0 0 24 24">
      <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />
    </svg>
  );
}

function InstagramIcon({ className }: { className?: string }) {
  return (
    <svg className={className} fill="currentColor" viewBox="0 0 24 24">
      <path d="M12.315 2c2.43 0 2.784.013 3.808.06 1.064.049 1.791.218 2.427.465a4.902 4.902 0 011.772 1.153 4.902 4.902 0 011.153 1.772c.247.636.416 1.363.465 2.427.048 1.067.06 1.407.06 4.123v.08c0 2.643-.012 2.987-.06 4.043-.049 1.064-.218 1.791-.465 2.427a4.902 4.902 0 01-1.153 1.772 4.902 4.902 0 01-1.772 1.153c-.636.247-1.363.416-2.427.465-1.067.048-1.407.06-4.123.06h-.08c-2.643 0-2.987-.012-4.043-.06-1.064-.049-1.791-.218-2.427-.465a4.902 4.902 0 01-1.772-1.153 4.902 4.902 0 01-1.153-1.772c-.247-.636-.416-1.363-.465-2.427-.047-1.024-.06-1.379-.06-3.808v-.63c0-2.43.013-2.784.06-3.808.049-1.064.218-1.791.465-2.427a4.902 4.902 0 011.153-1.772A4.902 4.902 0 015.45 2.525c.636-.247 1.363-.416 2.427-.465C8.901 2.013 9.256 2 11.685 2h.63zm-.081 1.802h-.468c-2.456 0-2.784.011-3.807.058-.975.045-1.504.207-1.857.344-.467.182-.8.398-1.15.748-.35.35-.566.683-.748 1.15-.137.353-.3.882-.344 1.857-.047 1.023-.058 1.351-.058 3.807v.468c0 2.456.011 2.784.058 3.807.045.975.207 1.504.344 1.857.182.466.399.8.748 1.15.35.35.683.566 1.15.748.353.137.882.3 1.857.344 1.054.048 1.37.058 4.041.058h.08c2.597 0 2.917-.01 3.96-.058.976-.045 1.505-.207 1.858-.344.466-.182.8-.398 1.15-.748.35-.35.566-.683.748-1.15.137-.353.3-.882.344-1.857.048-1.055.058-1.37.058-4.041v-.08c0-2.597-.01-2.917-.058-3.96-.045-.976-.207-1.505-.344-1.858a3.097 3.097 0 00-.748-1.15 3.098 3.098 0 00-1.15-.748c-.353-.137-.882-.3-1.857-.344-1.023-.047-1.351-.058-3.807-.058zM12 6.865a5.135 5.135 0 110 10.27 5.135 5.135 0 010-10.27zm0 1.802a3.333 3.333 0 100 6.666 3.333 3.333 0 000-6.666zm5.338-3.205a1.2 1.2 0 110 2.4 1.2 1.2 0 010-2.4z" />
    </svg>
  );
}
