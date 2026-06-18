# Prudent Portfolio Website

Premium static portfolio concept for Prudent, targeting international clients across the USA, Germany, Australia, and London.

## Files

- `index.html` - complete page structure and content sections.
- `styles.css` - responsive luxury/corporate visual system, glass surfaces, 3D card treatment, and mobile layout.
- `script.js` - canvas motion, reveal animations, card tilt, market selector, counters, magnetic buttons, and contact form micro-interaction.
- `netlify.toml` - production hosting configuration for Netlify.
- `desktop.png` and `mobile.png` - QA screenshots rendered with headless Chrome.

## Content Note

The WhatsApp temp PDF paths became unavailable during extraction, so the copy is intentionally conservative: it uses the Prudent name, the requested global markets, and premium corporate positioning without inventing PDF-specific claims. When the PDFs are available again, the service copy, testimonials, project names, contact details, and proof points can be replaced directly in `index.html`.

## Recommended Production Stack

- Netlify for this current static site, with global CDN delivery and simple custom-domain setup.
- Cloudflare DNS for domain management if the domain registrar supports nameserver changes.

## Deployment

This project is deploy-ready as a static Netlify site.

1. Create or log in to a Netlify account.
2. Add this folder as a new site, or upload the folder manually.
3. Use these settings:
   - Build command: leave empty
   - Publish directory: `.`
4. Add the custom domain in Netlify under **Domain management**.
5. In the domain registrar DNS, point the domain to Netlify:
   - Apex/root domain: use Netlify DNS or Netlify's recommended A records.
   - `www`: add a CNAME to the Netlify site hostname.
6. Enable HTTPS after DNS has propagated.

## Accessibility And Performance

- Includes skip link, semantic sections, form labels, keyboard-friendly navigation, and `prefers-reduced-motion` support.
- Uses dependency-free runtime JavaScript for the current prototype.
- Canvas animation is decorative and marked `aria-hidden`.
