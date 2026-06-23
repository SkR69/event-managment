# EventCo Website

Angular 21 (standalone components, lazy-loaded routes) + Bootstrap 5 static SPA for the
Event Management, School Solutions & Sports Infrastructure website.

## Getting started

```bash
npm install
npm start          # runs on http://localhost:4200
```

## Production build

```bash
npm run build       # outputs to dist/event-management-website
```

The output is a static SPA - it can be hosted on any static host (Netlify, Vercel,
Azure Static Web Apps, GitHub Pages, S3 + CloudFront, etc.). Because this is **not**
using server-side rendering, make sure your host rewrites all unknown paths back to
`index.html` (a typical SPA rewrite rule), or deep links like `/services/school-events`
will 404 on a hard refresh.

## Project structure

- `src/app/core` - models and the `ContentService`, which currently returns placeholder
  data for services, projects, testimonials, client logos, and stats. Replace its
  return values with real data (or wire it up to a CMS/API) when content is ready.
- `src/app/shared/components` - reusable building blocks (service card, project card,
  testimonial card, animated stat counter, CTA banner, page hero).
- `src/app/layout` - header (navbar) and footer.
- `src/app/features` - one folder per page/route, each lazy-loaded.
- `src/styles` - brand color variables (`_variables.scss`) and global utility classes
  (`_global.scss`). Bootstrap is imported module-by-module in `src/styles.scss` to keep
  the bundle lean - if you start using a Bootstrap component not yet imported (e.g.
  carousel, accordion, modal, offcanvas), add its `@import` there.

## What still needs real content/decisions

- **Images & video**: everything currently renders as a placeholder
  (`.img-placeholder`, gray boxes with icons). Drop real assets into
  `public/assets/images` and `public/assets/videos`, then update the paths in
  `ContentService` and the home page hero `<video>` tag.
- **Contact form submission**: the form in `src/app/features/contact/contact.ts`
  validates input and simulates a submit, but isn't wired to send anything yet.
  Pick one:
  - A no-backend option like Formspree or EmailJS (fastest to wire up, point the
    form action/fetch call at their endpoint).
  - A small custom API endpoint (e.g. a Spring Boot mail-sending controller) if you'd
    rather keep this in your own infrastructure.
- **reCAPTCHA**: not yet integrated. Add reCAPTCHA v3 once the form's backend is decided,
  since the site key/verification flow depends on it.
- **Google Maps**: the contact page has a placeholder where the embed will go.
- **Google Analytics**: not yet added; insert your GA4 snippet in `src/index.html`
  once you have a measurement ID.
- **SEO**: basic meta tags and Open Graph tags are in `src/index.html`, but since this
  is a client-rendered SPA (no SSR), search engines and social link previews will see
  the same generic tags on every route. If organic search ranking matters, consider
  adding `@angular/ssr` later (`ng add @angular/ssr`) so each route can render its own
  title/description/OG tags server-side.

## Notes on the Angular version

This was scaffolded with Angular 21 (the latest stable major at the time of writing
that didn't require a newer Node.js than what was available in the build environment).
Angular 22 exists but requires Node.js 22.22.3+/24.15+/26+; if your local machine has a
newer Node version, you can upgrade with `ng update @angular/core@22 @angular/cli@22`.
