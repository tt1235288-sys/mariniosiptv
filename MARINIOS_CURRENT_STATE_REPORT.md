# Marinios IPTV: current state report

**Date:** 2026-12-24 · **Type:** read-only baseline. No source file, dependency, price or SEO setting was changed.
**Companion:** `MARINIOS_REMAINING_WORK_PLAN.md` (issue details and phases).

## 1. Summary

- **All Phase 2B fixes are still in the working tree. None have regressed.**
- **None of them are committed or deployed.** `main` equals `origin/main` at `1a84218`; 18 files are modified and new files are untracked. The live `/contact` page does not contain the new form. A lost or reset working copy would lose the work.
- **Old pricing: 63 price values on 56 lines in 6 files.** Only the cards and WhatsApp message use the central source.
- The build still fails on this PC at the Windows symlink step. Type check passes; lint does not.

## 2. Stack (from the code and lockfile)

| Item | Value |
|---|---|
| Framework | Next.js 15.5.31, App Router |
| UI | React 19.2.7, Tailwind CSS 4.1.11, `motion` / `framer-motion` |
| Language / tools | TypeScript 5.9.3, ESLint 9, pnpm 11.23.0, Node 24.19.0 |
| Output | `output: 'standalone'`; 24 static pages generated |
| Hosting | Vercel (from live response headers) |
| Backend | None: no API routes, server actions, middleware or database |

## 3. Route inventory

| Route | Source | In sitemap | Canonical |
|---|---|---|---|
| `/` | `app/page.tsx` | Yes | self |
| `/pricing` | `app/pricing/page.tsx` + `layout.tsx` | Yes | self |
| `/setup` | `app/setup/page.tsx` + `layout.tsx` | Yes | self |
| `/blog` | `app/blog/page.tsx` | Yes | self |
| `/blog/[slug]` (9 posts) | `app/blog/[slug]/page.tsx`, `lib/blog.ts` | Yes (9) | self |
| `/about` | `app/about/page.tsx` | **No** | **homepage** |
| `/contact` | `app/contact/page.tsx` | **No** | **homepage** |
| `/dmca` | `app/dmca/page.tsx` | **No** | **homepage** |
| `/privacy` | `app/privacy/page.tsx` | **No** | **homepage** |
| `/refund-policy` | `app/refund-policy/page.tsx` | **No** | **homepage** |
| `/terms` | `app/terms/page.tsx` | **No** | **homepage** |
| 404 | `app/not-found.tsx` | n/a | homepage, `noindex` |
| `/sitemap.xml`, `/robots.txt` | `app/sitemap.ts`, `app/robots.ts` | | |

`app/llms.txt` is not served (`/llms.txt` is 404 live). **API endpoints: none.**

## 4. Important components

| Component | Role |
|---|---|
| `PricingSection` | Plan cards and order links (`/`, `/pricing`) |
| `FloatingWhatsApp` | Chat widget on all pages |
| `EmailContact` (new) | Email or "unavailable" notice on legal pages |
| `Header`, `Footer`, `SplashLoader` | Site shell |
| `FAQ`, `PartnerSlider`, `MovieSlider`, `GlobalServerMap`, `AnimatedCounter` | Home page sections |
| `SocialShareBar` | Home, pricing, setup, blog posts |

No import was found for `lib/channels.ts`, `lib/epg.ts`, `lib/utils.ts` or `hooks/use-mobile.ts`.

## 5. Architecture

**Data.** Everything is hard-coded in source. Blog posts are HTML strings in `lib/blog.ts` (about 2,500 lines, 9 posts) with per-post `<style>` blocks, rendered with `dangerouslySetInnerHTML`. Images are in `public/img`.

**Pricing dependency map.**
```
lib/plans.ts ──> PricingSection (cards, per-month line) ──> / and /pricing
             └─> buildOrderMessage() ──> lib/contact.ts ──> WhatsApp

NOT connected (hand-typed): app/layout.tsx JSON-LD · app/pricing/layout.tsx meta + JSON-LD
app/setup/layout.tsx JSON-LD · app/page.tsx comparison table · lib/blog.ts
```
There is no checkout or order calculation beyond the above.

**Integrations.**

| Integration | Where | Note |
|---|---|---|
| WhatsApp via `support-tv.online` → `wa.me/212723870095` | `lib/contact.ts` | Ownership not verified |
| Google Analytics `G-6NR51QZXKL` | `app/layout.tsx` | No consent step |
| YouTube embeds and links | `lib/blog.ts` | |
| Social share links | `SocialShareBar` | |
| Email on `mariniosiptv.vip` | legal pages | No MX record (checked today) |
| `GEMINI_API_KEY`, `APP_URL` | `.env.example` only | No use found in site code |

