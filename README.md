# Cannis Rojo Production — cannisrojo.com

Static website for Cannis Rojo Production (Tampa, FL). Services, membership, session booking and contact, hosted free on GitHub Pages, with bookings and the CRM running through GoHighLevel (sub-account "Cannis Rojo Production", location ID ymEslCseJ9AwYe4uxRsq). No beat store.

**Live:** https://cannisrojo.com/

---

## How the pieces fit together

| Piece | Runs on | Notes |
|---|---|---|
| The site | GitHub Pages | Deploys from `main`, repo root. Custom domain set in Settings → Pages. |
| Studio Session calendar | GoHighLevel | ID 6wA6t9G7vauPRiIvmwSR. 60-minute slots, 6pm–11pm daily. Charges $45 upfront via Stripe. |
| Mobile Session calendar | GoHighLevel | ID IwoO2bC3MOPxoa8rOJ8E. Same hours. Charges $60 upfront via Stripe. |
| Member Session calendar | GoHighLevel | ID YTojuXKGGWagILvZah4F. Not on the site; send members the link. |
| Membership checkout | GoHighLevel payment link | ID 6b19cac447ce8354eedcc01b. $300/month or $69.23/week, buyer picks. Stripe (live). |
| Member hour tracking | GoHighLevel workflow | "Member session counter + 8th booking alert". Each Member Session booking adds 1 to the contact field "Member Sessions This Month"; first booking in a new month resets it to 1 (field "Member Sessions Month" holds the month, e.g. 12-2026). At 8 or more, emails jaesteva00@gmail.com. Alerts only; does not block bookings. |
| Contact form | GoHighLevel | "Studio Inquiry", ID 4SjIXNN5GeWH5dBghIBS. Submissions land in the CRM. |
| Text / email buttons | Direct links | Footer: text (787) 361-8054, email jaesteva00@gmail.com. |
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
| Cannis's login | He signs in at app.gohighlevel.com with "Forgot password" and jaesteva00@gmail.com to set his password. |
| Google Calendar sync | After logging in, Cannis connects his own Google account: profile icon → Profile → Calendar Settings / Connections → Google → link each calendar. Must be his Google sign-in. |
| Test the hour counter | Book one Member Session with a test contact and check the contact's "Member Sessions This Month" shows 1. Not yet tested with a real booking. |

---

## Files

| Path | What it is |
|---|---|
| `index.html` | The page. |
| `CNAME` | Custom domain for GitHub Pages. |
| `assets/css/styles.css` | Brand colors live at the top under `:root`. |
| `assets/js/main.js` | Mobile nav, footer year, studio/mobile calendar switch. |
| `assets/banner.jpg` | Hero artwork, with the wordmark baked in. |
| `assets/logo-mark.png` | CR monogram, used in the nav and footer. |
| `assets/logo-wordmark.png` | Full wordmark, referenced in the schema.org data. |
| `assets/og-card.jpg` | Social share image. |

---

## Editing notes

Brand colors are CSS variables at the top of `styles.css` under `:root`.

The `.calendar iframe` rules use `!important` on purpose. GoHighLevel's `form_embed.js` sets inline styles that hide the booking widget, so removing those rules makes the calendar disappear.

`styles.css` is loaded with a `?v=N` query string. **Bump that number whenever you change the CSS**, otherwise the GitHub Pages CDN serves the old file for hours.
