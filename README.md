# Ritik Kashyap — Portfolio

The personal portfolio of **Ritik Kashyap**, Digital Marketing Executive and SEO & WordPress Specialist in Gurgaon, India.

**Live site:** https://ritikkashyap567890-arch.github.io/ritik-kashyap-portfolio/

## What's inside

- A one-page home: introduction, services, experience, case studies, skills, education, achievements and contact links.
- Five case study pages in `case-studies/`:
  - Radha Naam Jap / NaamJaap (SEO, content, WordPress blog)
  - Dashshree Engineering (WordPress build and management)
  - KAPP Edge Solutions / GAFA Group Company (full-time role)
  - Ostrio Visa Service (internship)
  - Trinity Infratech (internship)

All claims come from Ritik's resume or from public pages that can be checked. Company names are used only to describe roles; no confidential company data, dashboards or private screenshots are included.

## Tech

Plain HTML, CSS and a few lines of JavaScript for the mobile menu. There's no framework, build step or tracking. Fonts load from Google Fonts.

```
index.html           Home page
case-studies/*.html  Case study pages
assets/css/style.css Styles
assets/js/main.js    Mobile menu
assets/img/          Photo, screenshots, favicon
404.html             Not-found page
robots.txt, sitemap.xml
```

## Run locally

Open `index.html` in a browser, or serve the folder:

```
python -m http.server 8000
```

then visit http://localhost:8000.

## Deploy (GitHub Pages)

1. Push to the `main` branch of this repository.
2. In **Settings → Pages**, set **Source** to *Deploy from a branch*, branch `main`, folder `/ (root)`.
3. The site is published at `https://<username>.github.io/ritik-kashyap-portfolio/` within a minute or two.

The pages use relative links, so they work under the `/ritik-kashyap-portfolio/` path. If you move to a custom domain, update the absolute URLs in the `canonical`/`og:` tags, `sitemap.xml`, `robots.txt` and `404.html`.

## Updating content

Edit the HTML directly. Keep every number tied to a source you can show (resume, Search Console export, public page).

© 2026 Ritik Kashyap. All rights reserved.
