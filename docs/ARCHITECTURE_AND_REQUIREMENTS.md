# Personal Portfolio — Architecture & Requirements Specification

> **Stack:** Modern Angular (Standalone · Signals · Zoneless · TypeScript Strict · Tailwind CSS v4 · SSG/Prerendered)  
> **Status:** Approved v1.1 — Preferences Finalized  
> **Last Updated:** 2026-12-12

---

## 1. Project Overview & Goals

This project is a **frontend-only personal developer portfolio** built with **Angular** following enterprise/industry-standard engineering practices. It requires no custom backend server: all portfolio content lives in strongly typed, maintainable data modules, and interactive features (contact form, theme persistence, command palette, filtering, animations) operate cleanly on the client side with optional serverless form endpoints.

### Core Objectives
1. **Engineering Craftsmanship:** Demonstrate clean, scalable, modern Angular architecture (Standalone, Signals, Zoneless, OnPush, strict TypeScript).
2. **Modern Interactive UI/UX:** Deliver a memorable, tactile, accessible user experience with intentional typography, design tokens, micro-interactions, and smooth view transitions—free of generic template aesthetics.
3. **Production Performance & SEO:** Achieve **95+ Lighthouse scores** across Performance, Accessibility, Best Practices, and SEO using prerendering (SSG), lazy loading, `@defer`, and optimized assets.
4. **Effortless Content Maintenance:** Decouple portfolio data (projects, skills, experience, bio) from UI components so updates require editing only typed data files.

---

## 2. Requirements Specification

### 2.1 Functional Requirements

| Module / Section | Requirements & Interactive Capabilities | Priority |
| --- | --- | --- |
| **Navigation & Shell** | Sticky/floating glassmorphic header, active section indicator, responsive mobile drawer, Light/Dark theme switcher (persisted in `localStorage` + respects OS `prefers-color-scheme`), and quick-jump **Command Palette** (`Cmd/Ctrl + K`). | P0 (Must-have) |
| **Hero Section** | Clear personal value proposition, role headline, availability badge (e.g., *Open to Opportunities*), primary CTAs (*View Projects*, *Download Resume*, *Contact Me*), and subtle interactive visual/motion focal point. | P0 (Must-have) |
| **About & Highlights** | Concise bio/story, engineering philosophy, key metrics/highlights, and downloadable PDF resume. | P0 (Must-have) |
| **Skills & Tech Stack** | Categorized tech stack (Frontend, Backend/Tools, Architecture, UI/UX) with interactive category filter tabs and contextual tags (e.g., primary stack vs. familiar). | P0 (Must-have) |
| **Projects Showcase** | Filterable project grid (by category or tech tag), rich project cards with preview media, stack pills, Live Demo & GitHub links, and hover micro-interactions. | P0 (Must-have) |
| **Project Case Study Detail** | Dedicated route (`/projects/:slug`) presenting Problem Statement, Solution & Architecture, Key Technical Challenges, Screenshots/Interactive Preview, and Measurable Impact. | P0 (Must-have) |
| **Experience & Education** | Clean chronological timeline with expandable role highlights, technologies used, and duration. | P0 (Must-have) |
| **Contact Section** | Reactive validated contact form (Name, Email, Message, honeypot anti-spam) wired to a frontend-safe service (Web3Forms / Formspree / EmailJS) with instant feedback states, plus one-click **Copy Email** button and social links. | P0 (Must-have) |
| **SEO & Social Sharing** | Dynamic route `<title>`, meta descriptions, OpenGraph & Twitter Card tags, canonical URLs, `sitemap.xml`, `robots.txt`, and `Person` JSON-LD structured data. | P1 (Should-have) |
| **404 Not Found** | Branded, friendly 404 fallback page with quick navigation back to Home or Projects. | P1 (Should-have) |
| **Optional Enhancements** | Blog/Articles section (Markdown-driven), Testimonials carousel, Print-friendly Resume view, or Interactive Terminal/Playground widget. | P2 (Nice-to-have) |

---

### 2.2 Non-Functional Requirements (Industry Standards)

