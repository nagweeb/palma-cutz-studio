/**
 * ─────────────────────────────────────────────────────────────
 *  PALMA CUTZ STUDIO — CENTRAL SITE CONFIGURATION
 * ─────────────────────────────────────────────────────────────
 *  Almost everything a visitor reads on the site comes from this
 *  file. Edit the values below, save, and rebuild (`npm run build`).
 *
 *  Sections in this file:
 *    1. seo          – indexing switch, page title
 *    2. business     – name, phone, address, links
 *    3. social       – social media profiles (verified only)
 *    4. ratings      – Google / Booksy rating numbers
 *    5. hours        – weekly hours + holiday overrides
 *    6. services     – menu categories, prices, durations
 *    7. team         – professionals listed on Booksy
 *    8. images       – every photograph used on the site
 *    9. faq          – questions and answers
 * ─────────────────────────────────────────────────────────────
 */
import type { ImageMetadata } from 'astro';

// Hero, about and services: the owner's own photos from the studio's Google listing.
// Everything else: frames from the studio's Instagram reels (@palma_cutz_studio).
import heroImg from '../assets/images/studio/hero-fade.jpg';
import aboutImg from '../assets/images/studio/studio-floor.jpg';
import toolsImg from '../assets/images/studio/studio-team-at-work.jpg';
import ctaImg from '../assets/images/studio/studio-cut.jpg';
import highSkinFade from '../assets/images/studio/high-skin-fade.jpg';
import fadeLineup from '../assets/images/studio/fade-lineup.jpg';
import fadeDesign from '../assets/images/studio/fade-design.jpg';
import taperCurlyFringe from '../assets/images/studio/taper-curly-fringe.jpg';
import texturedTaper from '../assets/images/studio/textured-taper.jpg';
import fringeTaper from '../assets/images/studio/fringe-taper.jpg';
import wavyCrop from '../assets/images/studio/wavy-crop.jpg';
import curlyCrop from '../assets/images/studio/curly-crop.jpg';
import beardFade from '../assets/images/studio/beard-fade.jpg';
import beardCurls from '../assets/images/studio/beard-curls.jpg';
import beardTaper from '../assets/images/studio/beard-taper.jpg';
import styledCurls from '../assets/images/studio/styled-curls.jpg';
import halfUpCurls from '../assets/images/studio/half-up-curls.jpg';
import redCurls from '../assets/images/studio/red-curls.jpg';
import copperLayers from '../assets/images/studio/copper-layers.jpg';
// Staff photos: each person's own profile photo from the studio's Booksy page
import tmClaudia from '../assets/images/team/claudia.jpg';
import tmOliver from '../assets/images/team/oliver.jpg';
import tmAmelya from '../assets/images/team/amelya.jpg';
import tmAnderson from '../assets/images/team/anderson.jpg';
import tmAntonio from '../assets/images/team/antonio.jpg';
import tmLuis from '../assets/images/team/luis.jpg';
import tmKevin from '../assets/images/team/kevin.jpg';
import tmAbel from '../assets/images/team/abel.jpg';
import tmWilber from '../assets/images/team/wilber.jpg';

/* ── 1. SEO ──────────────────────────────────────────────── */
export const seo = {
  // The public address (domain + sub-folder) is set in astro.config.mjs (SITE_URL / BASE_PATH).
  /**
   * DEMO SAFETY SWITCH.
   * false = search engines are told not to index the site (noindex + robots.txt Disallow).
   * Set to true only after the owner approves going live.
   */
  indexing: false,
  title: 'Palma Cutz Studio | Barbershop & Hair Salon in Frederick, MD',
  description:
    'Book haircuts, skin fades, beard grooming, hair coloring and styling at Palma Cutz Studio in Frederick, Maryland. Choose your professional and schedule online.',
  locale: 'en_US',
};

