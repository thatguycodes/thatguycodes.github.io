'use client';

import React, { useState, useEffect, useMemo, useRef } from 'react';
import { useRouter } from 'next/navigation';
import { Search, FileText, FolderGit2, Hash, Layout } from 'lucide-react';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
  Input,
  Badge,
} from '@/components/ui';
import { mainNavItems, homeSectionNavItems } from '@/config/navigation';
import { projects, articles } from '@/data';

export interface CommandPaletteProps {
  open?: boolean;
  onOpenChange?: (open: boolean) => void;
}

interface PaletteItem {
  id: string;
  title: string;
  subtitle?: string;
  href: string;
  category: 'Page' | 'Section' | 'Project' | 'Article';
}

export function CommandPalette({ open: controlledOpen, onOpenChange }: CommandPaletteProps) {
  const router = useRouter();
  const [internalOpen, setInternalOpen] = useState(false);
  const [query, setQuery] = useState('');
  const [selectedIndex, setSelectedIndex] = useState(0);
  const listRef = useRef<HTMLUListElement | null>(null);

  const isControlled = controlledOpen !== undefined;
  const isOpen = isControlled ? controlledOpen : internalOpen;

  const setOpen = (value: boolean) => {
    if (isControlled) {
      onOpenChange?.(value);
    } else {
      setInternalOpen(value);
    }
    if (!value) {
      setQuery('');
      setSelectedIndex(0);
    }
  };

  // Keyboard shortcut Cmd+K / Ctrl+K
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key === 'k') {
        e.preventDefault();
        setOpen(!isOpen);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen]);

  // Build searchable index
  const allItems: PaletteItem[] = useMemo(() => {
    const pageItems: PaletteItem[] = mainNavItems.map((item) => ({
      id: `page-${item.href}`,
      title: item.label,
      subtitle: item.description,
      href: item.href,
      category: 'Page',
    }));

    const sectionItems: PaletteItem[] = homeSectionNavItems.map((item) => ({
      id: `section-${item.id}`,
      title: item.label,
      subtitle: `Jump to #${item.id}`,
      href: `/${item.href}`,
      category: 'Section',
    }));

    const projectItems: PaletteItem[] = projects.map((p) => ({
      id: `project-${p.slug}`,
      title: p.title,
      subtitle: `${p.category} (${p.year})`,
      href: `/projects/${p.slug}`,
      category: 'Project',
    }));

    const articleItems: PaletteItem[] = articles.map((a) => ({
      id: `article-${a.slug}`,
      title: a.title,
      subtitle: `${a.category} • ${a.readTime}`,
      href: `/articles/${a.slug}`,
      category: 'Article',
    }));

    return [...pageItems, ...sectionItems, ...projectItems, ...articleItems];
  }, []);

  // Filter items based on query
  const filteredItems = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return allItems;
    return allItems.filter(
      (item) =>
        item.title.toLowerCase().includes(q) ||
        (item.subtitle && item.subtitle.toLowerCase().includes(q)) ||
        item.category.toLowerCase().includes(q)
    );
  }, [query, allItems]);

  useEffect(() => {
    setSelectedIndex(0);
  }, [query]);

  const handleSelect = (item: PaletteItem) => {
    setOpen(false);
    router.push(item.href);
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'ArrowDown') {
      e.preventDefault();
      setSelectedIndex((prev) => (prev + 1) % (filteredItems.length || 1));
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      setSelectedIndex((prev) =>
        prev - 1 < 0 ? (filteredItems.length ? filteredItems.length - 1 : 0) : prev - 1
      );
    } else if (e.key === 'Enter' && filteredItems[selectedIndex]) {
      e.preventDefault();
      handleSelect(filteredItems[selectedIndex]);
    }
  };

  const getCategoryIcon = (category: PaletteItem['category']) => {
    switch (category) {
      case 'Page':
        return <Layout className="w-4 h-4" aria-hidden="true" />;
      case 'Section':
        return <Hash className="w-4 h-4" aria-hidden="true" />;
      case 'Project':
        return <FolderGit2 className="w-4 h-4" aria-hidden="true" />;
      case 'Article':
        return <FileText className="w-4 h-4" aria-hidden="true" />;
    }
  };

  return (
    <Dialog open={isOpen} onOpenChange={setOpen}>
      <DialogContent className="max-w-xl p-0 overflow-hidden bg-[var(--card)] border-[var(--border)] shadow-2xl">
        <DialogHeader className="sr-only">
          <DialogTitle>Quick Navigation</DialogTitle>
          <DialogDescription>Search pages, sections, projects, and articles</DialogDescription>
        </DialogHeader>

        {/* Search Input */}
        <div className="relative flex items-center border-b border-[var(--border)] px-4">
          <Search className="w-4 h-4 text-[var(--text-secondary)] mr-2 shrink-0" aria-hidden="true" />
          <Input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            onKeyDown={handleKeyDown}
            placeholder="Type a command or search..."
            aria-label="Search items"
            className="h-12 border-0 bg-transparent text-sm focus-visible:ring-0 shadow-none px-0 text-[var(--foreground)] placeholder:text-[var(--text-secondary)]"
            autoFocus
          />
          <Badge
            variant="outline"
            className="font-mono text-[10px] text-[var(--text-secondary)] border-[var(--border)] uppercase"
          >
            ESC
          </Badge>
        </div>

        {/* Results List */}
        <ul
          ref={listRef}
          role="listbox"
          aria-label="Navigation results"
          className="max-h-80 overflow-y-auto p-2 space-y-1 no-scrollbar"
        >
          {filteredItems.length === 0 ? (
            <li className="py-8 text-center text-sm text-[var(--text-secondary)]">
              No results found for &ldquo;{query}&rdquo;
            </li>
          ) : (
            filteredItems.map((item, idx) => {
              const isSelected = idx === selectedIndex;
              return (
                <li
                  key={item.id}
                  role="option"
                  aria-selected={isSelected}
                  onClick={() => handleSelect(item)}
                  onMouseEnter={() => setSelectedIndex(idx)}
                  className={`flex items-center justify-between px-3 py-2 rounded-lg cursor-pointer text-xs sm:text-sm transition-colors ${
                    isSelected
                      ? 'bg-[var(--accent)] text-[var(--foreground)] font-medium'
                      : 'text-[var(--text-secondary)] hover:text-[var(--foreground)]'
                  }`}
                >
                  <div className="flex items-center gap-2.5 overflow-hidden">
                    <span className="text-[var(--text-secondary)] shrink-0">
                      {getCategoryIcon(item.category)}
                    </span>
                    <div className="truncate">
                      <span className="text-[var(--foreground)] font-medium mr-2">
                        {item.title}
                      </span>
                      {item.subtitle && (
                        <span className="text-[11px] text-[var(--text-secondary)]">
                          {item.subtitle}
                        </span>
                      )}
                    </div>
                  </div>
                  <Badge
                    variant="outline"
                    className="font-mono text-[10px] uppercase tracking-wider shrink-0 text-[var(--text-secondary)] border-[var(--border)]"
                  >
                    {item.category}
                  </Badge>
                </li>
              );
            })
          )}
        </ul>

        {/* Footer shortcuts */}
        <div className="px-4 py-2 bg-[var(--muted)]/50 border-t border-[var(--border)] flex items-center justify-between text-[11px] font-mono text-[var(--text-secondary)]">
          <div className="flex items-center gap-2">
            <span>&uarr;&darr; Navigate</span>
            <span>&bull;</span>
            <span>&crarr; Select</span>
          </div>
          <span>{filteredItems.length} items</span>
        </div>
      </DialogContent>
    </Dialog>
  );
}
