# Corvane House — fictional venue inquiry page (demo)

An independent concept by Cristhian Tilleria. **Corvane House is not a real venue.** All names, capacities, policies and availability are made up.

A reusable inquiry page for NYC-style event venues. Static HTML, CSS and a small amount of JavaScript. No framework, no live integrations.

Components: hero with season availability, sticky mobile tour button, space cards, package table with a "Starting at / Inquire" view toggle, lightbox gallery, FAQ, 3-step validated inquiry form (honeypot and timing check), confirmation page with a mock tour-slot picker, a labeled mock slot for Tripleseat / Perfect Venue / HoneyBook, visible analytics events (`form_start`, `form_submit`, `tour_click`), EventVenue JSON-LD, accessible markup.

The form is a mock: it stores nothing outside the browser tab and sends nothing. Prices are the placeholder `[your price]`.

## Layout

- `site/` — the deployable static site (Vercel output directory)
- `src/` — CSS and JS sources
- `scripts/` — image pipeline (`images.mjs`), page generator (`build.mjs`), screenshot helper (`shots.py`)
- `src-images/` — Pexels originals (see `CREDITS.md`)
- `CREDITS.md`, `HOURS.md`

## Rebuild

```
npm install
npm run images   # only if photos change
npm run build    # regenerates site/index.html and site/confirmation/index.html
```
