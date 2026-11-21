import React from 'react';
import Link from 'next/link';
import { ArrowDown, ArrowRight, Terminal } from 'lucide-react';
import { personalInfo } from '@/data';
import { Badge, Button } from '@/components/ui';
import { ThreeScene } from '@/components/ThreeScene';

export function Hero() {
  return (
    <section
      id="hero"
      tabIndex={-1}
      aria-label="Introduction"
      className="relative min-h-[86vh] flex flex-col justify-between pt-14 pb-12 overflow-hidden border-b border-[var(--border)] focus:outline-none"
    >
      {/* Blueprint Grid Backdrop */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-blueprint-grid opacity-70"
      />

      {/* Subtle corner crosshair markers */}
      <span
        aria-hidden="true"
        className="pointer-events-none absolute top-4 left-4 font-mono text-xs leading-none text-[var(--text-secondary)] opacity-50 select-none"
      >
        +
      </span>
      <span
        aria-hidden="true"
        className="pointer-events-none absolute top-4 right-4 font-mono text-xs leading-none text-[var(--text-secondary)] opacity-50 select-none"
      >
        +
      </span>
      <span
        aria-hidden="true"
        className="pointer-events-none absolute bottom-4 left-4 font-mono text-xs leading-none text-[var(--text-secondary)] opacity-50 select-none"
      >
        +
      </span>
      <span
        aria-hidden="true"
        className="pointer-events-none absolute bottom-4 right-4 font-mono text-xs leading-none text-[var(--text-secondary)] opacity-50 select-none"
      >
        +
      </span>

      {/* 3D Crystal Backdrop */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 flex items-center justify-center opacity-75 z-0"
      >
        <ThreeScene />
      </div>

      {/* Top telemetry pill */}
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
        <div className="flex flex-wrap items-center justify-between gap-3 text-xs font-mono">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-[var(--border)] bg-[var(--card)]/80 backdrop-blur-sm text-[var(--foreground)]">
            <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" aria-hidden="true" />
            <span className="uppercase tracking-wider font-semibold">AVAILABLE FOR ROLES & ADVISORY</span>
          </div>
          <div className="text-[var(--text-secondary)] flex items-center gap-2">
            <span>{personalInfo.location}</span>
            <span className="opacity-60">[{personalInfo.coordinates}]</span>
          </div>
        </div>
      </div>

      {/* Centerpiece display headline & CTA */}
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full my-auto py-12 text-center md:text-left">
        <div className="max-w-4xl space-y-6">
          <div className="inline-flex items-center gap-2">
            <Badge
              variant="outline"
              className="font-mono text-xs tracking-wider uppercase text-[var(--accent-primary)] border-[var(--accent-primary)]/40 bg-[var(--card)]/60 transform -rotate-1 shadow-sm"
            >
              {personalInfo.jobTitle}
            </Badge>
          </div>

          <h1 className="text-4xl sm:text-6xl lg:text-7xl font-extrabold tracking-tight text-[var(--foreground)] leading-[1.08]">
            {personalInfo.firstName}{' '}
            <span className="text-[var(--accent-primary)]">{personalInfo.lastName}</span>
          </h1>

          <p className="text-lg sm:text-xl lg:text-2xl text-[var(--text-secondary)] max-w-2xl font-normal leading-relaxed">
            {personalInfo.aboutTagline}
          </p>

          {/* Dual CTA cluster */}
          <div className="flex flex-wrap items-center gap-4 pt-4 justify-center md:justify-start">
            <Button asChild variant="default" size="lg" className="gap-2 font-semibold shadow-md">
              <Link href="/projects">Explore Projects &rarr;</Link>
            </Button>

            <Button
              asChild
              variant="outline"
              size="lg"
              className="gap-2 font-semibold border-[var(--border)] hover:bg-[var(--muted)]"
            >
              <a href="#about">Tour Overview &darr;</a>
            </Button>

            <div className="hidden sm:inline-flex items-center gap-2 px-3 py-2 rounded-lg border border-[var(--border)] bg-[var(--card)]/60 font-mono text-xs text-[var(--text-secondary)]">
              <Terminal className="w-3.5 h-3.5 text-[var(--accent-primary)]" aria-hidden="true" />
              <span>thatguycodes // distributed-systems & cloud</span>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom quick-jump links */}
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full pt-4">
        <div className="flex items-center justify-between border-t border-[var(--border)]/60 pt-4 text-xs font-mono text-[var(--text-secondary)]">
          <a
            href="#projects"
            className="hover:text-[var(--foreground)] flex items-center gap-1.5 transition-colors focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-[var(--accent-primary)] rounded"
          >
            <ArrowDown className="w-3.5 h-3.5 text-[var(--accent-primary)]" aria-hidden="true" />
            <span>Selected Work ↓</span>
          </a>
          <a
            href="#contact"
            className="hover:text-[var(--foreground)] flex items-center gap-1.5 transition-colors focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-[var(--accent-primary)] rounded"
          >
            <span>Start a Conversation</span>
            <ArrowRight className="w-3.5 h-3.5 text-[var(--accent-primary)]" aria-hidden="true" />
          </a>
        </div>
      </div>
    </section>
  );
}
