import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { ArrowLeft, ArrowRight, CheckCircle2, AlertTriangle, Layers } from 'lucide-react';
import { Breadcrumbs } from '@/components/Breadcrumbs';
import { CrosshairFrame } from '@/components/CrosshairFrame';
import { Badge, Card, CardContent, CardHeader, CardTitle, Button } from '@/components/ui';
import { projects, getProjectBySlug } from '@/data';

export async function generateStaticParams() {
  return projects.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const project = getProjectBySlug(slug);

  if (!project) {
    return {
      title: 'Project Not Found',
    };
  }

  return {
    title: project.title,
    description: project.description,
    openGraph: {
      title: `${project.title} — Case Study`,
      description: project.description,
    },
  };
}

export default async function ProjectDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const project = getProjectBySlug(slug);

  if (!project) {
    notFound();
  }

  const currentIndex = projects.findIndex((p) => p.slug === slug);
  const prevProject = currentIndex > 0 ? projects[currentIndex - 1] : null;
  const nextProject = currentIndex < projects.length - 1 ? projects[currentIndex + 1] : null;

  return (
    <main id="main-content" className="w-full py-14 sm:py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        {/* Navigation Breadcrumb */}
        <Breadcrumbs
          items={[
            { label: 'Home', href: '/' },
            { label: 'Projects', href: '/projects' },
            { label: project.title, href: `/projects/${project.slug}` },
          ]}
        />

        {/* Hero Section */}
        <CrosshairFrame showGrid className="p-8 sm:p-12 rounded-3xl bg-[var(--card)]/90">
          <div className="flex flex-wrap items-center gap-3 mb-4">
            <Badge variant="outline" className="font-mono text-xs uppercase tracking-wider text-[var(--accent-primary)]">
              {project.category}
            </Badge>
            <span className="text-xs font-mono text-[var(--text-secondary)]">
              {project.year} // {project.role}
            </span>
          </div>

          <h1 className="text-3xl sm:text-5xl font-extrabold tracking-tight text-[var(--foreground)] mb-6">
            {project.title}
          </h1>

          <p className="max-w-4xl text-lg sm:text-xl text-[var(--text-secondary)] leading-relaxed mb-10">
            {project.overview}
          </p>

          {/* 3-Column Metrics Strip */}
          {project.metrics && project.metrics.length > 0 && (
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-8 border-t border-[var(--border)]">
              {project.metrics.map((metric, idx) => (
                <div
                  key={idx}
                  className="p-4 rounded-xl bg-[var(--background)]/70 border border-[var(--border)]"
                >
                  <p className="text-2xl sm:text-3xl font-extrabold font-mono text-[var(--accent-primary)] mb-1">
                    {metric.value}
                  </p>
                  <p className="text-xs uppercase tracking-wider font-mono text-[var(--text-secondary)]">
                    {metric.label}
                  </p>
                </div>
              ))}
            </div>
          )}
        </CrosshairFrame>

        {/* Architecture Highlights */}
        {project.architectureHighlights && project.architectureHighlights.length > 0 && (
          <section aria-labelledby="highlights-heading" className="space-y-6">
            <div className="flex items-center gap-2">
              <Layers className="w-5 h-5 text-[var(--accent-primary)]" aria-hidden="true" />
              <h2 id="highlights-heading" className="text-2xl font-bold tracking-tight text-[var(--foreground)]">
                Architecture Highlights & Design Decisions
              </h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {project.architectureHighlights.map((highlight, index) => (
                <Card key={index} className="h-full flex flex-col justify-between">
                  <CardHeader className="pb-2">
                    <span className="font-mono text-xs text-[var(--text-secondary)]">
                      HIGHLIGHT // 0{index + 1}
                    </span>
                  </CardHeader>
                  <CardContent>
                    <p className="text-sm leading-relaxed text-[var(--foreground)]">
                      {highlight}
                    </p>
                  </CardContent>
                </Card>
              ))}
            </div>
          </section>
        )}

        {/* Challenges vs. Outcomes Grid */}
        <section aria-labelledby="challenges-heading" className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Challenges */}
          <Card className="border-[var(--border)] bg-[var(--card)]">
            <CardHeader>
              <div className="flex items-center gap-2">
                <AlertTriangle className="w-5 h-5 text-amber-500" aria-hidden="true" />
                <CardTitle id="challenges-heading" className="text-xl">
                  Key Technical Challenges
                </CardTitle>
              </div>
            </CardHeader>
            <CardContent className="space-y-4">
              {project.challenges.map((challenge, idx) => (
                <div key={idx} className="flex items-start gap-3">
                  <span className="font-mono text-xs text-[var(--text-secondary)] mt-0.5">
                    0{idx + 1}.
                  </span>
                  <p className="text-sm text-[var(--text-secondary)] leading-relaxed">
                    {challenge}
                  </p>
                </div>
              ))}
            </CardContent>
          </Card>

          {/* Outcomes */}
          <Card className="border-[var(--border)] bg-[var(--card)]">
            <CardHeader>
              <div className="flex items-center gap-2">
                <CheckCircle2 className="w-5 h-5 text-emerald-500" aria-hidden="true" />
                <CardTitle className="text-xl">
                  Engineering Outcomes & Impact
                </CardTitle>
              </div>
            </CardHeader>
            <CardContent className="space-y-4">
              {project.outcomes.map((outcome, idx) => (
                <div key={idx} className="flex items-start gap-3">
                  <span className="font-mono text-xs text-[var(--text-secondary)] mt-0.5">
                    0{idx + 1}.
                  </span>
                  <p className="text-sm text-[var(--foreground)] leading-relaxed font-medium">
                    {outcome}
                  </p>
                </div>
              ))}
            </CardContent>
          </Card>
        </section>

        {/* Tech Stack Tags */}
        <section aria-labelledby="tech-stack-heading" className="p-6 rounded-2xl bg-[var(--bg-elevated)]/50 border border-[var(--border)]">
          <h2 id="tech-stack-heading" className="text-sm font-mono uppercase tracking-wider text-[var(--text-secondary)] mb-3">
            Technology Stack & Tooling
          </h2>
          <div className="flex flex-wrap gap-2">
            {project.tags.map((tag) => (
              <Badge key={tag} variant="secondary" className="font-mono text-xs px-3 py-1">
                {tag}
              </Badge>
            ))}
          </div>
        </section>

        {/* Prev / Next Project Links */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-4 border-t border-[var(--border)]">
          {prevProject ? (
            <Link
              href={`/projects/${prevProject.slug}`}
              className="p-4 rounded-xl border border-[var(--border)] hover:bg-[var(--card)] transition-colors flex items-center gap-3 group"
            >
              <ArrowLeft className="w-5 h-5 text-[var(--text-secondary)] group-hover:-translate-x-1 transition-transform" />
              <div>
                <p className="text-xs font-mono text-[var(--text-secondary)]">PREVIOUS ARCHITECTURE</p>
                <p className="text-sm font-semibold text-[var(--foreground)]">{prevProject.title}</p>
              </div>
            </Link>
          ) : <div />}

          {nextProject ? (
            <Link
              href={`/projects/${nextProject.slug}`}
              className="p-4 rounded-xl border border-[var(--border)] hover:bg-[var(--card)] transition-colors flex items-center justify-end gap-3 text-right group sm:col-start-2"
            >
              <div>
                <p className="text-xs font-mono text-[var(--text-secondary)]">NEXT ARCHITECTURE</p>
                <p className="text-sm font-semibold text-[var(--foreground)]">{nextProject.title}</p>
              </div>
              <ArrowRight className="w-5 h-5 text-[var(--text-secondary)] group-hover:translate-x-1 transition-transform" />
            </Link>
          ) : <div />}
        </div>

        {/* CTA Card */}
        <CrosshairFrame showGrid className="p-8 sm:p-10 rounded-3xl text-center flex flex-col sm:flex-row items-center justify-between gap-6 bg-[var(--card)]">
          <div className="text-left">
            <h2 className="text-xl sm:text-2xl font-bold text-[var(--foreground)] mb-1">
              Interested in this technical approach?
            </h2>
            <p className="text-sm text-[var(--text-secondary)]">
              Let&apos;s talk through distributed systems trade-offs, cloud telemetry, or resilient microservices.
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-3">
            <Button asChild variant="default">
              <Link href="/#contact">Discuss a similar architecture</Link>
            </Button>
            <Button asChild variant="outline">
              <Link href="/projects">← Back to all projects</Link>
            </Button>
          </div>
        </CrosshairFrame>
      </div>
    </main>
  );
}
