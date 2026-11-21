import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { Clock, Calendar, ArrowLeft, Lightbulb } from 'lucide-react';
import { Breadcrumbs } from '@/components/Breadcrumbs';
import { CrosshairFrame } from '@/components/CrosshairFrame';
import { ArticleCard } from '@/components/ArticleCard';
import { Badge, Card, CardContent } from '@/components/ui';
import { articles, getArticleBySlug } from '@/data';

export async function generateStaticParams() {
  return articles.map((a) => ({ slug: a.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const article = getArticleBySlug(slug);

  if (!article) {
    return {
      title: 'Article Not Found',
    };
  }

  return {
    title: article.title,
    description: article.excerpt,
    openGraph: {
      title: article.title,
      description: article.excerpt,
      type: 'article',
      publishedTime: article.publishedAt,
    },
  };
}

export default async function ArticleDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const article = getArticleBySlug(slug);

  if (!article) {
    notFound();
  }

  const relatedArticles = articles
    .filter((a) => a.slug !== article.slug)
    .slice(0, 2);

  return (
    <main id="main-content" className="w-full py-14 sm:py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        {/* Navigation Breadcrumb */}
        <Breadcrumbs
          items={[
            { label: 'Home', href: '/' },
            { label: 'Articles', href: '/articles' },
            { label: article.title, href: `/articles/${article.slug}` },
          ]}
        />

        {/* Article Header Card */}
        <CrosshairFrame showGrid className="p-8 sm:p-12 rounded-3xl bg-[var(--card)]/90">
          <div className="flex flex-wrap items-center gap-3 mb-4">
            <Badge variant="outline" className="font-mono text-xs uppercase tracking-wider text-[var(--accent-primary)]">
              {article.category}
            </Badge>
            <div className="flex items-center gap-4 text-xs font-mono text-[var(--text-secondary)]">
              <span className="flex items-center gap-1.5">
                <Calendar className="w-3.5 h-3.5" aria-hidden="true" />
                {article.publishedAt}
              </span>
              <span className="flex items-center gap-1.5">
                <Clock className="w-3.5 h-3.5" aria-hidden="true" />
                {article.readTime}
              </span>
            </div>
          </div>

          <h1 className="text-3xl sm:text-5xl font-extrabold tracking-tight text-[var(--foreground)] mb-6 leading-tight">
            {article.title}
          </h1>

          <p className="max-w-3xl text-lg sm:text-xl text-[var(--text-secondary)] leading-relaxed mb-6">
            {article.excerpt}
          </p>

          <div className="flex flex-wrap gap-2 pt-4 border-t border-[var(--border)]">
            {article.tags.map((tag) => (
              <Badge key={tag} variant="secondary" className="font-mono text-xs">
                #{tag}
              </Badge>
            ))}
          </div>
        </CrosshairFrame>

        {/* 2-Column Docs Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
          {/* Left Sticky Sidebar */}
          <aside className="lg:col-span-4 sticky top-28 space-y-6">
            <Card className="p-5 border-[var(--border)] bg-[var(--card)]/80">
              <p className="text-xs font-mono uppercase tracking-wider text-[var(--text-secondary)] mb-4">
                On this page
              </p>
              <nav aria-label="Table of contents" className="space-y-2">
                {article.sections.map((section, idx) => (
                  <a
                    key={section.id}
                    href={`#${section.id}`}
                    className="block text-sm text-[var(--text-secondary)] hover:text-[var(--accent-primary)] transition-colors leading-snug py-1"
                  >
                    <span className="font-mono text-xs mr-2 text-[var(--text-secondary)]/60">
                      0{idx + 1}.
                    </span>
                    {section.heading}
                  </a>
                ))}
              </nav>
            </Card>

            <Link
              href="/articles"
              className="inline-flex items-center gap-2 text-sm font-medium text-[var(--text-secondary)] hover:text-[var(--foreground)] transition-colors px-1"
            >
              <ArrowLeft className="w-4 h-4" aria-hidden="true" />
              <span>← Back to all articles</span>
            </Link>
          </aside>

          {/* Right Main Prose Column */}
          <article className="lg:col-span-8 space-y-12">
            {article.sections.map((section, idx) => (
              <section
                key={section.id}
                id={section.id}
                className="scroll-mt-28 space-y-4 border-b border-[var(--border)]/60 pb-10 last:border-b-0"
              >
                <div className="flex items-center gap-3">
                  <span className="font-mono text-xs px-2 py-0.5 rounded bg-[var(--primary)]/10 text-[var(--accent-primary)]">
                    SECTION // 0{idx + 1}
                  </span>
                  <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-[var(--foreground)]">
                    {section.heading}
                  </h2>
                </div>

                <div className="space-y-4 text-base sm:text-lg text-[var(--foreground)]/90 leading-relaxed">
                  {section.paragraphs.map((para, pIdx) => (
                    <p key={pIdx}>{para}</p>
                  ))}
                </div>

                {section.keyTakeaway && (
                  <Card className="mt-6 border-l-4 border-l-[var(--accent-primary)] bg-[var(--bg-elevated)]/60">
                    <CardContent className="pt-4 pb-4 flex items-start gap-3">
                      <Lightbulb className="w-5 h-5 text-[var(--accent-primary)] flex-shrink-0 mt-0.5" aria-hidden="true" />
                      <div>
                        <p className="text-xs font-mono uppercase tracking-wider text-[var(--accent-primary)] font-semibold mb-1">
                          Key Takeaway
                        </p>
                        <p className="text-sm font-medium text-[var(--foreground)] leading-relaxed">
                          {section.keyTakeaway}
                        </p>
                      </div>
                    </CardContent>
                  </Card>
                )}
              </section>
            ))}
          </article>
        </div>

        {/* Related Articles Strip */}
        {relatedArticles.length > 0 && (
          <section aria-labelledby="related-articles-heading" className="pt-12 border-t border-[var(--border)]">
            <h2 id="related-articles-heading" className="text-2xl font-bold tracking-tight text-[var(--foreground)] mb-6">
              Related Articles
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {relatedArticles.map((relArticle) => (
                <ArticleCard key={relArticle.slug} article={relArticle} variant="grid" />
              ))}
            </div>
          </section>
        )}
      </div>
    </main>
  );
}
