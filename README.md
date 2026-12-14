# Tekfound System — website

Marketing website for **Tekfound System**, a hardware design, PCB engineering and industrial PCB repair company in
Makarpura GIDC, Vadodara. Built with [Astro](https://astro.build) as a fast, fully static site. There is no database and no CMS.

## Pages

| URL | Content |
| --- | --- |
| `/` | Exploded 6-layer PCB hero, services, process, case studies, lab, founder, testimonials (auto-slide), industries, blog, FAQ |
| `/about/` | Story, vision, mission, three-stage engineering, founder profile (`#founder`), lab, registrations, brochure callout |
| `/services/` | Six service groups (anchors such as `#industrial-pcb-repair`), capability index, industries, brochure callout |
| `/process/` | Design process (`#design-process`), repair process (`#repair-process`), three promises |
| `/portfolio/` + 3 case studies | Datasheet-style case studies |
| `/gallery/` | Lab videos and filterable photo gallery with lightbox |
| `/blog/` + articles | Markdown articles in `src/content/blog/` |
| `/contact/` | Address, directions, call, WhatsApp, emails, hours (live open/closed), map, inquiry form |
| `/privacy-policy/`, `/terms-and-conditions/`, `/repair-service-policy/` | Legal pages |
| `/sitemap.xml`, `/rss.xml`, `/robots.txt` | SEO files |

## Develop

Requires Node.js 22.23.4 or newer.

```bash
npm install
npm run dev        # http://localhost:4321
npm run build      # outputs the static site to dist/
npm run preview    # serve dist/ locally
```

## Deploy

Upload the contents of `dist/` to any web host.

- **The inquiry form** posts to `/contact-handler.php`, which emails the inquiry and any attachment to `info@tekfound.com`.
  This needs a host with PHP and working `mail()`, such as cPanel, Hostinger or GoDaddy shared hosting. Edit the constants at
  the top of `public/contact-handler.php` to change the recipient. `FROM_EMAIL` should be a mailbox on your own domain so
  mail is not marked as spam.
- **On a static-only host** (Netlify, Vercel, Cloudflare Pages), point `SITE.formEndpoint` in `src/config/site.ts` to a form
  service such as Web3Forms, Formspree or Getform.
- **If sending fails**, the form automatically offers to send the same details by WhatsApp or email, so no inquiry is lost.
- **The domain** is set to `https://tekfound.com` in `astro.config.mjs` and `src/config/site.ts`. Change both if it differs.

## Where to edit content

| What | File |
| --- | --- |
| Phone, WhatsApp, emails, address, hours, GSTIN/Udyam, map links | `src/config/site.ts` |
| About, vision, mission, founder bio, stats, FAQs | `src/data/company.ts` |
| Services and inquiry dropdown options | `src/data/services.ts` |
| Process steps | `src/data/process.ts` |
| Case studies | `src/data/caseStudies.ts` |
| Gallery photos and videos | `src/data/gallery.ts` (images in `src/assets/images/lab/`, videos in `public/videos/`) |
| Testimonials | `src/data/testimonials.ts` |
| Legal pages | `src/data/legal.ts` |
| Blog articles | `src/content/blog/*.md` (copy an existing file; front matter is validated) |
| Footer "Expertise" SEO links | `src/components/Footer.astro` |

## Before launch — checklist

1. **Testimonials:** `src/data/testimonials.ts` contains **sample** quotes, so the build prints a warning.
   Replace them with real, approved client quotes and set `sample: false`.
2. **Founder photo:** save it as `src/assets/images/team/jagdish-ramchandani.jpg` (`.png` or `.webp` also work), about
   4:5 portrait. It automatically replaces the "JR" monogram placeholder everywhere.
3. **Videos:** `public/videos/*.mp4` were generated from the supplied lab photos. Replace them with real lab footage
   (H.264 MP4, around 1080p, under 5 MB), keeping the same file names, and update the `-poster.jpg` frames.
4. **Brochure:** after any content change, regenerate the PDF:
   ```bash
   npm run build && npm run brochure
   ```
   This writes `public/downloads/Tekfound-System-Company-Profile.pdf` and needs Playwright with Chromium installed
   (`npm i -D playwright && npx playwright install chromium`). You can also replace the file with a designed brochure
   using the same name.
5. **Search:** submit `https://tekfound.com/sitemap.xml` in Google Search Console and create a Google Business
   Profile. See `SEO-KEYWORDS.md`.

## Tech notes

- Astro 7 static output with no client framework. Interactions are about 10 KB of vanilla TypeScript in `src/scripts/main.ts`.
- Images are optimised to responsive WebP at build time by `astro:assets`.
- Fonts are self-hosted through Fontsource: Archivo (display), Geist (body), Geist Mono (labels) and Instrument Serif (accents).
- Animations respect `prefers-reduced-motion`. Without JavaScript all content is still visible.
