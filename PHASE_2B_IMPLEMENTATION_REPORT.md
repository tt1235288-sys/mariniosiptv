# Phase 2B implementation report

**Date:** 2026-12-17
**Scope:** urgent bug fixes, security and stabilisation. No checkout, payments, database, accounts or fulfilment.
**Status:** done and tested on a local production build. **Nothing is committed, pushed or deployed.** The live site still behaves as before.

Issue IDs such as C-02 refer to `MARINIOS_FULL_WEBSITE_AUDIT.md`.

## 1. Problems fixed

| Problem | Before | Now | Audit |
|---|---|---|---|
| Order buttons did not say what was chosen | Device count was lost | Each plan link carries plan, duration, devices, price and currency | C-02 |
| Contact form faked success | Showed "Message Sent Successfully!" and sent nothing | Says sending is unavailable on the site and prepares a WhatsApp message the visitor must send | C-01 |
| Vulnerable Next.js | 15.5.19 | 15.5.31, no open Next.js advisories | C-05 |
| Email addresses that cannot receive mail | Shown as working links | Marked "Temporarily unavailable", with a WhatsApp link | C-04 |
| Order link | Separate domain, not secured with HTTPS | HTTPS, set in one place (`lib/contact.ts`) | H-05 |
| Fake phone number `+1 (234) 567-890` | On the contact page | Removed | H-07 |
| "Start Chat" button did nothing | Dead button | Opens WhatsApp | H-07 |
| Setup help link lost the visitor's text | `live-support.netlify.app` dropped the message | Uses the same WhatsApp link as the rest of the site | new |
| Unavailable videos | Broken players on the setup page and two posts | Replaced with an "unavailable" notice | H-09 |
| Broken links | See section 8 | No broken internal links found | M-01 |
| Web manifest from another project | "TimerClock" | "Marinios IPTV", site colours | M-05 |
| Local install was broken | Links pointed to the old folder | Reinstalled; type check and lint run | M-11 |

## 2. Files modified

**New**
- `lib/contact.ts`: WhatsApp endpoint, email domain, and the `EMAIL_AVAILABLE` switch
- `lib/plans.ts`: one price list, used for both the screen and the order message
- `app/components/EmailContact.tsx`: shows the email address, or the unavailable notice

**Changed**
- `app/components/PricingSection.tsx`: order links, shared price list, pressed state on device buttons
- `app/components/FloatingWhatsApp.tsx`: trims input, 1000-character limit, says the message is not sent yet
- `app/components/Footer.tsx`: removed three social icons that linked to `#`
- `app/components/FAQ.tsx`: added the `#faq` anchor
- `app/contact/page.tsx`: see section 7
- `app/setup/page.tsx`: help link, removed video player
- `app/page.tsx`: "Live chat & email" is now "WhatsApp chat"
- `app/dmca/page.tsx`, `app/privacy/page.tsx`, `app/terms/page.tsx`, `app/refund-policy/page.tsx`: email notices
- `lib/blog.ts`: links and video blocks
- `public/img/favicons/`: `site.webmanifest`, `browserconfig.xml`, `favicon-html.txt`
- `package.json`, `pnpm-lock.yaml`, `pnpm-workspace.yaml`: dependency updates

The two Markdown reports are also new. `next.config.ts` was edited temporarily for testing and restored (section 9).

## 3. Dependencies upgraded

| Package | From | To |
|---|---|---|
| next | 15.5.19 | 15.5.31 |
| postcss | 8.5.15 (and 8.4.31 inside Next.js) | 8.5.35 |
| sharp | 0.34.5 | 0.35.6 |
| tar | 7.5.16 | 7.5.24 |
| proxy-addr | 2.0.7 | 2.0.8 |
| cross-spawn | 7.0.6 | 7.1.2 |
| @modelcontextprotocol/sdk | 1.29.0 | 1.32.2 |

Also patched: fast-uri, ip-address, nanoid, browserslist, source-map-js, ws, body-parser.

React stays at 19.2.7: it had no advisories and is compatible with Next.js 15.5.31. No direct dependency changed major version.

