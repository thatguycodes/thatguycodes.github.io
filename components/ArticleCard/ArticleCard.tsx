import React from 'react';
import Link from 'next/link';
import { ArrowUpRight, Clock, Calendar } from 'lucide-react';
import { ArticleItem } from '@/data';
import { Card, Badge } from '@/components/ui';

export interface ArticleCardProps {
  article: ArticleItem;
  index?: number;
  variant?: 'feed' | 'grid';
  className?: string;
}

export function ArticleCard({
  article,
  index,
  variant = 'feed',
  className = '',
}: ArticleCardProps) {
  if (variant === 'grid') {
    return (
      <Card
        className={`relative overflow-hidden border border-[var(--border)] bg-[var(--card)] hover:border-[var(--accent-primary)]/40 transition-all duration-300 rounded-xl flex flex-col group ${className}`}
      >
        {/* Top Accent Bar */}
        <div
          aria-hidden="true"
          className="h-1 w-full bg-[var(--accent-primary)] opacity-80"
        />

        <div className="p-5 sm:p-6 flex flex-col flex-1 justify-between space-y-4">
          <div className="space-y-3">
            <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
              <Badge
                variant="outline"
                className="font-mono text-[11px] text-[var(--accent-primary)] border-[var(--border)] bg-[var(--muted)]/50"
              >
                {article.category}
              </Badge>
              <div className="flex items-center gap-3 text-[var(--text-secondary)] font-mono text-[11px]">
                <span className="inline-flex items-center gap-1">
                  <Calendar className="w-3 h-3" aria-hidden="true" />
                  {article.publishedAt}
                </span>
                <span className="inline-flex items-center gap-1">
                  <Clock className="w-3 h-3" aria-hidden="true" />
                  {article.readTime}
                </span>
              </div>
            </div>

            <h3 className="text-lg sm:text-xl font-bold tracking-tight text-[var(--foreground)] group-hover:text-[var(--accent-primary)] transition-colors">
              <Link
                href={`/articles/${article.slug}`}
                className="focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent-primary)] rounded-sm"
              >
                {article.title}
              </Link>
            </h3>

            <p className="text-xs sm:text-sm text-[var(--text-secondary)] line-clamp-3 leading-relaxed">
              {article.excerpt}
            </p>
          </div>

          <div className="space-y-4 pt-2">
            <div className="flex flex-wrap gap-1.5">
              {article.tags.slice(0, 3).map((tag) => (
                <span
                  key={tag}
                  className="font-mono text-[10px] px-2 py-0.5 rounded bg-[var(--muted)] text-[var(--text-secondary)] border border-[var(--border-subtle)]"
                >
                  {tag}
                </span>
              ))}
            </div>

            <div className="pt-2 border-t border-[var(--border-subtle)]">
              <Link
                href={`/articles/${article.slug}`}
                className="inline-flex items-center gap-1 text-xs sm:text-sm font-semibold text-[var(--accent-primary)] hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent-primary)] rounded-sm"
              >
                <span>Read article</span>
                <ArrowUpRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" aria-hidden="true" />
              </Link>
            </div>
          </div>
        </div>
      </Card>
    );
  }

  // Feed (horizontal row) variant
  return (
    <Card
      className={`relative overflow-hidden border border-[var(--border)] bg-[var(--card)] hover:border-[var(--accent-primary)]/40 transition-all duration-300 rounded-xl p-5 sm:p-6 lg:p-7 flex flex-col md:flex-row md:items-center justify-between gap-6 group ${className}`}
    >
      {/* Accent left indicator */}
      <div
        aria-hidden="true"
        className="hidden md:block absolute left-0 top-0 bottom-0 w-1 bg-[var(--accent-primary)] opacity-0 group-hover:opacity-100 transition-opacity"
      />

      <div className="space-y-3 flex-1">
        <div className="flex flex-wrap items-center gap-3 text-xs">
          <Badge
            variant="outline"
            className="font-mono text-[11px] text-[var(--accent-primary)] border-[var(--border)] bg-[var(--muted)]/50"
          >
            {article.category}
          </Badge>
          <div className="flex items-center gap-3 text-[var(--text-secondary)] font-mono text-[11px]">
            <span className="inline-flex items-center gap-1">
              <Calendar className="w-3 h-3" aria-hidden="true" />
              {article.publishedAt}
            </span>
            <span className="inline-flex items-center gap-1">
              <Clock className="w-3 h-3" aria-hidden="true" />
              {article.readTime}
            </span>
          </div>
        </div>

        <h3 className="text-lg sm:text-xl font-bold tracking-tight text-[var(--foreground)] group-hover:text-[var(--accent-primary)] transition-colors">
          <Link
            href={`/articles/${article.slug}`}
            className="focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent-primary)] rounded-sm"
          >
            {article.title}
          </Link>
        </h3>

        <p className="text-xs sm:text-sm text-[var(--text-secondary)] line-clamp-2 leading-relaxed max-w-3xl">
          {article.excerpt}
        </p>

        <div className="flex flex-wrap gap-1.5 pt-1">
          {article.tags.map((tag) => (
            <span
              key={tag}
              className="font-mono text-[10px] px-2 py-0.5 rounded bg-[var(--muted)] text-[var(--text-secondary)] border border-[var(--border-subtle)]"
            >
              {tag}
            </span>
          ))}
        </div>
      </div>

      <div className="shrink-0 pt-2 md:pt-0">
        <Link
          href={`/articles/${article.slug}`}
          className="inline-flex items-center gap-1 text-xs sm:text-sm font-semibold text-[var(--accent-primary)] hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent-primary)] rounded-sm"
        >
          <span>Read article</span>
          <ArrowUpRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" aria-hidden="true" />
        </Link>
      </div>
    </Card>
  );
}
