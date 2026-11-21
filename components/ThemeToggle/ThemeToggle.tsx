'use client';

import React, { useEffect, useState } from 'react';
import { Sun, Moon } from 'lucide-react';
import { Button } from '@/components/ui';

export function ThemeToggle({ className = '' }: { className?: string }) {
  const [mounted, setMounted] = useState(false);
  const [isDark, setIsDark] = useState(false);

  const getThemeState = () => {
    try {
      const storedScheme = localStorage.getItem('color-scheme');
      const prefersDark = window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches;
      if (storedScheme === 'dark') return true;
      if (storedScheme === 'light') return false;
      return prefersDark;
    } catch {
      return false;
    }
  };

  const applyTheme = (dark: boolean) => {
    setIsDark(dark);
    const root = document.documentElement;
    if (dark) {
      root.classList.add('dark');
      root.classList.remove('light');
      root.setAttribute('data-theme', 'dark');
    } else {
      root.classList.remove('dark');
      root.classList.add('light');
      root.setAttribute('data-theme', 'light');
    }
  };

  useEffect(() => {
    setMounted(true);
    const initialDark = getThemeState();
    applyTheme(initialDark);

    const handleStorage = (e: StorageEvent) => {
      if (e.key === 'color-scheme') {
        const nextDark = getThemeState();
        applyTheme(nextDark);
      }
    };

    const mediaQuery = window.matchMedia('(prefers-color-scheme: dark)');
    const handleMediaChange = () => {
      try {
        const stored = localStorage.getItem('color-scheme');
        if (!stored) {
          applyTheme(mediaQuery.matches);
        }
      } catch {
        applyTheme(mediaQuery.matches);
      }
    };

    window.addEventListener('storage', handleStorage);
    mediaQuery.addEventListener?.('change', handleMediaChange);

    return () => {
      window.removeEventListener('storage', handleStorage);
      mediaQuery.removeEventListener?.('change', handleMediaChange);
    };
  }, []);

  const toggleTheme = () => {
    const currentlyDark = isDark;
    const target = currentlyDark ? 'light' : 'dark';
    const prefersDark = window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches;
    const isOsDefault = target === (prefersDark ? 'dark' : 'light');

    let metaEl = document.querySelector('meta[name="color-scheme"]');
    if (!metaEl) {
      metaEl = document.createElement('meta');
      metaEl.setAttribute('name', 'color-scheme');
      document.head.appendChild(metaEl);
    }

    try {
      if (isOsDefault) {
        localStorage.removeItem('color-scheme');
        metaEl.setAttribute('content', 'light dark');
      } else {
        localStorage.setItem('color-scheme', target);
        metaEl.setAttribute('content', target);
      }
    } catch (err) {
      console.warn('Failed to persist color-scheme in localStorage:', err);
    }

    applyTheme(target === 'dark');
  };

  if (!mounted) {
    return (
      <Button
        type="button"
        variant="ghost"
        size="icon"
        aria-label="Toggle theme"
        className={`w-9 h-9 text-[var(--text-secondary)] hover:text-[var(--foreground)] ${className}`}
      >
        <span className="w-4 h-4 opacity-0" aria-hidden="true" />
      </Button>
    );
  }

  return (
    <Button
      type="button"
      variant="ghost"
      size="icon"
      onClick={toggleTheme}
      aria-label={`Switch to ${isDark ? 'light' : 'dark'} mode`}
      className={`w-9 h-9 text-[var(--text-secondary)] hover:text-[var(--foreground)] hover:bg-[var(--accent)] transition-colors ${className}`}
    >
      {isDark ? (
        <Sun className="w-4 h-4 transition-transform rotate-0 scale-100" aria-hidden="true" />
      ) : (
        <Moon className="w-4 h-4 transition-transform rotate-0 scale-100" aria-hidden="true" />
      )}
    </Button>
  );
}
