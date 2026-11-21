'use client';

import React, { useEffect, useState } from 'react';
import { homeSectionNavItems } from '@/config/navigation';

export interface SectionNavProps {
  className?: string;
}

export function SectionNav({ className = '' }: SectionNavProps) {
  const [activeId, setActiveId] = useState<string>('hero');

  useEffect(() => {
    // Check if CSS scroll-target-group is supported
    const supportsScrollTargetGroup =
      typeof CSS !== 'undefined' &&
      typeof CSS.supports === 'function' &&
      CSS.supports('scroll-target-group', 'auto');

    if (supportsScrollTargetGroup) {
      const handleScrollEnd = () => {
        // Read hash or find element currently in viewport
        const elements = homeSectionNavItems
          .map((item) => document.getElementById(item.id))
          .filter(Boolean) as HTMLElement[];

        const current = elements.find((el) => {
          const rect = el.getBoundingClientRect();
          return rect.top <= 160 && rect.bottom >= 160;
        });

        if (current && current.id) {
          setActiveId(current.id);
        }
      };

      window.addEventListener('scrollend', handleScrollEnd);
      return () => {
        window.removeEventListener('scrollend', handleScrollEnd);
      };
    }

    // IntersectionObserver fallback
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveId(entry.target.id);
          }
        });
      },
      {
        rootMargin: '-45% 0px -45% 0px',
        threshold: 0,
      }
    );

    homeSectionNavItems.forEach((item) => {
      const el = document.getElementById(item.id);
      if (el) observer.observe(el);
    });

    return () => {
      observer.disconnect();
    };
  }, []);

  return (
    <div
      className={`sticky top-16 z-40 border-b border-[var(--border)] bg-[var(--background)]/85 backdrop-blur-md transition-colors ${className}`}
    >
      <nav
        aria-label="Page sections"
        className="scrollspy-nav max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center gap-1.5 overflow-x-auto py-2 no-scrollbar"
      >
        {homeSectionNavItems.map((item) => {
          const isActive = activeId === item.id;
          return (
            <a
              key={item.id}
              href={item.href}
              aria-current={isActive ? 'true' : 'false'}
              className={`shrink-0 px-3 py-1 text-xs sm:text-sm font-medium rounded-full transition-all border border-transparent ${
                isActive
                  ? 'target-current bg-[var(--accent)] text-[var(--foreground)] border-[var(--accent-primary)] font-bold shadow-sm'
                  : 'text-[var(--text-secondary)] hover:text-[var(--foreground)] hover:bg-[var(--muted)]'
              }`}
            >
              {item.label}
            </a>
          );
        })}
      </nav>
    </div>
  );
}
