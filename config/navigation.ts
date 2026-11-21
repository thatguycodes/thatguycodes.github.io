export interface NavItem {
  label: string;
  href: string;
  description?: string;
}

export interface SectionNavItem {
  id: string;
  label: string;
  href: string;
}

export const mainNavItems: NavItem[] = [
  {
    label: 'Home',
    href: '/',
    description: 'Overview, architectural capabilities, and curated highlights',
  },
  {
    label: 'Projects',
    href: '/projects',
    description: 'Distributed systems case studies and cloud architecture work',
  },
  {
    label: 'Articles',
    href: '/articles',
    description: 'Engineering deep dives, patterns, and design notes',
  },
  {
    label: 'About',
    href: '/about',
    description: 'Engineering background, principles, and career timeline',
  },
];

export const homeSectionNavItems: SectionNavItem[] = [
  { id: 'hero', label: 'Overview', href: '#hero' },
  { id: 'about', label: 'About', href: '#about' },
  { id: 'experience', label: 'Experience', href: '#experience' },
  { id: 'projects', label: 'Projects', href: '#projects' },
  { id: 'articles', label: 'Articles', href: '#articles' },
  { id: 'contact', label: 'Contact', href: '#contact' },
];