#### Performance & Core Web Vitals
- **LCP (Largest Contentful Paint):** `< 2.0s`
- **CLS (Cumulative Layout Shift):** `< 0.05`
- **INP (Interaction to Next Paint):** `< 100ms`
- **Bundle Budget:** Initial JS bundle `< 250 KB` gzipped (enforced via `angular.json` budgets).
- **Optimizations:**
  - Angular **Prerendering (SSG)** for static HTML generation at build time.
  - Route-level lazy loading (`loadComponent` / `loadChildren`).
  - `@defer (on viewport)` for heavy below-the-fold sections and visual widgets.
  - `NgOptimizedImage` (`ngSrc`) with explicit `width`/`height`, WebP/AVIF formats, and `priority` on the LCP hero image.
  - Self-hosted or preconnected variable fonts with `font-display: swap`.

#### Accessibility (WCAG 2.1 Level AA)
- Semantic HTML5 landmarks (`<header>`, `<nav>`, `<main>`, `<section>`, `<article>`, `<footer>`) and a "Skip to main content" link.
- Full keyboard navigability (`Tab`, `Enter`, `Escape` for modals/drawers/command palette) with visible, high-contrast `:focus-visible` rings.
- Minimum `4.5:1` contrast ratio for normal text and `3:1` for large text/UI components in both Light and Dark themes.
- Strict adherence to `@media (prefers-reduced-motion: reduce)`—disable or simplify non-essential animations automatically.

#### Responsive Design
- Mobile-first fluid layout tested across standard breakpoints:
  - Mobile: `360px – 639px`
  - Tablet: `640px – 1023px`
  - Desktop: `1024px – 1439px`
  - Large / Ultrawide: `1440px+` (with max-width container constraints for optimal readability)

#### Security (Frontend-Only Best Practices)
- Rely on Angular's built-in DOM sanitization; avoid `bypassSecurityTrust*` unless strictly vetted.
- External links always include `target="_blank" rel="noopener noreferrer"`.
- Zero sensitive API keys committed to the repository; public form keys (if any) managed via environment files.
- Recommended HTTP security headers (`Content-Security-Policy`, `X-Content-Type-Options`, `Referrer-Policy`) configured in the hosting platform (`vercel.json`, `netlify.toml`, or `_headers`).

#### Code Quality & Engineering Standards
- TypeScript strict mode (`strict: true`, `noImplicitOverride: true`, `noPropertyAccessFromIndexSignature: true`, `strictTemplates: true`).
- Automated formatting & linting: **ESLint (`angular-eslint`)** + **Prettier**.
- Git hygiene: **Conventional Commits** (`feat:`, `fix:`, `docs:`, `style:`, `refactor:`, `test:`, `chore:`) enforced via Husky + `lint-staged` + `commitlint`.
- Automated testing: Unit tests (**Vitest** / zoneless Angular `TestBed`) + E2E & Accessibility checks (**Playwright** + `@axe-core/playwright`).

---

### 2.3 Finalized Personalization & Project Decisions

| Setting | Finalized Choice | Notes |
| --- | --- | --- |
| **Display Name & Role** | **Sk Estiaque** — *Full-Stack Developer (Angular + Backend)* | Editable anytime in `src/app/data/profile.data.ts` |
| **Visual Aesthetic** | **Modern Minimal Editorial + Bento Grid** | Dark-first default with seamless Light mode toggle & OS preference detection |
| **Accent & Color System** | Semantic Design Tokens (`_tokens.css`) | Deep obsidian/charcoal surfaces, crisp editorial typography, restrained high-contrast accent |
| **Content Strategy** | Realistic Starter Data in `src/app/data/` | Strongly-typed profile, projects, skills & experience files ready for one-place editing |
| **Contact Form Provider** | **Web3Forms** (free serverless frontend endpoint) + one-click Copy Email fallback | Access key configured via `src/environments/` (no backend required) |
| **Hosting & CI/CD Target** | **Vercel** (static/prerendered SPA + security headers in `vercel.json`) | Automated lint, test & build checks via GitHub Actions |
| **Target Audience** | Recruiters, Engineering Managers & Freelance Clients | Emphasis on engineering craftsmanship, system design case studies & conversion clarity |

