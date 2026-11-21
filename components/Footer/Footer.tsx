'use client';

import React from 'react';
import Link from 'next/link';
import { ArrowUp, ArrowUpRight } from 'lucide-react';
import { siteConfig } from '@/config/site';
import { mainNavItems, homeSectionNavItems } from '@/config/navigation';
import { personalInfo } from '@/data';
import { Button } from '@/components/ui';
import { Notch } from '@/components/Notch';
import { SocialIcon } from '@/components/SocialIcons';

export function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const currentYear = new Date().getFullYear();

  return (
    <footer className="relative w-full border-t border-[var(--border)] bg-[var(--card)] text-[var(--text-secondary)] transition-colors">
      {/* Top Notch Decorative Transition */}
      <div className="absolute top-0 left-0 right-0 flex justify-between pointer-events-none -translate-y-full text-[var(--card)]">
        <Notch />
        <Notch flipX />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-16 pb-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10 pb-12 border-b border-[var(--border)]">
          {/* Col 1 & 2: Brand / Mission */}
          <div className="lg:col-span-2 space-y-4">
            <Link
              href="/"
              className="inline-flex items-center gap-2.5 font-bold tracking-tight text-[var(--foreground)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent-primary)] rounded-md"
            >
              <div className="w-8 h-8 rounded-lg bg-[var(--foreground)] flex items-center justify-center text-[var(--background)] shadow-sm">
                <svg
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  className="w-4 h-4"
                  aria-hidden="true"
                >
                  <polygon points="12 2 2 7 12 12 22 7 12 2" />
                  <polyline points="2 17 12 22 22 17" />
                  <polyline points="2 12 12 17 22 12" />
                </svg>
              </div>
              <div className="flex flex-col">
                <span className="font-extrabold text-base leading-tight tracking-tight">
                  {siteConfig.shortName}
                </span>
                <span className="font-mono text-[10px] text-[var(--text-secondary)] uppercase tracking-wider">
                  {siteConfig.handle}
                </span>
              </div>
            </Link>

            <p className="text-sm text-[var(--text-secondary)] leading-relaxed max-w-sm">
              {siteConfig.description}
            </p>

            <div className="pt-1">
              <span className="inline-flex items-center px-2.5 py-1 rounded-full text-xs font-mono bg-[var(--muted)] text-[var(--text-secondary)] border border-[var(--border-subtle)]">
                {personalInfo.location}
              </span>
            </div>
          </div>

          {/* Col 3: Pages */}
          <div className="space-y-3">
            <h3 className="font-mono text-xs uppercase tracking-wider text-[var(--foreground)] font-semibold">
              Pages
            </h3>
            <ul className="space-y-2 text-sm">
              {mainNavItems.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="hover:text-[var(--foreground)] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent-primary)] rounded-sm"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Col 4: Home Sections */}
          <div className="space-y-3">
            <h3 className="font-mono text-xs uppercase tracking-wider text-[var(--foreground)] font-semibold">
              Sections
            </h3>
            <ul className="space-y-2 text-sm">
              {homeSectionNavItems.map((item) => (
                <li key={item.id}>
                  <a
                    href={`/${item.href}`}
                    className="hover:text-[var(--foreground)] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent-primary)] rounded-sm"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Col 5: Connect */}
          <div className="space-y-3">
            <h3 className="font-mono text-xs uppercase tracking-wider text-[var(--foreground)] font-semibold">
              Connect
            </h3>
            <ul className="space-y-2 text-sm">
              {personalInfo.socials.map((social) => (
                <li key={social.name}>
                  <a
                    href={social.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 hover:text-[var(--foreground)] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent-primary)] rounded-sm group"
                  >
                    <SocialIcon name={social.icon} className="w-4 h-4 text-[var(--text-secondary)] group-hover:text-[var(--foreground)]" />
                    <span>{social.name}</span>
                    <ArrowUpRight className="w-3 h-3 opacity-60 group-hover:opacity-100 transition-opacity" aria-hidden="true" />
                  </a>
                </li>
              ))}
              <li>
                <a
                  href={siteConfig.repoUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 hover:text-[var(--foreground)] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent-primary)] rounded-sm group"
                >
                  <SocialIcon name="github" className="w-4 h-4 text-[var(--text-secondary)] group-hover:text-[var(--foreground)]" />
                  <span>Source Code</span>
                  <ArrowUpRight className="w-3 h-3 opacity-60 group-hover:opacity-100 transition-opacity" aria-hidden="true" />
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar: Back to top, Copyright, Sahara UI info */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs font-mono text-[var(--text-secondary)]">
          <div className="space-y-1 text-center sm:text-left">
            <p>
              &copy; {currentYear} {siteConfig.name} ({siteConfig.handle})
            </p>
            <p className="text-[11px]">
              Engineered with{' '}
              <a
                href={siteConfig.designSystemUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="text-[var(--accent-primary)] hover:underline font-semibold"
              >
                Sahara UI
              </a>{' '}
              &bull; Next.js 15, Three.js &amp; Tailwind CSS
            </p>
          </div>

          <Button
            type="button"
            variant="outline"
            size="sm"
            onClick={scrollToTop}
            aria-label="Scroll back to top of page"
            className="rounded-full gap-2 text-xs border-[var(--border)] bg-[var(--background)] hover:bg-[var(--accent)] hover:text-[var(--foreground)]"
          >
            <span>Back to top</span>
            <ArrowUp className="w-3.5 h-3.5" aria-hidden="true" />
          </Button>
        </div>
      </div>
    </footer>
  );
}
