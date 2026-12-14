# Tekfound System — SEO keyword map

Target market: B2B buyers of hardware design and industrial electronics repair in **Vadodara, Gujarat and across India**
(plant maintenance heads, OEM product managers, R&D engineers, start-up founders and purchase teams).

Each page targets one primary intent. The keywords below are already placed in that page's `<title>`,
meta description, `meta keywords`, H1/H2 headings, body copy, image alt text and JSON-LD structured data.

## Site-wide (brand + local)

| Type | Keywords |
| --- | --- |
| Brand | Tekfound System, Tekfound, tekfound.com, "Found a Way to Deliver" |
| Local | hardware design company in Vadodara, PCB design company Vadodara, electronics engineering company Gujarat, PCB repair Makarpura GIDC, industrial electronics repair Vadodara |
| Service area | Vadodara, Ahmedabad, Surat, Rajkot, Bharuch, Ankleshwar, Halol, Gujarat, India (in `LocalBusiness` schema → `areaServed`) |

## Page-by-page

| Page | Primary keyword | Secondary keywords | Long-tail / question keywords |
| --- | --- | --- | --- |
| `/` Home | hardware design company in Vadodara | PCB design services Gujarat, multi-layer PCB layout, SMPS design, embedded hardware design, industrial PCB repair Vadodara | "custom electronics product design from idea to production", "component level PCB repair near Makarpura GIDC" |
| `/about/` | electronics engineering company Gujarat | PCB design company Makarpura GIDC, hardware engineer Vadodara, Jagdish Ramchandani | "hardware design company with NDA", "three-stage validated hardware design" |
| `/services/` | hardware design services Vadodara | PCB layout services Gujarat, prototype PCB assembly, board bring-up, reverse engineering PCB, component obsolescence, pilot production electronics, drive card repair | "SMPS and DC-DC converter design services", "BGA / QFN prototype assembly India", "EOL component alternative sourcing" |
| `/process/` | hardware design process | PCB design workflow, DFM review, prototype validation, industrial PCB repair process, burn-in testing | "how long does custom PCB design take", "what is included in a PCB design handover" |
| `/portfolio/` | PCB design portfolio | hardware design case study, SMPS design case study, LED driver design, STM32 controller board design, 6 layer PCB design | — |
| `/portfolio/60w-wide-input-flyback-smps/` | flyback SMPS design | wide input power supply, 12V 5A SMPS, industrial power supply design | "90–300V AC input SMPS design" |
| `/portfolio/optical-inspection-led-driver/` | constant current LED driver design | closed loop LED driver, optical inspection lighting PCB, 2 oz copper PCB | "flicker-free LED driver for inspection systems" |
| `/portfolio/stm32-industrial-master-controller/` | STM32 controller board design | 6 layer industrial PCB, MOV TVS surge protection, RS-485 controller board | "industrial controller PCB with microSD logging and RTC" |
| `/gallery/` | electronics lab Vadodara | PCB rework lab, oscilloscope testing, PCB inspection microscope | — |
| `/blog/` | PCB design blog | SMPS design article, EMC PCB stack-up, DFM checklist, industrial PCB repair guide | — |
| `/blog/*` | one primary keyword per article (see each post's `keywords` front matter) | | |
| `/contact/` | contact Tekfound System | PCB design quote Gujarat, electronics repair Vadodara phone | "PCB repair shop in Makarpura GIDC" |

## Blog articles (topical authority)

| Article | Primary keyword |
| --- | --- |
| Designing a 60 W Flyback SMPS for 90–300 V AC Industrial Mains | flyback SMPS design |
| Component-Level PCB Repair vs Board Replacement | component level PCB repair |
| Why a 6-Layer Stack-Up? Ground Planes, Return Paths and EMC | 6 layer PCB stackup EMC |
| Protecting Industrial Field I/O: MOVs, TVS Diodes and PPTC Fuses | industrial IO surge protection |
| Component Obsolescence: Finding Pin-to-Pin Alternatives | component obsolescence management |
| A DFM / DFA Checklist Before You Send Gerbers | DFM checklist PCB |

Suggested next articles: *RS-485 / Modbus interface design for noisy plants*, *IGBT drive card failure modes*,
*Thermal design for sealed enclosures*, *How we quote a PCB repair*, *BOM cost reduction without losing reliability*.

## On-page "Expertise" keyword links

The footer of every page carries an **Expertise** block of descriptive internal links
(e.g. "PCB design company in Vadodara", "Industrial PCB repair in Gujarat", "Embedded STM32 hardware design").
These give search engines keyword-rich anchor text pointing at the most relevant page. Edit them in
`src/components/Footer.astro` (`EXPERTISE`).

## Technical SEO already in place

- Unique `<title>`, meta description, canonical URL and Open Graph / Twitter card on every page (`src/components/SEO.astro`)
- JSON-LD: `ProfessionalService` + `LocalBusiness` (address, hours, phone, GSTIN), `WebSite`, `Person` (founder),
  `BreadcrumbList`, `FAQPage`, `Service` catalogue, `HowTo` (process), `Article` / `BlogPosting`, `ImageGallery` / `VideoObject`
- `sitemap.xml`, `robots.txt`, `rss.xml`
- Clean trailing-slash URLs, descriptive image `alt` text, responsive WebP images, lazy loading, preloaded hero image
- `lang="en-IN"`, geo meta tags for Vadodara

## Off-page checklist (recommended after launch)

1. Create / claim the **Google Business Profile** for "Tekfound System" at the Makarpura GIDC address — same name, phone and hours as the website.
2. Submit `https://tekfound.com/sitemap.xml` in **Google Search Console** and **Bing Webmaster Tools**.
3. List the business on IndiaMART, TradeIndia, Justdial and the GIDC / MSME directories with identical NAP (name, address, phone).
4. Ask satisfied clients for Google reviews; publish approved quotes on the website testimonials.
5. Publish one technical article a month.
