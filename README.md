# Anh Khoa – Portfolio

Personal portfolio of **Phan Nguyễn Anh Khoa**, a full-stack developer from Đà Nẵng.
Live at **[anhkhoa.asia](https://www.anhkhoa.asia/)**.

![Hero: the golden Dragon Bridge over the Hàn River at night](docs/hero.png)

## Design: a walk through Đà Nẵng

Each section of the site is set at a Đà Nẵng landmark, drawn as flat illustrations in navy, gold and river blue.

| Section | Landmark | Idea |
| --- | --- | --- |
| Hero | Cầu Rồng (Dragon Bridge) | The golden dragon arches over the Hàn River and breathes water at night. |
| Projects | Chợ Hàn (Hàn Market) | Each project is a market stall with an awning, a sign and a stall number. |
| Experience | Ngũ Hành Sơn (Marble Mountains) | Jobs are carved stone tablets climbing the mountain. |
| Skills | Bà Nà Hills | Skill groups ride the cable cars up to the Golden Bridge. |
| Contact | Biển Mỹ Khê (My Khe Beach) | Contact links sit beside the waves of the beach. |
| Footer | Cầu sông Hàn (Han River Bridge) | The swing bridge closes the page. |

The project detail page (`/projects/[id]`) continues the market theme: hero, overview with a sidebar, features, challenges, a screenshot gallery and a link to the next stall.

## Tech stack

- **Next.js 16** (App Router, Server Components, Turbopack) and **TypeScript**
- **Tailwind CSS v4**: theme colors in `@theme`, fonts in `@theme inline`
- **Fonts**: Phudu (display) and Be Vietnam Pro (body) via `next/font`, with Vietnamese subsets
- **Firebase Realtime Database** through the **Firebase Admin SDK** (server only)
- **Framer Motion** for reveal animations, **Lucide React** and **React Icons** for icons
- **Vercel** hosting, Analytics and Speed Insights

## Project structure

```text
app/
  layout.tsx              Root layout, fonts, metadata, icons
  page.tsx                Home page: Hero, Projects, Experience, Skills, Contact
  projects/[id]/page.tsx  Project detail page with metadata and JSON-LD
  loading.tsx             Route loading UI
  robots.ts, sitemap.ts   SEO files
components/
  home-page/              Header, hero, projects, career, skills, contact, footer
  project-detail-page/    Breadcrumb, hero, sidebar, overview, features, challenges, gallery, next project, JSON-LD
  ui/                     Landmark pieces (awning, stall sign, river reflection), reveal, initial loader
lib/
  firebase-admin.ts       Server-only Firebase Admin setup
  portfolio-data.ts       Reads /portfolio/* branches from Realtime Database
  project-media.ts        Local screenshots used when a project has no images in Firebase
public/
  illustrations/          Landmark SVGs (Dragon Bridge, Chợ Hàn, Ngũ Hành Sơn, Bà Nà, Mỹ Khê, …)
  images/                 Logo, favicon and project screenshots
  resume/                 Downloadable CV
types/portfolio.ts        Shared data types
```

## Getting started

```bash
npm install
cp .env.example .env.local   # fill in the values below
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

### Environment variables

| Variable | Description |
| --- | --- |
| `FIREBASE_PROJECT_ID` | Firebase project id |
| `FIREBASE_CLIENT_EMAIL` | Service account client email |
| `FIREBASE_PRIVATE_KEY` | Service account private key (keep the `\n` line breaks) |
| `FIREBASE_DATABASE_URL` | Realtime Database URL |
| `NEXT_PUBLIC_SITE_URL` | Public site URL, used for canonical links, sitemap and Open Graph |

Never expose the private key through a `NEXT_PUBLIC_` variable.

## Content in Firebase

All content lives under `/portfolio` in the Realtime Database:

- `profile`: name, role, introduction, contact links
- `career`: work experience
- `projects`: project cards and detail content (features, challenges, gallery, links)
- `skills`, `technologies`

Edit the data in Firebase Console. Pages use `revalidate = 60`, so changes appear within about a minute without a redeploy.

The site reads data only through the Admin SDK on the server, so the database rules can stay locked:

```json
{
  "rules": {
    ".read": false,
    ".write": false
  }
}
```

### Project images

A project's `imageUrl` and `gallery` in Firebase take priority. When they are empty, `lib/project-media.ts` supplies local screenshots from `public/images/projects/<id>/`. HireFlow uses this, with screenshots from [hireflow-frontend](https://github.com/akhoa6204/hireflow-frontend).

## Scripts

```bash
npm run dev     # development server
npm run build   # production build
npm start       # serve the production build
npm run lint    # ESLint
```

## Deployment

The site deploys on Vercel. Pushes to `main` go to production and pull requests get preview deployments. Add every variable from the table above in Vercel → Project Settings → Environment Variables.
