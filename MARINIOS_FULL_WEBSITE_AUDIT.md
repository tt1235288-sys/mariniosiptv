# Marinios IPTV — Full Website Audit (Phase 1)

| | |
|---|---|
| Audit date | 17 December 2026 |
| Code audited | branch `main`, commit `1a84218` (2026-10-06) |
| Live site checked | https://www.mariniosiptv.vip (sitemap dates match the audited commit) |
| Scope | Analysis only. No code, configuration, dependency or data was changed. This report is the only file added to the project. |

**Status labels used throughout:** **Confirmed** (seen in code and/or reproduced), **Potential** (inferred, not reproduced), **Missing info**, **External** (needs verification outside the repository).

---

## A. Executive Summary

The website is a **static marketing site and blog**. It is not yet an e-commerce system. There is no database, account system, cart, checkout, payment integration, order record, email sending or digital delivery. Every "Get Plan" button opens `http://support-tv.online/?text=…`, which redirects to a WhatsApp chat with `+212 723 870 095`. Everything after that click happens outside the codebase and could not be audited.

What works: all 13 sitemap URLs and the legal pages load, TypeScript type-checks cleanly, HTTPS and HSTS are in place, no secrets were found, and no horizontal overflow appeared at mobile, tablet or desktop widths on the pages tested.

What is seriously wrong:

1. **Customers cannot reach you by the published routes.** The contact form discards messages while showing "Message Sent Successfully", the domain has no mail (MX) records, the phone number is a placeholder, and "Start Chat" does nothing. WhatsApp is the only working channel.
2. **Orders arrive incomplete.** The WhatsApp message carries only the duration, not the number of devices or the price.
3. **The site contradicts itself** on what each plan contains, on the refund terms, on catalogue size and on ratings.
4. **It claims things the code does not support:** card checkout, PCI compliance, instant email activation, a free trial, 4.9/5 from thousands of reviews, "certified partner" logos of major broadcasters.
5. **The framework version has published critical security advisories.**
6. **The right to distribute the advertised content is not evidenced anywhere**, and the site's own blog says both that the service is legal and that it operates "without clear licensing information". This needs an answer before commerce features are built.

Issue count: **7 Critical, 15 High, 17 Medium**, plus Low and Informational items (section P).

---

## B. Technology Stack

| Area | What is used (locked version) |
|---|---|
| Framework | Next.js 15.5.19, App Router, `output: 'standalone'` |
| UI | React 19.2.7, TypeScript 5.9.3 |
| Styling | Tailwind CSS 4.1.11 via PostCSS, one global stylesheet |
| Animation | `motion` **and** `framer-motion` 12.40 (same library twice) |
| Icons / map | `lucide-react`; `react-simple-maps` 3.0 with map data loaded from jsDelivr |
| Fonts | Poppins, Montserrat via `next/font/google` |
| Analytics | Google Analytics 4 (`G-6NR51QZXKL`) via `@next/third-parties` |
| Hosting (observed) | Vercel (response headers) |
| Package manager | pnpm (`pnpm-lock.yaml`) |
| Database / auth / payments / email | **None** |
| Tests | **None** (no test files, runner or script) |
| Origin | Google AI Studio template (`package.json` name `ai-studio-applet`, `README.md`, `metadata.json`, `.env.example`) |

**Environment variables.** `.env.example` lists `GEMINI_API_KEY` and `APP_URL`; no application code reads either. The only `process.env` use is `DISABLE_HMR` in `next.config.ts`. No `.env` file is present, and none appears in git history.

---

## C. Project Architecture

```
Browser ──► Vercel (pre-rendered pages + image optimiser)
   │
   ├─ Buy buttons ───────► http://support-tv.online/?text=…  ─302─► wa.me/212723870095
   ├─ Chat widget ───────► https://support-tv.online/?text=… ─302─► wa.me/212723870095
   ├─ Setup "WhatsApp" ──► live-support.netlify.app ─302─► support-tv.online ─302─► wa.me
   ├─ Contact form ──────► nowhere (1.5 s timer, then "success")
   └─ Third parties: Google Analytics, jsDelivr (map), YouTube (embeds)
```

| Part | Location | Notes |
|---|---|---|
| Entry point / global layout | `app/layout.tsx` | Metadata, 7 JSON-LD blocks, header, footer, splash, top loader, analytics, chat widget |
| Pages | `app/**/page.tsx` | 10 routes + blog template + 404 |
| Route metadata | `app/pricing/layout.tsx`, `app/setup/layout.tsx`, `lib/seo.ts` | |
| Components | `app/components/*` (12 files) | |
| Content | `lib/blog.ts` (about 3,000 lines, 9 posts as HTML strings with inline `<style>`) | No CMS |
| SEO files | `app/sitemap.ts`, `app/robots.ts` | |
| API routes, server actions, middleware | **None** | |
| Error handling | `app/not-found.tsx` only; no `error.tsx` or `global-error.tsx` | |
| Static assets | `public/img` (148 files, about 34 MB) | |

**Duplicated logic**
- Prices and plan contents are hardcoded in at least four places: `PricingSection.tsx`, the comparison table in `app/pricing/page.tsx`, and JSON-LD in both `app/layout.tsx` and `app/pricing/layout.tsx`. The blog repeats them again.
- The FAQ accordion is implemented twice (`components/FAQ.tsx`, `FAQItem` in `app/pricing/page.tsx`).
- The homepage comparison table is written twice (desktop and mobile data arrays).
- `ESLint` is configured twice (`.eslintrc.json`, `eslint.config.mjs`).

**Unused code:** `lib/channels.ts`, `lib/epg.ts`, `lib/utils.ts`, `hooks/use-mobile.ts`.

