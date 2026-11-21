import type { Metadata } from 'next';
import { Breadcrumbs } from '@/components/Breadcrumbs';
import { CrosshairFrame } from '@/components/CrosshairFrame';
import { Badge } from '@/components/ui';
import { ArticlesCollection } from '@/sections';
import { articles } from '@/data';

export const metadata: Metadata = {
  title: 'Articles',
  description:
    'Engineering journal covering distributed systems patterns, event-driven microservices on AWS, and zero-maintenance static architecture.',
};

export default function ArticlesPage() {
  return (
    <main id="main-content" className="w-full py-14 sm:py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <Breadcrumbs
          items={[
            { label: 'Home', href: '/' },
            { label: 'Articles', href: '/articles' },
          ]}
          className="mb-8"
        />

        <CrosshairFrame showGrid className="p-6 sm:p-10 rounded-3xl mb-12">
          <Badge
            variant="outline"
            className="font-mono text-xs uppercase tracking-wider mb-3 text-[var(--accent-primary)]"
          >
            ENGINEERING JOURNAL
          </Badge>
          <h1 className="text-3xl sm:text-5xl font-extrabold tracking-tight text-[var(--foreground)] mb-4">
            Articles & Deep Dives
          </h1>
          <p className="max-w-3xl text-base sm:text-lg text-[var(--text-secondary)] leading-relaxed">
            In-depth architectural patterns, distributed systems resilience, cloud cost optimization, and modern web engineering deep dives.
          </p>
        </CrosshairFrame>

        <ArticlesCollection articles={articles} />
      </div>
    </main>
  );
}
