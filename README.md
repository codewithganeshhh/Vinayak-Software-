# Vinayak Software

The website for **Vinayak Software** — a small software studio based in
Jamshedpur, India, building websites, web applications, dashboards and
internal tools.

Five pages: **Home · About · Services · Work · Contact**

Built with [React](https://react.dev) + [Vite](https://vite.dev) +
[React Router](https://reactrouter.com) (HashRouter, so it works on any
static host without server rewrites).

## Run it locally

You need [Node.js](https://nodejs.org) 18 or newer.

```bash
npm install     # first time only — downloads dependencies
npm run dev     # starts the dev server, usually http://localhost:5173
```

## Build for production

```bash
npm run build   # outputs the finished site into dist/
npm run preview # optional: preview that production build locally
```

The `dist/` folder is plain HTML/CSS/JS — it can be hosted anywhere
static (GitHub Pages, Netlify, Vercel, or any web server).

## Edit your details (important)

All contact details live in **one file**: [`src/siteConfig.js`](src/siteConfig.js)

Fill in your real email, phone, WhatsApp number and social links there —
they appear automatically in the footer and on the Contact page. Anything
left empty (`''`) is simply hidden; no placeholder details are shown.

> **Contact form note:** the form currently validates and confirms on the
> front end only. To receive messages in your inbox, connect it to a form
> service (e.g. [Formspree](https://formspree.io) or
> [Web3Forms](https://web3forms.com)) — see the `TODO` in
> `src/pages/Contact.jsx`. Once an email is set in `siteConfig.js`, the
> success screen also offers "send via your email app".

## Project structure

```
vinayak-software/
├── index.html              # page shell, fonts, meta tags
├── public/
│   └── favicon.svg         # "V" monogram favicon
├── src/
│   ├── main.jsx            # entry point (HashRouter)
│   ├── App.jsx             # routes + scroll-to-top + page titles
│   ├── siteConfig.js       # ← your contact details go here
│   ├── index.css           # the whole design system
│   ├── components/
│   │   ├── Header.jsx      # nav + mobile menu
│   │   ├── Footer.jsx
│   │   ├── Logo.jsx        # SVG "V" monogram
│   │   ├── icons.jsx       # hand-drawn inline SVG icons
│   │   └── shared.jsx      # page hero, section labels, CTA band
│   └── pages/
│       ├── Home.jsx
│       ├── About.jsx
│       ├── Services.jsx
│       ├── Work.jsx        # concept projects, labelled as concepts
│       └── Contact.jsx     # validated form with success state
└── vite.config.js
```

## Push to GitHub

1. Create a new empty repository on GitHub (e.g. `vinayak-software`).
   Do **not** add a README or .gitignore there — this project already has them.
2. From this folder, run:

```bash
git add .
git commit -m "Vinayak Software website — initial commit"
git branch -M main
git remote add origin https://github.com/YOUR-USERNAME/vinayak-software.git
git push -u origin main
```

(If git asks who you are, set it once:
`git config --global user.name "Your Name"` and
`git config --global user.email "you@example.com"`.)

## Deploy free on GitHub Pages (optional)

Because the site uses HashRouter and a relative base path, it works on
GitHub Pages as-is:

1. `npm run build`
2. Push the contents of `dist/` to a `gh-pages` branch, **or** use the
   `gh-pages` npm package / a GitHub Action to do it for you.
3. In the repo: **Settings → Pages → Deploy from branch → `gh-pages`**.

Your site will be live at `https://YOUR-USERNAME.github.io/vinayak-software/`.