/* ── 2. BUSINESS ─────────────────────────────────────────── */
export const business = {
  name: 'Palma Cutz Studio',
  shortDescription:
    'Barbershop and hair salon in Frederick, MD. Skin fades, classic cuts, beard grooming, hair color and styling, booked online through Booksy.',
  phoneDisplay: '(240) 815-7839',
  phoneHref: 'tel:+12408157839',
  phoneE164: '+12408157839',
  address: {
    street: '1170 W Patrick Street',
    suite: 'Suite D',
    city: 'Frederick',
    state: 'MD',
    stateLong: 'Maryland',
    zip: '21703',
    country: 'US',
  },
  /** Every "Book" button on the site points here. */
  bookingUrl: 'https://booksy.com/en-us/1183525_palma-cutz-studio_barber-shop_22704_frederick',
  directionsUrl: 'https://www.google.com/maps/search/?api=1&query=Palma+Cutz+Studio+Frederick+MD',
  /** Free Google Maps embed (no API key). */
  mapEmbedUrl:
    'https://www.google.com/maps?q=Palma+Cutz+Studio,+1170+W+Patrick+St+Suite+D,+Frederick,+MD+21703&output=embed',
  googleReviewsUrl: 'https://www.google.com/maps/search/?api=1&query=Palma+Cutz+Studio+Frederick+MD',
  booksyReviewsUrl: 'https://booksy.com/en-us/1183525_palma-cutz-studio_barber-shop_22704_frederick',
  timezone: 'America/New_York',
  amenities: [
    { key: 'parking', label: 'Parking available' },
    { key: 'card', label: 'Credit cards accepted' },
    { key: 'accessible', label: 'Wheelchair accessible' },
    { key: 'family', label: 'Child-friendly' },
    { key: 'wifi', label: 'Wi-Fi' },
  ] as const,
};

/* ── 3. SOCIAL ───────────────────────────────────────────────
 * Only list profiles the business actually owns. These two are
 * linked from the studio's own Booksy profile (checked Dec 2026).
 * Remove a line to hide that icon everywhere.            */
export const social: { label: string; url: string }[] = [
  { label: 'Instagram', url: 'https://www.instagram.com/palma_cutz_studio/' },
  { label: 'Facebook', url: 'https://www.facebook.com/profile.php?id=61555526795615' },
];

/* ── 4. RATINGS ──────────────────────────────────────────────
 * Update these numbers by hand when they change.          */
export const ratings = {
  asOf: 'December 2026',
  google: { score: '4.9', outOf: '5', count: '450+', label: 'Google' },
  booksy: { score: '5.0', outOf: '5', count: '671', label: 'Booksy' },
  /** Paraphrased themes from public reviews. No quotes, no names. */
  themes: [
    { title: 'Attention to detail', text: 'Clients mention clean lines and careful finishing work.' },
    { title: 'A clean shop', text: 'The studio is described as tidy and comfortable.' },
    { title: 'Friendly, professional staff', text: 'Reviewers describe the team as welcoming and easy to talk to.' },
    { title: 'Good with kids', text: 'Parents point out patience during children’s haircuts.' },
    { title: 'Consistent fades', text: 'Regulars say their cut comes out the same way visit after visit.' },
    { title: 'They listen', text: 'Barbers ask what you want and cut to that.' },
  ],
};

/* ── 5. HOURS ────────────────────────────────────────────────
 * 24-hour "HH:MM" format, Eastern Time. day: 0 = Sunday … 6 = Saturday.
 * Set open/close to null for a closed day.                */
export type DayHours = { day: number; name: string; open: string | null; close: string | null };
export const hours: DayHours[] = [
  { day: 1, name: 'Monday', open: '10:00', close: '20:00' },
  { day: 2, name: 'Tuesday', open: '10:00', close: '20:00' },
  { day: 3, name: 'Wednesday', open: '10:00', close: '20:00' },
  { day: 4, name: 'Thursday', open: '10:00', close: '20:00' },
  { day: 5, name: 'Friday', open: '10:00', close: '20:00' },
  { day: 6, name: 'Saturday', open: '09:00', close: '20:00' },
  { day: 0, name: 'Sunday', open: '09:00', close: '17:00' },
];

/**
 * Holiday closures or special hours, by date (YYYY-MM-DD, Eastern Time).
 * Examples:
 *   { date: '2026-12-25', label: 'Christmas Day', closed: true },
 *   { date: '2026-12-31', label: 'New Year’s Eve', open: '09:00', close: '15:00' },
 */
export type HoursOverride = { date: string; label: string; closed?: boolean; open?: string; close?: string };
export const hoursOverrides: HoursOverride[] = [];

/* ── 6. SERVICES ─────────────────────────────────────────────
 * Prices are example starting prices from one professional's
 * Booksy menu. `minutes` is the listed appointment length.
 * `price: null` shows "See Booksy" instead of a number.   */
