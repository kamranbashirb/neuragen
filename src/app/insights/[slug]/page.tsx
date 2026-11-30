import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowRight, Calendar, ChevronRight, Clock, User } from "lucide-react";
import { EclipseBackdrop } from "@/components/EclipseBackdrop";
import { FinalCtaSection } from "@/components/FinalCtaSection";
import { JsonLd, breadcrumbSchema } from "@/components/JsonLd";
import { INSIGHTS, getInsightBySlug } from "@/data/insights";
import { SITE_CONFIG } from "@/data/site";

export function generateStaticParams() {
  return INSIGHTS.map((a) => ({ slug: a.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const article = getInsightBySlug(slug);
  if (!article) return { title: "Article Not Found" };
  return {
    title: article.seoTitle,
    description: article.metaDescription,
    alternates: { canonical: `/insights/${article.slug}` },
    openGraph: {
      type: "article",
      title: article.seoTitle,
      description: article.metaDescription,
      publishedTime: article.publishedAt,
      modifiedTime: article.updatedAt,
      authors: [article.author],
    },
  };
}

export default async function InsightArticlePage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const article = getInsightBySlug(slug);
  if (!article) notFound();

  const articleJsonLd = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: article.title,
    description: article.metaDescription,
    datePublished: article.publishedAt,
    dateModified: article.updatedAt,
    author: {
      "@type": "Person",
      name: article.author,
      sameAs: SITE_CONFIG.founder.linkedin,
    },
    publisher: {
      "@type": "Organization",
      name: SITE_CONFIG.legalName,
      url: SITE_CONFIG.url,
    },
    mainEntityOfPage: `${SITE_CONFIG.url}/insights/${article.slug}`,
  };

  return (
    <>
      <JsonLd data={articleJsonLd} />
      <JsonLd
        data={breadcrumbSchema([
          { name: "Home", path: "/" },
          { name: "Insights", path: "/insights" },
          { name: article.title, path: `/insights/${article.slug}` },
        ])}
      />

      <article>
        <section className="relative overflow-hidden pb-14 pt-32 sm:pt-40">
          <EclipseBackdrop variant="compact" />
          <div className="relative z-10 mx-auto max-w-[920px] px-5 sm:px-8">
            <nav aria-label="Breadcrumb" className="mb-6 flex flex-wrap items-center gap-2 text-xs text-[#A0AAC1]">
              <Link href="/" className="hover:text-[#F5F7FF]">Home</Link>
              <ChevronRight className="h-3.5 w-3.5 text-[#69748E]" />
              <Link href="/insights" className="hover:text-[#F5F7FF]">Insights</Link>
              <ChevronRight className="h-3.5 w-3.5 text-[#69748E]" />
              <span className="text-[#91AFFF]">{article.category}</span>
            </nav>

            <span className="rounded-full border border-[#91AFFF]/30 bg-[#111B38] px-3 py-1 font-mono-tech text-[10.5px] text-[#C9DBFF]">
              {article.category}
            </span>

            <h1 className="text-service mt-5 text-[#F5F7FF] sm:text-[clamp(2.2rem,4vw,3.4rem)]">
              {article.title}
            </h1>

            <p className="text-body-lg mt-5 text-[#A0AAC1]">{article.excerpt}</p>

            <div className="mt-7 flex flex-wrap items-center gap-5 border-t border-[rgba(155,180,255,0.12)] pt-5 text-xs text-[#A0AAC1]">
              <span className="inline-flex items-center gap-1.5">
                <User className="h-3.5 w-3.5 text-[#91AFFF]" />
                {article.author}
              </span>
              <span className="inline-flex items-center gap-1.5">
                <Calendar className="h-3.5 w-3.5 text-[#91AFFF]" />
                Published: {article.publishedAt} (Updated: {article.updatedAt})
              </span>
              <span className="inline-flex items-center gap-1.5">
                <Clock className="h-3.5 w-3.5 text-[#91AFFF]" />
                {article.readTime}
              </span>
            </div>
          </div>
        </section>

        <section className="border-t border-[rgba(155,180,255,0.12)] bg-[#05091C] py-16">
          <div className="mx-auto max-w-[920px] space-y-10 px-5 sm:px-8">
            {article.sections.map((sec) => (
              <section key={sec.h2} className="space-y-4">
                <h2 className="font-display text-2xl font-semibold text-[#F5F7FF]">
                  {sec.h2}
                </h2>
                {sec.paragraphs.map((p, idx) => (
                  <p key={idx} className="text-[16px] leading-relaxed text-[#A0AAC1]">
                    {p}
                  </p>
                ))}
                {sec.h3 && (
                  <div className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-2">
                    {sec.h3.map((sub) => (
                      <div
                        key={sub.title}
                        className="rounded-2xl border border-[rgba(155,180,255,0.13)] bg-[#080E24] p-5"
                      >
                        <h3 className="font-display text-base font-semibold text-[#C9DBFF]">
                          {sub.title}
                        </h3>
                        <p className="mt-2 text-sm leading-relaxed text-[#A0AAC1]">
                          {sub.body}
                        </p>
                      </div>
                    ))}
                  </div>
                )}
              </section>
            ))}

            {/* Related Internal Service Links */}
            <div className="glass-surface rounded-2xl p-6">
              <span className="font-mono-tech text-[11px] text-[#91AFFF]">
                RELATED NEURAGEN CAPABILITIES
              </span>
              <div className="mt-4 flex flex-wrap gap-3">
                {article.relatedLinks.map((lnk) => (
                  <Link
                    key={lnk.href}
                    href={lnk.href}
                    className="inline-flex items-center gap-2 rounded-full border border-[#91AFFF]/30 bg-[#111B38] px-4 py-2 text-sm font-medium text-[#F5F7FF] hover:border-[#C9DBFF]"
                  >
                    {lnk.label} <ArrowRight className="h-4 w-4 text-[#91AFFF]" />
                  </Link>
                ))}
              </div>
            </div>
          </div>
        </section>
      </article>

      <FinalCtaSection />
    </>
  );
}
