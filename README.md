# Ravi Kumbham Architects — Portfolio Website

Portfolio and project gallery for an architecture and master-planning practice in Hyderabad, Telangana. Hosted on Netlify.

Built with Vite, React 18, TypeScript, Tailwind CSS and React Router.

## Run locally

Requires Node.js 20 or newer.

```sh
npm install
npm run dev          # http://localhost:8080
```

| Command | What it does |
|---|---|
| `npm run dev` | Start the development server |
| `npm run check` | Type-check and lint |
| `npm run build` | Check the content, then build the site into `dist/` |
| `npm run preview` | Serve the built site locally |

## Updating content

All text and project data are Markdown files in `content/`. Save a file while `npm run dev` runs and the page reloads.

| File | What it holds |
|---|---|
| `site.md` | Firm name, email, phone, address, office hours, Instagram link |
| `home.md` | Slideshow and the philosophy text |
| `about.md`, `team.md`, `works.md`, `contact.md`, `instagram.md` | The texts of that page |
| `categories.md` | Project categories in menu order, with their photo and explanations |
| `projects/*.md` | One file per project |

Each file has its fields between two `---` lines. Text below the second `---` is normal paragraphs, separated by an empty line.
A value in `[square brackets]` is a placeholder for information still to come.

If something is wrong (a photo that doesn't exist, a misspelt field, an unknown category), the build stops and lists what to fix.

### Projects

- **Web address**: made from the `title`, so nobody types IDs. "Mr. A.V. Reddy’s Residence" → `/projects/mr-av-reddy-residence`. The project's photo folder has the same name: `public/projects/mr-av-reddy-residence/`. Changing a title changes both, so rename the folder too. Rules: `plugins/content/project-id.ts`.
- **`photos`**: in display order; the first one is the cover. `file` is the file name, `alt` says in a few words what the photo shows (for Google and for people who can't see it).
- **Text**: the first paragraph is the sentence under the title. The rest opens with the "About this project" button.
- **`order`**: position in the project lists.
- **`featured: true`** shows the project on the home page. **`show: false`** keeps it off the site.
- **`category`**: a `slug` from `categories.md`.

To add a project, copy an existing project file, change its fields, and put the photos in the matching folder.

## Code

- `plugins/content/` reads and checks `content/` during the build. Pages import the result from `virtual:content`.
- `src/pages/` has one file per page, `src/components/` the shared parts.

## Deployment

Netlify runs `npm run build` and publishes `dist/`. All Netlify settings are in `netlify.toml`.