#### Quick Content Editing Checklist (For Later Personalization)
- [ ] Replace bio, headline & social links in `src/app/data/profile.data.ts`
- [ ] Replace starter projects & screenshots in `src/app/data/projects.data.ts` & `public/images/projects/`
- [ ] Update experience & education timeline in `src/app/data/experience.data.ts`
- [ ] Add your PDF resume at `public/resume/resume.pdf`
- [ ] Set your Web3Forms public access key in `src/environments/environment.ts`

---

## 3. System & Code Architecture

### 3.1 Architectural Style
The application follows a **Feature-First, Layered Modular Architecture** tailored for modern Standalone Angular:

- **Clear Separation of Concerns:** Infrastructure (`core`), static typed content (`data`), reusable UI primitives (`shared`), page shells (`layout`), and lazy-loaded business features (`features`).
- **Smart vs. Dumb (Container vs. Presentational) Components:**
  - **Smart (Container) Components** (`features/*`): Connect to services/data, hold route/filter signals, and coordinate user actions.
  - **Dumb (Presentational) Components** (`shared/ui/*` and child components): Pure inputs (`input()`) and outputs (`output()`), `ChangeDetectionStrategy.OnPush`, zero direct service coupling, effortlessly testable and reusable.

### 3.2 Unidirectional Dependency Rules

```mermaid
flowchart TD
    APP["app.routes / app.config"] --> LAYOUT["layout/ (Shell, Navbar, Footer)"]
    APP --> FEATURES["features/ (Home, Projects, About, Contact)"]
    LAYOUT --> SHARED["shared/ (UI Primitives, Directives, Pipes)"]
    LAYOUT --> CORE["core/ (Theme, SEO, Motion, Scroll Services)"]
    FEATURES --> SHARED
    FEATURES --> CORE
    FEATURES --> DATA["data/ (Typed Portfolio Content & Models)"]
    CORE --> MODELS["data/models/ (Interfaces & Types)"]
    SHARED --> MODELS
```

**Strict Boundary Rules (Enforceable via ESLint):**
1. `features/*` **MUST NOT** import directly from another feature (`features/projects` cannot import from `features/contact`). Shared pieces belong in `shared/` or `data/`.
2. `shared/` **MUST NOT** import from `features/` or `layout/`.
3. `data/` **MUST NOT** import from Angular UI components (`features/`, `layout/`, `shared/`).
4. `core/` holds singleton app-wide services (`providedIn: 'root'`) and must remain UI-agnostic.

---

### 3.3 Directory Structure

