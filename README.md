# Stream Payments — website

The public marketing site for Stream Payments, payment infrastructure for the
Caribbean. A single, server-rendered page built with Nuxt 4, Vue 3, and Tailwind
CSS 4, designed for Vercel.

## Stack

| Concern    | Choice                                                    |
| ---------- | --------------------------------------------------------- |
| Rendering  | Nuxt 4 with SSR on every request (no client-only content)  |
| UI         | Vue 3 single-file components, no UI framework              |
| Styling    | Tailwind CSS 4 via `@tailwindcss/vite`                     |
| Type       | TypeScript in strict mode                                  |
| SEO        | `useSeoMeta`, canonical, Open Graph, JSON-LD, robots, sitemap |
| Deployment | Vercel (zero-config Nuxt detection and serverless SSR)     |

## Local development

Requires Node 20.19+ (`.nvmrc` pins 22).

```bash
npm install
npm run dev
```

The site runs at <http://localhost:3000>.

```bash
npm run typecheck   # vue-tsc via nuxt typecheck
npm run build       # production build in .output/
npm run preview     # serve the production build locally
```

## Environment

Copy `.env.example` to `.env` for local overrides. The `NUXT_PUBLIC_*` values
are safe to expose to the browser; `NUXT_FORMSPREE_ENDPOINT` is server-only.

| Variable                    | Purpose                                         | Fallback                      |
| --------------------------- | ----------------------------------------------- | ----------------------------- |
| `NUXT_PUBLIC_SITE_URL`      | Canonical URL, Open Graph URLs, sitemap, robots | `https://streampayjm.com`     |
| `NUXT_PUBLIC_DASHBOARD_URL` | “Sign in” / “Open the dashboard” destination    | `https://app.streampayjm.com` |
| `NUXT_PUBLIC_INDEXABLE`     | Opens the site to search engines                | `false`                       |
| `NUXT_FORMSPREE_ENDPOINT`   | Server-side destination for the contact form    | `https://formspree.io/f/meakejao` |

Set `NUXT_PUBLIC_SITE_URL` to the real origin in production — canonical tags,
`og:url`, `og:image`, `robots.txt`, and `sitemap.xml` are all derived from it.
It defaults to `https://streampayjm.com`, so a plain Vercel deploy is correct
without any environment variables.

### Stealth mode (default)

The site ships unindexed. While `NUXT_PUBLIC_INDEXABLE` is unset or `false`:

- `robots.txt` returns `Disallow: /` for every crawler.
- Every response carries `X-Robots-Tag: noindex, nofollow, noarchive`.
- Pages set `<meta name="robots" content="noindex, nofollow">`.
- `sitemap.xml` is an empty `<urlset>`, so nothing is advertised.

At launch, set `NUXT_PUBLIC_INDEXABLE=true` in the production environment
(and redeploy) to restore `Allow: /`, the index/follow meta tag, and the
sitemap entry. Nothing else needs to change.

### Contact form

`/contact` renders a server-rendered form that submits to `/api/contact`. That
Nitro route validates the fields, drops honeypot hits, and forwards the enquiry
to Formspree. Change the destination with `NUXT_FORMSPREE_ENDPOINT`; no client
code needs to change. The Formspree endpoint is never called from the browser.

## Deploy to Vercel

