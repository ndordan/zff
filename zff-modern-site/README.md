# Zimbabwe Football Forum premium rebuild

This static site rebuilds the Zimbabwe Football Forum page with a PayYako-inspired light product/SaaS structure: advanced command-centre navigation, centered search-led hero, football-administration wave graphics, subtle data-grid background, colorful accent system, rounded content cards, and clean footer columns. It preserves the original content modules: Forum, Program & themes, Objectives, Why attend, Meet & connect, Stakeholders, Speakers, Gallery, ZFF, Team & organiser, Advisory Board, Awards and Partners.

## Files

- `index.html` — main page markup, SEO metadata and structured data.
- `event.html` — a production-ready mirror for the original `/event.html` route.
- `styles.css` — responsive layout, visual system and accessibility states.
- `script.js` — navigation, active section state and gallery lightbox behavior.
- `assets/` — local images and logos used by the page.
- `robots.txt` and `sitemap.xml` — SEO/deployment helpers.

## Deployment note

Upload the folder contents together so `index.html`, `event.html`, `styles.css`, `script.js`, `robots.txt`, `sitemap.xml` and the full `assets/` folder stay at the same level. Use `event.html` if the production route must remain `/event.html`.
