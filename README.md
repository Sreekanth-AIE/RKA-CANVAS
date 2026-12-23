# Ravi Kumbham Architects — Portfolio Website

Portfolio and project gallery for an architecture and master-planning practice in Hyderabad, Telangana. Hosted on Netlify.

## Tech stack

- Vite + React 18 + TypeScript
- Tailwind CSS (shadcn/ui components)
- React Router

## Run locally

Requires Node.js 18+.

```sh
npm install
npm run dev          # http://localhost:8080
```

## Updating content

All site text and project data come from the Excel workbook in the project root.

1. Edit `site_data.xlsx` (sheets: Projects, Categories, Hero_Carousel, About, Team, Contact, Instagram).
   - **Project web addresses are made automatically from the Title**: "Mr. A.V. Reddy’s Residence" → `/projects/mr-av-reddy-residence`. Nobody types IDs. The same ID names the project's photo folder `public/projects/<id>/`. Rules: `scripts/lib/project-id.mjs`.
   - **Projects → Category** must match a **Label** (or **Slug**) in the Categories sheet.
   - **Projects → Show_On_Website (Y/N)**: `N` keeps the project off the site.
   - **Categories**: one row per category. **Label**, **Heading** and **Intro** can be reworded any time; **Slug** is the address `/works/<Slug>`, so keep it short and don't change it.
   - **Hero_Carousel → Project**: the project's Title as written in the Projects sheet.
   - If something is wrong, the sync (and the Netlify build) stops with a list of what to fix.
2. Run `npm run sync:data` to regenerate the JSON files in `src/data/`.
   Or run `npm run dev:watch` alongside `npm run dev` to sync automatically when the workbook is saved.

Project images live in `public/projects/<project-id>/` as `picture-1.webp`, `picture-1.jpg`, and so on, with an `images.json` manifest. `scripts/process-images.py` creates them from the original photos; it reads which original folder belongs to which project from the Projects sheet (`Folder_Name`).

## Scripts

| Command | What it does |
|---|---|
| `npm run dev` | Start the development server |
| `npm run sync:data` | Convert the Excel workbook to `src/data/*.json` |
| `npm run dev:watch` | Watch the workbook and re-sync on save |
| `npm run build` | Sync data, then build the production site into `dist/` |
| `npm run preview` | Serve the production build locally |
| `npm run lint` | Run ESLint |

## Deployment

Netlify runs `npm run build` and publishes `dist/` (Node 22). All Netlify settings are in `netlify.toml`: build command, the single-page-app fallback to `index.html`, security headers and caching.
