'use client';

import React from 'react';
import { Search, X } from 'lucide-react';
import { Input, Button } from '@/components/ui';

export interface FilterBarProps {
  categories: string[];
  activeCategory: string;
  onCategoryChange: (category: string) => void;
  searchQuery: string;
  onSearchChange: (query: string) => void;
  totalCount: number;
  filteredCount: number;
  searchPlaceholder?: string;
  itemLabel?: string;
  className?: string;
}

export function FilterBar({
  categories,
  activeCategory,
  onCategoryChange,
  searchQuery,
  onSearchChange,
  totalCount,
  filteredCount,
  searchPlaceholder = 'Search...',
  itemLabel = 'items',
  className = '',
}: FilterBarProps) {
  return (
    <div className={`space-y-4 mb-8 sm:mb-10 ${className}`}>
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        {/* Category Filter Pills */}
        <div
          role="group"
          aria-label="Filter by category"
          className="flex items-center gap-2 overflow-x-auto pb-1 md:pb-0 no-scrollbar"
        >
          {categories.map((category) => {
            const isSelected = activeCategory === category;
            return (
              <button
                key={category}
                type="button"
                aria-pressed={isSelected}
                onClick={() => onCategoryChange(category)}
                className={`shrink-0 px-3.5 py-1.5 text-xs sm:text-sm rounded-full font-medium transition-colors border focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent-primary)] ${
                  isSelected
                    ? 'bg-[var(--accent-primary)] text-[var(--primary-foreground)] border-[var(--accent-primary)] shadow-sm'
                    : 'bg-[var(--card)] text-[var(--text-secondary)] border-[var(--border)] hover:text-[var(--foreground)] hover:border-[var(--border-subtle)]'
                }`}
              >
                {category}
              </button>
            );
          })}
        </div>

        {/* Search Input with Icon and Clear Button */}
        <div className="relative w-full md:w-72 shrink-0">
          <Search
            className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-[var(--text-secondary)] pointer-events-none"
            aria-hidden="true"
          />
          <Input
            type="search"
            value={searchQuery}
            onChange={(e) => onSearchChange(e.target.value)}
            placeholder={searchPlaceholder}
            aria-label={searchPlaceholder}
            className="pl-9 pr-9 h-9 text-xs sm:text-sm bg-[var(--card)] border-[var(--border)] text-[var(--foreground)] placeholder:text-[var(--text-secondary)] focus-visible:border-[var(--accent-primary)]"
          />
          {searchQuery && (
            <Button
              type="button"
              variant="ghost"
              size="icon"
              onClick={() => onSearchChange('')}
              aria-label="Clear search query"
              className="w-7 h-7 absolute right-1 top-1/2 -translate-y-1/2 text-[var(--text-secondary)] hover:text-[var(--foreground)]"
            >
              <X className="w-3.5 h-3.5" aria-hidden="true" />
            </Button>
          )}
        </div>
      </div>

      {/* Screen Reader Status Announcement */}
      <p role="status" aria-live="polite" className="text-xs font-mono text-[var(--text-secondary)]">
        Showing {filteredCount} of {totalCount} {itemLabel}
      </p>
    </div>
  );
}
