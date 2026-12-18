# Dhouha Khaldi: Portfolio

Personal portfolio built with **React 18, Vite, Tailwind CSS, Framer Motion and Lucide React**.
Live URL: https://dou2004.github.io/

## Quick start

```bash
npm install
npm run dev        # http://localhost:5173
npm run build      # production build in dist/
npm run preview    # preview the production build
```

Requires Node.js 18 or newer.

## Update your content

All personal data lives in **`src/config/site.js`**: profile, social links, education, skills, projects, experience.

- **Project links**: edit `repoUrl` of each project. Buttons read "GitHub profile" while the URL equals your profile URL and switch to "Source code" once you set a real repository URL.
- **Live demos**: set `demoUrl` on a project. The "Live Demo" button only appears when it is set.
- **Screenshots**: put images in `public/projects/` and set `image: assetUrl('projects/name.png')`. Without an image, a placeholder is shown.
- **CV**: replace `public/cv/Dhouha_Khaldi_CV.pdf` (currently a placeholder) with your real PDF, keeping the file name, or change `cvPath`.
- **Colors**: CSS variables at the top of `src/index.css` (light and dark palettes).
- **SEO**: title, description, canonical URL, and JSON-LD in `index.html`. Add an `og:image` once you have a preview image.

## Project structure

```
src/
  config/site.js      all content and links
  components/         Navbar, Hero, About, Education, Skills, Projects, Experience, Learning, Contact, Footer
  hooks/              useTheme, useTyping, useActiveSection
  index.css           design tokens (light/dark) and shared styles
public/               favicon, CV placeholder
.github/workflows/    GitHub Pages deployment
```

## Deploy to GitHub Pages (https://dou2004.github.io/)

1. Create a **public** repository named exactly **`dou2004.github.io`** on GitHub.
2. Push this project to its `main` branch:
   ```bash
   git init
   git add .
   git commit -m "Initial portfolio"
   git branch -M main
   git remote add origin https://github.com/dou2004/dou2004.github.io.git
   git push -u origin main
   ```
3. On GitHub, open **Settings → Pages** and set **Source** to **GitHub Actions**.
4. The workflow in `.github/workflows/deploy.yml` builds and publishes the site on every push to `main`. Follow progress in the **Actions** tab. The site goes live at https://dou2004.github.io/.

The Vite `base` is `/`, which is correct for a user site. If you use a different repository name (for example `portfolio`), the site is served at `https://dou2004.github.io/portfolio/`; set the base in the workflow build step:

```yaml
- run: npm run build
  env:
    VITE_BASE: /portfolio/
```

## Deploy to Vercel (alternative)

1. Import the repository on https://vercel.com/new.
2. Framework preset: **Vite**. Build command: `npm run build`. Output directory: `dist`.
3. Deploy. No extra configuration is needed (base `/`).

## Notes

- Dark mode is the default; the choice is saved in `localStorage`.
- Animations respect the system "reduce motion" setting.
- Fonts (Bricolage Grotesque, Instrument Sans, JetBrains Mono) load from Google Fonts.
