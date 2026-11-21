import React from 'react';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { Badge } from '@/components/ui';

export interface SectionHeaderProps {
  badge?: string;
  title: string;
  headingId: string;
  subtitle?: string;
  action?: {
    label: string;
    href: string;
  };
  className?: string;
}

export function SectionHeader({
  badge,
  title,
  headingId,
  subtitle,
  action,
  className = '',
}: SectionHeaderProps) {
  return (
    <div className={`flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8 sm:mb-12 ${className}`}>
      <div className="space-y-2 max-w-2xl">
        {badge && (
          <Badge
            variant="outline"
            className="font-mono text-xs uppercase tracking-wider text-[var(--accent-primary)] border-[var(--border)] bg-[var(--muted)]/50"
          >
            {badge}
          </Badge>
        )}
        <h2
          id={headingId}
          className="text-2xl sm:text-3xl lg:text-4xl font-bold tracking-tight text-[var(--foreground)]"
        >
          {title}
        </h2>
        {subtitle && (
          <p className="text-sm sm:text-base text-[var(--text-secondary)] leading-relaxed">
            {subtitle}
          </p>
        )}
      </div>

      {action && (
        <div className="shrink-0 pt-2 md:pt-0">
          <Link
            href={action.href}
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-[var(--accent-primary)] hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent-primary)] rounded-sm group"
          >
            <span>{action.label}</span>
            <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5" aria-hidden="true" />
          </Link>
        </div>
      )}
    </div>
  );
}
