# Image sources and licensing

Every photograph on the demo site is **stock photography** from [Unsplash](https://unsplash.com), used under the
[Unsplash License](https://unsplash.com/license): free for commercial and non-commercial use, no permission or
attribution required (credit is given here anyway). None of the images are Unsplash+ (paid) photos.

**None of these photos show Palma Cutz Studio, its staff, its clients or its work.** The site labels the gallery
"Style Inspiration" and says so in a note. Replace them with the studio's own photos before launch
(see "How to change photographs" in README.md).

Files were downloaded on 11 Dec 2026, stored in `src/assets/images/`, and resized/converted to AVIF and WebP by
Astro at build time. Nothing is hotlinked.

| File (`src/assets/images/`) | Used for | Photographer | Unsplash page |
|---|---|---|---|
| `hero.jpg` | Hero | Obi (@obionyeador) | https://unsplash.com/photos/-sRVfY0f2d8 |
| `about.jpg` | About section | Peter Vimalis | https://unsplash.com/photos/CMt1rgM5Y0I |
| `tools.jpg` | Services section | Andrea Donato | https://unsplash.com/photos/MNu0n-3BIKs |
| `cta.jpg` | Final call to action, Open Graph image | Nathon Oski | https://unsplash.com/photos/EW_rqoSdDes |
| `fade-taper.jpg` | Gallery · Fades | Tá Focando | https://unsplash.com/photos/YDOc9F6HUFA |
| `fade-clipper.jpg` | Gallery · Fades | John Arano | https://unsplash.com/photos/CCTCHXEsan8 |
| `fade-crop.jpg` | Gallery · Fades | Mitchell Orr | https://unsplash.com/photos/X03HwElKqfM |
| `classic-scissor.jpg` | Gallery · Classic Cuts | Nate Johnston | https://unsplash.com/photos/tgPrIYnW3g4 |
| `classic-gray.jpg` | Gallery · Classic Cuts | Peter Vimalis | https://unsplash.com/photos/s2djP266RDc |
| `beard-trim.jpg` | Gallery · Beards | Mr Shave | https://unsplash.com/photos/4k60yfGy7fU |
| `beard-lineup.jpg` | Gallery · Beards | John Rodriguez (@firephotos) | https://unsplash.com/photos/g4lupAofR9c |
| `beard-mono.jpg` | Gallery · Beards | Nathon Oski | https://unsplash.com/photos/fE42nRlBcG8 |
| `styling-blowdry.jpg` | Gallery · Styling | Adam Winger | https://unsplash.com/photos/FkAZqQJTbXM |
| `styling-updo.jpg` | Gallery · Styling | Alexander Mass | https://unsplash.com/photos/g0cSOCHaHiY |
| `color-balayage.jpg` | Gallery · Color | "Jessie Dee" Dabrowski | https://unsplash.com/photos/W6cwaL7PMSw |
| `color-waves.jpg` | Gallery · Color | Lera Kogan | https://unsplash.com/photos/KBoUUqE97r8 |

## Replacement priority

1. **Gallery (all 12)**: the studio's own portfolio. The Booksy profile already has 26+ photos the owner could supply.
2. **Hero**: a real photo of a Palma Cutz barber at work, ideally landscape or tall portrait, at least 2000px wide.
3. **About, Final CTA**: the actual studio interior and chairs.
4. **Services (tools)**: optional. A shot of the studio's own tools would be better.
5. **Team**: photos in `src/assets/images/team/` are each staff member's own profile picture from the studio's
   public Booksy page, matched there by name (Kevin's and Luis's are cropped to head and shoulders). Confirm with
   the owner that staff are happy to appear on the website, or swap in fresh headshots.

The favicon and the PCS wordmark are original work made for this proposal (SVG in `public/favicon.svg` and
`src/components/Wordmark.astro`).
