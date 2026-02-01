import { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import { PageHero } from "@/components/ui/Hero";
import Section from "@/components/ui/Section";
import { newsArticles } from "@/data/news";

interface Props {
  params: Promise<{ slug: string }>;
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const article = newsArticles.find((a) => a.id === slug);
  
  if (!article) {
    return {
      title: "Article non trouvé",
    };
  }

  return {
    title: article.title,
    description: article.excerpt,
  };
}

export async function generateStaticParams() {
  return newsArticles.map((article) => ({
    slug: article.id,
  }));
}

export default async function ArticlePage({ params }: Props) {
  const { slug } = await params;
  const article = newsArticles.find((a) => a.id === slug);

  if (!article) {
    notFound();
  }

  // Autres articles pour suggestions
  const otherArticles = newsArticles
    .filter((a) => a.id !== slug)
    .slice(0, 3);

  return (
    <>
      <PageHero
        title={article.title}
        description={formatDate(article.date)}
        breadcrumb={[
          { label: "Actualités", href: "/actualites" },
          { label: article.title, href: `/actualites/${slug}` },
        ]}
      />

      <Section>
        <div className="max-w-3xl mx-auto">
          {/* Métadonnées */}
          <div className="flex items-center gap-4 mb-8">
            <span className="px-3 py-1 bg-[var(--primary-blue)] text-white text-sm font-semibold rounded-full">
              {getCategoryLabel(article.category)}
            </span>
            <span className="text-gray-500">Par {article.author}</span>
          </div>

          {/* Image placeholder */}
          <div className="relative h-64 md:h-96 bg-gray-200 rounded-2xl mb-8 flex items-center justify-center">
            <ImageIcon className="w-24 h-24 text-gray-400" />
          </div>

          {/* Contenu */}
          <article className="prose prose-lg max-w-none">
            {article.content.split("\n\n").map((paragraph, index) => (
              <p key={index} className="text-gray-700 mb-4">
                {paragraph}
              </p>
            ))}
          </article>

          {/* Partage */}
          <div className="mt-12 pt-8 border-t border-gray-200">
            <p className="text-gray-600 mb-4">Partager cet article :</p>
            <div className="flex gap-3">
              <button
                className="w-10 h-10 rounded-full bg-[#1877F2] flex items-center justify-center text-white hover:opacity-80 transition-opacity"
                aria-label="Partager sur Facebook"
              >
                <FacebookIcon className="w-5 h-5" />
              </button>
              <button
                className="w-10 h-10 rounded-full bg-[#1DA1F2] flex items-center justify-center text-white hover:opacity-80 transition-opacity"
                aria-label="Partager sur Twitter"
              >
                <TwitterIcon className="w-5 h-5" />
              </button>
              <button
                className="w-10 h-10 rounded-full bg-[#25D366] flex items-center justify-center text-white hover:opacity-80 transition-opacity"
                aria-label="Partager sur WhatsApp"
              >
                <WhatsAppIcon className="w-5 h-5" />
              </button>
            </div>
          </div>
        </div>
      </Section>

      {/* Articles suggérés */}
      <Section background="gray">
        <div className="max-w-5xl mx-auto">
          <h2 className="text-2xl font-bold text-[var(--primary-blue)] mb-8">
            Autres actualités
          </h2>
          <div className="grid md:grid-cols-3 gap-6">
            {otherArticles.map((a) => (
              <Link
                key={a.id}
                href={`/actualites/${a.id}`}
                className="group bg-white rounded-xl p-6 shadow-sm hover:shadow-lg transition-shadow"
              >
                <p className="text-sm text-[var(--accent-green)] font-semibold mb-2">
                  {formatDate(a.date)}
                </p>
                <h3 className="font-bold text-gray-900 group-hover:text-[var(--primary-blue)] transition-colors line-clamp-2 mb-2">
                  {a.title}
                </h3>
                <p className="text-gray-600 text-sm line-clamp-2">{a.excerpt}</p>
              </Link>
            ))}
          </div>
          <div className="text-center mt-8">
            <Link
              href="/actualites"
              className="inline-flex items-center gap-2 text-[var(--primary-blue)] font-semibold hover:underline"
            >
              <ArrowLeftIcon className="w-4 h-4" />
              Retour aux actualités
            </Link>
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

function ImageIcon({ className }: { className?: string }) {
  return (
    <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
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

function TwitterIcon({ className }: { className?: string }) {
  return (
    <svg className={className} fill="currentColor" viewBox="0 0 24 24">
      <path d="M23.953 4.57a10 10 0 01-2.825.775 4.958 4.958 0 002.163-2.723c-.951.555-2.005.959-3.127 1.184a4.92 4.92 0 00-8.384 4.482C7.69 8.095 4.067 6.13 1.64 3.162a4.822 4.822 0 00-.666 2.475c0 1.71.87 3.213 2.188 4.096a4.904 4.904 0 01-2.228-.616v.06a4.923 4.923 0 003.946 4.827 4.996 4.996 0 01-2.212.085 4.936 4.936 0 004.604 3.417 9.867 9.867 0 01-6.102 2.105c-.39 0-.779-.023-1.17-.067a13.995 13.995 0 007.557 2.209c9.053 0 13.998-7.496 13.998-13.985 0-.21 0-.42-.015-.63A9.935 9.935 0 0024 4.59z" />
    </svg>
  );
}

function WhatsAppIcon({ className }: { className?: string }) {
  return (
    <svg className={className} fill="currentColor" viewBox="0 0 24 24">
      <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
    </svg>
  );
}

function ArrowLeftIcon({ className }: { className?: string }) {
  return (
    <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
    </svg>
  );
}
