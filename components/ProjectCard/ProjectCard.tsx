import React from 'react';
import Link from 'next/link';
import { ArrowUpRight } from 'lucide-react';
import { ProjectItem } from '@/data';
import { Card, Badge } from '@/components/ui';

export interface ProjectCardProps {
  project: ProjectItem;
  index?: number;
  variant?: 'featured' | 'default';
  className?: string;
}

export function ProjectCard({
  project,
  index,
  variant = 'default',
  className = '',
}: ProjectCardProps) {
  if (variant === 'featured') {
    return (
      <Card
        className={`relative overflow-hidden border border-[var(--border)] bg-[var(--card)] hover:border-[var(--accent-primary)]/40 transition-all duration-300 rounded-xl group ${className}`}
      >
        {/* Accent gradient subtle overlay */}
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-blueprint-grid opacity-60 pointer-events-none"
        />
        <div
          aria-hidden="true"
          className="absolute -top-24 -right-24 w-96 h-96 bg-[var(--accent-primary)]/5 rounded-full blur-3xl pointer-events-none"
        />

        <div className="relative z-10 p-6 sm:p-8 lg:p-10 flex flex-col lg:flex-row lg:items-center justify-between gap-8">
          {/* Main Info Column */}
          <div className="space-y-4 max-w-2xl flex-1">
            <div className="flex flex-wrap items-center gap-2">
              <Badge
                variant="outline"
                className="font-mono text-xs text-[var(--accent-primary)] border-[var(--border)] bg-[var(--background)]/60"
              >
                {project.category}
              </Badge>
              <span className="font-mono text-xs text-[var(--text-secondary)]">
                {project.year} &bull; {project.role}
              </span>
            </div>

            <h3 className="text-xl sm:text-2xl lg:text-3xl font-bold tracking-tight text-[var(--foreground)] group-hover:text-[var(--accent-primary)] transition-colors">
              <Link
                href={`/projects/${project.slug}`}
                className="focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent-primary)] rounded-sm"
              >
                {project.title}
              </Link>
            </h3>

            <p className="text-sm sm:text-base text-[var(--text-secondary)] leading-relaxed">
              {project.description}
            </p>

            <div className="flex flex-wrap gap-1.5 pt-2">
              {project.tags.map((tag) => (
                <span
                  key={tag}
                  className="font-mono text-[11px] px-2.5 py-1 rounded-md bg-[var(--muted)] text-[var(--text-secondary)] border border-[var(--border-subtle)]"
                >
                  {tag}
                </span>
              ))}
            </div>

            <div className="pt-2">
              <Link
                href={`/projects/${project.slug}`}
                className="inline-flex items-center gap-1 text-sm font-semibold text-[var(--accent-primary)] hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent-primary)] rounded-sm"
              >
                <span>Read case study</span>
                <ArrowUpRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" aria-hidden="true" />
              </Link>
            </div>
          </div>

          {/* Metrics Showcase Strip */}
          {project.metrics && project.metrics.length > 0 && (
            <div className="lg:w-72 shrink-0 grid grid-cols-2 lg:grid-cols-1 gap-3 p-4 sm:p-5 rounded-lg bg-[var(--background)]/75 border border-[var(--border)] backdrop-blur-sm">
              <p className="text-xs font-mono uppercase tracking-wider text-[var(--text-secondary)] col-span-2 lg:col-span-1">
                Key Metrics
              </p>
              {project.metrics.map((metric) => (
                <div key={metric.label} className="space-y-0.5">
                  <div className="text-lg sm:text-xl font-mono font-bold text-[var(--foreground)]">
                    {metric.value}
                  </div>
                  <div className="text-xs text-[var(--text-secondary)] font-medium">
                    {metric.label}
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </Card>
    );
  }

  // Default compact card
  return (
    <Card
      className={`relative overflow-hidden border border-[var(--border)] bg-[var(--card)] hover:border-[var(--accent-primary)]/40 transition-all duration-300 rounded-xl flex flex-col group ${className}`}
    >
      {/* 16:9 Visual Technical Header */}
      <div className="relative aspect-[16/9] w-full bg-[var(--muted)]/40 border-b border-[var(--border)] bg-blueprint-grid overflow-hidden flex items-center justify-center p-6">
        <div
          aria-hidden="true"
          className="w-16 h-16 rounded-xl bg-[var(--background)] border border-[var(--border)] flex items-center justify-center font-mono text-sm font-bold text-[var(--accent-primary)] shadow-sm group-hover:scale-105 transition-transform duration-300"
        >
          {index !== undefined ? String(index + 1).padStart(2, '0') : 'PX'}
        </div>
        <div className="absolute top-3 left-3">
          <Badge
            variant="outline"
            className="font-mono text-[11px] text-[var(--accent-primary)] border-[var(--border)] bg-[var(--background)]/80"
          >
            {project.category}
          </Badge>
        </div>
        <span className="absolute bottom-3 right-3 font-mono text-[11px] text-[var(--text-secondary)]">
          {project.year}
        </span>
      </div>

      {/* Card Details */}
      <div className="p-5 sm:p-6 flex flex-col flex-1 justify-between space-y-4">
        <div className="space-y-2">
          <h3 className="text-lg sm:text-xl font-bold tracking-tight text-[var(--foreground)] group-hover:text-[var(--accent-primary)] transition-colors">
            <Link
              href={`/projects/${project.slug}`}
              className="focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent-primary)] rounded-sm"
            >
              {project.title}
            </Link>
          </h3>
          <p className="text-xs sm:text-sm text-[var(--text-secondary)] line-clamp-3 leading-relaxed">
            {project.description}
          </p>
        </div>

        <div className="space-y-4 pt-2">
          <div className="flex flex-wrap gap-1.5">
            {project.tags.slice(0, 3).map((tag) => (
              <span
                key={tag}
                className="font-mono text-[10px] px-2 py-0.5 rounded bg-[var(--muted)] text-[var(--text-secondary)] border border-[var(--border-subtle)]"
              >
                {tag}
              </span>
            ))}
          </div>

          <div className="pt-1 border-t border-[var(--border-subtle)] flex items-center justify-between">
            <Link
              href={`/projects/${project.slug}`}
              className="inline-flex items-center gap-1 text-xs sm:text-sm font-semibold text-[var(--accent-primary)] hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent-primary)] rounded-sm"
            >
              <span>Read case study</span>
              <ArrowUpRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </div>
    </Card>
  );
}