**Dependencies with no import in the source:** `@google/genai`, `@hookform/resolvers`, `@next/bundle-analyzer`, `@vercel/analytics`, `@vnedyalk0v/react19-simple-maps`, `d3-geo`, `next-seo`, `next-sitemap`, `react-countup`, `react-share`, `react-svg-worldmap`, `swr`, `topojson-client`, `class-variance-authority`, `tw-animate-css`, `@tailwindcss/typography`, `firebase-tools` (`clsx` and `tailwind-merge` are used only by the unused `lib/utils.ts`).

---

## D. Website Pages Audit

All routes returned HTTP 200 unless stated. "Canonical → home" means the page tells search engines it is a copy of the homepage.

| Route | Purpose | Main findings (see section P) |
|---|---|---|
| `/` | Landing: hero, partners, steps, stats, sliders, pricing, map, comparison, testimonials, FAQ, blog | Unsupported claims; partner logos (C-07); "20K+ Live Channels" in the final panel vs "15K+" above it; "$15/month" and "Unlimited devices" vs pricing; "Start 4K Streaming Trial" with no trial; 440 KB HTML, LCP 4.05 s in lab |
| `/pricing` | Plans, features, comparison, FAQ | Device choice lost in order (C-02); plan contradictions (H-01); "Cancel Anytime" and "no questions asked" (H-02); duplicate `id="pricing-section"`; two Product and two FAQ schemas |
| `/setup` | Device tutorials, video, support | Tutorial video returns 404 (H-09); describes a checkout and email that do not exist; asks users to enable ADB debugging and sideload an app by numeric code (H-10) |
| `/blog` | Post index | Double brand in title; all card images eager for first three |
| `/blog/[slug]` (9 posts) | Articles | Broken links to `/sports`, `/technology`, `/faq` (M-01); conflicting prices, counts, ratings and legality statements; titles truncated with "..."; unoptimised images up to 3.2 MB |
| `/contact` | Form and contact details | Form sends nothing (C-03); placeholder phone and dead chat button (H-07); no page metadata (uses the homepage title); canonical → home |
| `/about` | Company story | No company identity; unverifiable statistics; canonical → home; `CheckCircle` imported at the bottom of the file |
| `/terms` | Terms | Canonical → home; governing law is a domain name; no subscription duration, delivery or device terms |
| `/privacy` | Privacy | Canonical → home; describes controls and account features that do not exist (H-08) |
| `/refund-policy` | Refunds | Canonical → home; conflicts with other pages; refers to recurring billing and a trial |
| `/dmca` | Copyright notices | Canonical → home; **not linked from anywhere** on the site; describes the service as a directory of public streams (C-06) |
| 404 | Not found | Correct status and `noindex`; hotlinks an Unsplash fallback image |
| `/llms.txt` | AI summary file | **404**: the file is in `app/`, not `public/` |

**Not implemented:** product detail pages, cart, checkout, order confirmation, login, registration, customer dashboard, cookie policy.

**States and language.** Dynamic sections have loading placeholders. There is no error state for a failed map download and no real error state for the contact form (the failure branch cannot be reached). The site is English only, so there are no translations to check.

---

## E. Digital Commerce Assessment

### Physical-commerce logic found
No shipping address, shipping cost, inventory, weight or parcel tracking appears in any form or screen. It appears **only in structured data**, in `app/pricing/layout.tsx`, repeated for all three offers:

| Field | Value | Verdict |
|---|---|---|
| `shippingDetails` → `OfferShippingDetails` | rate 0 USD | Remove |
| `deliveryTime` → `ShippingDeliveryTime`, `handlingTime`, `transitTime` | 0–1 h / 0 h | Remove |
| `hasMerchantReturnPolicy.returnMethod` | `ReturnByMail` | Wrong: nothing can be mailed back |
| `hasMerchantReturnPolicy.returnFees` | `FreeReturn` | Remove with the above |

`availability: OnlineOnly` is not a physical-shipping concept and can stay.

### Expected digital model compared with what exists

| Group | Expected | Present today |
|---|---|---|
| Customer | name, email, billing only if needed, country | Nothing is collected. The contact form asks name and email, then discards them |
| Product | ID, name, description, duration, price, currency, status, delivery method | Name, duration and price hardcoded in components; no ID, status or delivery method; currency only as a `$` sign and in JSON-LD |
| Order | ID, customer, product, quantity, subtotal, discount, tax, total, currency, payment status, order status, dates | **None** |
| Delivery | status, method, reference, timestamp, error, notification | **None** |
| Subscription | reference, start, expiry, duration, activation, renewal | **None** |

The device count (1–3) behaves like a product variant but is not passed anywhere (C-02).

---

## F. Payment and Checkout Assessment

| Step | Implementation in this codebase |
|---|---|
| 1. Select product | Device toggle and plan button in `PricingSection.tsx` |
| 2. Start checkout | `handleWhatsAppRedirect(months)` opens `support-tv.online` |
| 3. Order created | **None** |
| 4. Payment initiated | **None** |
| 5. Provider processes | **None** |
| 6. Confirmation received | **None** (no webhook) |
| 7. Server verifies | **None** (no server code) |
| 8. Order updated | **None** |
| 9. Fulfilment | **None** |
| 10. Customer notified | **None** |
| 11. Records stored | **None** |

**Payment provider integrations: none.** Footer logos (PayPal, Bitcoin, Visa, Mastercard), the pricing FAQ (adds American Express, Discover), "100% encrypted checkout" and "PCI-compliant payment gateways" describe a checkout that is not in this project (H-03).

Webhooks, signature checks, duplicate handling, amount or currency tampering and race conditions cannot be assessed because there is no code for them. There is no path by which this website itself releases a product without payment, because it releases nothing. Whether the manual WhatsApp process verifies payment before sending credentials is **Missing info**.