**SEO architecture.** Site-wide defaults in `app/layout.tsx`; a helper `generateSEOMetadata` in `lib/seo.ts`; overrides in the pricing and setup layouts, blog index and blog posts.

## 6. Verification of previous fixes

| Fix | Result | How checked |
|---|---|---|
| Contact form has no fake success | **Intact** | Browser: empty form shows 4 errors; valid form says "not sent yet"; second click opens nothing |
| Order message has duration, devices, price | **Intact** | Browser: 3 device counts × 3 durations on `/` and `/pricing` match the screen |
| Next.js 15.5.31 | **Intact** | Installed package |
| `lib/plans.ts` central pricing | **Intact**, but covers cards and message only | Source |
| Broken links | **Intact** | 0 broken internal links or anchors in the built HTML |
| Email availability notices | **Intact** | Source; `EMAIL_AVAILABLE = false` |
| Web manifest | **Intact** | Source |
| Dependency updates | **Intact** | Audit below |
| Setup video removal | **Intact** | Browser: no iframe on `/setup` |
| Mobile and desktop width | No sideways scrolling on 7 pages at 390px and 1440px | Browser |

The earlier "64 browser checks" scripts were temporary and no longer exist. Today's checks are a smaller new set.

## 7. Previously reported problems

| # | Item | Status | Note |
|---|---|---|---|
| 1 | 41 lint findings | **Still present** | 40 errors, 1 warning |
| 2 | Windows standalone build | **Still present** | `EPERM` on symlink after 24/24 pages |
| 3 | WhatsApp emoji | **Still present** | `wa.me` turned 👍 into `�` today |
| 4 | Privacy policy and WhatsApp | **Still present** | Names neither WhatsApp nor `support-tv.online` |
| 5 | Partner and certification claims | **Still present** | "Certified Partner Logo" |
| 6 | Checkout, account, instant email claims | **Still present** | Home, about, FAQ, setup, structured data |
| 7 | Contradictory plan descriptions | **Still present** | Cards vs comparison table vs blog |
| 8 | Contradictory refund terms | **Still present** | "Unconditional" vs conditions; prepaid vs auto-renewal |
| 9 | Ratings, testimonials, trial | **Still present** | 4.8/5, 4.9/5, 5,000 and 5,420 reviews |
| 10 | Outdated support claims in blog | **Still present** | Email, live chat, ticket system |
| 11 | Social profile structured data | **Still present** | Four profiles listed; ownership not verified |
| 12 | SEO, performance, accessibility audit | **Partially fixed** | SEO discovery below; performance and accessibility not measured today |
| 13 | Security headers | **Still present** | Live sends only `Strict-Transport-Security` |

## 8. Technical SEO discovery (observations only; nothing changed)

| Area | Current state |
|---|---|
| Canonicals | Six pages point to the homepage |
| Titles | Brand repeated twice or three times on pricing, setup, about and legal pages; blog titles cut with "..." |
| Contact page title | Same as the homepage |
| Robots meta | `index, follow` everywhere except the 404. **No intentionally noindex page exists besides the 404** |
| robots.txt | Allows all, blocks `/api/` (which does not exist), lists the sitemap |
| Sitemap | 13 URLs; six pages missing; `lastModified` is the build time for core pages |
| JSON-LD | Seven site-wide blocks on every page, including the 404; pricing and setup add duplicate Organization, Product or FAQ blocks |
| JSON-LD content | Unsupported ratings; conflicting review counts; `SearchAction` to `/search` (404); shipping and return-by-mail data on a digital product |
| Open Graph | Legal and about pages set `og:url` to the homepage and have no image; default image is 1536×1024 (declared 1200×630) and shows another product's branding |
| Internal links | `/dmca` has no inbound link |
| Breadcrumbs | Structured data on `/blog` and `/setup` only |
| Dynamic metadata | Blog posts have self canonicals, Open Graph and `BlogPosting` |
| Images | `next/image` used widely; 404 page uses `<img>`; file sizes not re-measured |
| Rendering | All pages prerendered; home, pricing, setup and contact are client components |
| Verification tag | `verification.google` holds the Analytics ID |

## 9. Checks run today

| Check | Result |
|---|---|
| `tsc --noEmit` | Passed |
| ESLint | 40 errors, 1 warning |
| `next build` (unmodified) | Fails at symlink step |
| `pnpm audit` | 118: 0 critical, 54 high, 56 moderate, 8 low (117 on 12-17) |
| `pnpm audit --prod` | 27: 0 critical, 2 high (`d3-color`, `zod`), 21 moderate, 4 low (26 on 12-17) |
| Built HTML analysis, browser checks against `next start` | As above |
| Live site | `/`, `/pricing`, `/contact`, `/sitemap.xml` 200; `/llms.txt`, `/search` 404 |

