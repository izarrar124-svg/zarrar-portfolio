# Zarrar Ahmad — Personal Portfolio

Premium personal portfolio for **Zarrar Ahmad**, a software developer specialising in SaaS applications, healthcare technology, spend management platforms, dashboards and business automation.

## Stack

- Next.js (App Router)
- React
- TypeScript
- Tailwind CSS
- Framer Motion
- Lucide React
- Resend (contact form email delivery)

## Getting started

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Environment variables

Copy `.env.example` to `.env.local` and configure:

| Variable | Purpose |
| --- | --- |
| `NEXT_PUBLIC_SITE_URL` | Canonical site URL for SEO / sitemap |
| `RESEND_API_KEY` | Enables working contact form delivery |
| `CONTACT_TO_EMAIL` | Inbox for contact submissions |
| `CONTACT_FROM_EMAIL` | Optional verified Resend sender |

Without `RESEND_API_KEY`, the contact form returns a clear configuration error and asks visitors to email directly.

## Updating content

- Site identity & links: `src/content/site.ts`
- Projects & case studies: `src/content/projects.ts`
- Technologies: `src/content/technologies.ts`
- Project screenshots: `public/projects/<slug>/`

Add a new project by appending an entry to `projects` with a unique `slug`. A case study page is generated at `/projects/[slug]`.

## Scripts

```bash
npm run dev
npm run build
npm run start
npm run lint
```