**What could be checked (Confirmed):** the order message is plain text the customer can edit before sending. Any price in a future message must be treated as a request, not as proof of what is owed.

**Current price matrix** (`PricingSection.tsx`, USD):

| Devices | 3 months | 6 months | 12 months |
|---|---|---|---|
| 1 | 30 | 50 | 80 |
| 2 | 50 | 80 | 120 |
| 3 | 70 | 105 | 150 |

---

## G. Database Assessment

There is **no database**: no client library, schema, migration, connection string or data-access code. No tables, keys, indexes or constraints exist to assess. Content lives in source files (`lib/blog.ts`, component arrays), so every price or content change needs a code deployment.

A database is only needed if ordering moves onto the website. A starting point for that (not implemented): `customers`, `products`, `prices` (per duration and device count), `orders`, `payments` (unique provider event ID), `fulfilments`, `subscriptions`, `notifications`.

---

## H. API and Backend Assessment

No custom API routes, route handlers, server actions or middleware exist.

| Endpoint | Method | Source | Notes |
|---|---|---|---|
| `/sitemap.xml` | GET | `app/sitemap.ts` | Omits six public pages (M-06) |
| `/robots.txt` | GET | `app/robots.ts` | Disallows `/api/`, which does not exist |
| `/_next/image` | GET | Framework image optimiser | Subject of the image advisories in C-05. `remotePatterns` allows `picsum.photos`, used by no rendered page |

Missing as a result: server-side validation, rate limiting, spam protection and logging for anything a visitor submits.

---

## I. Security Assessment

| Check | Result |
|---|---|
| Authentication, sessions, passwords, file uploads | Not present |
| SQL injection, CSRF | No server input or database, so not applicable today |
| XSS | `dangerouslySetInnerHTML` is used for JSON-LD and blog HTML, all from source files. **Potential** risk only if content later comes from users or a CMS |
| Secrets | None found in tracked files; no `.env` in history |
| Customer data | The website stores none. Data goes to WhatsApp and Google Analytics |
| Transport | HTTPS with HSTS on the site; **order links use plain HTTP** (H-05) |
| Security headers | No CSP, `X-Frame-Options`, `X-Content-Type-Options`, `Referrer-Policy` or `Permissions-Policy` (M-09) |
| Tab safety | `window.open` in `FloatingWhatsApp.tsx:79` lacks `noopener` (H-05) |
| Dependencies | Next.js and others vulnerable (C-05, M-10) |

No intrusive or destructive testing was performed.

---

## J. Email and Digital Delivery Assessment

The project sends **no email of any kind**: no provider, template, queue or status tracking. Order confirmation, payment receipt, delivery instructions and renewal reminders do not exist in code.

The site nevertheless promises: "instant email activation" (homepage), credentials "within 1-2 minutes" (`/setup`), "a confirmation email" after the contact form, and "renewal reminders" (pricing FAQ). Whether any of these are sent by hand is **Missing info**.

Inbound mail is broken as well: neither `mariniosiptv.vip` nor `www.mariniosiptv.vip` has MX records (C-04).

---

## K. SEO and Structured Data Assessment

### Metadata (measured on the live site)

| Problem | Pages | ID |
|---|---|---|
| Canonical and `og:url` point to the homepage | `/about`, `/contact`, `/privacy`, `/terms`, `/refund-policy`, `/dmca` | H-11 |
| Homepage title and description reused | `/contact` (and 404) | H-11 |
| Brand appears twice or three times in `<title>` | `/pricing`, `/setup`, `/blog`, `/about`, `/privacy`, `/terms`, `/refund-policy`, `/dmca` | M-02 |
| Title and description cut with "..." | all 9 posts | M-02 |
| `verification.google` holds the Analytics ID, not a Search Console token | all | M-03 |
| `og:image` declared 1200×630; file is 1536×1024 and shows another product's branding ("IPTV Smarters") | most | M-04 |

Each tested page has one H1. Image `alt` attributes are present but often keyword-stuffed (partner and slider images). The contact page skips one heading level.

### Structured data

Every page inherits seven blocks from `app/layout.tsx`, so `/privacy` also declares itself a Product with offers and reviews, an FAQ page and an Article. `/pricing` has 10 blocks and `/setup` 11.

| Type | Assessment |
|---|---|
| Organization | `contactOption: TollFree` with no telephone; logo is a promotional picture; `sameAs` profiles are **External** (footer icons link to `#`); duplicated on `/pricing`, `/setup` |
| WebSite | `SearchAction` points to `/search`, which returns 404. Google removed the sitelinks search box in November 2024 |
| Product / Offer | **Misleading ratings** (4.9 with 5000 reviews sitewide, 5420 on `/pricing`); no visible or verifiable reviews; physical shipping fields; plan descriptions differ from the page |
| Service | Duplicates the Product offers |
| FAQPage | Sitewide block asks questions not shown on the page. **Google stopped showing FAQ rich results in May 2026**, so this markup no longer earns a Google result feature |
| HowTo (`/setup`) | Google retired HowTo rich results in 2023; `estimatedCost` 7.08 matches no price |
| Article | On every page with fixed dates; should exist only on posts |
| BlogPosting | Appropriate. Publisher logo is the post's cover image; `image` in the blog index is a relative path |
| BreadcrumbList | Only on `/setup` and `/blog`; posts have none |

**Recommendation:** Organization and WebSite once; BlogPosting and BreadcrumbList on posts; Product with Offer only on `/pricing`, without ratings unless real visible customer reviews exist, and without shipping fields. Whether `/pricing` qualifies for Google's merchant listing is **External**: Google's guidance is aimed at pages where the product can be bought, and here the purchase happens in a chat.

