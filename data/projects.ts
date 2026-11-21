export interface ProjectMetric {
  label: string;
  value: string;
}

export interface ProjectItem {
  title: string;
  slug: string;
  category: string;
  year: string;
  role: string;
  featured?: boolean;
  description: string;
  overview: string;
  tags: string[];
  accentColor: string;
  metrics: ProjectMetric[];
  architectureHighlights: string[];
  challenges: string[];
  outcomes: string[];
  githubUrl?: string;
  liveUrl?: string;
  isPlaceholder?: boolean;
}

export const projects: ProjectItem[] = [
  {
    title: 'Distributed Mesh Orchestrator',
    slug: 'mesh-orchestrator',
    category: 'Distributed Systems',
    year: '2026',
    role: 'Lead Systems Architect',
    featured: true,
    description:
      'High-throughput event streaming platform featuring decentralized consensus, automatic failover routing, and sub-millisecond message delivery.',
    overview:
      'Designed a fault-tolerant event mesh capable of routing high-volume state transitions across multi-zone worker clusters without central coordinator bottlenecks.',
    tags: ['Distributed Systems', 'Node.js', 'Redis', 'Docker'],
    accentColor: '#176cfe',
    metrics: [
      { label: 'p99 Routing Latency', value: '< 8ms' },
      { label: 'Failover Recovery', value: '< 250ms' },
      { label: 'Availability SLA', value: '99.99%' },
    ],
    architectureHighlights: [
      'Partitioned event streams with deterministic consistent hashing across stateless router nodes.',
      'Redis-backed distributed lease management with fencing tokens to eliminate split-brain writes.',
      'Zero-downtime rolling upgrades verified via synthetic chaos-injection probes in Docker Swarm/K8s.',
    ],
    challenges: [
      'Preventing duplicate side effects during transient network partitions between regional clusters.',
      'Keeping backpressure propagation bounded when downstream storage consumers experience spikes.',
    ],
    outcomes: [
      'Eliminated single-point-of-failure broker bottlenecks during peak traffic bursts.',
      'Standardized idempotency envelopes across all publishing and subscribing microservices.',
    ],
    isPlaceholder: true,
  },
  {
    title: 'Cloud FinOps & Metrics Matrix',
    slug: 'cloud-finops-matrix',
    category: 'Cloud Engineering',
    year: '2025',
    role: 'Principal Cloud Engineer',
    featured: true,
    description:
      'Multi-cloud telemetry dashboard tracking infrastructure unit economics, egress traffic patterns, and autoscaling efficiency in real time.',
    overview:
      'Built an executive and engineering telemetry platform that correlates AWS workload utilization, network egress, and container bin-packing efficiency per product domain.',
    tags: ['AWS Cloud', 'TypeScript', 'Next.js', 'PostgreSQL'],
    accentColor: '#ff8400',
    metrics: [
      { label: 'Compute Savings', value: '34%' },
      { label: 'Query Response', value: '45ms' },
      { label: 'Cost Attribution', value: '100%' },
    ],
    architectureHighlights: [
      'Time-partitioned PostgreSQL aggregation tables paired with materialized billing rollups.',
      'Strongly typed Next.js App Router dashboards backed by incremental cache revalidation.',
      'Automated anomaly detectors flagging unattributed egress spikes within minutes.',
    ],
    challenges: [
      'Normalizing inconsistent billing line items across compute, managed databases, and edge CDN logs.',
      'Rendering high-density comparison tables cleanly across desktop and mobile viewports.',
    ],
    outcomes: [
      'Surfaced idle cluster capacity and oversized NAT gateway routes within the first audit cycle.',
      'Gave engineering squads self-service visibility into cost-per-request unit economics.',
    ],
    isPlaceholder: true,
  },
  {
    title: 'Interactive 3D Systems Topology',
    slug: 'topology-3d-visualizer',
    category: 'WebGL / Creative Tech',
    year: '2025',
    role: 'Frontend & Graphics Engineer',
    featured: true,
    description:
      'Interactive 3D WebGL application visualizing distributed cluster topologies, node latency heatmaps, and service dependency graphs.',
    overview:
      'Combined hardware-accelerated Three.js instancing with an automatic 2D Canvas fallback so complex service graphs remain inspectable across any device.',
    tags: ['Three.js', 'WebGL', 'TypeScript', 'GLSL'],
    accentColor: '#00b4d8',
    metrics: [
      { label: 'Frame Target', value: '60 FPS' },
      { label: 'Draw Call Budget', value: '< 15' },
      { label: 'A11y Fallback', value: '100%' },
    ],
    architectureHighlights: [
      'Instanced mesh geometry and custom GLSL shaders minimizing CPU-to-GPU buffer uploads.',
      'Automatic graceful degradation to a responsive 2D vector projection when WebGL is restricted.',
      'Full honors for prefers-reduced-motion to freeze orbital motion for motion-sensitive visitors.',
    ],
    challenges: [
      'Maintaining smooth interaction on low-power GPUs without draining mobile battery life.',
      'Providing keyboard-accessible node inspection alongside pointer-driven 3D camera damping.',
    ],
    outcomes: [
      'Delivered an engaging visual architecture lens without sacrificing accessibility or initial load speed.',
      'Reused the spatial projection core as the signature interactive centerpiece of this portfolio.',
    ],
    isPlaceholder: true,
  },
  {
    title: 'Core Microfinance Lending Engine',
    slug: 'microfinance-platform',
    category: 'FinTech Platform',
    year: '2024',
    role: 'Senior Systems Engineer',
    featured: false,
    description:
      'Offline-resilient digital loan underwriting single-page platform with reactive state handling, document verification, and automated CI/CD.',
    overview:
      'Engineered an offline-tolerant field underwriting workflow allowing loan officers to capture applicant verification data reliably over intermittent cellular links.',
    tags: ['React', 'Service Workers', 'REST APIs', 'CI/CD'],
    accentColor: '#22904b',
    metrics: [
      { label: 'Sync Reliability', value: '99.8%' },
      { label: 'Release Cadence', value: 'Daily' },
      { label: 'Test Coverage', value: '91%' },
    ],
    architectureHighlights: [
      'Idempotent REST submission queues persisted in IndexedDB via Service Worker background sync.',
      'Strict client-side schema validation synchronized with backend underwriting rule engines.',
      'Automated containerized integration suites running against ephemeral PostgreSQL fixtures in CI.',
    ],
    challenges: [
      'Reconciling offline field edits cleanly when network connectivity resumed hours later.',
      'Reducing initial application bundle weight for affordable low-RAM Android handsets.',
    ],
    outcomes: [
      'Cut application drop-off rates during rural connectivity brownouts.',
      'Reduced manual underwriting reconciliation steps through deterministic state machines.',
    ],
    isPlaceholder: true,
  },
  {
    title: 'Autonomous Workflow Pipeline',
    slug: 'workflow-pipeline',
    category: 'Platform Engineering',
    year: '2024',
    role: 'Platform Engineer',
    featured: false,
    description:
      'Deterministic workflow execution engine with containerized worker pools, priority scheduling, and real-time WebSocket progress telemetry.',
    overview:
      'Built a DAG-based execution runner orchestrating multi-stage background jobs with isolated resource quotas, dead-letter inspection, and live step streaming.',
    tags: ['Java', 'Spring Boot', 'WebSockets', 'Kubernetes'],
    accentColor: '#7928ca',
    metrics: [
      { label: 'Concurrent Workers', value: '500+' },
      { label: 'Log Latency', value: '< 100ms' },
      { label: 'Dead-Letter Recovery', value: '1-Click' },
    ],
    architectureHighlights: [
      'Priority-tiered work queues preventing long batch jobs from starving interactive user tasks.',
      'WebSocket fan-out multiplexed cleanly from Kubernetes worker pods to monitoring UIs.',
      'Checkpointed execution steps allowing failed pipelines to resume from the exact failing stage.',
    ],
    challenges: [
      'Guaranteeing at-least-once execution without corrupting downstream artifacts on worker eviction.',
      'Managing WebSocket connection fan-out cleanly during high-volume parallel pipeline runs.',
    ],
    outcomes: [
      'Eliminated full-pipeline reruns on transient external API errors through granular checkpointing.',
      'Unified disparate cron jobs onto one observable orchestration plane.',
    ],
    isPlaceholder: true,
  },
];

export function getProjectBySlug(slug: string): ProjectItem | undefined {
  return projects.find((project) => project.slug === slug);
}

export function getProjectCategories(): string[] {
  return ['All', ...Array.from(new Set(projects.map((p) => p.category)))];
}
