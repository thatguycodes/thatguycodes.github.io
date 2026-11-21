# thatguycodes.github.io

Modern developer portfolio and engineering showcase for **Letlhogonolo Theodore Obonye** (Software Engineer & Cloud Architect).

Built with **[Next.js 15](https://nextjs.org/)** (App Router, Static Export), structured around an enterprise modular architecture modeled on [next-enterprise](https://github.com/Blazity/next-enterprise), styled with **[Sahara UI (`sahara-ui`)](https://github.com/thatguycodes/sahara-ui)** and **Tailwind CSS v4**, and featuring an interactive **Three.js** 3D WebGL centerpiece. Deployed automatically to **GitHub Pages** via GitHub Actions.

---

## Folder Architecture

```text
├── app/                   # Next.js App Router routes, layouts, metadata & static pages ONLY
│   ├── layout.tsx         # Root layout, FOUC-free OS-aware theme script, skip link, Navbar, Footer
│   ├── page.tsx           # Home landing view with scrollspy SectionNav & curated previews
│   ├── about/page.tsx     # Full engineering background & complete career timeline
│   ├── projects/          # Dedicated filterable Projects showcase + /projects/[slug] case studies
│   ├── articles/          # Dedicated searchable Articles hub + /articles/[slug] reader
│   └── not-found.tsx      # Recovery 404 route
├── components/            # Reusable UI primitives, item cards & global chrome (folder-per-component)
│   ├── ui/                # Sahara UI (sahara-ui/web) primitive re-exports
│   ├── Navbar/            # Sticky glassmorphic global navigation & mobile menu
│   ├── SectionNav/        # Sticky in-page scrollspy navigation on Home
│   ├── CommandPalette/    # Global Cmd+K / Ctrl+K quick jump dialog
│   ├── CrosshairFrame/    # Blueprint grid wrapper with (+) corner crosshair markers
│   ├── ThemeToggle/       # Two-state OS-aware Sahara Solstice / Nocturne switcher
│   ├── Breadcrumbs/       # Accessible hierarchical navigation trail
│   ├── FilterBar/         # Category filter pills + live search input + ARIA status announcements
│   ├── ProjectCard/       # Reusable project showcase card (featured bento & standard variants)
│   ├── ArticleCard/       # Reusable article card (feed & grid variants)
│   ├── SectionHeader/     # Standardized section eyebrow badge, heading, subtitle & CTA
│   ├── ThreeScene/        # Interactive 3D WebGL crystal + graceful 2D Canvas fallback
│   ├── Notch/             # Concave SVG corner transitions
│   ├── SocialIcons/       # Verified social vector icon primitives
│   └── Footer/            # Multi-column site map footer with Back-to-Top action
├── sections/              # Composed page sections (Hero, About, Experience, Previews, Collections, Contact)
├── config/                # Site-wide metadata and navigation route manifests
├── data/                  # Strongly typed content modules (profile, experience, projects, articles)
├── lib/                   # Shared classname & pathname matching utilities
├── styles/                # Sahara UI CSS import, Tailwind v4 sources, blueprint grid & native scrollspy rules
└── public/                # Static icons and image assets
```

---

## Highlights & UX Architecture

- **Intentional Dual Navigation Model**:
  - **Home Page Scrollspy (`SectionNav`)**: Sticky in-page bar tracking visible home sections (`Overview`, `About`, `Experience`, `Projects`, `Articles`, `Contact`) using CSS `scroll-target-group` with `IntersectionObserver` fallback.
  - **Global Navbar & Collections**: Top-level links navigate visitors cleanly to dedicated collection views (`/projects`, `/articles`, `/about`) and deep-dive detail pages (`/projects/[slug]`, `/articles/[slug]`).
  - **Command Palette (`Cmd+K` / `Ctrl+K`)**: Instant keyboard search across all routes, home sections, case studies, and articles via Sahara UI `Dialog`.
- **Sahara UI Design System (`sahara-ui@1.0.3`)**:
  - Full dual-theme architecture (**Sahara Solstice** light & **Sahara Nocturne** dark) synchronized with OS `prefers-color-scheme` and `<meta name="color-scheme">` without flash of unstyled content.
  - Uses `sahara-ui/web` primitives (`Accordion`, `Badge`, `Button`, `Card`, `Dialog`, `Input`, `Label`, `Separator`, `Textarea`).
- **Privacy & Accessibility First (WCAG AA)**:
  - **Email Privacy Protected**: No raw email address is exposed anywhere; visitors connect through an interactive, validated contact form with live ARIA status announcements (`role="status"`).
  - **Accessible Landmarks & Motion Sensitivity**: Semantic `<nav>`, `aria-current`, high-contrast tokens, skip-to-content link, and universal `prefers-reduced-motion` support across CSS and Three.js.
- **Static Export Performance**:
  - Pre-rendered with `output: 'export'` and `trailingSlash: true` into static HTML/CSS/JS under `out/` for zero-server GitHub Pages hosting.

---

## Tech Stack

- **Framework**: [Next.js 15](https://nextjs.org/) (App Router, Static HTML Export)
- **Design System**: [Sahara UI (`sahara-ui`)](https://github.com/thatguycodes/sahara-ui)
- **Styling**: [Tailwind CSS v4](https://tailwindcss.com/)
- **3D Graphics**: [Three.js](https://threejs.org/) (WebGL + Canvas 2D fallback)
- **Icons**: [Lucide React](https://lucide.dev/)
- **Deployment**: GitHub Pages via `.github/workflows/deploy.yml`

---

## Getting Started

```zsh
# 1. Install dependencies
npm install

# 2. Run development server (http://localhost:3000)
npm run dev

# 3. Generate production static export (out/)
npm run build
```
