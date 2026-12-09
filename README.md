# Cannis Rojo Production — cannisrojo.com

Static website for Cannis Rojo Production (Tampa, FL). Services, membership and contact, hosted free on GitHub Pages. No beat store, no booking calendar and no GoHighLevel: people reach Cannis directly by call, text, email or Instagram.

**Live:** https://cannisrojo.com/

---

## How the pieces fit together

| Piece | Runs on | Notes |
|---|---|---|
| The site | GitHub Pages | Deploys from `main`, repo root. Custom domain set in Settings → Pages. |
| Contact | Direct links | Call, text, email and Instagram DM buttons in the Contact section. |
| Membership | Contact for now | "Ask about the membership" goes to Contact. Swap in a Stripe Payment Link when one exists. |
| DNS | GoDaddy | A records to 185.199.108-111.153, `www` CNAME to `glpxstudio-prog.github.io`. |

---

## Prices as shown on the site

| Service | Price |
|---|---|
| Recording, in studio | $45/hour |
| Mobile recording, at your location | $60/hour |
| Mix & master | $200/song |
| Membership | $300/month, or $69.23/week |

Membership includes 8 hours of recording, an exclusive beat, a full mix and a master. Booked a la carte that comes to $710.

---

## Still to do

| What | How |
|---|---|
| Membership payments | In Stripe: Payment Links → New, add $300/month and $69.23/week recurring prices, then point the membership button in `index.html` at the link. |

---

## Files

| Path | What it is |
|---|---|
| `index.html` | The page. |
| `CNAME` | Custom domain for GitHub Pages. |
| `assets/css/styles.css` | Brand colors live at the top under `:root`. |
| `assets/js/main.js` | Mobile nav and footer year. |
| `assets/banner.jpg` | Hero artwork, with the wordmark baked in. |
| `assets/logo-mark.png` | CR monogram, used in the nav and footer. |
| `assets/logo-wordmark.png` | Full wordmark, referenced in the schema.org data. |
| `assets/og-card.jpg` | Social share image. |

---

## Editing notes

Brand colors are CSS variables at the top of `styles.css` under `:root`.

`styles.css` is loaded with a `?v=N` query string. **Bump that number whenever you change the CSS**, otherwise the GitHub Pages CDN serves the old file for hours.
