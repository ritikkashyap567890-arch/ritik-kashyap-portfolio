# Ritik Kashyap — Portfolio

The portfolio of **Ritik Kashyap**, Digital Marketing Executive, SEO specialist and WordPress website developer in Gurgaon, India.

**Live site:** https://ritikkashyap567890-arch.github.io/ritik-kashyap-portfolio/
**Hire me:** https://www.freelancer.in/u/ritikk474

## What's inside

- **Home page** (`index.html`): hero, about, services, featured website projects, SEO case study, digital marketing projects, creative gallery preview, experience timeline, skills and tools, education, process and contact.
- **Creative gallery** (`creative-gallery.html`): filterable gallery of real Canva designs and website screenshots, with a lightbox.
- **Case studies** (`case-studies/`), each with a printable PDF in `assets/pdf/`:

| Page | Type | What I did |
| --- | --- | --- |
| `naamjaap-blog.html` | Freelance project | WordPress blog management, on-page and technical SEO, publishing |
| `jioastro.html` | Freelance client | Designed and built the WordPress site, custom features, SEO, maintenance |
| `miracle-multiplus.html` | Freelance client | Built the WordPress site, forms, email and WhatsApp alerts, SEO, maintenance |
| `dashshree-engineering.html` | Freelance project | WordPress build and management |
| `radha-naam-jap.html` | Freelance project | SEO, content and social media |
| `kapp-edge-gafa.html` | Full-time job (Jul 2025 – present) | Meta Ads, WordPress, Canva, SEO, reporting |
| `ostrio-visa-service.html` | Internship (Mar – Jun 2025) | Meta Ads and Canva visuals |
| `trinity-infratech.html` | Internship (Dec 2024 – Mar 2025) | Marketing data, SEO foundations, scripts |

## Accuracy rules

- Every claim comes from my resume, a public page that can be checked, or work I can show.
- Jobs, internships and freelance projects are labelled separately. I don't own the client or employer websites.
- No traffic, ranking, ad-spend, ROAS or lead numbers are published unless verified. Company dashboards and client data stay private.
- Gallery designs are real Canva work made for Radha Naam Jap's social channels. Website images are screenshots of the live sites (taken 7 December 2026).

## Folder structure

```
index.html                  Home page
creative-gallery.html       Creative design gallery
case-studies/*.html         Case study pages
assets/css/style.css        Styles (plain CSS, includes print styles for the PDFs)
assets/js/main.js           Mobile menu, scroll reveal, gallery filter and lightbox
assets/img/projects/<site>/ Website screenshots (desktop, tablet, mobile)
assets/img/creatives/       Canva designs (WebP)
assets/img/og-cover.jpg     Social share image
assets/covers/              Freelancer.in portfolio cover images + the HTML template used to render them
assets/pdf/                 PDF versions of the case studies
assets/previews/            Older case study preview images (kept)
404.html, robots.txt, sitemap.xml
```

## Tech

Plain HTML, CSS and a little JavaScript. No framework, build step or tracking. Fonts load from Google Fonts. Images are WebP and lazy-loaded. Every page has its own title, meta description, canonical URL, Open Graph tags and structured data.

## Run locally

Open `index.html` in a browser, or serve the folder:

```
python -m http.server 8000
```

then visit http://localhost:8000.

## Deploy (GitHub Pages)

The site deploys from the `main` branch, root folder (**Settings → Pages → Deploy from a branch**). Pushing to `main` publishes within a minute or two.

Pages use relative links, so they work under `/ritik-kashyap-portfolio/`. If you move to a custom domain, update the absolute URLs in the `canonical`/`og:` tags, `sitemap.xml`, `robots.txt` and `404.html`.

## Updating content

Edit the HTML directly. Keep every number tied to a source you can show (resume, Search Console export, public page). To make a new cover image, open `assets/covers/cover-template.html?title=…&sub=…&tag=…&img=…` at 1600×1200 and take a screenshot.

© 2026 Ritik Kashyap. All rights reserved.