1. Push this repository to GitHub as `website`.
2. Import it at [vercel.com/new](https://vercel.com/new). Vercel detects Nuxt
   automatically; leave the build command (`nuxt build`) and output defaults.
3. Add `NUXT_PUBLIC_SITE_URL=https://streampayjm.com` (and
   `NUXT_PUBLIC_DASHBOARD_URL=https://app.streampayjm.com`) for Production and
   Preview if you want to be explicit — both are the built-in defaults.
4. Add `streampayjm.com` as the project domain and redirect `www.streampayjm.com`
   to the apex so canonical URLs stay consistent.
5. After the first deploy, confirm `https://streampayjm.com/robots.txt` returns
   `Disallow: /` and `/og.png` resolves. Do not submit the sitemap while the
   site is in stealth mode. At launch, set `NUXT_PUBLIC_INDEXABLE=true`,
   redeploy, then submit `/sitemap.xml` in Google Search Console and run the
   [Rich Results Test](https://search.google.com/test/rich-results).

Or from the CLI:

```bash
npx vercel
npx vercel --prod
```

No `vercel.json` is required. Nitro emits the Vercel serverless build from
`nuxt build`.

## Project structure

```
app/
  app.vue                     # shell: skip link, header, page, footer
  assets/css/main.css         # Tailwind import, brand tokens, base styles
  components/
    SiteHeader.vue            # sticky nav + accessible mobile menu
    HeroSection.vue
    ProductSection.vue
    HowItWorksSection.vue
    DevelopersSection.vue
    SecuritySection.vue
    FaqSection.vue
    CtaSection.vue
    ContactSection.vue        # /contact hero, form, and supporting copy
    ContactForm.vue           # contact form state + /api/contact submission
    SiteFooter.vue
    CodeWindow.vue            # shared code panel
    SectionHeading.vue
    FeatureIcon.vue
    BrandMark.vue
  pages/index.vue             # one-pager composition + SEO metadata/JSON-LD
  pages/contact.vue           # contact page + SEO metadata/JSON-LD
  pages/[...slug].vue         # branded 404, server-rendered with noindex
  utils/site.ts               # all copy: nav, features, steps, FAQs, endpoints
public/                       # logo, favicon, apple icon, OG image, webmanifest
server/api/
  contact.post.ts             # validates and forwards contact enquiries
server/routes/
  robots.txt.ts
  sitemap.xml.ts
```

Most copy lives in `app/utils/site.ts`. Section components read from it, and the
FAQ answers are reused for the `FAQPage` structured data, so editing an answer
updates both the page and the schema.

## Copy

The page should balance the business case with developer credibility.

- Lead with the problem Stream removes: separate gateway setup, bank-by-bank
  integration, and building recurring billing yourself.
- Keep the SDK, API, and security sections. They are part of the value, not a
  separate audience.
- Do not mention the underlying gateway or specific bank partners anywhere in
  the copy.
- Use `pk_test_...` in examples, never a live key. Do not publish iframe,
  postMessage, permission, or other implementation internals.
- Avoid fabricated claims about customers, certification, uptime, or pricing.

## SEO

- Server-rendered HTML with a unique title, description, and canonical URL.
- Open Graph and Twitter card metadata, with a 1200×630 `public/og.png`.
- JSON-LD graph: `Organization`, `WebSite`, `WebPage`, and `FAQPage`.
- `robots.txt` and `sitemap.xml` generated from `NUXT_PUBLIC_SITE_URL`.
- Unindexed by default (`NUXT_PUBLIC_INDEXABLE=false`): disallow-all robots,
  `X-Robots-Tag` header, noindex meta, and an empty sitemap until launch.
- Security headers (`nosniff`, `Referrer-Policy`, `X-Frame-Options`,
  `Permissions-Policy`) via `routeRules`.
- One `<h1>`, ordered heading levels, landmark elements, and a skip link.

## Design standards

These match the rest of the Stream product:

- **Primary color:** `#1B4EF5` (`brand-600`). `brand-50`, `brand-500`, and
  `brand-700` are the supporting tokens. Do not substitute another blue.
- **Corner radius:** 8px maximum. Use `rounded-lg` for surfaces, cards, inputs,
  and buttons. `rounded-full` is only for dots and circular indicators.
- **Semantic colors:** slate for neutrals, red/amber/emerald for feedback only —
  never the brand color for status.
- **Type:** self-hosted Inter Variable via `@fontsource-variable/inter`.
- **Tone:** calm, direct, Caribbean-focused, no fabricated logos, testimonials,
  or pricing.

## Notes

- The site is intentionally SSR rather than prerendered so every request is
  server-rendered. Nitro caches static assets; the page itself is cheap.
- The dashboard link defaults to <https://app.streampayjm.com>. Set
  `NUXT_PUBLIC_DASHBOARD_URL=http://localhost:4200` when working on the
  dashboard locally.
