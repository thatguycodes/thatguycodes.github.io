import type { Metadata } from 'next';
import { Breadcrumbs } from '@/components/Breadcrumbs';
import { CrosshairFrame } from '@/components/CrosshairFrame';
import { Badge } from '@/components/ui';
import { ProjectsCollection } from '@/sections';
import { projects } from '@/data';

export const metadata: Metadata = {
  title: 'Projects',
  description:
    'Case studies and architectural teardowns covering distributed systems, cloud FinOps, WebGL graphics, and platform engineering.',
};

export default function ProjectsPage() {
  return (
    <main id="main-content" className="w-full py-14 sm:py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <Breadcrumbs
          items={[
            { label: 'Home', href: '/' },
            { label: 'Projects', href: '/projects' },
          ]}
          className="mb-8"
        />

        <CrosshairFrame showGrid className="p-6 sm:p-10 rounded-3xl mb-12">
          <Badge
            variant="outline"
            className="font-mono text-xs uppercase tracking-wider mb-3 text-[var(--accent-primary)]"
          >
            CASE STUDIES // ARCHIVE
          </Badge>
          <h1 className="text-3xl sm:text-5xl font-extrabold tracking-tight text-[var(--foreground)] mb-4">
            Projects & Architectures
          </h1>
          <p className="max-w-3xl text-base sm:text-lg text-[var(--text-secondary)] leading-relaxed">
            Production-grade distributed systems, cloud FinOps telemetry matrices, WebGL visual computing prototypes, and resilient platform engineering workflows.
          </p>
        </CrosshairFrame>

        <ProjectsCollection projects={projects} />
      </div>
    </main>
  );
}
