import React from 'react';
import { personalInfo, servicesList, engineeringPrinciples } from '@/data';
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
  Card,
  CardContent,
  CardHeader,
  CardTitle,
  Badge,
} from '@/components/ui';
import { CrosshairFrame } from '@/components/CrosshairFrame';
import { SectionHeader } from '@/components/SectionHeader';

export interface AboutProps {
  showAboutPageLink?: boolean;
}

export function About({ showAboutPageLink = false }: AboutProps) {
  return (
    <section
      id="about"
      tabIndex={-1}
      aria-labelledby="about-heading"
      className="relative w-full py-24 bg-[var(--bg-elevated)]/40 border-b border-[var(--border)] focus:outline-none"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeader
          badge="01 // ABOUT"
          headingId="about-heading"
          title="Engineering Systems with Reliability & Craft"
          subtitle={personalInfo.intro}
          action={
            showAboutPageLink
              ? { label: 'Full background & timeline', href: '/about' }
              : undefined
          }
        />

        {/* Asymmetric Next.js.org-style Bento Grid wrapped in CrosshairFrame */}
        <CrosshairFrame showGrid className="rounded-2xl p-6 sm:p-8 lg:p-10 bg-[var(--card)]/50">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            {/* Left 5 Columns: Identity HUD Card */}
            <div className="lg:col-span-5 space-y-6">
              <Card className="border border-[var(--border)] bg-[var(--card)] rounded-xl p-6 shadow-sm space-y-6">
                <CardHeader className="p-0 space-y-1">
                  <div className="flex items-center justify-between">
                    <Badge
                      variant="outline"
                      className="font-mono text-xs text-[var(--accent-primary)] border-[var(--border)]"
                    >
                      OPERATOR IDENTITY // HUD
                    </Badge>
                    <span className="inline-flex items-center gap-1.5 text-xs font-mono text-[var(--text-secondary)]">
                      <span className="w-1.5 h-1.5 rounded-full bg-emerald-500" aria-hidden="true" />
                      ONLINE
                    </span>
                  </div>
                  <CardTitle className="text-xl font-bold text-[var(--foreground)] pt-2">
                    {personalInfo.name}
                  </CardTitle>
                </CardHeader>

                <CardContent className="p-0 space-y-4 text-sm">
                  <div className="space-y-1">
                    <span className="text-xs font-mono uppercase tracking-wider text-[var(--text-secondary)]">
                      Primary Base
                    </span>
                    <p className="font-medium text-[var(--foreground)]">{personalInfo.location}</p>
                  </div>

                  <div className="space-y-1">
                    <span className="text-xs font-mono uppercase tracking-wider text-[var(--text-secondary)]">
                      Credentials
                    </span>
                    <p className="font-medium text-[var(--foreground)]">{personalInfo.education}</p>
                  </div>

                  <div className="space-y-1">
                    <span className="text-xs font-mono uppercase tracking-wider text-[var(--text-secondary)]">
                      Core Discipline
                    </span>
                    <p className="font-medium text-[var(--foreground)]">
                      Test-Driven Development & Automated CI/CD
                    </p>
                  </div>

                  {/* Target System Reliability Progressbar */}
                  <div className="space-y-2 pt-2 border-t border-[var(--border)]">
                    <div className="flex items-center justify-between text-xs font-mono">
                      <span className="text-[var(--text-secondary)]">Target Availability SLA</span>
                      <span className="font-bold text-[var(--accent-primary)]">99.99%</span>
                    </div>
                    <div
                      role="progressbar"
                      aria-valuenow={99.99}
                      aria-valuemin={0}
                      aria-valuemax={100}
                      aria-label="Target System Reliability: 99.99%"
                      className="w-full h-2 rounded-full bg-[var(--muted)] overflow-hidden"
                    >
                      <div
                        className="h-full rounded-full bg-[var(--accent-primary)] transition-all duration-500"
                        style={{ width: '99.99%' }}
                      />
                    </div>
                  </div>
                </CardContent>
              </Card>

              {/* Bio summary quote */}
              <div className="p-4 rounded-xl border border-[var(--border-subtle)] bg-[var(--muted)]/40 text-xs sm:text-sm text-[var(--text-secondary)] leading-relaxed italic">
                &ldquo;{personalInfo.bio}&rdquo;
              </div>
            </div>

            {/* Right 7 Columns: Core Competencies + Engineering Principles Accordion */}
            <div className="lg:col-span-7 space-y-8">
              {/* Numbered Core Competencies */}
              <div className="space-y-4">
                <div className="flex items-center gap-2">
                  <Badge
                    variant="outline"
                    className="font-mono text-xs text-[var(--accent-primary)] border-[var(--border)] uppercase"
                  >
                    Core Capabilities
                  </Badge>
                  <span className="text-xs font-mono text-[var(--text-secondary)]">
                    // 01 &mdash; 05 Domains
                  </span>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {servicesList.map((service, index) => {
                    const numberLabel = String(index + 1).padStart(2, '0');
                    return (
                      <div
                        key={service.name}
                        className="p-4 rounded-xl border border-[var(--border)] bg-[var(--card)] hover:border-[var(--accent-primary)]/40 transition-colors space-y-1.5"
                      >
                        <div className="flex items-center justify-between">
                          <span className="font-mono text-xs font-bold text-[var(--accent-primary)]">
                            {numberLabel}
                          </span>
                        </div>
                        <h3 className="text-sm font-semibold text-[var(--foreground)] leading-snug">
                          {service.name}
                        </h3>
                        <p className="text-xs text-[var(--text-secondary)] leading-relaxed">
                          {service.description}
                        </p>
                      </div>
                    );
                  })}
                </div>
              </div>

              {/* Engineering Principles Accordion */}
              <div className="space-y-4 pt-2">
                <div className="flex items-center gap-2">
                  <Badge
                    variant="outline"
                    className="font-mono text-xs text-[var(--accent-primary)] border-[var(--border)] uppercase"
                  >
                    Architectural Tenets
                  </Badge>
                  <span className="text-xs font-mono text-[var(--text-secondary)]">
                    // Engineering Principles
                  </span>
                </div>

                <Accordion type="single" collapsible className="w-full space-y-2">
                  {engineeringPrinciples.map((principle) => (
                    <AccordionItem
                      key={principle.id}
                      value={principle.id}
                      className="border border-[var(--border)] bg-[var(--card)] rounded-xl px-4 overflow-hidden"
                    >
                      <AccordionTrigger className="text-sm sm:text-base font-semibold text-[var(--foreground)] hover:text-[var(--accent-primary)] hover:no-underline py-3.5">
                        <div className="text-left">
                          <div>{principle.title}</div>
                          <div className="text-xs font-normal text-[var(--text-secondary)] mt-0.5">
                            {principle.summary}
                          </div>
                        </div>
                      </AccordionTrigger>
                      <AccordionContent className="text-xs sm:text-sm text-[var(--text-secondary)] leading-relaxed pb-3.5 pt-1">
                        {principle.details}
                      </AccordionContent>
                    </AccordionItem>
                  ))}
                </Accordion>
              </div>
            </div>
          </div>
        </CrosshairFrame>
      </div>
    </section>
  );
}
