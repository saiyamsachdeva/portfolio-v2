# Saiyam Sachdeva — Portfolio

3D interactive portfolio built with Three.js, plain HTML/CSS/JS. No build step needed.

## Folder structure

```
portfolio/
├── index.html        ← entry point
├── css/
│   └── style.css     ← all styles
├── js/
│   ├── three-bg.js   ← Three.js 3D scene (particles, shapes, grid)
│   └── main.js       ← loader, scroll reveal, interactions
└── README.md
```

## Before deploying

1. Open `index.html` and replace:
   - GitHub link → your actual GitHub URL
   - LinkedIn link → your actual LinkedIn URL
   - Project links (Live / Code) → real URLs

## Hosting options

### Netlify (easiest, free)
1. Go to https://netlify.com → "Add new site" → "Deploy manually"
2. Drag the `portfolio/` folder onto the drop zone
3. Done. Custom domain optional.

### GitHub Pages
```bash
git init
git add .
git commit -m "init portfolio"
git remote add origin https://github.com/YOUR_USERNAME/portfolio.git
git push -u origin main
```
Then: Repo Settings → Pages → Source: `main` branch → `/root`

### Vercel
```bash
npm i -g vercel
cd portfolio
vercel
```
Follow prompts. No config needed — static site auto-detected.

### Local preview
```bash
# Python
python -m http.server 8080

# Node
npx serve .
```
Open http://localhost:8080
