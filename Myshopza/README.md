# MyShopza — website

The marketing website for **MyShopza**, the platform that gives every kind of shop (groceries, clothing, medicines, tools and more) a storefront in their own brand, a
dashboard for orders and stock, and an app for their riders. (The project folder is still named `Myshoza`; the
product name is **MyShopza** everywhere on the site.)

## Design system

The site is built from the **MyShopza Design System**
(https://claude.ai/artifact/PvbCCAHBSanYyFfT5ca8Mq): tokens, ten components, a brand book and the step-by-step build
guide. Its light-theme tokens are copied into `src/app/globals.css` under the same names (change a value there first, then here). The website is light-only and ignores the device's dark setting.

| Where | What |
|---|---|
| `src/app/globals.css` | Colour (light theme), spacing, radius, shadow and size tokens |
| `src/app/layout.tsx` | Fonts: Bricolage Grotesque (display), Figtree (body), JetBrains Mono (order numbers, money) |
| `src/components/ds/` | The ten components: Button, StatusPill, SectionHeader, StatCard, FeatureCard, Checklist, JourneyStep, ProductTile, FloatingChip, Accordion |
| `src/components/site-frame.tsx` | Header, footer and the `Section` band wrapper |
| `src/app/page.tsx` | The home page (`/`), built around real app screens; the figures, security points, connections and questions are in the lists at the top. It used to be the products page; `/products` now redirects here (`next.config.ts`) |
| `src/app/_old-home/page.tsx` | The former home page, kept for reference and not served (folders starting with `_` are not routes). It uses `src/components/hero-collage.tsx` |
| `src/components/products/` | The home page's parts: `hero-stage.tsx` (dashboard and mobiles), `problems.tsx` (eight shop problems, each acted out in `problem-scenes.tsx` and then answered with its real screen; it plays on its own, and the animations are the `ps-` classes at the end of `globals.css`), `app-showcase.tsx` (every feature of an app, around a phone: used by `customer-app-showcase.tsx`, `admin-dashboard-showcase.tsx` and `rider-app-showcase.tsx`), `app-explorer.tsx` (the three apps by topic), `order-journey.tsx` (one order), `brand-switcher.tsx` (shop colours), `device.tsx` (frames and the phone mock), `demo-form.tsx` |
| `src/assets/screens/` | The app screens on the home page (see below) |
| `src/lib/contact.ts` | The email address and WhatsApp number the site uses |

The page patterns were taken from WooCommerce, Ecwid and Dukaan, and from Inspo references (Brevo's product-card
hero collage and the bento layout), adapted rather than copied. Every claim is a product feature, figures carry
their source, and mock screens are labelled as sample data.

**Before launch:** set the email address and WhatsApp number in `src/lib/contact.ts` (until then the home page keeps its
demo form switched off and hides the WhatsApp button),
and add plan prices when they are decided.

## App screens

The pictures in `src/assets/screens/` were captured on 15 December 2026 from a copy of the MyShopza prototype, filled
with sample shops, people and orders. Mobile numbers are masked and addresses are made up. To replace one, for example with a capture
from a live demo shop, save it under the same name: mobile screens are 1170 × 2532, dashboard screens 2720 × 1700.

| Files | What |
|---|---|
| `customer-*`, `rider-*` | The customer and rider apps |
| `admin-*`, `admin-mobile-*` | The admin app on a computer, and the same topics on a mobile |
| `theme-*` | The customer app in four shop colours |
| `step-*` | Close-ups of one order for "One order, all three apps" |
| `detail-*` | Close-ups for the problems and the detailed sections, about 1,080 wide, any height |

## Logo

The official logo is in `src/assets/brand/`: `myshopza-logo.svg` (the supplied file, unchanged, in the header) and
`myshopza-logo-white.svg` (the footer; it follows the official dark-background logo). `src/app/icon.png` and
`apple-icon.png` are the official symbol. The three `myshopza-logo*.png` files are the earlier cart logo and are no
longer used.

## Run it

```bash
npm install
```

```bash
npm run dev
```

Open http://localhost:3000. The build downloads the three Google fonts, so it needs internet; once built, the site
serves them itself.

## Record every change

Work on a branch, not on `main`. In the same branch, add a line to `CHANGELOG.md` with the date, what changed and *Live: not yet*. When it is
uploaded to the live website, replace "not yet" with the date.

## Test link for the team

https://deepak-kumbla208.github.io/Galsoft_websites/Myshopza/ always shows the latest `main`. It is for feedback only, is kept out of
search results, and is not the live website. `.github/workflows/github-pages.yml` rebuilds it after every change to this folder on
`main`; progress is on the repository's Actions page.

GitHub Pages has no server and serves the site from a subfolder, so that build sets `PAGES_BASE_PATH`
(`next.config.ts`, `src/lib/test-link.ts`). When writing a plain `<a href="/...">`, wrap the address in `withBase()`; `<Link>` needs nothing.

## Scripts

| Command | What it does |
|---|---|
| `npm run dev` | Development server |
| `npm run build` | Production build |
| `npm run lint` | ESLint |
| `npm run typecheck` | TypeScript, strict |

## Security

Strict per-request nonce Content-Security-Policy (`src/proxy.ts`: nothing from other origins), HSTS in production,
`X-Frame-Options: DENY`, `nosniff`, and a Permissions-Policy that turns off camera, location, microphone and payment.
The site has no tracking. Its only call is the demo form on the home page, which posts to `public/contact.php`. That script emails
support@myshopza.com, takes messages from its own website only, and accepts 5 an hour from one connection. It needs PHP, so it works on the
live hosting. With `npm run dev` the form shows an error, and on the team's test link it says "Test site, message not sent".

## The earlier shop

Until 2026-10-16 this folder held the full shop (customer storefront, admin dashboard and rider app, with its
implementation plan). A full copy is kept in `E:\PROJECTS\Myshoza_backup_2026-10-16_full-shop`.
