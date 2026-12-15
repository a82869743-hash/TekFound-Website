# Tekfound System — website

Marketing website for **Tekfound System**, a hardware design, PCB engineering and industrial PCB repair company in
Makarpura GIDC, Vadodara. Built with [Astro](https://astro.build) as a fast static site with one serverless function for the inquiry form, deployed on Vercel. There is no database and no CMS.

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
npm run build      # builds the site and the Vercel output (.vercel/output/)
```

## Deploy on Vercel

The site is ready for Vercel. Every page is pre-rendered static HTML. Only the inquiry form endpoint
(`src/pages/api/contact.ts`, served at `/api/contact/`) runs as a Vercel Function.

1. **Import the repository.** Push it to GitHub, then go to [vercel.com/new](https://vercel.com/new) and import the repository.
   Vercel detects Astro automatically; `vercel.json` already sets `npm ci` and `npm run build`. No other build settings are needed.
2. **Set up form email with [Resend](https://resend.com)** (free tier: 3,000 emails/month):
   - Create a Resend account and an API key.
   - In Vercel, go to **Project → Settings → Environment Variables** and add:

     | Name | Value |
     | --- | --- |
     | `RESEND_API_KEY` | your Resend API key (**required**) |
     | `CONTACT_TO_EMAIL` | inbox for inquiries (optional, default `info@tekfound.com`) |
     | `CONTACT_FROM_EMAIL` | e.g. `Tekfound Website <website@tekfound.com>` (optional; see below) |

   - In Resend, go to **Domains**, add `tekfound.com` and create the DNS records it shows. Then set `CONTACT_FROM_EMAIL`.
     Until the domain is verified, leave `CONTACT_FROM_EMAIL` unset. The default sender `onboarding@resend.dev`
     only delivers to the email address of your Resend account.
   - Redeploy after changing environment variables.
3. **Connect the domain.** In Vercel, go to **Project → Settings → Domains**, add `tekfound.com` and `www.tekfound.com`, and
   create the DNS records Vercel shows at your registrar. Canonical URLs, the sitemap and Open Graph tags use
   `https://tekfound.com` (set in `astro.config.mjs` and `src/config/site.ts`).
4. **Check the form.** Submit a test inquiry on `/contact/`. If email isn't configured or fails, the form automatically offers
   the visitor WhatsApp or email with their details filled in, so no inquiry is lost. Errors are logged in
   **Vercel → Project → Logs** (search for `[contact]`).

Attachments are limited to **4 MB**, because Vercel Functions accept request bodies up to 4.5 MB. Larger files can be shared
as a link in the message.

Security headers (`nosniff`, `SAMEORIGIN`, `Referrer-Policy`, `Permissions-Policy`) and cache rules are added to the
Vercel output during the build. They are defined in `HEADERS` in `astro.config.mjs`.

### Other hosts

- **PHP host** (cPanel / Hostinger): remove the Vercel adapter from `astro.config.mjs` and delete `src/pages/api/`.
  Copy `deploy/php-hosting/contact-handler.php` into `public/`, then set `formEndpoint: '/contact-handler.php'` and
  `maxUploadMB: 10` in `src/config/site.ts`. Upload `dist/`.
- **Netlify / Cloudflare Pages**: swap the adapter for `@astrojs/netlify` or `@astrojs/cloudflare`. The contact endpoint
  works unchanged, apart from `Buffer`, which needs Node compatibility on Cloudflare.

### Local testing of the form

```bash
cp .env.example .env   # add your RESEND_API_KEY
npm run dev            # then submit the form at http://localhost:4321/contact/
```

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
2. **Social profiles:** the footer shows LinkedIn, YouTube, Instagram, X and Facebook logos. Paste each profile URL into
   `SITE.social` in `src/config/site.ts`; until then a logo is shown but not clickable (the build prints a reminder).
3. **Videos:** `public/videos/*.mp4` were generated from the supplied lab photos. Replace them with real lab footage
   (H.264 MP4, around 1080p, under 5 MB), keeping the same file names, and update the `-poster.jpg` frames.
4. **Brochure:** after any content change, regenerate the PDF locally and commit it:
   ```bash
   npm run build && npm run brochure
   ```
   This writes `public/downloads/Tekfound-System-Company-Profile.pdf` and needs Playwright with Chromium installed
   (`npm i -D playwright && npx playwright install chromium`). It does not run on Vercel. You can also replace the file
   with a designed brochure using the same name.
5. **Email:** set `RESEND_API_KEY` on Vercel and send a test inquiry (see *Deploy on Vercel*).
6. **Search:** submit `https://tekfound.com/sitemap.xml` in Google Search Console and create a Google Business
   Profile. See `SEO-KEYWORDS.md`.

## Tech notes

- Astro 7 with the `@astrojs/vercel` adapter: static pages plus one on-demand route (`/api/contact/`). No client framework. Interactions are about 10 KB of vanilla TypeScript in `src/scripts/main.ts`.
- Images are optimised to responsive WebP at build time by `astro:assets`.
- Fonts are self-hosted through Fontsource: Archivo (display), Geist (body), Geist Mono (labels) and Instrument Serif (accents).
- Animations respect `prefers-reduced-motion`. Without JavaScript all content is still visible.
