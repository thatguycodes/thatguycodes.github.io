import React from 'react';
import { experienceItems, ExperienceItem } from '@/data';
import { Card, Badge } from '@/components/ui';
import { SectionHeader } from '@/components/SectionHeader';
import { CrosshairFrame } from '@/components/CrosshairFrame';
import { Briefcase, Calendar, MapPin, CheckCircle2 } from 'lucide-react';

export interface ExperienceProps {
  limit?: number;
  showAllLink?: boolean;
}

export function Experience({ limit, showAllLink = false }: ExperienceProps) {
  const displayedItems: ExperienceItem[] = limit
    ? experienceItems.slice(0, limit)
    : experienceItems;

  return (
    <section
      id="experience"
      tabIndex={-1}
      aria-labelledby="experience-heading"
      className="relative w-full py-24 bg-[var(--background)] border-b border-[var(--border)] focus:outline-none"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeader
          badge="02 // MILESTONES"
          headingId="experience-heading"
          title="Experience"
          subtitle="Career history, engineering leadership, and high-concurrency systems design."
          action={
            showAllLink
              ? { label: 'View full career timeline', href: '/about#experience' }
              : undefined
          }
        />

        <div className="space-y-6">
          {displayedItems.map((item, index) => (
            <CrosshairFrame key={`${item.company}-${item.role}-${index}`} className="rounded-xl overflow-hidden">
              <Card className="border-0 bg-[var(--card)] p-6 sm:p-8 space-y-6">
                {/* Header row: Role, Company, Period badge, Location */}
                <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-[var(--border)] pb-4">
                  <div className="space-y-1">
                    <div className="flex items-center gap-2">
                      <Briefcase className="w-4 h-4 text-[var(--accent-primary)] shrink-0" aria-hidden="true" />
                      <h3 className="text-lg sm:text-xl font-bold text-[var(--foreground)]">
                        {item.role}
                      </h3>
                    </div>
                    <div className="flex flex-wrap items-center gap-3 text-xs sm:text-sm text-[var(--text-secondary)]">
                      <span className="font-semibold text-[var(--foreground)]">{item.company}</span>
                      <span aria-hidden="true">&bull;</span>
                      <span className="inline-flex items-center gap-1">
                        <MapPin className="w-3.5 h-3.5" aria-hidden="true" />
                        {item.location}
                      </span>
                    </div>
                  </div>

                  <div className="shrink-0">
                    <Badge
                      variant="outline"
                      className="font-mono text-xs px-3 py-1 text-[var(--accent-primary)] border-[var(--accent-primary)]/40 bg-[var(--muted)]/50"
                    >
                      <Calendar className="w-3 h-3 mr-1.5" aria-hidden="true" />
                      {item.period}
                    </Badge>
                  </div>
                </div>

                {/* Description */}
                <p className="text-sm sm:text-base text-[var(--text-secondary)] leading-relaxed">
                  {item.description}
                </p>

                {/* Highlights list */}
                {item.highlights && item.highlights.length > 0 && (
                  <div className="space-y-2.5">
                    <h4 className="text-xs font-mono uppercase tracking-wider text-[var(--text-secondary)]">
                      Key Deliverables & Architectural Impact
                    </h4>
                    <ul className="space-y-2">
                      {item.highlights.map((highlight, hIdx) => (
                        <li key={hIdx} className="flex items-start gap-2.5 text-xs sm:text-sm text-[var(--foreground)]">
                          <CheckCircle2
                            className="w-4 h-4 text-[var(--accent-primary)] shrink-0 mt-0.5"
                            aria-hidden="true"
                          />
                          <span className="leading-relaxed">{highlight}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}

                {/* Tech stack badges */}
                {item.tags && item.tags.length > 0 && (
                  <div className="pt-2 flex flex-wrap items-center gap-2">
                    {item.tags.map((tag) => (
                      <Badge
                        key={tag}
                        variant="secondary"
                        className="text-xs font-mono font-normal bg-[var(--muted)] text-[var(--text-secondary)] hover:text-[var(--foreground)]"
                      >
                        {tag}
                      </Badge>
                    ))}
                  </div>
                )}
              </Card>
            </CrosshairFrame>
          ))}
        </div>
      </div>
    </section>
  );
}