export type Service = { name: string; price: string | null; minutes: number | null; note: string };
export type ServiceCategory = { id: string; label: string; pricedWith: string | null; items: Service[] };

export const servicesNotice =
  'Prices and appointment times vary by professional and service. Visit Booksy for current pricing and availability.';

export const services: ServiceCategory[] = [
  {
    id: 'haircuts',
    label: 'Haircuts',
    pricedWith: 'Oliver',
    items: [
      { name: 'Classic Regular Haircut', price: '$30+', minutes: 40, note: 'Scissor and clipper cut, any length, finished with a clean neckline.' },
      { name: 'Classic Haircut with Beard', price: '$45+', minutes: 70, note: 'Your regular cut plus a beard shape-up in the same chair.' },
      { name: 'Classic Haircut with Beard and Hot Shave', price: '$50+', minutes: 75, note: 'Cut, beard and a hot-towel razor finish on the lines.' },
      { name: 'Children’s Haircuts', price: null, minutes: null, note: 'Check Booksy for current pricing and which professionals have openings.' },
    ],
  },
  {
    id: 'fades',
    label: 'Fades',
    pricedWith: 'Oliver',
    items: [
      { name: '#0 Fade Haircut', price: '$33+', minutes: 45, note: 'Fade taken down to a zero guard, blended up into the top.' },
      { name: 'Taper Skin Fade', price: '$35+', minutes: 50, note: 'Fade kept to the sideburns and neckline. Subtle from the front.' },
      { name: 'Low Skin Fade', price: '$35+', minutes: 50, note: 'Skin at the bottom, starting just above the ear.' },
      { name: 'Medium Skin Fade', price: '$35+', minutes: 50, note: 'Starts around the temple, between a low and a high fade.' },
      { name: 'High Skin Fade', price: '$35+', minutes: 50, note: 'Starts high on the head for strong contrast with the top.' },
      { name: 'Burst Fade or Mohawk', price: '$35+', minutes: 50, note: 'Fade curved around the ear, or a full mohawk shape.' },
      { name: 'Skin Fade with Beard', price: '$50+', minutes: 75, note: 'Any skin fade with the beard blended into it.' },
      { name: 'Skin Fade with Beard and Hot Shave', price: '$55+', minutes: 75, note: 'Fade, beard and razor-sharp lines with a hot towel.' },
      { name: 'Skin Fade, Beard, Mini Fade and Hot Shave', price: '$60+', minutes: 80, note: 'The full service: fade, beard faded at the cheeks, hot shave.' },
    ],
  },
  {
    id: 'beard',
    label: 'Beard & Grooming',
    pricedWith: 'Oliver',
    items: [
      { name: 'Beard Grooming', price: '$30+', minutes: 40, note: 'Trim, shape and line-up for any beard length.' },
      { name: 'Beard and Hot Shave', price: '$35+', minutes: 45, note: 'Beard shaped, then cheeks and neck finished with a razor.' },
      { name: 'Beard with Mini Fade and Hot Shave', price: '$45+', minutes: 50, note: 'Beard faded into the sideburns, razor-finished.' },
      { name: 'Beard Coloring', price: '$35+', minutes: 30, note: 'Color to cover gray or even out the tone.' },
      { name: 'Hair Designs', price: '$15+', minutes: 15, note: 'Lines and patterns added to a cut.' },
      { name: 'Mustache Lineup', price: '$7+', minutes: 5, note: 'Quick clean-up of the mustache edges.' },
      { name: 'Eyebrows', price: '$8+', minutes: 5, note: 'Trim and tidy.' },
      { name: 'Hair Wash', price: '$8+', minutes: 10, note: 'Add a wash to any service.' },
    ],
  },
  {
    id: 'styling',
    label: 'Hair Styling',
    pricedWith: 'Claudia',
    items: [
      { name: 'Women’s Haircut', price: '$30+', minutes: 45, note: 'Cut and shape for any length.' },
      { name: 'Wash, Cut and Blow Dry', price: '$55+', minutes: 60, note: 'Wash, haircut and a finished blowout.' },
      { name: 'Blow Dry Styling', price: '$35+', minutes: 45, note: 'Blowout straight, smooth or with volume.' },
      { name: 'Elegant Updo', price: '$80+', minutes: 90, note: 'Formal styling for weddings, proms and events.' },
      { name: 'Updo and Makeup', price: '$120+', minutes: 150, note: 'Event hair and makeup in one appointment.' },
    ],
  },
  {
    id: 'color',
    label: 'Hair Color',
    pricedWith: 'Claudia',
    items: [
      { name: 'Root Touch-Up', price: '$55+', minutes: 120, note: 'Color applied to new growth only.' },
      { name: 'Single Process Color', price: '$100+', minutes: 180, note: 'One all-over color, root to ends.' },
      { name: 'Color and Highlights', price: '$150+', minutes: 270, note: 'Base color with foiled highlights.' },
      { name: 'Balayage', price: '$200+', minutes: 275, note: 'Hand-painted lightening that grows out softly.' },
      { name: 'Keratin Treatment', price: '$150+', minutes: 150, note: 'Smoothing treatment to reduce frizz.' },
      { name: 'Hair Botox', price: '$150+', minutes: 150, note: 'Deep conditioning treatment for damaged hair.' },
      { name: 'Men’s Single Process Hair Color', price: '$50+', minutes: 90, note: 'All-over color for shorter hair.' },
    ],
  },
  {
    id: 'additional',
    label: 'Additional Services',
    pricedWith: 'Claudia',
    items: [
      { name: 'Eyebrow Waxing', price: '$15', minutes: 25, note: 'Shape and clean-up with wax.' },
      { name: 'Eyebrow and Upper Lip Wax', price: '$20+', minutes: 30, note: 'Brows and lip in one visit.' },
      { name: 'Men’s Facial with Steam and Charcoal', price: '$40+', minutes: 45, note: 'Steam, charcoal mask and cleanse.' },
    ],
  },
];

