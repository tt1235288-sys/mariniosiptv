# Marinios IPTV: remaining work plan

**Date:** 2026-12-24. Evidence and inventory: `MARINIOS_CURRENT_STATE_REPORT.md`.
IDs `C-`, `H-`, `M-` match `MARINIOS_FULL_WEBSITE_AUDIT.md`; `N-` are new or restated here.
**No phase starts without your approval.**

## Before Phase 2 (recommended)

| ID | Severity | File | Evidence | Status | Action | Depends on |
|---|---|---|---|---|---|---|
| N-01 | Critical | working tree | 18 modified and untracked files; live site is old | Open | Commit on a branch, test a Vercel preview, then deploy | Your approval |

## Phase 2: SEO audit (analysis and proposals only)

| ID | Severity | File | Evidence | Status | Recommended action | Depends on |
|---|---|---|---|---|---|---|
| H-11 | High | `lib/seo.ts` | Six pages canonicalise to `/`; `og:url` is the homepage | Still present | Self canonical per page | None |
| H-12 | High | `app/layout.tsx`, `app/pricing/layout.tsx` | Product, shipping and return-by-mail markup on every or pricing page | Still present | One schema set per page type | H-04 |
| H-04 | High | `app/layout.tsx:227-230,348`, `app/pricing/layout.tsx:89-91`, `app/about/page.tsx:54`, `lib/blog.ts:997,2623`, `app/page.tsx:554-556` | 4.8 and 4.9 ratings; 5,000 vs 5,420 reviews; testimonials | Still present | Remove unless real, sourced reviews exist | Owner evidence |
| N-02 | High | `app/layout.tsx` | `SearchAction` to `/search`, which is 404 | Still present | Remove the action | None |
| M-06 | Medium | `app/sitemap.ts`, `Footer.tsx`, `app/llms.txt` | 6 pages missing; `/dmca` unlinked; `llms.txt` 404 | Still present | Add entries and link; serve from `public/` | H-11 |
| M-02 | Medium | `lib/seo.ts`, pricing and setup layouts, `app/blog/[slug]/page.tsx` | Repeated brand; cut titles; contact shares home title | Still present | Unique short titles | None |
| M-03 | Medium | `app/layout.tsx:124` | Analytics ID as verification token | Still present | Use the Search Console token | Search Console access |
| M-04 | Medium | `public/img/structer.png` | Other branding; wrong declared size | Still present | Own logo and 1200×630 image | Design asset |
| N-03 | Medium | `app/layout.tsx:174-179` | Four social profiles in `sameAs` | Still present | Keep only owned profiles | Owner confirmation |
| N-04 | Medium | `app/setup/layout.tsx` | HowTo includes code `83492`, account signup, cost 7.08 | Still present | Align with the real process | H-10 |
| N-05 | Low | `app/layout.tsx`, `app/pricing/layout.tsx` | Twitter handle `@Marinios IPTV` contains a space | Still present | Real handle or remove | N-03 |
| M-07, M-08 | Medium | home, sliders, `lib/blog.ts` | Earlier lab LCP 4.05s; large images | Not verified today | Measure again | Deploy (N-01) |

Indexing directives stay as they are. The 404 remains `noindex`.

## Phase 3: logic and UX audit

