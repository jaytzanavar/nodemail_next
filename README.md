# Damouli Law Firm website

The firm's public website, in English, Greek and French. Built with Next.js 14 (App Router), next-intl, Tailwind CSS and TypeScript, and deployed on Vercel.

## Run it locally

```bash
npm install
npm run dev
```

Open http://localhost:3000. The site redirects to `/en`, `/gr` or `/fr`.

Other commands:

| Command | What it does |
| --- | --- |
| `npm run build` | Production build |
| `npm start` | Serve the production build |
| `npm run lint` | ESLint |

There are no automated tests.

## Environment variables

Put these in a `.env` file at the project root (it is ignored by git) and in the Vercel project settings.

| Variable | Used for |
| --- | --- |
| `NEXT_PUBLIC_EMAIL_USERNAME` | Gmail address the contact form sends from and to |
| `NEXT_PUBLIC_EMAIL_PASSWORD` | Gmail app password for that address |
| `NEXT_PUBLIC_GOOGLE_KEY` | Google Places key, used by `/api/google-info` to fetch reviews |
| `API_ENDPOINT` | Base URL of the site, used to call `/api/google-info` |
| `GOOGLE_SITE_VERIFICATION` | Optional. Google Search Console verification tag |

Without the email variables the contact form cannot send. Without `API_ENDPOINT` the reviews come from the saved copy in `public/reviews.json`.

## Where things are

| Path | Contents |
| --- | --- |
| `src/app/[locale]/` | Pages, one folder per route |
| `src/app/api/` | Contact form mailer (`mail`) and Google reviews (`google-info`) |
| `src/components/` | Page sections and shared components |
| `src/content/` | Long page copy for the practice-area pages, per language |
| `messages/` | Short interface text: `en.json`, `gr.json`, `fr.json` |
| `src/lib/` | Routes, SEO helpers, firm facts |
| `src/middleware.ts` | Language routing, and 404s for unknown practice areas |
| `public/` | Images and icons |

## Adding a page

1. Create `src/app/[locale]/<slug>/page.tsx`.
2. Add the slug to the `PAGES` list in `src/app/sitemap.xml/route.ts`.
3. Add any new interface text to all three files in `messages/`.

A new practice-area detail page under `/advisory/` also needs its path in `AREA_PATHS` in `src/lib/routes.ts`; any slug not listed there returns a 404.
