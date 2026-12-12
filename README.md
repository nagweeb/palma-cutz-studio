# Palma Cutz Studio: website

A one-page site for Palma Cutz Studio, a barbershop and hair salon at 1170 W Patrick Street, Suite D, Frederick, MD.
Built with [Astro](https://astro.build) and TypeScript. It's fully static: no database, no backend, no paid APIs.
Appointments stay on the studio's existing Booksy page.

> **Status: demo / proposal.** The site is set to **noindex**; photos come from the studio's own Instagram and Booksy. See
> [Before going live](#before-going-live).

---

## Run it locally

Requirements: [Node.js](https://nodejs.org) 22.18 or newer (LTS recommended).

```bash
npm install
npm run dev        # http://localhost:4321  (live reload)
```

## Build

```bash
npm run build      # type-checks, then writes the finished site to dist/
npm run preview    # serves dist/ at http://localhost:4321 to check the real build
npm run test:hours # checks the "Open now / Closed" logic against 16 fixed dates
```

`dist/` is plain HTML, CSS, JS and images. Any static host can serve it.

## Deploy for free

All three of these have free plans that are enough for this site. Pick one:

| Host | Steps |
|---|---|
| **Cloudflare Pages** | Push this folder to a GitHub repo → Cloudflare dashboard → Workers & Pages → Create → Pages → connect the repo. Build command `npm run build`, output directory `dist`. |
| **Netlify** | Push to GitHub → Netlify → Add new site → Import from Git. Build command `npm run build`, publish directory `dist`. Or drag the `dist/` folder onto app.netlify.com/drop. |
| **Vercel** | Push to GitHub → vercel.com → Add New Project → import. Vercel detects Astro automatically. |

Set the Node version to 22 or newer in the host's settings if the build complains.

## Connect a custom domain

1. Buy the domain (e.g. at Cloudflare Registrar, Namecheap or Porkbun).
2. In the hosting dashboard, open the project → **Custom domains** → add it, then follow the DNS instructions
   (usually a CNAME record pointing to the host). HTTPS is issued automatically.
3. Set the address in `astro.config.mjs`: `SITE_URL` to the domain and `BASE_PATH` to `'/'`. On GitHub Pages,
   change the two `env` lines in `.github/workflows/deploy.yml` the same way.

`https://palmacutzstudio.com` is a **placeholder**: it's not known to be registered or owned by the studio.

### Current demo deployment

Every push to `main` builds and publishes the site to **https://nagweeb.github.io/palma-cutz-studio/** via
`.github/workflows/deploy.yml` (GitHub Pages, free). The workflow serves it from the `/palma-cutz-studio/`
sub-folder by setting `SITE_URL` and `BASE_PATH`.

---

## Editing content

Nearly everything lives in **`src/config/site.ts`**, grouped and commented. Edit, save, rebuild.

### Change prices or services

`services` in `src/config/site.ts`. Each category has a `pricedWith` (whose Booksy prices are shown) and a list of
items:

```ts
{ name: 'Low Skin Fade', price: '$35+', minutes: 50, note: 'Skin at the bottom, starting just above the ear.' },
```

- `price: null` shows a "See Booksy" link instead of a number.
- `minutes: null` hides the duration.
- The notice under the menu is `servicesNotice`.

### Update business hours

`hours` in `src/config/site.ts`, in 24-hour Eastern Time:

```ts
{ day: 6, name: 'Saturday', open: '09:00', close: '20:00' },
```

Set `open` and `close` to `null` for a closed day. For **holidays or one-off hours**, add to `hoursOverrides`:

```ts
export const hoursOverrides = [
  { date: '2026-12-25', label: 'Christmas Day', closed: true },
  { date: '2026-12-31', label: 'New Year’s Eve', open: '09:00', close: '15:00' },
];
```

The "Open now · Closes at 8 PM" line, today's highlight in the hours table, the footer hours and the Google
structured data all update from these values. The live status is calculated in the visitor's browser using
America/New_York time, so it is correct wherever the visitor is.

### Update booking links, phone, address

`business` in `src/config/site.ts`: `bookingUrl`, `phoneDisplay`, `phoneHref`, `address`, `directionsUrl`,
`mapEmbedUrl`, `googleReviewsUrl`, `booksyReviewsUrl`. Every "Book" button on the site uses `bookingUrl`.

### Ratings

`ratings` in `src/config/site.ts`. Update `score`, `count` and `asOf` by hand when they change. The review
themes are paraphrased summaries with no quotes and no names. Swap in real, attributed quotes only with permission.

### Team

`team` in `src/config/site.ts`. Add, remove or rename people. To add a headshot, import the image at the top of
the file and set `photo`:

```ts
import kevinPhoto from '../assets/images/team/kevin.jpg';
{ name: 'Kevin', role: 'Barber', photo: kevinPhoto },
```

### Change photographs

All photos are in `src/assets/images/`. Two ways to swap one:

- **Easiest:** replace the file with a new one **of the same name** (e.g. a new `hero.jpg`). Any size works.
  Astro resizes and converts it to AVIF/WebP at build time.
- **Or:** add a new file, import it at the top of `src/config/site.ts`, and point the entry in `images` or
  `gallery` at it. Update the `alt` text to describe the new photo.

Gallery entries also have a `category` (`fades`, `classic`, `beards`, `styling`, `color`) that drives the filter
buttons. Once real portfolio photos are in, set `galleryNote` to `''` and optionally change `galleryTitle` to
`'Our Work'`.

### Social links

`social` in `src/config/site.ts`. The Instagram and Facebook links are the ones on the studio's own Booksy
profile. Delete a line to remove that icon.

### Search engines (indexing)

`seo.indexing` in `src/config/site.ts`. While `false`, every page says `noindex, nofollow` and `robots.txt` blocks
all crawlers. Set it to `true` only after the owner approves; that also adds the sitemap to `robots.txt`.

---

## Before going live

### Needs owner confirmation

- [ ] **Approval to publish**, then set `seo.indexing = true`.
- [ ] **Domain name** (`palmacutzstudio.com` is a placeholder).
- [ ] **Hours**: taken from public listings in Dec 2026. Confirm, and add any holiday closures.
- [ ] **Prices and durations**: example starting prices from Oliver's (barbering) and Claudia's (styling/color)
      Booksy menus. Confirm that the site may show them and that they are current.
- [ ] **Children's haircuts**: currently "See Booksy". Add a price if the owner wants one shown.
- [ ] **Team list**: names and roles from Booksy. Confirm everyone is current and comfortable being listed.
- [ ] **Ratings**: Google 4.9 / 450+ and Booksy 5.0 / 671 at time of research. Update before launch.
- [ ] **Amenities**: parking, cards, wheelchair access, child-friendly, Wi-Fi as listed on Booksy.
- [ ] **Social accounts**: confirm the Instagram and Facebook links are the studio's.
- [ ] **Walk-in policy**: the FAQ says to call. Change it if the owner has a set policy.
- [ ] **Brand**: the PCS monogram and wordmark are a proposal. Use the owner's logo if they have one.
- [ ] **Copy**: About and FAQ text are drafts written for the demo.

### Photos

All photos are the studio's own: frames from its Instagram reels and the staff's Booksy profile pictures.
Get the owner's OK to use them. See [IMAGE_CREDITS.md](IMAGE_CREDITS.md) for the full list.

---

## Project structure

```
src/
  config/site.ts        ← all editable business content
  lib/hours.ts          ← open/closed logic (Eastern Time, holiday overrides)
  assets/images/        ← photographs (optimized at build)
  components/           ← one file per section (Hero, Services, Team, Gallery …)
  layouts/Base.astro    ← <head>: SEO meta, Open Graph, JSON-LD structured data
  pages/index.astro     ← page order
  pages/robots.txt.ts   ← robots.txt (follows seo.indexing)
  styles/global.css     ← colors, type, buttons, motion
public/favicon.svg      ← PCS monogram favicon
scripts/test-hours.ts   ← tests for the hours logic
```

## Notes

- **Fonts:** Anton (headings) and Manrope (text) are self-hosted from npm. No requests to Google Fonts.
- **Map:** a free Google Maps embed (no API key). The "Open in Google Maps" and "Get Directions" links work even
  if the embed is blocked.
- **Structured data:** `HairSalon` JSON-LD with address, phone, hours and amenities. It deliberately has **no**
  review or rating markup: Google doesn't allow self-served review stars, and the numbers shouldn't be presented
  as data the site owns.
- **Accessibility:** keyboard-friendly tabs, gallery lightbox (arrow keys, Esc, swipe), focus-trapped mobile menu,
  skip link, `prefers-reduced-motion` respected.