`pnpm-workspace.yaml` now has seven `overrides` entries. They force patched releases, within the same major version, where a parent package still asked for an old one. Remove each once its parent catches up.

### Audit results

| | Critical | High | Moderate | Low | Total |
|---|---|---|---|---|---|
| All, before | 6 | 85 | 82 | 11 | 184 |
| All, after | **0** | 54 | 56 | 7 | 117 |
| Production, before | 5 | 33 | 49 | 6 | 93 |
| Production, after | **0** | 2 | 21 | 3 | 26 |

**Not fixed, and why**
- `d3-color` (high): comes through `react-simple-maps`, which draws the server map. Fixing it means replacing or forcing the map library.
- `zod` (high) and most production "moderate" items: come through `@google/genai`, which I found no import of in the site code. Removing it is better than upgrading it.
- Most remaining development advisories come through `firebase-tools` (also no use found). 18 high and 28 moderate are reachable only through it.

Removing unused packages was outside this phase. **I recommend it next; it needs your approval.**

### Commands used
```
pnpm install --frozen-lockfile
pnpm add next@^15.5.31
pnpm update --depth Infinity fast-uri ip-address nanoid browserslist source-map-js proxy-addr @modelcontextprotocol/sdk cross-spawn ws tar body-parser postcss sharp
pnpm install --no-frozen-lockfile        (after adding the overrides)
pnpm audit --json
pnpm audit --prod --json
tsc --noEmit --incremental false
pnpm lint
pnpm build
next start -p 3123
```

## 4. Next.js version

- **Previous:** 15.5.19 installed (`package.json` asked for `^15.4.9`)
- **New:** 15.5.31 (`package.json` asks for `^15.5.31`)

This is the patched release on the same major version, so no migration was needed. Next.js 16 was not used.

## 5. Security improvements

- No critical advisories remain; Next.js, sharp and PostCSS have none.
- Order and chat links use HTTPS.
- Message text is URL-encoded. Characters such as `&`, `#`, `%` and line breaks arrive intact.
- External WhatsApp links use `noopener` and `noreferrer`.
- Form input is trimmed, validated and length-limited.
- Order messages are built only from the fixed plan list; unknown values raise an error.
- No new service, secret, redirect or tracking was added.

## 6. WhatsApp message examples

**12 months, 1 device**
```
Hello, I would like to order a Marinios IPTV subscription.
Plan: Ultimate
Duration: 12 months
Devices: 1
Price shown: $80 USD
```

**6 months, 3 devices**
```
Hello, I would like to order a Marinios IPTV subscription.
Plan: Value
Duration: 6 months
Devices: 3
Price shown: $105 USD
```

All nine combinations (USD):

| Plan | Months | 1 device | 2 devices | 3 devices |
|---|---|---|---|---|
| Starter | 3 | $30 | $50 | $70 |
| Value | 6 | $50 | $80 | $105 |
| Ultimate | 12 | $80 | $120 | $150 |

There is no product code, because the site has none. The price in the message is what the visitor saw; it is not proof of payment, so check it against your own price list.

The number, `212723870095`, is unchanged. The site reaches it through `support-tv.online`, which redirects to `wa.me`.

## 7. Contact form changes

- A notice above the form says online sending is unavailable and that the message arrives only after the visitor presses Send in WhatsApp.
- The button reads "Continue on WhatsApp".
- Name, email, subject and message are validated, with an error under each field. Spaces alone are rejected.
- After a valid submit it says **"Your message has not been sent yet"** and offers a link in case the tab was blocked.
- The button is disabled until the visitor edits the form, so it cannot be submitted twice.
- What the visitor typed stays in the form.
- The success popup, the fake delay and the phone number are gone.

**Privacy note:** the visitor's name, email and message are now placed in a link that passes through `support-tv.online` and WhatsApp. Before, nothing left the browser. Your privacy policy names neither.

## 8. Broken links fixed

| Link | Fix |
|---|---|
| `/sports` (several posts) | Link and its sentence or button removed |
| `/technology` | Button removed |
| `/faq` (5 places) | Points to `/#faq` |
| `/setup#firestick`, `#nvidia-shield`, `#apple-tv` | Point to `/setup` (found during this phase) |
| Footer social icons (`#`) | Removed |
| Two dead YouTube videos | Removed, with a notice |

