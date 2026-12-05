# Design: IDS Next marketing site — front-end reconstruction

Status: draft · Scope: public marketing site (not the hospitality product) · Source of truth: the live
site as observed on 5 Dec 2026

This is a **practice rebuild of the public website's front end** in a modern stack. It is not a clone
to deploy: the brand, copy and imagery belong to IDS Next Business Solutions Pvt. Ltd., so the build
uses the real page structure and information architecture with placeholder copy and neutral imagery.
Swap in licensed content before this goes anywhere public.

---

## 1. What the live site actually is

Observed from response headers, page source and the sitemaps:

| Fact | Evidence |
|---|---|
| CMS | WordPress 7.1.5 (`<meta name="generator">`, `Link: <.../wp-json/>`) |
| Theme / builder | Divi (`wp-content/themes/Divi`, ~29 asset references), plus Divi Supreme Modules Pro |
| Forms | Contact Form 7 + Ultimate Addons for CF7 + Divi Contact Form Helper + Divi Shield anti-spam |
| Edge | Cloudflare (`server: cloudflare`, `cf-cache-status`), NitroPack (`x-nitro-cache`), HTTP/2 + HSTS |
| Security headers | `x-content-type-options`, `x-frame-options: SAMEORIGIN`, `referrer-policy`, restrictive `permissions-policy`, minimal CSP |
| Scale | 497 URLs in `page-sitemap.xml` alone; separate post, project, category and tag sitemaps |
| Locale | `en`, single language; phone numbers for India sales and global support |

So this is a content-heavy WordPress/Divi marketing site with a large long-tail of product and
campaign pages. Any rebuild has to answer "what replaces Divi's page builder?" — that is the real
architectural decision here, not the homepage.

### Information architecture

Four verticals, each with its own landing page and product set:

- **Hotels** — FX Front Office, FX Front Desk, FortuneNext PMS, plus FortuneNext 9.0 modules
  (front office, POS, banquets, financials, F&B costing, maintenance, materials, membership,
  payroll, sales & marketing, report builder)
- **Restaurants** — FX POS, POS Ultra, Book Your Table, Kitchen Display System, Steward, Wallet,
  Guest Services, Finance, Housekeeping, Materials, Central Procurement
- **Wellness** — FX Spa, club management, club app
- **Banquets / Leisure** — sales & catering, banquet booking, leisure solution, CRS, Pulze

Cross-cutting pages: `/all-integrations/`, `/about-us/`, `/careers/`, `/contact-us/`,
`/testimonials/`, `/faq/`, `/blogs/`, `/ebooks/`, `/events/`, plus legal pages (privacy,
anti-harassment, equal opportunity, corporate governance) and "feature your property" campaign pages.

### Homepage section order

1. Hero carousel — five slides (Hotels, Restaurants, Resorts, Spa), each with a customer property
   name and country, one primary CTA ("Request a demo")
2. Platform intro — cloud-native, AI-enabled, full-stack hospitality ERP; vertical tiles
3. Logo marquee — "Trusted by brands around the world"
4. Differentiators — "Empowering hospitality in 50+ countries" (six points)
5. Stats band — 220+ chains, 25,000+ POS outlets, 300+ wellness ops, 6,500+ banquet venues,
   97% retention, 300,000+ rooms
6. Support — SLA, languages, channels, DR sites
7. Integrations — 350+ partners, partner CTA
8. Testimonials — carousel + "show all"
9. Insights — latest three blog posts with author and date
10. Newsletter signup
11. Footer — HQ address, sales/support contacts, socials, awards, legal links

### Product page pattern (`/hotels/`)

H1 → demo enquiry form → module grid → benefits (five) → "Why choose us" (four) → customers logo
wall → CTA. This pattern repeats across verticals with different copy, which is exactly the kind of
thing a component system should encode once.

---

## 2. Problems with the current front end

Not complaints for their own sake — these are the reasons a rebuild is worth doing:

1. **Divi markup weight.** ~340 KB of HTML for the homepage, with section wrappers nested many levels
   deep and inline styles on nearly every module.
2. **Duplicate content in the DOM.** Headings and stat blocks appear twice in the source (desktop and
   mobile variants rendered separately), which hurts accessibility and SEO.
3. **Carousel-as-hero.** Five slides means four of five value propositions are invisible on load.
4. **No content model.** 497 pages built ad hoc in a page builder means every campaign page is a
   snowflake; there is no reusable "product page" or "vertical page" schema.
5. **Blog is disconnected** from the product pages it should feed (no related-content links from
   `/products/*` back to `/blogs/*`).
6. **Forms are scattered** across CF7, Divi modules and third-party embed pages (`/enquire-now/`,
   `/enquiry-from-event/`), so lead routing is inconsistent.

---

## 3. Target architecture