### Crawling and indexing
- `robots.txt` allows indexing; sitemap lists 13 URLs, with static pages dated at build time.
- `/dmca` is orphaned; `/llms.txt` returns 404.
- `http://` and the apex domain correctly redirect (308) to `https://www.`
- No pagination (9 posts) and no destination or product landing pages.
- The web app manifest describes a different product (M-05).

---

## L. Performance Assessment

### Measured (lab, one run each, headless Chrome, 390×844, 4× CPU slowdown, about 1.6 Mbps / 150 ms, cold cache)

| Page | FCP | LCP | CLS | Requests | Transferred (first 16 s) |
|---|---|---|---|---|---|
| `/` | 2.71 s | **4.05 s** (the H1) | 0.001 | 62 | 749 KB |
| `/pricing` | 1.87 s | 2.32 s (hero image) | 0.001 | 39 | 486 KB |

| Weight (homepage) | Value |
|---|---|
| HTML | 440 KB raw, about 40 KB gzip; 2,346 DOM elements; 105 `<img>` |
| JavaScript | 14 files, 965 KB raw, about 269 KB gzip (includes a legacy polyfill of about 39 KB that modern browsers skip) |
| CSS | about 15 KB gzip |
| Server response | about 0.15 s for cached pages |

INP was **not measured** (it needs real interaction data). These are lab figures, not field Core Web Vitals.

### Causes and likely costs (from code; **Potential** unless measured above)
- The H1 is wrapped in `FadeIn`, so the server sends it at `opacity:0` (63 such elements on the homepage). It appears only after JavaScript runs, which is consistent with the measured LCP. Without JavaScript much of the page stays invisible.
- `SplashLoader` covers the page for 750 ms after hydration.
- `app/page.tsx` is entirely a client component.
- Blog images are plain `<img>` tags inside HTML strings, bypassing optimisation: `article-2/image-3.webp` is 3.2 MB; post 1 carries 3.9 MB of images, post 6 3.0 MB.
- Three endless sliders (72 cards) plus a partner slider and an animated map run continuously.
- The map fetches 756 KB of data (205 KB compressed) from jsDelivr.
- Montserrat is loaded with several weights, but no style references `--font-montserrat`.
- 25 files (about 3 MB) in `public/` are never referenced.

Code quality: strict TypeScript passes; `any` is used in slider and step components; page files are large and mix data with layout.

---

## M. UI/UX Assessment

Checked in headless Chrome at 390×844, 820×1180 and 1440×900 on `/`, `/pricing`, `/setup`, `/contact`, `/blog`, one post and `/about`. Not tested: real phones, Safari, Firefox.

**Good:** consistent visual design, no horizontal page overflow, a clear mobile menu, readable pricing cards.

**Problems**
- The "Need help? Chat with us!" bubble reappears every 10 seconds and covers buttons and card text on small screens (L-02).
- Wide tables in blog posts are cut off on mobile with no hint that they scroll.
- The mobile menu does not close with Escape and does not trap focus (M-12). Contact and video pop-ups have no dialog role or focus handling.
- Small grey text (`text-white/30`, `/40`) has a calculated contrast of about 2.5:1 and 3.7:1, below the 4.5:1 guideline.
- Sliders move forever, cannot be paused, ignore reduced-motion settings, and put 72 look-alike "Play" buttons in the keyboard order. A "Play" button actually scrolls to pricing.
- `prose` classes on posts and legal pages do nothing because the typography plugin is not loaded (M-13).
- The chat widget imitates a live chat; typed text is only forwarded to WhatsApp.
- The subject dropdown on `/contact` has its arrow removed.

---

## N. Legal and Business Information Assessment

This is not legal advice. A qualified lawyer should review the items marked **External**.

| Required information | State |
|---|---|
| Legal business name, address, registration | **Missing** everywhere |
| Contact details | Email undeliverable, phone placeholder; WhatsApp number never shown as text |
| Terms | Generic; governing law unusable ("laws applicable to www.mariniosiptv.vip") |
| Privacy | Inaccurate (H-08); no legal basis, controller identity or international transfer (WhatsApp, Google) |
| Refunds | Contradictory (H-02) |
| Subscription and renewal | "100% prepaid" in one place, "recurring subscription … next billing cycle" in another |
| Cookies | No policy and no consent step; analytics loads immediately |
| Delivery expectations | "Instant" and "1-2 minutes", with no process in code |
| Licensing disclosure | None; statements conflict (C-06) |

**Claims that cannot be verified from the project (External):** "#1 Rated"; 20,000+ subscribers; 4.8 and 4.9 star ratings from 5,000+ reviews; three named testimonials; 99.9% uptime and "SLA guaranteed"; 100+ countries and 150+ server locations; per-country server counts on the map (they total 259); VPN included; "uncompressed" 4K; two-factor administration and security audits; 24/7 support; the support agent photo (`profile.webp`: confirm the person consented); "Certified Partner" logos; rights to the film and sports artwork in the sliders.

---

## O. Testing Results

