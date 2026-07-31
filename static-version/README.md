# FinTech Club — Resource Hub 📈

A minimal, colorful static website that hosts curated learning resources for our college FinTech Club, organized into three divisions:

- **Quant** ([quant.html](quant.html)) — math, probability, algo trading, programming
- **Consulting** ([consulting.html](consulting.html)) — case interviews, frameworks, guesstimates
- **Finance** ([finance.html](finance.html)) — markets, valuation, investing fundamentals

Pure HTML + CSS. No build step, no dependencies — perfect for GitHub Pages.

## 🚀 Deploy to GitHub Pages

1. Create a new repository on GitHub (e.g. `fintech-resources`).
2. Push this folder to it:
   ```bash
   git init
   git add .
   git commit -m "FinTech Club resource hub"
   git branch -M main
   git remote add origin https://github.com/<your-username>/fintech-resources.git
   git push -u origin main
   ```
3. On GitHub: **Settings → Pages → Source → Deploy from a branch**, pick `main` and `/ (root)`, then **Save**.
4. Your site goes live at `https://<your-username>.github.io/fintech-resources/` within a minute or two.

## ✏️ Adding a new resource

Open the division's HTML file and copy one of the existing cards inside a `res-grid`:

```html
<div class="res-card">
  <span class="tag tag-free">Free</span>   <!-- tag-free / tag-book / tag-course / tag-video / tag-tool -->
  <h3>Resource Name</h3>
  <p>One or two lines describing why it's worth someone's time.</p>
  <a class="link" href="https://example.com" target="_blank" rel="noopener">Visit site →</a>
</div>
```

## 📁 Structure

```
index.html        # Home page
quant.html        # Quant division resources
consulting.html   # Consulting division resources
finance.html      # Finance division resources
css/style.css     # Shared styles
```