```
Next.js 15 (App Router) · TypeScript · Tailwind CSS 4
├── app/
│   ├── layout.tsx            # header, footer, fonts, metadata
│   ├── page.tsx              # homepage, composes sections
│   ├── (marketing)/[slug]/   # CMS-driven campaign pages later
│   └── api/lead/route.ts     # one lead endpoint for every form
├── components/
│   ├── layout/               # Header (mega menu), Footer, Container
│   ├── sections/             # Hero, PlatformIntro, LogoMarquee, Stats, Support,
│   │                         # Integrations, Testimonials, Insights, Newsletter
│   └── ui/                   # Button, SectionHeading, Stat, Card
└── lib/content.ts            # typed content for v1; CMS adapter later
```

Decisions and why:

| Decision | Choice | Rationale |
|---|---|---|
| Framework | Next.js App Router | Static-first rendering for 500 marketing pages, ISR for blog, same team skill set. |
| Styling | Tailwind 4 + design tokens in CSS vars | Kills the inline-style sprawl; tokens survive a future rebrand. |
| Content | Typed TS module now, CMS later | Ship the shell without blocking on a CMS decision; the shape is the contract. |
| CMS (later) | Headless (Payload or Sanity) with page-type schemas | Replaces Divi's freedom with a "vertical page" and "product page" schema so new pages are composition, not construction. |
| Forms | Single `/api/lead` route → CRM webhook | One validation path, one spam strategy, one place leads can fail. |
| Images | `next/image` + AVIF/WebP | The current pages ship full-size JPEGs. |
| Motion | CSS only; no carousel library | Removes a dependency and the hero becomes readable on first paint. |
| Analytics | Deferred, consent-gated | Current site loads NitroPack + analytics immediately. |

### Design tokens

```css
--brand-900:#0b1f3a;  /* deep navy   */
--brand-600:#12507a;  /* links, CTAs */
--accent-500:#00a3a1; /* highlights  */
--ink-900:#101828; --ink-600:#475467; --ink-300:#98a2b3;
--surface-0:#ffffff; --surface-50:#f6f8fb; --line:#e4e7ec;
--radius-card:14px; --shadow-card:0 1px 2px rgb(16 24 40 / .06), 0 8px 24px rgb(16 24 40 / .06);
```

Type scale: 14/16 body, 18 lead, 28 h3, 40 h2, 56–64 h1, tight tracking on headings. One family
(Inter or a geometric sans) with a system fallback stack.

### Component contracts

```ts
type Vertical = { slug: string; name: string; blurb: string; href: string };
type Stat = { value: string; label: string; note?: string };
type Product = { slug: string; name: string; summary: string; vertical: string; modules?: string[] };
type Insight = { title: string; href: string; author: string; date: string; excerpt: string };
```

Every homepage section takes its data as props from `lib/content.ts`. No section imports content
directly, so the CMS swap is one adapter file.

### Accessibility baseline

- One `<h1>` per page; the hero is not a carousel of five headings.
- Skip link, visible focus rings, `aria-expanded` on the mega menu, keyboard-operable dropdowns.
- Contrast ≥ 4.5:1 for body text; the accent colour is decoration only, never sole carrier of meaning.
- Respect `prefers-reduced-motion` for the logo marquee and any reveal animation.

---

## 4. What v1 builds (and what it deliberately doesn't)

In scope for the first cut:

- Header with four-vertical mega menu (Hotels / Restaurants / Wellness / Banquets)
- Homepage: hero, platform intro + vertical tiles, logo strip, differentiators, stats, support,
  integrations, testimonials, insights, newsletter, footer
- Responsive at 360 / 768 / 1280
- Static build, no backend, forms visually complete but posting nowhere yet

Out of scope for v1: the 497-page long tail, blog rendering, CMS, real lead routing, localisation,
A/B testing, real customer logos and photography.

---

## 5. Milestones

1. **Shell** — tokens, layout, header/footer, one section, deployed preview. *(this repo)*
2. **Homepage complete** — all sections wired to `lib/content.ts`, a11y pass, Lighthouse ≥ 95.
3. **Vertical + product templates** — `/hotels`, `/products/[slug]` from `Product` type; prove the
   pattern on 3 products before migrating more.
4. **CMS** — model `vertical`, `product`, `insight`, `testimonial`; migrate 10 pages; redirect map
   from the existing 497 URLs.
5. **Lead pipeline** — one form component, one API route, CRM webhook, spam + rate limits.

---

## 6. Risks

| Risk | Mitigation |
|---|---|
| Copy/brand are not ours | Placeholder content; do not deploy publicly with IDS Next branding or customer logos. |
| 497-URL migration is the real work | Redirect map from `page-sitemap.xml` before any page is retired; never break an indexed URL. |
| "Make it look like Divi" pressure | Agree the design system + section inventory up front; page-builder parity is not a goal. |
| Lead forms carry legal weight (consent, GDPR) | Consent checkbox + privacy link on every form, server-side validation, no PII in logs. |
| Performance regressions from imagery | `next/image`, explicit sizes, AVIF, lazy-load below the fold. |