/* ── 7. TEAM ─────────────────────────────────────────────────
 * Names, roles and photos as listed on the studio's Booksy profile
 * (each photo is that person's own Booksy profile picture).
 * Remove `photo` to fall back to initials.
 * `booksyId` is the number at the end of the person's Booksy page
 * (…/staffer/1496938); their "Book with" link opens that page.   */
export type TeamMember = { name: string; role: string; photo?: ImageMetadata; booksyId?: number };
export const team: TeamMember[] = [
  { name: 'Claudia', role: 'Stylist', photo: tmClaudia, booksyId: 1496938 },
  { name: 'Oliver', role: 'Barber', photo: tmOliver, booksyId: 1689404 },
  { name: 'Amelya', role: 'Barber', photo: tmAmelya, booksyId: 1502405 },
  { name: 'Anderson', role: 'Barber', photo: tmAnderson, booksyId: 1286051 },
  { name: 'Antonio', role: 'Barber', photo: tmAntonio, booksyId: 1406322 },
  { name: 'Luis', role: 'Barber', photo: tmLuis, booksyId: 1239190 },
  { name: 'Kevin', role: 'Barber', photo: tmKevin, booksyId: 1246491 },
  { name: 'Abel El Tio', role: 'Barber', photo: tmAbel, booksyId: 1236456 },
  { name: 'Wilber', role: 'Barber', photo: tmWilber, booksyId: 1127081 },
];

/** A team member's own Booksy page, or the studio page if no ID is set. */
export const staffBookingUrl = (m: TeamMember) =>
  m.booksyId ? `${business.bookingUrl}/staffer/${m.booksyId}` : business.bookingUrl;

/* ── 8. IMAGES ───────────────────────────────────────────────
 * To swap a photo: replace the file in src/assets/images/ with a
 * new one of the same name (any size, JPG/PNG/WebP), or import a
 * new file above and point the entry at it. Astro converts and
 * resizes everything to AVIF/WebP at build time.
 * `stock: true` marks placeholder stock photography.          */
export type SiteImage = { src: ImageMetadata; alt: string; stock: boolean; credit?: string };

export const images = {
  hero: { src: heroImg, alt: 'Client with a fresh skin fade and full beard in front of the Palma Cutz logo wall', stock: false },
  about: { src: aboutImg, alt: 'The empty studio floor: a row of barber chairs under hexagon ceiling lights', stock: false },
  tools: { src: toolsImg, alt: 'Barbers cutting clients’ hair at a busy row of stations in the studio', stock: false },
  cta: { src: ctaImg, alt: 'Barber fading a client’s hair at Palma Cutz Studio', stock: false },
} satisfies Record<string, SiteImage>;

