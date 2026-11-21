import React from 'react';
import Link from 'next/link';
import { articles } from '@/data';
import { Button } from '@/components/ui';
import { SectionHeader } from '@/components/SectionHeader';
import { ArticleCard } from '@/components/ArticleCard';

export function ArticlesPreview() {
  const topArticles = articles.slice(0, 3);

  return (
    <section
      id="articles"
      tabIndex={-1}
      aria-labelledby="articles-heading"
      className="relative w-full py-24 bg-[var(--background)] border-b border-[var(--border)] focus:outline-none"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeader
          badge="04 // TECHNICAL WRITING"
          headingId="articles-heading"
          title="Writing & Notes"
          subtitle="Architectural teardowns, distributed systems patterns, and creative engineering notes."
          action={{
            label: `Browse all articles (${articles.length})`,
            href: '/articles',
          }}
        />

        {/* Stacked Feed layout for articles */}
        <div className="space-y-4 mb-10">
          {topArticles.map((article, idx) => (
            <ArticleCard key={article.slug} article={article} index={idx} variant="feed" />
          ))}
        </div>

        {/* Bottom Centered CTA */}
        <div className="flex justify-center">
          <Button
            asChild
            variant="outline"
            size="lg"
            className="gap-2 border-[var(--border)] hover:bg-[var(--muted)] font-semibold shadow-sm"
          >
            <Link href="/articles">
              Browse All Technical Writing ({articles.length}) &rarr;
            </Link>
          </Button>
        </div>
      </div>
    </section>
  );
}
