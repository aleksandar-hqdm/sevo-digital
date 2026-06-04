# SEvO (sevo.digital)

Phase 1 of the front-door site for **SEvO, Search Everywhere Optimization**, a Growth Radical practice.

The site positions the practice and connects two audiences to high-level search services:

- **Service businesses** tired of agencies that report rankings instead of results.
- **Agencies** that want senior, white-label search delivery under their own brand.

It is a positioning and showcase site by design. No dashboard, no app, no client login.

## Pages

| File | Purpose |
|---|---|
| `index.html` | Flagship showcase: the problem, the SEvO framework, results, dual-audience split, case-study preview, surface coverage, services |
| `for-service-businesses.html` | Audience page for service providers |
| `for-agencies.html` | White-label partnership page for agencies |
| `case-studies.html` | Six anonymized case studies with charts |
| `framework.html` | The Eligibility / Extractability / Selection model, explained |

## Stack

Hand-rolled static HTML, one CSS design system, vanilla JS, and Chart.js (from a CDN) for the data visualizations. No build step. It serves as-is on GitHub Pages and ports cleanly into Astro or Cloudflare Pages later.

```
assets/css/sevo.css   design system (tokens, components, layout)
assets/js/main.js     nav, mobile drawer, scroll reveal, animated counters
assets/js/charts.js   all charts, lazy-initialized on scroll, anonymized and labelled
favicon.svg           gradient S mark
robots.txt            production-ready (points at sevo.digital sitemap)
```

## Brand and content rules

- Capitalization is **SEvO** everywhere.
- No client names. Every case study is anonymized; metrics are real, framed conservatively.
- Charts label anything modeled or representative. Nothing fabricated is presented as audited fact.
- No em dash character anywhere in copy.

## Staging vs production

Every page carries `<meta name="robots" content="noindex, nofollow">` so the GitHub Pages staging URL never competes with the real domain.

**When this goes live on sevo.digital:**

1. Remove the `noindex` meta line from every HTML file (each is marked with a `STAGING ONLY` comment).
2. Add a `CNAME` file containing `sevo.digital` and point DNS at GitHub Pages (or move the repo to Cloudflare Pages per the build architecture doc).
3. Add a real `sitemap.xml` and an Open Graph image at `assets/img/og.png`.

## Local preview

Any static server works, for example:

```
npx serve .
```

## Contact

ace@growthradical.com
