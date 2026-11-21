import React from 'react';
import Link from 'next/link';
import { projects } from '@/data';
import { Button } from '@/components/ui';
import { SectionHeader } from '@/components/SectionHeader';
import { ProjectCard } from '@/components/ProjectCard';
import { CrosshairFrame } from '@/components/CrosshairFrame';

export function ProjectsPreview() {
  const featured = projects.filter((p) => p.featured).slice(0, 3);
  const firstItem = featured[0];
  const remainingItems = featured.slice(1);

  return (
    <section
      id="projects"
      tabIndex={-1}
      aria-labelledby="projects-heading"
      className="relative w-full py-24 bg-[var(--bg-elevated)]/30 border-b border-[var(--border)] focus:outline-none"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeader
          badge="03 // SELECTED WORK"
          headingId="projects-heading"
          title="Featured Projects"
          subtitle="Architectural case studies, distributed engines, and interactive web prototypes."
          action={{
            label: `View all projects (${projects.length})`,
            href: '/projects',
          }}
        />

        <CrosshairFrame showGrid className="rounded-2xl p-4 sm:p-6 lg:p-8 bg-[var(--card)]/40 mb-10">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* Top featured item spanning both columns */}
            {firstItem && (
              <div className="md:col-span-2">
                <ProjectCard project={firstItem} index={0} variant="featured" />
              </div>
            )}

            {/* Remaining items in a 2-column grid */}
            {remainingItems.map((project, idx) => (
              <div key={project.slug} className="col-span-1">
                <ProjectCard project={project} index={idx + 1} variant="default" />
              </div>
            ))}
          </div>
        </CrosshairFrame>

        {/* Bottom Centered CTA */}
        <div className="flex justify-center">
          <Button
            asChild
            variant="outline"
            size="lg"
            className="gap-2 border-[var(--border)] hover:bg-[var(--muted)] font-semibold shadow-sm"
          >
            <Link href="/projects">
              Explore All Projects ({projects.length}) &rarr;
            </Link>
          </Button>
        </div>
      </div>
    </section>
  );
}