## 10. Not verified

- A Vercel build of the modified code (dependency overrides are untested there).
- A real phone with WhatsApp; Safari and Firefox.
- Ownership of the number, `support-tv.online` and the social profiles.
- Distribution rights for the advertised content. This needs separate review and does not block the engineering work.
- Text inside images (they were not all opened, so some could show prices).
- Core Web Vitals, accessibility, Search Console and ranking data.

## 11. Old pricing inventory

**Count rule:** one value is one amount or range written in source. 63 values on 56 lines.

| File | Values | Lines |
|---|---|---|
| `lib/plans.ts` | 9 | 3 |
| `app/layout.tsx` | 6 | 6 |
| `app/pricing/layout.tsx` | 7 | 7 |
| `app/setup/layout.tsx` | 1 | 1 |
| `app/page.tsx` | 2 | 2 |
| `lib/blog.ts` | 38 | 37 |

Competitor, cable and streaming prices are excluded and should not change.

| ID | Location | Old value | Where it appears | New value / note |
|---|---|---|---|---|
| P-01 | `lib/plans.ts:11` | $30, $50, $70 | Price source: 3 months (cards on / and /pricing, per-month line, WhatsApp message) | 27.99 / 44.99 / 59.99 |
| P-02 | `lib/plans.ts:12` | $50, $80, $105 | Price source: 6 months | 42.99 / 71.99 / 94.99 |
| P-03 | `lib/plans.ts:13` | $80, $120, $150 | Price source: 12 months | 59.99 / 99.99 / 134.99 |
| P-04 | `app/layout.tsx:238` | $30 | JSON-LD Product offer (every page) | 27.99 |
| P-05 | `app/layout.tsx:247` | $50 | JSON-LD Product offer (every page) | 42.99 |
| P-06 | `app/layout.tsx:256` | $80 | JSON-LD Product offer (every page) | 59.99 |
| P-07 | `app/layout.tsx:296` | $30 | JSON-LD Service offer (every page) | 27.99 |
| P-08 | `app/layout.tsx:305` | $50 | JSON-LD Service offer (every page) | 42.99 |
| P-09 | `app/layout.tsx:314` | $80 | JSON-LD Service offer (every page) | 59.99 |
| P-10 | `app/pricing/layout.tsx:8` | $10 | /pricing meta description | Rewrite: from $27.99 |
| P-11 | `app/pricing/layout.tsx:33` | $10 | /pricing Open Graph description | Rewrite: from $27.99 |
| P-12 | `app/pricing/layout.tsx:50` | $10 | /pricing Twitter description | Rewrite: from $27.99 |
| P-13 | `app/pricing/layout.tsx:83` | $10 | /pricing JSON-LD Product description | Rewrite: from $27.99 |
| P-14 | `app/pricing/layout.tsx:99` | $30 | /pricing JSON-LD offer | 27.99 |
| P-15 | `app/pricing/layout.tsx:140` | $50 | /pricing JSON-LD offer | 42.99 |
| P-16 | `app/pricing/layout.tsx:181` | $80 | /pricing JSON-LD offer | 59.99 |
| P-17 | `app/setup/layout.tsx:77` | $7.08 | /setup JSON-LD HowTo estimatedCost | Decide: 27.99 (entry price) or remove |
| P-18 | `app/page.tsx:494` | $15 | Home comparison table (desktop) | Rewrite |
| P-19 | `app/page.tsx:522` | $15 | Home comparison table (mobile) | Rewrite |
| P-20 | `lib/blog.ts:696` | $15-$25 | cable-comparison post: total monthly | Rewrite |
| P-21 | `lib/blog.ts:697` | $120-$180 | cable-comparison post: total annual | Rewrite |
| P-22 | `lib/blog.ts:790` | $15-$25 | cable-comparison post: monthly cost | Rewrite |
| P-23 | `lib/blog.ts:791` | $120-$180 | cable-comparison post: annual cost | Rewrite |
| P-24 | `lib/blog.ts:809` | $25 | cable-comparison post: quoted testimonial | Owner decision: remove unverified quote |
| P-25 | `lib/blog.ts:825` | $15 | cable-comparison post: FAQ answer | Rewrite |
| P-26 | `lib/blog.ts:850` | $15-$25 | cable-comparison post: summary bullet | Rewrite |
| P-27 | `lib/blog.ts:1133` | $15 | best-provider review post: price table (Starter, 1 device, monthly) | No monthly plan in the new list |
| P-28 | `lib/blog.ts:1134` | $40 | best-provider review post: price table (Starter, 1 device, 3 months) | 27.99 |
| P-29 | `lib/blog.ts:1135` | $70 | best-provider review post: price table (Starter, 1 device, 6 months) | 42.99 |
| P-30 | `lib/blog.ts:1136` | $120 | best-provider review post: price table (Starter, 1 device, 12 months) | 59.99 |
| P-31 | `lib/blog.ts:1141` | $20 | best-provider review post: price table (Premium, 2 devices, monthly) | No monthly plan in the new list |
| P-32 | `lib/blog.ts:1142` | $50 | best-provider review post: price table (Premium, 2 devices, 3 months) | 44.99 |
| P-33 | `lib/blog.ts:1143` | $90 | best-provider review post: price table (Premium, 2 devices, 6 months) | 71.99 |
| P-34 | `lib/blog.ts:1144` | $150 | best-provider review post: price table (Premium, 2 devices, 12 months) | 99.99 |
| P-35 | `lib/blog.ts:1149` | $25 | best-provider review post: price table (Ultimate, 3 devices, monthly) | No monthly plan in the new list |
| P-36 | `lib/blog.ts:1150` | $60 | best-provider review post: price table (Ultimate, 3 devices, 3 months) | 59.99 |
| P-37 | `lib/blog.ts:1151` | $110 | best-provider review post: price table (Ultimate, 3 devices, 6 months) | 94.99 |
| P-38 | `lib/blog.ts:1152` | $180 | best-provider review post: price table (Ultimate, 3 devices, 12 months) | 134.99 |
| P-39 | `lib/blog.ts:1159` | $7-10 | best-provider review post: monthly equivalent | Rewrite |
| P-40 | `lib/blog.ts:1174` | $15 | best-provider review post: comparison table | Rewrite |
| P-41 | `lib/blog.ts:1834` | $15 | 2026 review post: price table, Starter monthly | No monthly plan |
| P-42 | `lib/blog.ts:1835` | $120 | 2026 review post: price table, Starter annual | 59.99 |
| P-43 | `lib/blog.ts:1841` | $20 | 2026 review post: price table, Premium monthly | No monthly plan |
| P-44 | `lib/blog.ts:1842` | $150 | 2026 review post: price table, Premium annual | 99.99 |
| P-45 | `lib/blog.ts:1848` | $25 | 2026 review post: price table, Ultimate monthly | No monthly plan |
| P-46 | `lib/blog.ts:1849` | $180 | 2026 review post: price table, Ultimate annual | 134.99 |
| P-47 | `lib/blog.ts:1857` | $7-10 | 2026 review post: monthly equivalent | Rewrite |
| P-48 | `lib/blog.ts:1970` | $7-10 | 2026 review post: pros list | Rewrite |
| P-49 | `lib/blog.ts:2008` | $15-25 | 2026 review post: competitor table, Marinios column (monthly) | Rewrite |
| P-50 | `lib/blog.ts:2014` | $80-120 | 2026 review post: competitor table, Marinios column (annual) | Rewrite |
| P-51 | `lib/blog.ts:2544` | $30 | "is best provider" post: comparison table | Rewrite |
| P-52 | `lib/blog.ts:2783` | $7.08 | IPTV vs subscriptions post: body text | Rewrite |
| P-53 | `lib/blog.ts:2830` | $85 | IPTV vs subscriptions post: "The Math" box | Rewrite |
| P-54 | `lib/blog.ts:2872` | $7.08, $85 | IPTV vs subscriptions post: cost table | Rewrite |
| P-55 | `lib/blog.ts:2915` | $7.08 | IPTV vs subscriptions post: FAQ answer | Rewrite |
| P-56 | `lib/blog.ts:2933` | $7.08 | IPTV vs subscriptions post: conclusion | Rewrite |

### Automatically derived (no separate edit)
Plan cards and their per-month line, and the WhatsApp order message, follow `lib/plans.ts`.

### Text that depends on price (not counted; must be recalculated or removed)
- Savings claims in `lib/blog.ts`: lines 482, 664, 704, 705, 773, 825, 841, 851, 864, 997, 1109, 2557, 2691, 2757, 2783, 2880, 2915, 2924, 2933, 2943.
- "90% lower cost" (`lib/blog.ts:850`).
- `priceValidUntil: 2027-12-31` in both JSON-LD offer sets.

### Decisions needed before the price change
1. **Monthly prices.** The blog lists monthly plans; the new list has none.
2. **Plan names.** The blog calls the 2-device plan "Premium"; cards use Starter, Value and Ultimate for durations, not device counts.
3. **Per-month rounding.** $59.99 / 12 shows as $5.00; $42.99 / 6 is $7.165.
4. **"Starting at" wording.** The lowest total becomes $27.99; the lowest monthly equivalent becomes $5.00.
