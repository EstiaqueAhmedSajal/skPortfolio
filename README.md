# Sk. Estiaque Ahmed Sajal — Portfolio

Personal portfolio of a Full Stack .NET Engineer working on enterprise ERP and recruitment platforms with ASP.NET Core, Angular, Oracle, and SQL Server.

[GitHub](https://github.com/EstiaqueAhmedSajal) · [LinkedIn](https://linkedin.com/in/estiaque)

## Pages

| Route             | Content                                              |
| ----------------- | ---------------------------------------------------- |
| `/`               | Introduction, featured projects, skills, experience  |
| `/projects`       | Project list with category filter                    |
| `/projects/:slug` | Project overview, contributions, engineering focus   |
| `/about`          | Bio, full experience, education, and resume download |
| `/contact`        | Email (with one-click copy), GitHub, and LinkedIn    |

Dark theme by default, with a light theme toggle that is remembered between visits.

## Tech stack

- Angular 22 (standalone components, signals, lazy-loaded routes) and TypeScript
- Tailwind CSS 4 with design tokens in `src/styles/_tokens.css`
- Vitest, ESLint, and Prettier
- Vercel configuration in `vercel.json`

## Getting started

Requires Node.js 22.22.3+ (22.x), 24.15+ (24.x), or 26+.

```bash
npm install
npm start
```

Then open <http://localhost:4200>.

| Command         | Purpose                              |
| --------------- | ------------------------------------ |
| `npm start`     | Start the development server         |
| `npm run build` | Create a production build in `dist/` |
| `npm test`      | Run unit tests                       |
| `npm run lint`  | Run ESLint                           |

## Updating content

All content lives in typed files, so no template changes are needed:

| File                              | Content                                          |
| --------------------------------- | ------------------------------------------------ |
| `src/app/data/profile.data.ts`    | Name, role, bio, email, social links, highlights |
| `src/app/data/experience.data.ts` | Work experience                                  |
| `src/app/data/education.data.ts`  | Education                                        |
| `src/app/data/projects.data.ts`   | Projects                                         |
| `src/app/data/skills.data.ts`     | Skill groups                                     |
| `public/images/profile.webp`      | Profile photo (800 × 1000)                       |
| `public/resume/resume.pdf`        | Downloadable resume (publicly accessible)        |

The role also appears in the page titles in `src/app/app.routes.ts` and `src/index.html`.

## Project structure

```text
src/app/
├── core/       Theme, SEO, and motion services
├── data/       Content and its TypeScript models
├── features/   Home, projects, about, contact, and 404 pages
├── layout/     Header, navigation, and footer
└── shared/     Reusable UI components
```

More detail: [Architecture and requirements](docs/ARCHITECTURE_AND_REQUIREMENTS.md)