```text
MyOwnPortfolio/
├── docs/
│   └── ARCHITECTURE_AND_REQUIREMENTS.md   # This specification document
├── public/                                # Static assets copied verbatim
│   ├── favicon.ico
│   ├── og-image.png                       # Social preview image (1200x630)
│   ├── robots.txt
│   ├── sitemap.xml
│   ├── resume/
│   │   └── resume.pdf
│   └── images/
│       └── projects/                      # Optimized WebP/AVIF project media
├── src/
│   ├── index.html
│   ├── main.ts                            # bootstrapApplication + appConfig
│   ├── styles/                            # Global styling & Design System tokens
│   │   ├── styles.css                     # Entry point (Tailwind v4 / layers)
│   │   ├── _tokens.css                    # Semantic CSS variables (Light/Dark, Typography, Spacing, Motion)
│   │   ├── _animations.css                # Keyframes & prefers-reduced-motion utilities
│   │   └── _typography.css                # Font faces & fluid clamp() type scale
│   └── app/
│       ├── app.component.ts               # Root shell host
│       ├── app.config.ts                  # Router, Zoneless, ViewTransitions, HttpClient(withFetch)
│       ├── app.routes.ts                  # Lazy-loaded routes + title/meta data
│       │
│       ├── core/                          # App-wide singletons & utilities
│       │   ├── config/
│       │   │   └── site.config.ts         # Site metadata, social URLs, feature flags
│       │   └── services/
│       │       ├── theme.service.ts       # Signal-based light/dark theme manager
│       │       ├── seo.service.ts         # Dynamic Title, Meta, OG & JSON-LD manager
│       │       ├── motion.service.ts      # prefers-reduced-motion reactive signal
│       │       ├── contact-api.service.ts # Client-side serverless form submission
│       │       └── command-palette.service.ts # Cmd/Ctrl+K modal state & action registry
│       │
│       ├── data/                          # Strongly-typed portfolio content (CMS-free)
│       │   ├── models/
│       │   │   ├── profile.model.ts
│       │   │   ├── project.model.ts
│       │   │   ├── skill.model.ts
│       │   │   └── experience.model.ts
│       │   ├── profile.data.ts
│       │   ├── projects.data.ts
│       │   ├── skills.data.ts
│       │   └── experience.data.ts
│       │
│       ├── layout/                        # Persistent application chrome
│       │   ├── main-layout/
│       │   │   └── main-layout.component.ts
│       │   ├── navbar/
│       │   │   └── navbar.component.ts
│       │   ├── footer/
│       │   │   └── footer.component.ts
│       │   └── command-palette/
│       │       └── command-palette.component.ts
│       │
│       ├── shared/                        # Reusable, domain-agnostic building blocks
│       │   ├── ui/                        # Design system primitives (Dumb components)
│       │   │   ├── button/
│       │   │   ├── badge/
│       │   │   ├── card/
│       │   │   ├── section-header/
│       │   │   └── theme-toggle/
│       │   ├── directives/
│       │   │   ├── reveal-on-scroll.directive.ts  # IntersectionObserver entrance animation
│       │   │   ├── magnetic-hover.directive.ts    # Subtle interactive pointer pull
│       │   │   └── copy-to-clipboard.directive.ts
│       │   └── utils/
│       │       └── focus-trap.util.ts
│       │
│       └── features/                      # Lazy-loaded route domains
│           ├── home/
│           │   ├── home.page.ts           # Smart page orchestrator
│           │   └── components/
│           │       ├── hero-section/
│           │       ├── featured-projects/
│           │       ├── skills-showcase/
│           │       ├── experience-timeline/
│           │       └── contact-cta/
│           ├── projects/
│           │   ├── projects.page.ts       # Filterable archive with URL query param sync
│           │   └── components/
│           │       ├── project-card/
│           │       └── project-filter-bar/
│           ├── project-detail/
│           │   └── project-detail.page.ts # Case study view (/projects/:slug)
│           ├── about/
│           │   └── about.page.ts          # Deep-dive bio, values, timeline
│           ├── contact/
│           │   └── contact.page.ts        # Validated Reactive Form + quick links
│           └── not-found/
│               └── not-found.page.ts
│
├── e2e/                                   # Playwright E2E + Axe a11y specs
├── .github/workflows/ci.yml               # Lint, Typecheck, Unit Test, Build, Lighthouse
├── angular.json                           # Build budgets, prerender config, schematics defaults
├── eslint.config.js                       # Flat ESLint config + angular-eslint + boundary rules
├── prettier.config.js
├── tsconfig.json                          # Strict TypeScript settings
└── package.json
```

---

### 3.4 Modern Angular Engineering Conventions (Angular v22+)

| Area | Standard Enforced in This Repo |
| --- | --- |
| **Components** | 100% Standalone (`standalone: true` is implicit default in v20+) & `OnPush` (`ChangeDetectionStrategy.OnPush` is implicit default in v22+). Uses 2025 suffixless file naming (`home.ts`, `badge.ts`, `theme.ts`). |
| **Change Detection** | **Zoneless by default** in Angular v22 — `zone.js` is completely absent for smaller bundle and deterministic updates. |
| **Services & DI** | Prefer `@Service()` decorator (Angular v22+) + functional `inject()` everywhere instead of constructor parameter injection. |
| **Reactivity & State** | **Signals-first**: `signal()`, `computed()`, `linkedSignal()`, `input()`, `input.required()`, `output()`, `model()`. Use `effect()` strictly for side effects (DOM/theme sync, `localStorage`), never for deriving state. |
| **Template Syntax** | Built-in control flow (`@if`, `@for (...; track item.id)`, `@switch`, `@defer`) exclusively—no legacy `*ngIf` / `*ngFor` / `ngClass` / `ngStyle` / `CommonModule`. |
| **Routing** | Lazy-loaded routes with `withViewTransitions()`, `withComponentInputBinding()`, and `withInMemoryScrolling({ scrollPositionRestoration: 'enabled', anchorScrolling: 'enabled' })`. |
| **Forms** | **Signal Forms (`@angular/forms/signals`)** (stable in Angular v22+) with schema-based validation and accessible `aria-describedby` error linking. |
| **Images** | `NgOptimizedImage` (`ngSrc`) with explicit aspect ratios to guarantee zero CLS. |
| **Deployment Mode** | Pure frontend static SPA (`dist/portfolio/browser`) deployed on Vercel with `vercel.json` SPA rewrites & security headers (upgradeable to static SSG prerendering via `ng add @angular/ssr` anytime). |

