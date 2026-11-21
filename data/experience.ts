export interface ExperienceItem {
  role: string;
  company: string;
  period: string;
  location: string;
  description: string;
  highlights: string[];
  tags: string[];
  isPlaceholder?: boolean;
}

export const experienceItems: ExperienceItem[] = [
  {
    role: 'Staff Software Engineer / Architect',
    company: '[Enterprise Cloud / Technology Platform]',
    period: '2023 — Present',
    location: 'Cape Town / Remote',
    description:
      'Leading the architectural direction of high-throughput distributed services, event messaging, and cloud infrastructure reliability.',
    highlights: [
      'Architected decoupled microservices with sub-10ms p99 latency targets across multi-region deployments.',
      'Engineered automated container deployment pipelines with ephemeral preview environments and hermetic builds.',
      'Established engineering RFC review boards and technical ladders to scale team velocity.',
    ],
    tags: ['Distributed Systems', 'Cloud Architecture', 'Next.js', 'Docker', 'AWS'],
    isPlaceholder: true,
  },
  {
    role: 'Senior Systems Engineer',
    company: '[FinTech / Scale-Up Infrastructure]',
    period: '2020 — 2023',
    location: 'South Africa',
    description:
      'Engineered transactional financial APIs, distributed caching layers, and high-availability database replication topologies.',
    highlights: [
      'Designed asynchronous event-driven queues handling millions of daily transactional records.',
      'Implemented resilient offline-first client synchronization with Service Workers and idempotent API endpoints.',
      'Optimized query performance and connection pooling to reduce database compute overhead by 40%.',
    ],
    tags: ['Node.js', 'TypeScript', 'PostgreSQL', 'Redis', 'Kafka'],
    isPlaceholder: true,
  },
  {
    role: 'Software Engineer',
    company: '[Digital Products & Web Agency]',
    period: '2018 — 2020',
    location: 'Botswana / South Africa',
    description:
      'Full-stack development of reactive web platforms, single-page client architectures, and automated testing suites.',
    highlights: [
      'Engineered responsive single-page web applications with modular component architecture and strict typing.',
      'Configured automated CI/CD deployment pipelines using GitLab CI and Docker containers.',
      'Enforced Test-Driven Development (TDD) practices across frontend and backend modules.',
    ],
    tags: ['React', 'JavaScript', 'REST APIs', 'Service Workers', 'GitLab CI'],
    isPlaceholder: true,
  },
  {
    role: 'Systems & Network Administrator',
    company: '[Telecommunications & Research Hub]',
    period: '2015 — 2018',
    location: 'Botswana',
    description:
      'Core IP routing backbones, nationwide network provisioning, and automated testing routines for computational prototypes.',
    highlights: [
      'Administered high-capacity network gateways, firewall policies, and QoS traffic bandwidth accounting.',
      'Monitored and maintained tier-1 IP transmission backbones with high-availability failover routing.',
      'Designed data aggregation pipelines and automated benchmarks ensuring scientific data fidelity.',
    ],
    tags: ['IP Routing', 'Linux Systems', 'Network Security', 'Automated Testing'],
    isPlaceholder: true,
  },
];
