import React from 'react';
import Link from 'next/link';

export interface BreadcrumbItemData {
  label: string;
  href: string;
}

export interface BreadcrumbsProps {
  items: BreadcrumbItemData[];
  className?: string;
}

export function Breadcrumbs({ items, className = '' }: BreadcrumbsProps) {
  return (
    <nav aria-label="Breadcrumbs" className={`breadcrumb-trail ${className}`.trim()}>
      <ol className="flex items-center flex-wrap text-sm text-[var(--text-secondary)]">
        {items.map((item, index) => {
          const isLast = index === items.length - 1;
          return (
            <li key={item.href} className="inline-flex items-center">
              <Link
                href={item.href}
                aria-current={isLast ? 'page' : undefined}
                className={`transition-colors hover:text-[var(--foreground)] rounded-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent-primary)] ${
                  isLast ? 'font-semibold text-[var(--foreground)]' : ''
                }`}
              >
                {item.label}
              </Link>
            </li>
          );
        })}
      </ol>
    </nav>
  );
}
