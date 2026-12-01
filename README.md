# Metwaly Mohamed | Developer portfolio

My portfolio for job applications. I am a full-stack developer (React, Next.js, Node.js, PostgreSQL, GraphQL) and I am looking for a full-time role, remote or on-site. The page is styled like a code editor, with tabs, a file explorer, a status bar and sections that look like files.

Live preview: https://metwaly-dev.vercel.app (hidden from search engines for now)

![Desktop](docs/desktop.png)

<img src="docs/mobile.png" alt="Mobile view" width="280">

## What it is
- One-page site styled as an editor: `hero.tsx`, `skills.json`, `projects.ts`, `experience.md`, `contact.json`.
- Skills are grouped by how well I know them: use daily, using now, working knowledge. No percentage bars.
- Five projects with problem, what I built, result, and live or code links: FreshCart, SocialHub, EVO Café menu, Dr. Mostafa Matter Pharmacy, NGL API.
- A short section on how I use AI coding tools and review the code before it ships.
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
All text lives in `app.js`, in one English block and one Arabic block. The link to my freelance site is turned off. Setting `SITE.freelanceSiteUrl` at the top of `app.js` would turn it on.

## Privacy
Only a transparent cutout avatar is used. No tracking, no cookies, no analytics, no secrets in this repo. The contact details on the page and in the CVs are the ones I use for work.

## License
All rights reserved. The code is public so you can read it and learn from it. Please do not republish the design, text, photos or CVs as your own. For anything else, write to metwlii.dev@gmail.com.
