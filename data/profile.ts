export interface ServiceItem {
  name: string;
  description: string;
}

export interface EngineeringPrinciple {
  id: string;
  title: string;
  summary: string;
  details: string;
}

export interface SocialLink {
  name: string;
  url: string;
  icon: 'github' | 'linkedin' | 'twitter';
}

export const personalInfo = {
  name: 'Letlhogonolo Theodore Obonye',
  shortName: 'Theodore Obonye',
  firstName: 'Theodore',
  lastName: 'Obonye',
  handle: 'thatguycodes',
  jobTitle: 'Software Engineer & Cloud Architect',
  tagline: 'Software Engineer & Cloud Architect',
  bio: 'Software engineer specializing in distributed systems, cloud architecture, and modern reactive frontends. Builds resilient, high-performance applications combining clean architecture with scalable cloud infrastructure.',
  intro:
    'Software engineer specializing in distributed systems, cloud architecture, and modern reactive frontends. Builds resilient, high-performance applications that combine clean architecture with scalable cloud infrastructure.',
  aboutTagline:
    'Architecting scalable distributed services and reactive web platforms that are fast, resilient, and intuitive to use.',
  location: 'Cape Town, South Africa',
  country: 'South Africa / Botswana',
  coordinates: '-33.9249° S, 18.4241° E',
  education: 'BSc (Hons) Computer Science',
  socials: [
    { name: 'GitHub', url: 'https://github.com/thatguycodes', icon: 'github' },
    {
      name: 'LinkedIn',
      url: 'https://www.linkedin.com/in/letlhogonolo-theodore-obonye-23727b171/',
      icon: 'linkedin',
    },
    { name: 'Twitter / X', url: 'https://twitter.com/thatguycodes', icon: 'twitter' },
  ] satisfies SocialLink[],
};

export const servicesList: ServiceItem[] = [
  {
    name: 'Distributed Systems & Microservices',
    description: 'Event-driven messaging, consensus topologies, and idempotent service boundaries.',
  },
  {
    name: 'AWS Cloud & Scalable Infrastructure',
    description: 'Multi-region high availability, zero-downtime deployments, and infrastructure-as-code.',
  },
  {
    name: 'React, Next.js & TypeScript Frontends',
    description: 'Accessible design systems, static edge architectures, and type-safe UI engineering.',
  },
  {
    name: 'Docker, Kubernetes & CI/CD Pipelines',
    description: 'Hermetic build pipelines, ephemeral previews, and automated quality gates.',
  },
  {
    name: 'Database Architecture, Redis & Caching',
    description: 'Read/write replica scaling, query tuning, and distributed cache invalidation.',
  },
];

export const engineeringPrinciples: EngineeringPrinciple[] = [
  {
    id: 'boundaries',
    title: 'Explicit System Boundaries & Contracts',
    summary: 'Schema-first interfaces keep services independently deployable.',
    details:
      'Every service boundary is enforced with strict TypeScript or OpenAPI contracts, explicit timeouts, and bounded retries so localized failures cannot cascade across upstream callers.',
  },
  {
    id: 'testing',
    title: 'Deterministic Testing Over Fragile Mocks',
    summary: 'Fast contract and property suites catch regressions before staging.',
    details:
      'Critical domain invariants are exercised against realistic state transitions and idempotency checks, keeping production deployments routine rather than high-ceremony events.',
  },
  {
    id: 'observability',
    title: 'Telemetry & Latency Budgets by Default',
    summary: 'Measure p95/p99 tail latency and structured traces from day one.',
    details:
      'Structured correlation IDs, redaction-safe audit logs, and tail-latency SLIs make diagnosing distributed bottlenecks straightforward under production load.',
  },
  {
    id: 'accessibility',
    title: 'Accessible, Progressive Web Primitives',
    summary: 'Semantic HTML, WCAG AA contrast, and native platform capabilities first.',
    details:
      'User interfaces pair crisp visual craft with keyboard-first navigation, reduced-motion respect, and semantic landmarks so every experience stays fast and inclusive across devices.',
  },
];