| ID | Severity | File | Evidence | Status | Recommended action | Depends on |
|---|---|---|---|---|---|---|
| C-06 | Critical | site-wide | Distribution rights not established | Not verified | Separate review; does not block other work | Agreements |
| C-07 | Critical | `app/components/PartnerSlider.tsx:16,35` | "Certified Partner Logo" on brand logos | Still present | Remove unless documented | Agreements |
| C-03 | Critical | whole order flow | No order record or payment check | Still present | Define a manual process first | C-06 |
| N-06 | High | `app/page.tsx:158`, `app/about/page.tsx:170`, `FAQ.tsx:27`, `app/setup/page.tsx:35,143`, `lib/blog.ts` | Checkout, accounts, instant email activation | Still present | Describe the WhatsApp process | Owner description |
| H-01 | High | `PricingSection.tsx`, `app/pricing/page.tsx:200-212`, pricing JSON-LD, `lib/blog.ts` | Cards give every plan 25,000+ and VPN; table gives Starter 15,000+ and no VPN, and ties devices to duration | Still present | One feature definition per plan | Owner facts; before price change |
| H-02 | High | `app/refund-policy/page.tsx:71-123`, `app/pricing/page.tsx:286,319`, `app/about/page.tsx:192` | "No questions asked" vs eligibility rules; prepaid vs auto-renewal | Still present | One policy, repeated everywhere | Owner decision, legal review |
| H-03 | High | `app/pricing/layout.tsx:240` | Cards, PayPal and crypto claimed | Still present | State real methods | Owner facts |
| H-06 | High | layout descriptions, `app/refund-policy/page.tsx:112` | "Start your trial today"; no trial flow | Still present | Offer one or remove | Owner decision |
| H-08 | High | `app/privacy/page.tsx`, `app/layout.tsx:477` | WhatsApp not named; analytics without consent | Still present | Update policy; add consent | Legal review |
| H-10 | High | `app/setup/page.tsx:59` | Download code and reduced device safety settings | Still present | Verify or replace steps | Owner facts |
| C-04 | High | `lib/contact.ts` | No MX record | Partially fixed (marked unavailable) | Set up mail, then enable | DNS access |
| N-07 | Medium | `lib/blog.ts` lines 491, 505, 991, 1223, 1666, 2532 | Email, live chat, tickets | Still present | Say WhatsApp only, or provide them | C-04 |
| N-08 | Medium | `app/contact/page.tsx`, pages | "24/7", "within 24 hours", "#1 Rated", "20,000+" | Still present | Keep only what is true | Owner facts |
| N-09 | Medium | `wa.me` redirect | Emoji become `�` | Still present | Redirect to `api.whatsapp.com/send` | Access to `support-tv.online` |
| M-12 | Medium | header, popups, sliders | Keyboard and motion issues | Not verified today | Accessibility pass | None |
| M-15 | Medium | terms, refund and privacy pages | "Last Updated" is the build date | Still present | Fixed revision date | None |
| H-15 | High | legal pages | No business identity | Still present | Add real details | Owner |

## Phase 4: approved implementation (suggested order)

| ID | Severity | File | Evidence | Status | Recommended action | Depends on |
|---|---|---|---|---|---|---|
| P-NEW | High | see pricing inventory | 63 old values on 56 lines | Open | Update `lib/plans.ts`; make layouts and home table read from it; rewrite blog prices and savings claims | Pricing decisions; H-01 |
| SEO | High | per Phase 2 | | Open | Apply approved SEO changes | Phase 2 |
| Content | High | per Phase 3 | | Open | Apply approved claim and policy changes | Phase 3 |
| M-09 | Medium | `next.config.ts` | No CSP, frame, type or referrer headers | Still present | Add headers; CSP report-only first | N-01 |
| M-10 | Medium | `package.json` | 118 advisories; unused packages | Partially fixed | Remove unused, re-audit | Approval (removal is destructive) |
| M-16 | Medium | project | No tests or error boundary | Still present | Smoke tests for order links, form, routes | None |
| N-10 | Low | 12 files | 40 lint errors, 1 warning | Still present | Fix in one isolated change | M-16 preferred |
| N-11 | Low | PC setup | Symlink `EPERM` | Still present | Enable Windows Developer Mode | Owner |
| L-01, L-04, L-05 | Low | pricing page, leftovers, unused `lib` files | Duplicate ID; dead code | Still present | Clean up | Approval for deletions |

## Phase 5: final verification

| ID | Severity | File | Evidence | Status | Recommended action | Depends on |
|---|---|---|---|---|---|---|
| V-01 | High | all pages | | Pending | Search for every old value; none may remain | Phase 4 |
| V-02 | High | order flow | | Pending | 9 combinations on desktop and a real phone | Phase 4 |
| V-03 | High | SEO | | Pending | Canonicals, sitemap, schema validator, unchanged robots directives | Phase 4 |
| V-04 | Medium | project | | Pending | Type check, lint, build, audit, Vercel preview | Phase 4 |
| V-05 | Medium | live site | | Pending | Post-deploy checks, Search Console | Deploy approval |

## First tasks for Phase 2

1. Decide on N-01, so the audit can also measure the fixed site live.
2. Canonicals and sitemap (H-11, M-06).
3. Structured data and ratings (H-12, H-04, N-02).
4. Titles and descriptions (M-02), including the price wording they will need.
5. Performance baseline (M-07, M-08).