| # | Command / check | Result | Notes and impact |
|---|---|---|---|
| 1 | `npm run lint` | **Failed**, exit 2: `Cannot find module 'debug'` | `node_modules` links point to `C:\Users\Admin\Desktop\mariniosiptv-main\…`, which no longer exists (the folder was moved). Local lint, build and dev will fail until dependencies are reinstalled |
| 2 | ESLint results | **Not obtained** | Follows from 1. Builds skip lint anyway (`eslint.ignoreDuringBuilds`) |
| 3 | `tsc -p <temporary config outside the project>` | **Passed**, exit 0 | Existing compiler, imports mapped to the package store |
| 4 | `next build` | **Not run** | Needs a working install and writes into the project. Indirect evidence: the live site was built from this commit's date |
| 5 | Unit / integration tests | **None exist** | |
| 6 | `pnpm audit` (lockfile copy) | **184 advisories:** 6 critical, 85 high, 82 moderate, 11 low | |
| 7 | `pnpm audit --prod` | **93:** 5 critical, 33 high, 49 moderate, 6 low | Several arrive through the unused `@google/genai` |
| 8 | Live crawl of sitemap and legal pages | All 200; 404 for unknown URLs | |
| 9 | Internal link check | 404: `/sports`, `/technology`, `/faq`, `/llms.txt` | |
| 10 | YouTube oEmbed | `9pZOoS-1NHg` and `DexRIyQ07SU` **404**; other two OK | |
| 11 | DNS MX (Google and Cloudflare resolvers) | **No records** | |
| 12 | Contact form submit in browser | "Success" shown, **no network request** | |
| 13 | Plan buttons in browser (`window.open` intercepted) | Message holds duration only, also after selecting 3 devices | No WhatsApp chat was opened |
| 14 | "Start Chat" button | No window, request or navigation | |

Browser tests blocked Google Analytics so they would not appear in your statistics.

---

## P. Prioritized Problem List

### CRITICAL

#### C-01 · Contact and legal requests are silently lost: form
- **What / status:** Confirmed. The contact form is simulated.
- **Where:** `/contact`, `app/contact/page.tsx:135-152`.
- **Evidence:** `await new Promise(resolve => setTimeout(resolve, 1500))` then success popup; browser test showed no request.
- **Impact:** Sales, support and refund messages vanish while the customer is told they will get a reply in 24 hours.
- **Fix:** Send through a server action or form service with validation, spam protection and a real error state. Until then, replace the form with the WhatsApp link.
- **Dependencies / risks:** Needs an email or ticket provider and a working mailbox (C-04).

#### C-02 · Orders do not say what was chosen
- **What / status:** Confirmed. Device count and price are dropped.
- **Where:** `app/components/PricingSection.tsx:30-34`.
- **Evidence:** Message is "…subscription for 12 months." even with "3 Devices" ($150) selected.
- **Impact:** Wrong price quoted, wrong product delivered, disputes; no way to reconcile.
- **Fix:** Include plan name, duration, devices, price and currency, ideally from one product catalogue.
- **Dependencies / risks:** The message is editable by the customer; staff must check the price.

#### C-03 · There is no order record, payment verification or delivery tracking
- **What / status:** Confirmed. Sales exist only in a chat thread.
- **Where:** `PricingSection.tsx`; whole project.
- **Evidence:** No database, server code, payment integration or email (sections F, G, J).
- **Impact:** No proof of purchase, payment verification, expiry tracking or recovery if the WhatsApp account or number is lost.
- **Fix:** Short term, keep a written order register outside the site. Long term, on-site checkout with verified webhooks (roadmap phase 6).
- **Dependencies / risks:** Depends on C-06; payment providers may refuse the business category.

#### C-04 · Published email addresses cannot receive mail
- **What / status:** Confirmed by DNS.
- **Where:** `support@`, `legal@`, `privacy@`, `dmca@` on `/contact`, `/terms`, `/privacy`, `/refund-policy`, `/dmca`.
- **Evidence:** No MX records on the apex or `www` (two public resolvers). Visible text also reads `legal@www.mariniosiptv.vip` while links use the apex; the refund page links the `www` form.
- **Impact:** Refund, privacy and copyright notices bounce.
- **Fix:** Set up mail for the apex domain, add MX, SPF, DKIM and DMARC, and use one address form everywhere.
- **Dependencies / risks:** DNS is at Vercel; needs a mail provider.

#### C-05 · Next.js version has critical security advisories
- **What / status:** Confirmed version; exploitability on your hosting is **External**.
- **Where:** `pnpm-lock.yaml` (`next@15.5.19`, `sharp@0.34.5`).
- **Evidence:** GHSA-2464-fhr4-w9xw (image optimiser, SVG, remote code execution on glibc Linux), GHSA-2xp9-vwfh-vxw4 (AVIF), GHSA-p293-qw3h-jr36 (Windows-hosted servers), plus high-severity DoS and SSRF items.
- **Impact:** Possible server compromise for self-hosting. The production site is on Vercel, which may mitigate some; **your Windows computer is affected** if `next dev` or `next start` is reachable from a network.
- **Fix:** Upgrade to Next.js 15.5.29 or later and `sharp` 0.35.5 or later, then build and retest.
- **Dependencies / risks:** Patch-level upgrade, low risk; needs a clean install (M-11).

#### C-06 · Right to distribute the advertised content is not established
- **What / status:** **External**; the contradictions are Confirmed.
- **Where:** Sitewide; `/dmca`; blog posts in `lib/blog.ts`.
- **Evidence:** The site sells 15,000–25,000 channels (named: HBO, ESPN, Sky Sports, BeIN, DAZN and others), all PPV events and 60,000–100,000 titles for $30–$150. `/dmca` says it is "a directory of streams that are publicly available on the internet". One post says it "operates without clear licensing information" (`lib/blog.ts:2081`); another says it is "a legal IPTV service provider" (`lib/blog.ts:2669`). No licence or distributor agreement is referenced.
- **Impact:** If rights are not held: copyright liability, domain and hosting takedown, payment-processor and ad bans, loss of search visibility. This outweighs every technical issue. A DMCA page or disclaimer does not remove it.
- **Fix:** Obtain written distribution rights or an authorised-reseller agreement covering the advertised content and territories, have a lawyer review, and make every page consistent with what that document allows. If rights cannot be shown, stop offering the unlicensed content.
- **Dependencies / risks:** Gates roadmap phase 6.