---

### 3.5 Design System, Styling & Motion Architecture

1. **Styling Strategy:** **Tailwind CSS v4 + Semantic CSS Custom Properties (`_tokens.css`)**.
   - Avoid hardcoding raw hex values inside components.
   - Define semantic tokens (`--surface-base`, `--surface-elevated`, `--text-primary`, `--text-secondary`, `--border-subtle`, `--accent-primary`) that automatically switch under `[data-theme="dark"]` / `[data-theme="light"]`.
2. **Typography Scale:**
   - Fluid responsive scale via CSS `clamp()` with intentional pairing (e.g., geometric display font for headings + crisp humanist sans for body + monospace for code/metadata/badges).
3. **Motion & Micro-Interaction Rules:**
   - Animate **only GPU-composited properties** (`transform`, `opacity`, `clip-path`). Never animate layout-triggering properties (`width`, `height`, `top`, `left`).
   - Standardized timing tokens:
     - Micro-feedback (hover, press): `120ms – 160ms`
     - UI transitions (toggles, menus, filters): `220ms – 280ms`
     - Section reveals & route transitions: `350ms – 500ms` with smooth deceleration (`cubic-bezier(0.16, 1, 0.3, 1)`).
   - Native browser **View Transitions API** via Angular Router (`withViewTransitions()`) for fluid page/card morphing.
   - All scroll-reveal directives (`RevealOnScrollDirective`) use a lightweight `IntersectionObserver` and immediately render statically when `prefers-reduced-motion: reduce` is active.

---

### 3.6 Routing Map

| Path | Component (Lazy-Loaded) | Prerendered | Description |
| --- | --- | --- | --- |
| `/` | `HomePage` | Yes | Landing page (Hero, Featured Projects, Skills, Experience, CTA) |
| `/projects` | `ProjectsPage` | Yes | Full filterable portfolio archive |
| `/projects/:slug` | `ProjectDetailPage` | Yes (all slugs) | In-depth project case study |
| `/about` | `AboutPage` | Yes | Extended biography, engineering values, full experience |
| `/contact` | `ContactPage` | Yes | Validated contact form & direct links |
| `**` | `NotFoundPage` | Yes | Custom 404 page |

---

### 3.7 Testing, Quality Gates & CI/CD

| Gate | Tooling | Purpose |
| --- | --- | --- |
| **Linting & Boundaries** | ESLint (`angular-eslint`) + Prettier | Enforces standalone/OnPush/accessibility template rules and folder boundary isolation. |
| **Type Safety** | `ng build` / `tsc --noEmit` | Verifies strict TypeScript & Angular template type checking. |
| **Unit Testing** | Vitest + Angular Zoneless TestBed | Tests services (`ThemeService`, `SeoService`), filters, directives, and form validation logic. |
| **E2E & Accessibility** | Playwright + `@axe-core/playwright` | Verifies core user journeys (navigation, project filtering, theme toggle, contact form, 404) and zero critical WCAG violations. |
| **Deployment** | GitHub Actions → Vercel / Netlify / Cloudflare Pages | Automated CI on every PR + instant preview deployments and static CDN hosting. |

---

## 4. Recommended High-Star GitHub Agent Skills

To accelerate building a truly modern, interactive, non-generic Angular portfolio, the following popular GitHub AI agent skill repositories (`SKILL.md` ecosystem) pair directly with this architecture:

