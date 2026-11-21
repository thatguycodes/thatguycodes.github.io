'use client';

import React, { useState, useMemo } from 'react';
import { ArticleItem, getArticleCategories } from '@/data';
import { FilterBar } from '@/components/FilterBar';
import { ArticleCard } from '@/components/ArticleCard';
import { Button } from '@/components/ui';
import { RotateCcw } from 'lucide-react';

export interface ArticlesCollectionProps {
  articles: ArticleItem[];
}

export function ArticlesCollection({ articles }: ArticlesCollectionProps) {
  const [activeCategory, setActiveCategory] = useState<string>('All');
  const [searchQuery, setSearchQuery] = useState<string>('');

  // Compute categories including 'All'
  const categories = useMemo(() => {
    try {
      const cats = getArticleCategories();
      return cats.includes('All') ? cats : ['All', ...cats];
    } catch {
      const set = new Set<string>();
      articles.forEach((a) => {
        if (a.category) set.add(a.category);
      });
      return ['All', ...Array.from(set)];
    }
  }, [articles]);

  // Dynamic filtering by category & case-insensitive search
  const filteredArticles = useMemo(() => {
    const q = searchQuery.toLowerCase().trim();
    return articles.filter((article) => {
      const matchesCategory =
        activeCategory === 'All' ||
        article.category?.toLowerCase() === activeCategory.toLowerCase();

      if (!matchesCategory) return false;
      if (!q) return true;

      const titleMatch = article.title.toLowerCase().includes(q);
      const excerptMatch = article.excerpt?.toLowerCase().includes(q) ?? false;
      const categoryMatch = article.category?.toLowerCase().includes(q) ?? false;
      const tagsMatch = article.tags?.some((t) => t.toLowerCase().includes(q)) ?? false;

      return titleMatch || excerptMatch || categoryMatch || tagsMatch;
    });
  }, [articles, activeCategory, searchQuery]);

  const handleResetFilters = () => {
    setActiveCategory('All');
    setSearchQuery('');
  };

  return (
    <div className="space-y-8">
      <FilterBar
        categories={categories}
        activeCategory={activeCategory}
        onCategoryChange={setActiveCategory}
        searchQuery={searchQuery}
        onSearchChange={setSearchQuery}
        totalCount={articles.length}
        filteredCount={filteredArticles.length}
        itemLabel="articles"
        searchPlaceholder="Search distributed systems, Three.js, design systems..."
      />

      {filteredArticles.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {filteredArticles.map((article, idx) => (
            <ArticleCard key={article.slug} article={article} index={idx} variant="grid" />
          ))}
        </div>
      ) : (
        <div className="py-16 px-6 text-center rounded-2xl border border-[var(--border)] bg-[var(--card)]/60 space-y-4">
          <p className="text-base text-[var(--text-secondary)]">
            No articles found matching &ldquo;{searchQuery}&rdquo; in category &ldquo;{activeCategory}&rdquo;.
          </p>
          <Button
            type="button"
            variant="outline"
            onClick={handleResetFilters}
            className="gap-2 border-[var(--border)]"
          >
            <RotateCcw className="w-4 h-4" aria-hidden="true" />
            <span>Reset filters</span>
          </Button>
        </div>
      )}
    </div>
  );
}