#### C-07 · Major brands presented as certified partners
- **What / status:** Confirmed usage; permission is **External**.
- **Where:** `app/components/PartnerSlider.tsx:16,35`; `public/img/partners/`.
- **Evidence:** LaLiga, HBO, AMC+, Premier League, NBA, Netflix, ESPN, Hulu, Disney and Sky Sports logos under "Supported Ecosystems & Partners", with alt text "Certified Partner Logo".
- **Impact:** Trademark and false-endorsement claims; consumer deception.
- **Fix:** Remove the section and the alt text unless written partnerships exist. Review the studio posters in the sliders the same way.
- **Dependencies / risks:** None technically.

### HIGH

#### H-01 · Plan contents contradict each other
- **Status / where:** Confirmed. `PricingSection.tsx:103-113`, `app/pricing/page.tsx:201-211`, `app/pricing/layout.tsx:104-186`.
- **Evidence:** All cards: 25,000+ channels, 100,000+ VOD, VPN included, devices as selected. Comparison table: 3 months 15,000+/60,000+, **no VPN**, 1 device; 6 months 18,000+/80,000+, no VPN, 2 devices; 12 months 3 devices. Elsewhere: 15,000+ and 60,000+; posts say 20,000+ and 40,000+.
- **Impact:** Customers cannot know what they buy; refund and misrepresentation exposure.
- **Fix:** One approved catalogue that every page and schema reads from.
- **Risks:** Owner must supply the true values.

#### H-02 · Refund terms contradict each other
- **Status / where:** Confirmed. `app/pricing/page.tsx:286`, `app/about/page.tsx`, `app/refund-policy/page.tsx:55,109-122`, pricing schema.
- **Evidence:** "full refund with no questions asked" against "changed your mind" being non-refundable; also "Cancel Anytime" for a prepaid product, and references to a trial and recurring billing that do not exist.
- **Impact:** Chargebacks and consumer-law exposure.
- **Fix:** Decide one policy; state it identically everywhere; include digital-delivery and withdrawal-right wording.
- **Risks:** Legal review.

#### H-03 · Payment claims with no payment system
- **Status / where:** Confirmed absence; external practice is **Missing info**. Footer, `/`, `/pricing`, `/terms`, `/privacy`.
- **Evidence:** "100% encrypted checkout", "PCI-compliant payment gateways", card, PayPal and crypto logos; buttons only open a chat.
- **Impact:** Misleading; risk if card details are ever taken in chat.
- **Fix:** State the real payment method and process. Never collect card numbers in chat.
- **Risks:** May reduce perceived trust until a real checkout exists.

#### H-04 · Ratings, reviews and testimonials are unsupported
- **Status / where:** Confirmed inconsistency; authenticity **External**. `app/layout.tsx:226-232,348`, `app/pricing/layout.tsx:88-94`, `app/page.tsx:553-557`, `lib/blog.ts`.
- **Evidence:** 4.9 from 5,000; 4.9 from 5,420; 4.8 from 5,000+; 4.2/5 in one post; testimonials are hardcoded strings.
- **Impact:** Google structured-data manual action; fake-review rules in the US, UK and EU.
- **Fix:** Remove ratings and testimonials unless they come from real, traceable customers.
- **Risks:** None technically.

#### H-05 · Order link is insecure and depends on a separate domain
- **Status / where:** Confirmed. `PricingSection.tsx:32`, `FloatingWhatsApp.tsx:79`, `app/setup/page.tsx:577`.
- **Evidence:** Plan buttons use `http://`; every path goes through `support-tv.online` (one through `live-support.netlify.app` first); the widget's `window.open` lacks `noopener`.
- **Impact:** A network attacker can redirect buyers; if the domain lapses or is taken over, orders go to someone else.
- **Fix:** Link straight to `https://wa.me/<number>`, from one constant, with `noopener,noreferrer`.
- **Risks:** Confirm you own the number and the redirect domains. If the redirect exists to change numbers quickly, keep a configurable setting instead.

#### H-06 · Advertised trial does not exist
- **Status / where:** Confirmed on the site. `app/layout.tsx:35` ("Start your trial today!"), `app/page.tsx:402-405` ("Start 4K Streaming Trial").
- **Evidence:** Both lead to paid plans.
- **Impact:** Bait-style advertising; visitor frustration.
- **Fix:** Offer a defined trial or remove the wording.
- **Risks:** None.

#### H-07 · Placeholder and dead contact options
- **Status / where:** Confirmed. `app/contact/page.tsx:349,363,474`.
- **Evidence:** `+1 (234) 567-890`; "Start Chat" has no handler.
- **Impact:** Destroys trust at the moment a customer needs help.
- **Fix:** Real number or none; wire or remove the button.
- **Risks:** None.

#### H-08 · No consent, and an inaccurate privacy policy
- **Status / where:** Confirmed. `app/layout.tsx:477`, `app/privacy/page.tsx`.
- **Evidence:** Analytics loads for every visitor with no consent step; no cookie policy; policy describes accounts, payment processing, two-factor administration and security audits that are not in the project; WhatsApp is not named.
- **Impact:** GDPR / ePrivacy exposure for EU and UK visitors.
- **Fix:** Consent control before analytics; rewrite the policy to match reality.
- **Risks:** Lower measured traffic after consent; legal review.

#### H-09 · Tutorial videos are unavailable
- **Status / where:** Confirmed. `/setup` (`app/setup/page.tsx:369,617`), posts in `lib/blog.ts`.
- **Evidence:** `9pZOoS-1NHg` (setup) and `DexRIyQ07SU` (posts) return 404.
- **Impact:** Paying customers cannot follow setup.
- **Fix:** Replace with videos you control.
- **Risks:** None.