## 9. Tests executed

All browser tests ran in headless Chrome against a local production build. `window.open` was intercepted and analytics blocked, so no messages were sent.

| Test | Result |
|---|---|
| Type check | Passed |
| Lint | **Fails**: 41 problems (40 errors, 1 warning), all present before. My changes removed 3 (44 to 41) |
| Build with your config | **Fails on this PC only, at the last step** (see below) |
| Build with `output: 'standalone'` disabled | Passed, 24 pages |
| Order links: 3 device counts x 3 durations, on `/` and `/pricing` | Passed; message matches the price on screen |
| Contact form: empty, blank, bad email, valid, double submit, edit, special characters | Passed |
| Floating chat: blank and normal message | Passed |
| Setup page: no video player, help link text | Passed |
| Policy pages: no `mailto:`, WhatsApp fallback | Passed |
| Mobile width 390px, 8 pages: no sideways scrolling | Passed |
| Console errors on pricing, contact, setup and policy pages | None |
| **Browser checks in total** | **64 passed, 0 failed** |
| Internal links: 578 references, 18 URLs | 0 broken |
| Two remaining YouTube videos | Both available |
| Long messages (1000 characters, Latin and Arabic) through the redirect | Text preserved |
| Emoji through the redirect | **Fails**: see section 10 |
| Existing project tests | None exist |

**The build failure.** The code compiles, type-checks and generates all pages. The `standalone` output then needs to create symbolic links, which this Windows account is not allowed to do (`EPERM`). Turning on Windows Developer Mode should allow it. I disabled that one line for testing and restored it afterwards. Vercel builds on Linux, so I expect no problem there, but I have not tested it.

**Problems the tests caught.** The first run reported 6 failures on the 12-month card; the fault was in my test, not the site. The first link check found the three bad `/setup#...` links, which I fixed before the final run.

**Not tested:** a real phone with the WhatsApp app, Safari, Firefox, and a Vercel deployment. The test scripts are temporary and are not part of the project.

## 10. Remaining problems

**Highest priority**
- **Distribution rights (C-06)** are still not established.
- **Partner claims (C-07):** major brands are still presented as certified partners.
- **The site describes a system that does not exist:** account creation, secure checkout, instant email activation and welcome emails (home page, setup page, blog).
- **Setup instructions (H-10)** still include download code `83492` and settings that reduce device safety.

**Also open**
- Contradictory plan contents, refund terms and price comparisons (H-01, H-02, H-14); payment claims (H-03).
- Unverified claims: "24/7", "within 24 hours", "usually replies within minutes", "20K+ Users", "#1 Rated", "Encrypted communication".
- Ratings, testimonials and a trial that are not supported (H-04, H-06).
- Blog posts still mention email support, live chat and tickets.
- Social profile addresses are still listed in the structured data in `app/layout.tsx`.
- **Emoji** typed by a visitor arrive as `�`. `wa.me` causes this; the site's own messages contain none. Pointing the redirect at `api.whatsapp.com/send` should fix it.
- SEO, performance, accessibility and security headers (H-11, H-12, M-02 to M-09, M-12) were not part of this phase.
- 41 lint findings and no automated tests.

## 11. Actions that need you

1. **Review and deploy.** Deploy to a Vercel preview first and check the build log, because the dependency overrides are new. Then test one order link on a phone.
2. **Confirm that `212723870095` is your number** and that you control `support-tv.online`. If you would rather link to WhatsApp directly, change `lib/contact.ts`.
3. **Set up email** (MX records and mailboxes for `support`, `dmca`, `privacy`, `legal`), test that mail arrives, then set `EMAIL_AVAILABLE = true`. A working DMCA and privacy address is urgent.
4. **Provide replacement video links**, or leave the notices.
5. **Approve removing unused packages** (`firebase-tools`, `@google/genai` and others in audit section C).
6. **Provide the distribution agreements**, or decide how to change the offer.
7. **Update the privacy policy** to name WhatsApp and the redirect domain.

Phase 3 has not been started.
