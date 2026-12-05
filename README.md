# Refine the Future Winter Cup 2027

Static website for the Winter Cup event hosted at KC Sports Facility.

## Pages
- `index.html` — Homepage with event info
- `register.html` — Team registration form (via FormSubmit.co)
- `pay.html` — Payment & sponsorship links
- `rules.html` — Tournament rules
- `waiver.html` — Liability waiver form
- `contact.html` — Contact form

## Configuration
Edit the `CONFIG` object at the top of `assets/site.js`:
- `formEmail` — where forms are sent
- `pay.*` — paste Stripe/Square/PayPal payment links
- Date cutoffs for early bird and registration close

## Deployment
This is a pure static site. Deploy to any static host (Netlify, GitHub Pages, Cloudflare Pages, etc.).

Forms use [FormSubmit.co](https://formsubmit.co) and will email the address in `CONFIG.formEmail`.

All registration proceeds support the Refine the Future Foundation, a 501(c)(3) nonprofit.