#### H-10 · Setup instructions are inaccurate and ask for risky settings
- **Status / where:** Confirmed text; the app behind the code is **External**. `app/setup/page.tsx:34-58`.
- **Evidence:** "complete the secure checkout process … receive an email within 1-2 minutes"; enable Unknown Sources **and ADB Debugging**; install whatever Downloader code `83492` serves.
- **Impact:** Support load; ADB debugging exposes the device on the local network and is not needed for sideloading; an unknown download cannot be vouched for.
- **Fix:** Describe the real process; drop ADB debugging; name the app and publisher and verify the code.
- **Risks:** Depends on which player you support.

#### H-11 · Six pages declare themselves copies of the homepage
- **Status / where:** Confirmed live. `lib/seo.ts` (`canonical: '/'`), `app/layout.tsx:55-57`, `app/contact/page.tsx` (no metadata).
- **Evidence:** Canonical and `og:url` are the homepage on `/about`, `/contact`, `/privacy`, `/terms`, `/refund-policy`, `/dmca`.
- **Impact:** Those pages are likely dropped from search.
- **Fix:** Per-page canonical; remove the layout default; add contact metadata.
- **Risks:** Low.

#### H-12 · Misleading and physical-commerce structured data
- **Status / where:** Confirmed. `app/layout.tsx:152-426`, `app/pricing/layout.tsx`, `app/setup/layout.tsx`.
- **Evidence:** Sections E and K.
- **Impact:** Manual action risk; rich results lost.
- **Fix:** Rebuild as recommended in section K.
- **Risks:** Ratings stars disappear from any current results.

#### H-13 · Blog undermines the product
- **Status / where:** Confirmed. `lib/blog.ts`.
- **Evidence:** Own posts advise "completely legal alternatives" such as YouTube TV and list "legal uncertainty" as a drawback (lines 1994-2081); monthly price quoted as $15 and annual as $7–10 while 12 months is $6.67 per month.
- **Impact:** Lost sales and credibility.
- **Fix:** Editorial and legal pass over all nine posts after C-06 is answered.
- **Risks:** Rewrites may move rankings.

#### H-14 · Price comparisons do not match the price list
- **Status / where:** Confirmed. `app/page.tsx:494,499,522`.
- **Evidence:** "Starting at $15/month" (actual lowest is $6.67) and "Unlimited devices" (maximum offered is 3).
- **Impact:** Misleading advertising.
- **Fix:** Generate from the catalogue.
- **Risks:** None.

#### H-15 · No business identity
- **Status / where:** Confirmed. `/about`, `/terms`, footer.
- **Evidence:** No legal name, address or registration; unusable governing-law clause.
- **Impact:** Required by consumer law in many markets and by payment providers.
- **Fix:** Publish verified details.
- **Risks:** Owner input needed. Do not invent any.

### MEDIUM

| ID | Description and where | Evidence | Business impact | Fix | Dependencies / risks |
|---|---|---|---|---|---|
| M-01 | Broken links in posts (`lib/blog.ts`) | `/sports`, `/technology`, `/faq` return 404 | Dead ends, crawl waste | Point to real pages | None |
| M-02 | Doubled brand and truncated titles (`app/pricing/layout.tsx`, `app/setup/layout.tsx`, `lib/seo.ts`, `app/blog/[slug]/page.tsx`) | "… \| Marinios IPTV \| Marinios IPTV"; "Cau..." | Weak search snippets | Let the template add the brand once; write short titles per post | Ranking fluctuation |
| M-03 | Wrong Google verification value (`app/layout.tsx:124`) | Analytics ID used | Search Console may be unverified | Use the real token | Check current verification method first |
| M-04 | Share image and logo (`public/img/structer.png`) | 1536×1024, another product's branding, 288 KB | Poor previews, brand confusion | Own logo and 1200×630 image | Design asset |
| M-05 | Web manifest from another project (`public/img/favicons/site.webmanifest`, `browserconfig.xml`) | "TimerClock", "Free online timer…", red theme | Wrong name when installed | Rewrite both files | None |
| M-06 | Discovery gaps (`app/sitemap.ts`, `Footer.tsx`, `app/llms.txt`) | Six pages missing from sitemap; `/dmca` unlinked; `llms.txt` 404 | Poor indexing | Add entries and link; move file to `public/` | Fix H-11 first |
| M-07 | Homepage renders late (`app/page.tsx`, `AnimatedSection.tsx`, `SplashLoader.tsx`) | Lab LCP 4.05 s; H1 sent invisible | Bounce on mobile, ranking | Do not animate above the fold; remove splash; more server components | Visual change |
| M-08 | Heavy media (`lib/blog.ts`, sliders, map) | Images to 3.2 MB; 756 KB map data | Slow, costly data | Resize and compress; responsive images; static map | Image quality review |
| M-09 | No security headers (`next.config.ts`) | Headers absent live | Clickjacking and injection defence missing | Add headers, CSP in report-only first | A strict CSP can break analytics and embeds |
| M-10 | Vulnerable and unused dependencies (`package.json`) | 184 advisories; 17 unused packages | Risk, slow installs | Remove unused, then update | Retest build |
| M-11 | Local project cannot lint or build (`node_modules`) | Links point to the old folder | No safe testing before deploy | `pnpm install --frozen-lockfile`; add CI with lint, type check, build | Reinstall is a change: needs approval |
| M-12 | Keyboard and motion accessibility (`Header.tsx`, popups, sliders) | Escape does not close menu; no focus trap or reduced-motion handling; low-contrast text | Excludes users; legal exposure in some markets | Dialog semantics, pause control, contrast | Minor design change |
| M-13 | Typography styles inert (`app/globals.css`) | `prose` used, plugin never loaded | Unstyled tables and lists in places | Add `@plugin` or remove classes | Check post layout afterwards |
| M-14 | Delivery expectations (`/`, `/setup`, `FAQ.tsx`) | "Instant email activation" with no system | Complaints | State real timing and channel | Owner input |
| M-15 | Legal "Last Updated" is the build date (terms, privacy, refund pages) | `new Date().toLocaleDateString(…)` | Misstates when terms changed; weak in disputes | Hardcode the real revision date | None |
| M-16 | No automated tests or error boundary | No test files, no `error.tsx` | Regressions reach customers | Smoke tests for order links and pages; add boundaries | None |
| M-17 | Order funnel is not measured (`PricingSection.tsx`) | No analytics events | Cannot tell which plans or pages sell | Event on plan click | Respect consent (H-08) |

