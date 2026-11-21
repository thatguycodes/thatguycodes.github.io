import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowRight, Sparkles } from 'lucide-react';
import { Breadcrumbs } from '@/components/Breadcrumbs';
import { CrosshairFrame } from '@/components/CrosshairFrame';
import { Badge, Button } from '@/components/ui';
import { About, Experience } from '@/sections';

export const metadata: Metadata = {
  title: 'About & Experience',
  description:
    'Comprehensive career journey, systems engineering philosophy, technical skills, and high-concurrency milestones of Theodore Obonye.',
};

export default function AboutPage() {
  return (
    <main id="main-content" className="w-full">
      {/* Top Header Band */}
      <section className="relative w-full border-b border-[var(--border)] bg-[var(--background)] py-12 sm:py-16 overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Breadcrumbs
            items={[
              { label: 'Home', href: '/' },
              { label: 'About', href: '/about' },
            ]}
            className="mb-8"
          />

          <CrosshairFrame showGrid className="p-8 sm:p-12 rounded-3xl bg-[var(--card)]/80">
            <div className="flex items-center gap-2 mb-4">
              <Badge variant="outline" className="font-mono text-xs uppercase tracking-wider">
                ENGINEERING PROFILE // 01
              </Badge>
              <Badge variant="default" className="text-xs">
                Open to High-Impact Roles
              </Badge>
            </div>

            <h1 className="text-3xl sm:text-5xl font-extrabold tracking-tight text-[var(--foreground)] mb-4">
              About & Experience
            </h1>

            <p className="max-w-3xl text-lg sm:text-xl text-[var(--text-secondary)] leading-relaxed">
              Software engineer specializing in distributed systems, cloud FinOps, and modern reactive frontends.
              Designing resilient architectures that gracefully withstand high load, network partitions, and rapid organizational scale.
            </p>
          </CrosshairFrame>
        </div>
      </section>

      {/* Full Sections */}
      <About />
      <Experience />

      {/* Bottom CTA Banner */}
      <section className="w-full py-16 sm:py-20 border-t border-[var(--border)] bg-[var(--card)]/40">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <CrosshairFrame showGrid className="p-8 sm:p-12 rounded-3xl text-center flex flex-col items-center">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[var(--primary)]/10 text-[var(--accent-primary)] text-xs font-mono mb-4">
              <Sparkles className="w-3.5 h-3.5" aria-hidden="true" />
              <span>WHAT NEXT?</span>
            </div>
            <h2 className="text-2xl sm:text-4xl font-bold text-[var(--foreground)] mb-4">
              Explore Selected Architecture Case Studies
            </h2>
            <p className="max-w-2xl text-[var(--text-secondary)] text-base sm:text-lg mb-8">
              Deep dive into detailed production systems, live metrics, and technical postmortems across multi-cloud infrastructure and distributed event streams.
            </p>
            <div className="flex flex-wrap items-center justify-center gap-4">
              <Button asChild variant="default" size="lg">
                <Link href="/projects" className="inline-flex items-center gap-2">
                  <span>Browse All Projects</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </Link>
              </Button>
              <Button asChild variant="outline" size="lg">
                <Link href="/#contact">Start a Conversation</Link>
              </Button>
            </div>
          </CrosshairFrame>
        </div>
      </section>
    </main>
  );
}
