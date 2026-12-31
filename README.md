# cheyonleeka.com — Personal Website

Zero-dependency static personal website for **Cheyonleeka** — built for instant free hosting on **GitHub Pages** or **Cloudflare Pages**.

## Structure
- `index.html` — Home, Works, About views, Figma Canvas transitions, and modals
- `styles.css` — Light/Dark theme system, typography (`Geist`, `Apple Garamond` / `EB Garamond`, `Instrument Serif`), interactive Figma dock & cards, and hatched geometric fox footer
- `data.js` — All copy, work case studies, proof signals, experience & education entries, and contact links
- `app.js` — Figma Live Build intro, 3-artboard view transitions, Variables theme switcher (`D`), draggable/throwable 3D objects, Agent Chaos Easter egg (`⌘Z`), Toolkit folder & team blobs
- `globe.js` & `world-map.js` — Scroll-driven pixelated sky-blue Earth globe, trans-Pacific route, and in-place morphing pixel-cloud mosaic
- `assets/` — Portrait avatar, 5 transparent 3D objects, geometric fox mask (`fox-mask.png`), and company/university logos (`assets/logos/`)

## Deploy to GitHub Pages
1. Push the `main` branch to a public GitHub repository (e.g. `cheyonleeka.github.io` or `cheyonleeka-site`).
2. Open **Settings → Pages → Build and deployment**, set **Source** to `Deploy from a branch`, select **`main`** + **`/ (root)`**, and click **Save**.
3. Wait ~30–60 seconds for the live URL.

## Custom Domain (`cheyonleeka.com`)
1. Add 4 `A` records for `@` pointing to GitHub Pages:
   - `185.199.108.153`
   - `185.199.109.153`
   - `185.199.110.153`
   - `185.199.111.153`
   And 1 `CNAME` record for `www` pointing to `<your-github-username>.github.io`.
2. In **Settings → Pages → Custom domain**, enter `cheyonleeka.com`, save, and enable **Enforce HTTPS**.