### LOW

| ID | Description and where | Evidence | Impact | Fix | Risk |
|---|---|---|---|---|---|
| L-01 | Duplicate ID (`/pricing`) | `pricing-section` on wrapper and section | Invalid HTML | Remove one | None |
| L-02 | Chat bubble covers content (`FloatingWhatsApp.tsx`) | Screenshots at 390 px | Missed taps | Show once, dismissible | None |
| L-03 | Social icons go nowhere (`Footer.tsx:43-59`) | `href="#"` | Looks unfinished | Real profiles or remove | None |
| L-04 | Template leftovers | AI Studio README, metadata, env example, HMR hook, package name | Confusion | Clean up | None |
| L-05 | Dead code and duplicate animation library | Section C | Maintenance | Delete; keep `motion` | Retest |
| L-06 | Unused images | 25 files, about 3 MB | Repository weight | Remove after review | Check external hotlinks |
| L-07 | Global CSS inside post HTML | `<style>` per post | Styles can leak to the page | Move to stylesheet | Visual check |
| L-08 | Embeds load eagerly | Blog iframes lack `loading="lazy"` | Slower posts | Add it | None |
| L-09 | `/favicon.ico` is 404 | Live check | Minor log noise | Add file | None |
| L-10 | External fallback on 404 page | Unsplash URL in `not-found.tsx` | Third-party dependency | Remove | None |

### INFORMATIONAL
- **I-01** Strict TypeScript check passes.
- **I-02** No secrets found in the repository or `.env` history.
- **I-03** HTTPS redirects and HSTS are correct.
- **I-04** No login or database means no stored-credential risk today.
- **I-05** A static site is a sound base; a checkout can be added without rewriting the pages.

---

## Q. Recommended Development Roadmap

Nothing below has been implemented.

### Phase 2A — Owner decisions (no code)
- **Objective:** establish the facts the site must state.
- **Items:** distribution rights (C-06); partner and artwork permissions (C-07); true plan contents, refund policy, trial; real reviews if any; business identity; mailbox; WhatsApp number and domain ownership.
- **Dependencies:** lawyer, supplier documents. **Risk:** answers may change what can be sold. **Outcome:** one signed-off fact sheet.

### Phase 2B — Urgent fixes (can start now)
- **Objective:** stop losing customers and close security gaps.
- **Items:** C-01, C-02, C-04, C-05, H-05, H-07, H-09, M-05, M-11.
- **Files:** `contact/page.tsx`, `PricingSection.tsx`, `FloatingWhatsApp.tsx`, `setup/page.tsx`, manifest, lockfile, DNS.
- **Dependencies:** clean install; mail provider. **Risk:** low. **Outcome:** messages and orders arrive complete; patched framework.

### Phase 3 — Truthful content and compliance
- **Objective:** every claim is accurate and consistent.
- **Items:** C-07, H-01–H-04, H-06, H-08, H-10, H-13–H-15, M-14, M-15.
- **Files:** new `lib/catalog.ts`, pricing components, legal pages, `lib/blog.ts`, consent banner.
- **Dependencies:** phase 2A. **Risk:** weaker marketing copy, short-term ranking change. **Outcome:** consistent, defensible site.

### Phase 4 — Technical SEO
- **Items:** H-11, H-12, M-01–M-04, M-06.
- **Files:** `lib/seo.ts`, layouts, `sitemap.ts`, blog template.
- **Dependencies:** catalogue from phase 3. **Risk:** temporary re-indexing movement. **Outcome:** correct canonicals and honest markup.

### Phase 5 — Performance, accessibility, code health
- **Items:** M-07–M-10, M-12, M-13, M-16, M-17, Low items.
- **Dependencies:** phase 2B tooling. **Risk:** visual regressions; add smoke tests first. **Outcome:** mobile LCP under 2.5 s as a target, smaller dependency tree, CI.

### Phase 6 — Digital commerce (only if C-06 is resolved in writing)
- **Objective:** real orders, payments and delivery.
- **Features:** database (section G), hosted checkout from a provider that accepts the business, server-computed prices, signed and idempotent webhooks, order states, fulfilment after verified payment only, transactional email with delivery status, admin view, refunds. No shipping address.
- **Files:** new `app/api/**`, data layer, checkout and confirmation pages.
- **Dependencies:** phases 2A–3, provider approval, legal pages. **Risk:** highest; handles money and personal data. **Outcome:** traceable, verifiable sales.

---

## Limitations of this audit
- No access to the WhatsApp sales process, Vercel dashboard, DNS registrar, Google Analytics or Search Console.
- `next build` and ESLint were not run (section O).
- Blog posts were checked by script and targeted reading, not proofread line by line.
- Performance figures are single lab runs; no field data, Lighthouse score or INP.
- No real devices or non-Chrome browsers. Social profiles were not verified.
- External facts (licences, reviews, statistics, partnerships) cannot be confirmed from a codebase.
