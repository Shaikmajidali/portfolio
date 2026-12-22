# Shaik Majid Ali: Portfolio

React 19 portfolio with react-icons, bundled with esbuild and pre-rendered to static HTML.

## Folder structure

```
portfolio/
├── index.html              Page template (title, description, fonts)
├── build.mjs               Build and local dev server
├── package.json
├── public/                 Copied as-is into the site (photo and resume go here)
│   ├── favicon.svg
│   └── robots.txt
├── src/
│   ├── data/profile.js     ALL text, links, projects
│   ├── components/         One file per section, plus buttons, tech icons, project art and dialog
│   ├── hooks/              GitHub repos, active nav link, scroll reveal
│   ├── styles/             base.css (theme colours), components.css, galaxy.css
│   ├── App.jsx
│   ├── main.jsx            Browser entry
│   └── prerender.jsx       Build-time HTML rendering
└── .github/workflows/deploy.yml
```

## Run locally

Needs Node.js 20 or newer (https://nodejs.org).

```bash
npm install
npm run dev        # http://localhost:5173 (refresh after saving a file)
npm run build      # production files in dist/
```

## Light and dark mode

Light is the default. The visitor's choice is saved in `localStorage`. Colours for both themes are at the top of `src/styles/base.css`.

## Add your photo and resume

Copy `profile.jpg` (or `.png`) and `resume.pdf` into `public/`, using exactly those names, then run `npm run build` again. No code changes are needed.

## Add project screenshots

Copy an image into `public/` and set that project's `image` field in `src/data/profile.js`. It replaces the illustration.

## Project slides

CodeCampus opens a slider. Put images in `public/projects/codecampus/` and list them in the project's `gallery` array in `src/data/profile.js`.

## Add project links

In `src/data/profile.js`, fill `repo` and `demo` for each project. The button appears only when a link is set.

## Deploy

**GitHub Pages (free)**
1. Create a new repository, for example `portfolio`.
2. In the repository: Settings → Pages → Source → **GitHub Actions**.
3. From this folder:
   ```bash
   git init -b main
   git add .
   git commit -m "Portfolio website"
   git remote add origin https://github.com/Shaikmajidali/portfolio.git
   git push -u origin main
   ```
4. When the Actions run finishes, the site is at https://shaikmajidali.github.io/portfolio/

Use the git commands, not drag-and-drop upload, so the hidden `.github` folder is included.

**Netlify or Vercel**: import the repository, set the build command to `npm run build` and the output folder to `dist`.
