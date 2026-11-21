export interface ArticleSection {
  id: string;
  heading: string;
  paragraphs: string[];
  keyTakeaway?: string;
}

export interface ArticleItem {
  title: string;
  slug: string;
  category: string;
  featured?: boolean;
  excerpt: string;
  publishedAt: string;
  readTime: string;
  tags: string[];
  accentColor: string;
  sections: ArticleSection[];
  liveUrl?: string;
  isPlaceholder?: boolean;
}

export const articles: ArticleItem[] = [
  {
    title: 'Designing Resilient Event-Driven Microservices on AWS',
    slug: 'resilient-event-driven-microservices-aws',
    category: 'Distributed Systems',
    featured: true,
    excerpt:
      'Architectural patterns for achieving sub-10ms p99 latency using decoupled SQS/Kafka event queues, idempotent consumers, and distributed Redis caching layers.',
    publishedAt: 'Nov 2026',
    readTime: '7 min read',
    tags: ['AWS', 'Kafka', 'Distributed Systems', 'Redis', 'TypeScript'],
    accentColor: '#176cfe',
    sections: [
      {
        id: 'why-decouple',
        heading: 'Decoupling Synchronous Request Paths',
        paragraphs: [
          'Synchronous request chains multiply tail latency and couple the availability of every caller to its slowest downstream dependency. Moving side effects off the critical HTTP path immediately cuts user-facing p99 variance.',
          'Rather than executing invoicing, webhook fan-out, and search indexing inline, the ingress API persists the authoritative command, commits an outbox record atomically, and returns an acknowledgment within a strict latency budget.',
        ],
        keyTakeaway:
          'Never let secondary side effects dictate the availability SLA of your primary write path.',
      },
      {
        id: 'idempotent-consumers',
        heading: 'Idempotency Keys and Consumer Safety',
        paragraphs: [
          'At-least-once delivery is the realistic baseline across SQS and Kafka deployments. Every consumer must assume duplicate deliveries, out-of-order arrival, and worker restarts mid-batch.',
          'Combining deterministic idempotency keys in PostgreSQL or Redis with narrow state-transition guards turns duplicate messages into safe no-ops rather than double charges or corrupted aggregates.',
        ],
      },
      {
        id: 'backpressure-dlq',
        heading: 'Backpressure & Dead-Letter Recovery',
        paragraphs: [
          'Unbounded retries amplify outages across healthy shards. Bounded exponential backoff paired with jittered retry queues and inspectable dead-letter queues protects downstream databases during recovery windows.',
        ],
      },
    ],
    isPlaceholder: true,
  },
  {
    title: 'Baking Dynamic Headless Content into Static Edge Deployments',
    slug: 'dynamic-headless-content-static-edge-deployments',
    category: 'Cloud Architecture',
    featured: true,
    excerpt:
      'Building a zero-maintenance, zero-cost personal platform by pairing Directus Headless CMS and Supabase PostgreSQL with automated GitHub Pages static builds.',
    publishedAt: 'Oct 2026',
    readTime: '5 min read',
    tags: ['Next.js', 'Directus', 'Supabase', 'Cloudflare', 'CI/CD'],
    accentColor: '#ff8400',
    sections: [
      {
        id: 'static-first',
        heading: 'Static Edge First, Dynamic on Build',
        paragraphs: [
          'Most engineering portfolios, documentation portals, and technical publications change only when authors publish new work. Pre-rendering every route to static HTML eliminates cold starts and database bottlenecks at request time.',
          'Next.js App Router generates clean route trees and static params (`generateStaticParams`) so every collection and article page ships directly from CDN edge POPs with minimal TTFB.',
        ],
        keyTakeaway:
          'Publish-time webhooks trigger automated rebuilds, preserving CMS ergonomics with static edge reliability.',
      },
      {
        id: 'structured-schemas',
        heading: 'Designing Clean Content Contracts',
        paragraphs: [
          'Separating typed data models from presentational React sections allows effortless migration between local TypeScript modules today and headless Directus APIs tomorrow without rewriting route components.',
        ],
      },
    ],
    isPlaceholder: true,
  },
  {
    title: 'WebGL Performance: 60 FPS Particle Systems in Three.js and React',
    slug: 'webgl-performance-threejs-react-particles',
    category: 'Creative Tech',
    featured: true,
    excerpt:
      'Practical techniques for offloading compute to custom GLSL shaders, instanced meshes, and respecting prefers-reduced-motion for accessible 3D interfaces.',
    publishedAt: 'Sep 2026',
    readTime: '8 min read',
    tags: ['Three.js', 'WebGL', 'GLSL', 'React 19', 'Accessibility'],
    accentColor: '#00b4d8',
    sections: [
      {
        id: 'render-budget',
        heading: 'Respecting the 16ms Frame Budget',
        paragraphs: [
          'Integrating Three.js inside React works best when imperative animation loops remain outside React reconciliation. Updating React state inside requestAnimationFrame triggers costly VDOM diffs.',
          'Instead, mount a dedicated canvas ref container once, bind mouse damping inside mutable closures, and dispose all geometries, materials, and listeners cleanly on unmount.',
        ],
      },
      {
        id: 'graceful-fallback',
        heading: 'Reduced Motion & 2D Canvas Fallbacks',
        paragraphs: [
          'Hardware contexts can be unavailable in headless browsers, restricted sandboxes, or older GPUs. Detecting WebGL support upfront and falling back to a lightweight 2D Canvas projection ensures visual continuity.',
          'Honoring prefers-reduced-motion pauses continuous orbital loops while keeping the geometric composition crisp and readable.',
        ],
        keyTakeaway:
          'Keep React state out of the 60Hz animation loop and always pair WebGL visuals with reduced-motion guards.',
      },
    ],
    isPlaceholder: true,
  },
  {
    title: 'Building Sahara UI: An Accessible Dual-Theme Design System',
    slug: 'building-sahara-ui-dual-theme-design-system',
    category: 'Design Engineering',
    featured: false,
    excerpt:
      'How Sahara Nocturne and Solstice token architectures enforce WCAG AA contrast ratios, inverted rounded corner geometry, and fluid typography across themes.',
    publishedAt: 'Aug 2026',
    readTime: '6 min read',
    tags: ['Design Systems', 'Sahara UI', 'Tailwind CSS', 'WCAG', 'CSS Architecture'],
    accentColor: '#22904b',
    sections: [
      {
        id: 'semantic-tokens',
        heading: 'Semantic Tokens Over Raw Color Literals',
        paragraphs: [
          'Binding components directly to semantic variables like `--background`, `--foreground`, `--text-secondary`, and `--accent-primary` guarantees seamless parity between Sahara Solstice (light) and Sahara Nocturne (dark).',
          'Contrast failures happen when components reference raw brightness names instead of semantic roles. Testing secondary labels on muted surfaces ensures readability across every theme combination.',
        ],
        keyTakeaway:
          'Author components strictly against semantic surface/text tokens rather than theme-specific hex values.',
      },
      {
        id: 'accessible-primitives',
        heading: 'Accessible Focus, Composition & Slottable Buttons',
        paragraphs: [
          'Design system primitives should provide generous `focus-visible:ring-2` indicators, proper Radix `Slot`/`Slottable` polymorphic composition, and built-in reduced-motion defaults so every downstream app inherits WCAG compliance automatically.',
        ],
      },
    ],
    isPlaceholder: true,
  },
];

export function getArticleBySlug(slug: string): ArticleItem | undefined {
  return articles.find((article) => article.slug === slug);
}

export function getArticleCategories(): string[] {
  return ['All', ...Array.from(new Set(articles.map((a) => a.category)))];
}
