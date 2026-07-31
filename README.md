# FinTech Society · Resource Hub

A curated library of learning material for the college FinTech Society, organised into three divisions:

- **Quant**: probability, stochastic processes, programming, algorithmic trading
- **Consulting**: case frameworks, market sizing, structured communication
- **Finance**: markets, corporate finance, valuation

Built with **React + Vite + React Router**. Uses `HashRouter`, so it deploys to GitHub Pages with no server configuration and never 404s on refresh.

## Run locally

```bash
npm install
```

```bash
npm run dev
```

Opens at `http://localhost:5173`.

## Deploy to GitHub Pages

1. Create a repository on GitHub and push this folder:

   ```bash
   git init && git add . && git commit -m "FinTech Society resource hub"
   ```

2. Add the remote and push:

   ```bash
   git branch -M main && git remote add origin https://github.com/<user>/<repo>.git && git push -u origin main
   ```

3. Build and publish the `dist` folder to a `gh-pages` branch:

   ```bash
   npm run deploy
   ```

4. In GitHub: **Settings → Pages → Source → Deploy from a branch**, choose `gh-pages` and `/ (root)`.

The site goes live at `https://<user>.github.io/<repo>/`. Re-run `npm run deploy` after any change.

## Adding a resource

Open the relevant file in `src/pages/` and add an object to one of the arrays at the top:

```js
{
  tag: 'free',            // free | book | course | video | tool
  title: 'Resource name',
  desc: 'One or two sentences on what it covers and who it is for.',
  href: 'https://example.com',
  linkText: 'Visit',
}
```

The card renders automatically. `tag` controls the small coloured dot and label.

To add a whole new section, add a `<ResSection>` with the next number:

```jsx
<ResSection num="05" title="Newsletters" subtitle="Weekly reading." items={NEWSLETTERS} />
```

## Design notes

- **Type**: Source Serif 4 for headings, Inter for body, IBM Plex Mono for labels and figures.
- **Colour**: near-black ink on white and warm sand (`#f7f6f3`), with a single navy accent (`#1b3a5c`). Each division has one muted mark colour: indigo (Quant), bronze (Consulting), green (Finance). All tokens are CSS variables at the top of `src/index.css`.
- **Structure**: hairline rules and shared borders rather than drop shadows. Grids are borderless and separated by 1px lines.
- **Photography**: four images in `public/images/`, sourced from Unsplash. Swap the files, keeping the same names, to rebrand without touching code.

## Structure

```
index.html               Vite entry: fonts, favicon, #root
vite.config.js           base './' for GitHub Pages
public/images/           hero-district, div-quant, div-consulting, div-finance
src/
  main.jsx               React entry
  App.jsx                Router, layout, scroll restoration
  index.css              Full design system
  components/
    Nav.jsx  Footer.jsx  Logo.jsx  Arrow.jsx
    PageHead.jsx         Division page header (photo + meta strip)
    ResSection.jsx       Numbered resource block and cards
    Cta.jsx              Closing call-out
  pages/
    Home.jsx  Quant.jsx  Consulting.jsx  Finance.jsx
static-version/          Original plain HTML/CSS build, no longer used, safe to delete
```