export type GalleryCategory = 'fades' | 'classic' | 'beards' | 'styling' | 'color';
export const galleryFilters: { id: 'all' | GalleryCategory; label: string }[] = [
  { id: 'all', label: 'All' },
  { id: 'fades', label: 'Fades' },
  { id: 'classic', label: 'Classic Cuts' },
  { id: 'beards', label: 'Beards' },
  { id: 'styling', label: 'Styling' },
  { id: 'color', label: 'Color' },
];

/** Optional line under the gallery heading. */
export const galleryNote = 'Finished cuts from the chair, taken from the studio’s own Instagram reels.';
export const galleryTitle = 'Fresh From the Chair';

export const gallery: (SiteImage & { category: GalleryCategory })[] = [
  { src: highSkinFade, category: 'fades', stock: false, alt: 'High skin fade with a short textured top, seen from the side' },
  { src: beardTaper, category: 'beards', stock: false, alt: 'Taper fade with a neatly trimmed beard and moustache' },
  { src: redCurls, category: 'color', stock: false, alt: 'Bold red color styled in bouncy curls' },
  { src: texturedTaper, category: 'classic', stock: false, alt: 'Textured cut with a soft taper, side profile' },
  { src: fadeDesign, category: 'fades', stock: false, alt: 'Fade with a curved razor design and a tall textured top' },
  { src: styledCurls, category: 'styling', stock: false, alt: 'Long auburn hair styled in loose curls' },
  { src: beardFade, category: 'beards', stock: false, alt: 'Fade blended into a full, shaped beard' },
  { src: curlyCrop, category: 'classic', stock: false, alt: 'Curly crop with a low fade on a client in glasses' },
  { src: fadeLineup, category: 'fades', stock: false, alt: 'Low fade with a sharp line-up' },
  { src: copperLayers, category: 'color', stock: false, alt: 'Copper-red layered cut blow-dried with volume' },
  { src: wavyCrop, category: 'classic', stock: false, alt: 'Wavy textured crop with a low taper' },
  { src: beardCurls, category: 'beards', stock: false, alt: 'Shaped curly top with a sculpted full beard' },
  { src: taperCurlyFringe, category: 'fades', stock: false, alt: 'Taper fade under a curly, textured fringe' },
  { src: halfUpCurls, category: 'styling', stock: false, alt: 'Half-up style with long defined curls' },
  { src: fringeTaper, category: 'classic', stock: false, alt: 'Straight fringe cut with a clean taper' },
];

/* ── 9. FAQ ──────────────────────────────────────────────── */
export const faq: { q: string; a: string }[] = [
  { q: 'How do I book an appointment?', a: 'Book online through Booksy, where you can pick the service, the professional and the time. You can also call the studio at (240) 815-7839 and we’ll help.' },
  { q: 'How much does a haircut cost?', a: 'Classic haircuts start at $30 and skin fades at $35. The final price depends on the service and the professional you choose. Booksy shows each barber’s current prices.' },
  { q: 'Do you offer children’s haircuts?', a: 'Yes. The studio is family-friendly. Check Booksy for children’s services and which barbers have openings.' },
  { q: 'Do you accept credit cards?', a: 'Yes.' },
  { q: 'Is parking available?', a: 'Yes.' },
  { q: 'Do you offer hair coloring?', a: 'Yes, including highlights, balayage, root touch-ups and single-process color. Men’s color and beard coloring are available too.' },
  { q: 'Can I choose my barber?', a: 'Yes. When you book on Booksy, you pick any available professional.' },
  { q: 'Do you accept walk-ins?', a: 'Please call the studio at (240) 815-7839 to check walk-in availability for the day.' },
  { q: 'Where are you located?', a: '1170 W Patrick Street, Suite D, Frederick, MD 21703.' },
];

/* ── NAV ─────────────────────────────────────────────────── */
export const nav = [
  { label: 'Home', href: '#top' },
  { label: 'Services', href: '#services' },
  { label: 'Our Team', href: '#team' },
  { label: 'Gallery', href: '#gallery' },
  { label: 'Reviews', href: '#reviews' },
  { label: 'Contact', href: '#visit' },
];