### A. Modern UI/UX & Anti-"AI Slop" Design Skills
1. **`anthropics/skills` (`frontend-design`)** — *~180k+ stars*
   - **Why:** The gold standard for pushing AI coding agents away from generic layouts into bold typography, cohesive palettes, and intentional visual craft.
   - **Install:** `npx skills add anthropics/skills --skill frontend-design`
2. **`nextlevelbuilder/ui-ux-pro-max-skill`** — *~155k+ stars*
   - **Why:** Massive searchable UI/UX design intelligence system covering 50+ styles (Bento Grid, Minimalism, Glassmorphism, Swiss, Editorial), curated font pairings, accessible color palettes, UX guidelines, and explicit **Angular** support.
   - **Install:** `npm install -g ui-ux-pro-max-cli && uipro init`
3. **`pbakaus/impeccable`** — *~120k+ stars*
   - **Why:** Built by Paul Bakaus; gives agents sharp design vocabulary and specialized critique/polish commands (`audit`, `polish`, `animate`, `colorize`, `delight`, `simplify`) to elevate a portfolio from "good" to studio-grade.
   - **Install:** `npx skills add pbakaus/impeccable`

### B. Interactive Animations, Micro-Interactions & Web Polish
4. **`emilkowalski/skills`** — *Famous motion & UI engineering skill by Emil Kowalski (creator of Sonner & Vaul)*
   - **Why:** Focuses on tactile micro-interactions, physically grounded easing curves, spring feel, and refined interactive polish—ideal for portfolio hover states, modals, and command palettes.
   - **Install:** `npx skills add emilkowalski/skills`
5. **`vercel-labs/agent-skills` (`web-design-guidelines`)** — *Tens of thousands of stars*
   - **Why:** Audits your built pages against 100+ real-world web interface, typography, focus, keyboard, and accessibility guidelines.
   - **Install:** `npx skills add vercel-labs/agent-skills --skill web-design-guidelines`
6. **`jakubkrehel/skills`** — *Popular community UI/Motion craft collection*
   - **Why:** Includes `better-interface`, `better-motion`, and `better-ui` skills with concrete timing, spacing, and visual hierarchy refinements.
   - **Install:** `npx skills add jakubkrehel/skills`

### C. Angular Industry-Standard Code & Portfolio Conversion
7. **`angular/skills` (Official Angular Team Repository)**
   - **Why:** Maintained directly by the Angular team (`angular-developer`, `angular-new-app`, etc.)—ensures every generated component uses modern Angular (Signals, Standalone, `@if`/`@for`, `inject()`, Zoneless) instead of outdated patterns.
   - **Install:** `npx skills add https://github.com/angular/skills`
8. **`coreyhaines31/marketingskills`** — *~63k+ stars*
   - **Why:** Helps specifically with **portfolio storytelling & conversion**—writing sharp Hero headlines, clear value propositions, compelling project case study copy, and technical SEO audits so recruiters/clients immediately understand your value.
   - **Install:** `npx skills add coreyhaines31/marketingskills`

---

## 5. Implementation Roadmap (Phased Delivery)

1. **Phase 1 — Foundation & Tooling:** Initialize latest Angular CLI workspace (Zoneless + Standalone + Tailwind CSS v4 + Prerender/SSG), configure ESLint/Prettier/Husky, and set up Design Tokens (`_tokens.css`).
2. **Phase 2 — Core, Data & Layout Shell:** Create domain models (`data/models/`), populate portfolio data, build `ThemeService`, `SeoService`, `Navbar`, `Footer`, and `CommandPalette`.
3. **Phase 3 — Core Portfolio Features:** Build `HomePage` sections (Hero, Featured Projects, Skills, Experience, CTA), `ProjectsPage` (with signal-based filtering), `ProjectDetailPage`, `AboutPage`, and `ContactPage`.
4. **Phase 4 — Interactive Polish & Motion:** Add `RevealOnScrollDirective`, subtle interactive hover effects, Angular View Transitions, and `prefers-reduced-motion` safeguards.
5. **Phase 5 — Verification & Deployment:** Run unit tests, Playwright E2E + Axe accessibility audit, Lighthouse optimization (95+ target), and set up GitHub Actions CI + static hosting.
