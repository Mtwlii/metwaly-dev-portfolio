# Metwaly Mohamed — Developer portfolio (Dev Environment)

English-first portfolio for **Metwaly Mohamed**, a full-stack developer (React, Next.js, Node.js, PostgreSQL, GraphQL) open to full-time roles, remote or on-site. The page looks like a code editor: tabs, an explorer, a status bar, and sections written as files.

Staging preview: https://metwaly-dev.vercel.app (kept out of search engines on purpose while it is staging)

![Desktop](docs/desktop.png)

<img src="docs/mobile.png" alt="Mobile view" width="280">

## What it is
- One-page site styled as an editor: `hero.tsx`, `skills.json`, `projects.ts`, `experience.md`, `contact.json`.
- Skills are shown by honesty level: used daily, currently using, working knowledge. No fake percentage bars.
- Five projects with problem, what I built, result, and live or code links: FreshCart, SocialHub, EVO Café menu, Dr. Mostafa Matter Pharmacy, NGL API.
- A short, honest section on how I use AI coding tools and review every line that ships.
- English by default, Arabic (RTL) with one tap. `?lang=ar` forces Arabic.
- Downloadable CVs in English and Arabic (`cv/`).
- Responsive: the explorer sidebar hides on small screens and the tab strip scrolls.

## Stack
Plain HTML, CSS and JavaScript. No framework, no build step, no dependencies.
Fonts are self-hosted (Inter, JetBrains Mono, Cairo), so nothing loads from Google at runtime.

## Run locally
```bash
git clone https://github.com/Mtwlii/metwaly-dev-portfolio.git
cd metwaly-dev-portfolio
python3 -m http.server 8000
# open http://localhost:8000
```

## Deploy
Static hosting, no settings needed. On Vercel, Netlify or Cloudflare Pages, import the repo and leave the build command and output directory empty.

## Structure
```
index.html     page shell
styles.css     all styles, including the mobile title bar and status bar
app.js         all copy (English + Arabic), rendering and interactions
fonts.css      @font-face rules for the self-hosted fonts
fonts/         Inter, JetBrains Mono and Cairo (woff2)
img/           avatar cutout and project screenshots (WebP)
cv/            job CV PDFs (EN + AR)
docs/          README screenshots
```

## Editing content
All text lives in `app.js`, in one English block and one Arabic block. To link the two sites together, set `SITE.freelanceSiteUrl` at the top of `app.js` to the freelance portfolio URL and a cross-link appears in the contact section.

## Privacy
Only a transparent cutout avatar is used. No tracking, no cookies, no analytics, no secrets in this repo. The contact details in the page and in the CVs are the ones Metwaly publishes for work.

## License
All rights reserved. The code is public so you can read it and learn from it. Please do not republish the design, text, photos or CVs as your own. For any other use, contact metwlii.dev@gmail.com.
