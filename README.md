# Exor-Innovation (EXO) — Official Website

Next.js 16 · Tailwind CSS 4 · Motion (Framer Motion) · deploys to Vercel.

## Run locally
```bash
npm install
cp .env.example .env.local   # fill in what you have (everything is optional for a demo)
npm run dev                  # http://localhost:3000
```

## Edit content (no coding knowledge needed)
| What | File |
|---|---|
| Company name, emails, WhatsApp, socials, address, stats | `src/lib/site.ts` |
| Services (6) | `src/lib/data/services.ts` |
| Products, portfolio, team, testimonials, FAQs, jobs, journey | `src/lib/data/content.ts` |
| Blog posts | `src/lib/data/posts.ts` |
| Colors & fonts | `src/app/globals.css` |

Anything marked `sample: true` shows a small yellow **SAMPLE** tag on the site. Replace it with real, approved
content and remove the flag before launch. Fields marked `TODO` in `site.ts` are placeholders.

## Features
- 18 pages: Home, About, Services (+6 detail pages), Products & Innovation, Portfolio (+case studies), Careers &
  Internships, Contact, Get a Quote, Book a Meeting, Blog (+posts), FAQ, Privacy, Terms, Admin, 404
- Effects: interactive particle network hero, mouse parallax, rotating headline, logo/tech marquees, animated
  counters, spotlight + 3D tilt cards, diagonal "smarter" band, scroll-drawn delivery curve, stacking portfolio
  deck, industry tabs, global constellation map, testimonial carousel, accordion FAQ, page transitions,
  scroll progress bar, hide-on-scroll sticky glass header with services mega-menu
- **AI chatbot** (bottom-right): streams answers, quick replies, action buttons (quote/meeting/careers), remembers
  the conversation, replies in the visitor's language. Uses Claude when `ANTHROPIC_API_KEY` is set; otherwise a
  built-in offline assistant answers from the site content. Visitors who share an email/phone in chat are saved
  as leads automatically.
- Forms with validation, spam honeypot, rate limiting and file uploads: hero inquiry, contact, 3-step quote
  wizard, time-zone-aware meeting scheduler, job/internship applications with CV upload, newsletter
- **Admin dashboard** at `/admin` (password = `ADMIN_PASSWORD`): KPIs, 14-day chart, filters, search, status
  workflow, detail drawer, CV download, CSV export, delete
- SEO: per-page metadata, Open Graph image, sitemap.xml, robots.txt, Organization/FAQ/BlogPosting JSON-LD
- Vercel Analytics, WhatsApp floating button, accessibility (skip link, keyboard nav, reduced-motion support)

## Going to production
1. **Supabase** (free tier is fine): create a project → SQL Editor → run `supabase/schema.sql` → copy the project
   URL and *service role* key into `SUPABASE_URL` / `SUPABASE_SERVICE_ROLE_KEY`. Without Supabase, submissions
   are saved to a local file, which is temporary on Vercel.
2. **Email alerts**: create a Resend account, verify the company domain, set `RESEND_API_KEY`.
3. **Chatbot**: set `ANTHROPIC_API_KEY` (console.anthropic.com).
4. **Admin**: set a strong `ADMIN_PASSWORD` and `ADMIN_SECRET`.
5. **Deploy**: push to GitHub → import in Vercel → add the env vars → add the company domain.
6. After the domain is live, submit `https://<domain>/sitemap.xml` in Google Search Console.
