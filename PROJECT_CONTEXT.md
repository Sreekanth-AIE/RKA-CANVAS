# Studio RKA — Architectural Portfolio Project Context

## 1. About the Architecture Firm & Website
- **Firm Name**: Studio RKA (RKA Architects)
- **Practice Focus**: Contemporary architectural design, master planning, bespoke residential villas, luxury lakefront farmhouses, group housing, international workspace/offices, and ecological landscape design (including Miyawaki forests).
- **Core Geography**: Telangana, India (Hyderabad: Kokapet, Jubilee Hills, Gandipet, Kompally, Turkapally, Moinabad, Shamshabad, Tukkuguda).
- **Website Purpose**: A clean, high-end editorial digital monograph and showcase portfolio designed to present the firm's completed and ongoing architectural works to prospective clients, developers, and collaborators.
- **Aesthetic Direction**: Minimalist architectural canvas, refined typography, subtle micro-interactions, grayscale-to-color reveals on hover for interactive elements, and high-performance visual storytelling.

---

## 2. Current Codebase Facts & Technical Stack
- **Framework**: React 18 + TypeScript + Vite 5 SPA.
- **Routing**: `react-router-dom` v6.
- **Styling**: Tailwind CSS 3.4 + Radix UI primitives (`shadcn/ui`).
- **Icons**: `lucide-react`.
- **Hosting Target**: **Netlify** (configured with `public/_redirects` SPA fallback rule: `/* /index.html 200`).
- **Current Code Status**:
  - The template was built with placeholder mock arrays and dummy Unsplash images hardcoded across multiple duplicate pages (`Houses.tsx`, `HouseDetail.tsx`, `Apartments.tsx`, `Offices.tsx`, `MasterPlans.tsx`, `About.tsx`, `Team.tsx`, `Contact.tsx`, `Instagram.tsx`, `Home.tsx`, `HomeCarousel.tsx`, `Footer.tsx`).
  - Authentic project metadata exists in `projects.txt` (15 projects).
  - High-resolution raw presentation assets exist in `ppt_images/` (102 images across 14 folders; 1 folder empty).

---

## 3. Real Projects Inventory & Accurate Typologies & Metadata (from `projects.txt` & `ppt_images`)

The portfolio consists of **15 distinct projects** across Telangana (Hyderabad, Turkapally, Kokapet, Jubilee Hills, Gandipet, Moinabad, Shamshabad, Kompally, Tukkuguda):
Following domain verification:
- *Stonecraft Experience Centre* is an **International Office Project**.
- *Living Spaces (Kompally)* is a **Group Housing Project**.
- The firm actively maintains and will expand its **Offices** portfolio.

| # | Project Name | Location | Client & Scope | Raw Assets in `ppt_images` | Correct Category |
|---|--------------|----------|----------------|----------------------------|------------------|
| **1** | **KSE Farm House** | Turkapally | K. Suchitra Ella & Dr. Ella (*Bharat Biotech*) | 8 images (.jpg) | **Houses** *(Farmhouse)* |
| **2** | **Mr. Narendar Reddy’s Residence** | Legend Chimes, Kokapet | Mr. Narendar Reddy | 5 images (.jpg) | **Houses** *(Residence)* |
| **3** | **Mr. A.V. Reddy’s Residence** | Kokapet | Mr. A.V. Reddy | 2 images (1 .tif, 1 .jpg) | **Houses** *(Residence)* |
| **4** | **Twin Houses for Sriman** | Jubilee Hills | Mr. Sriman Reddy | 2 images (1 .jpg, 1 .png) | **Houses** *(Twin Houses)* |
| **5** | **Mr. Apparao’s Residence** | Jubilee Hills | Mr. Apparao | 6 images (.png, ~5MB each) | **Houses** *(Residence)* |
| **6** | **Mr. Karnati Srinivas’s Residence** | MAK BTR Layout, Tukkuguda | Mr. Karnati Srinivas | 11 images (8 .jpg, 1 .png, 2 .tif) | **Houses** *(Residence)* |
| **7** | **Mr. Pratap Reddy’s Residence** | MAK BTR Layout, Tukkuguda | Mr. Pratap Reddy | 17 images (15 .jpg, 1 .png, 1 .tif) | **Houses** *(Residence)* |
| **8** | **Mr. Vinayak & Mrs. Satya’s Residence** | Gandipet | Mr. Vinayak & Mrs. Satya (*Status: Under Construction*) | 6 images (5 .jpg, 1 .tif) | **Houses** *(Residence)* |
| **9** | **Mr. Rajesh & Mrs. Mrudula’s Farm House** | Gandipet Lake Front | Mr. Rajesh & Mrs. Mrudula | 0 images *(Pending visuals / Under Design)* | **Houses** *(Farmhouse)* |
| **10** | **Stonecraft Experience Centre** | Kokapet | Mr. Keerthi — Stonecraft Developers (*International Office Project*) | 6 images (5 .jpg, 1 .tif) | **Offices** |
| **11** | **Living Spaces** | Kompally | Mr. Srinivas Reddy, Sri Venkateshwara Constructions (*Group Housing*) | 7 images (.jpg) | **Apartments & Housing** |
| **12** | **Woods (Kondapur Woods)** | Group Housing @ Kondapur | Mr. Nedurumalli Goutham | 2 images (.png, ~4.5MB) | **Apartments & Housing** |
| **13** | **Stonecraft-Woods Banjara Hills** | Boutique Apartment @ Banjara Hills | Mr. Keerthi — Stonecraft Developers | 2 images (1 .tif, 1 .png) | **Apartments & Housing** |
| **14** | **PRANA** | Amdapur, Moinabad | Jayabheri, Greentatva<br>*Scope: Masterplan Design, Experience Centre Design, Landscape Design (Miyawaki Forest & Exotic Plantation)* | 19 images (18 .jpg, 1 .png) | **Master Plans** |
| **15** | **Stonecraft-Woods Shamshabad** | Shamshabad | Mr. Keerthi — Stonecraft Developers<br>*Scope: Masterplan Design, Studio Design, Landscape Design with Miyawaki Forest* | 9 images (8 .jpg, 1 .png) | **Master Plans** |

---

## 4. Full Data Centralization Architecture (`./src/data/`)

To make the website effortlessly updateable, **all content across the entire website is extracted from React components and centralized into `./src/data/`**.

### Comprehensive List of Centralized Data Elements:
1. **Projects Master Catalog** (`src/data/projects.json`):
   - All 15 projects with IDs, titles, categories, subcategories, client names, locations, scopes, statuses, years, hero images, descriptions, and full gallery image lists with orientation metadata.
2. **Homepage Data** (`src/data/home.json`):
   - **Hero Carousel Slides**: Selected projects/images, headlines, sub-taglines, CTA links.
   - **Featured Projects**: Ordered list of Project IDs to showcase on the home grid.
   - **Our Approach**: Section title and architectural philosophy narrative text.
3. **About Studio** (`src/data/about.json`):
   - **Our Vision**: Title, narrative paragraphs, showcase image path.
   - **Our Process**: Title, narrative paragraphs, showcase image path.
   - **Our Commitments**: Sustainability and architectural integrity statements.
4. **Team Members** (`src/data/team.json`):
   - Page introduction text.
   - Array of members: name, role/title, portrait image path, bio description.
5. **Contact & Office Information** (`src/data/contact.json`):
   - Email addresses, telephone numbers, studio physical address lines.
   - Office hours breakdown (weekdays, Saturday, Sunday).
   - Google Maps location URL / coordinates.
   - Contact form configuration (field labels, success confirmation text).
6. **Footer Information** (`src/data/footer.json` or `site-info.json`):
   - Firm branding name, quick navigation columns, social links (Instagram, LinkedIn), copyright text.
7. **Instagram Feed Showcase** (`src/data/instagram.json`):
   - Instagram handle (`@studio.rka`), profile external link, feed intro text.
   - Grid posts: image path, caption, likes count, comments count, post URL.

---

## 5. Excel & JSON Update Workflow (Real-Time Monitoring & Netlify CI/CD)

### A. The Master Excel Workbook (`studio_data.xlsx`)
To allow studio architects and non-programmers to update the website without writing code, a single multi-tab workbook `studio_data.xlsx` is provided in the project root:
- **Tab 1: `Projects`**: Columns: `ID`, `Title`, `Category`, `Subcategory`, `Client`, `Location`, `Scope`, `Status`, `Year`, `Featured_On_Home (Y/N)`, `Folder_Name`, `Description`.
- **Tab 2: `Hero_Carousel`**: Columns: `Project_ID`, `Headline`, `Tagline`, `Image_File`.
- **Tab 3: `About`**: Columns: `Section_Name`, `Title`, `Paragraph_Text`, `Image_File`.
- **Tab 4: `Team`**: Columns: `Name`, `Role`, `Bio`, `Image_File`.
- **Tab 5: `Contact`**: Columns: `Field_Key`, `Field_Value`.
- **Tab 6: `Instagram`**: Columns: `Post_ID`, `Image_File`, `Caption`, `Likes`, `Comments`.

### B. Real-Time Local Monitoring (How Changes Appear on Screen)
- **Local Dev Server (`npm run dev`)**:
  - A lightweight Node watcher runs alongside Vite (`npm run dev:watch`).
  - When you edit `studio_data.xlsx` in Microsoft Excel and press **Ctrl + S** (Save):
    1. The watcher detects the save event instantly.
    2. A fast parsing script (using `xlsx` + `image-size`) converts all sheets into their respective JSON files under `src/data/` in under 100ms.
    3. Vite's Hot Module Replacement (HMR) detects the JSON update and updates the browser view **in real time (under 1 second)** without even refreshing the page!

### C. Live Production Updates on Netlify
- When you update JSON files or `studio_data.xlsx` and run `git push origin main`:
  1. Netlify receives a Git webhook event.
  2. Netlify launches an automated build container and runs `"build": "node scripts/sync-excel.js && vite build"`.
  3. The build process regenerates the static bundle with updated texts and images.
  4. The updated site goes live globally on Netlify's CDN within ~30–45 seconds.

---

## 6. Image Sizing, Resolutions & Automated Dimension Detection

### A. Automatic Dimension & Orientation Script (Zero Manual Effort)
- The human editor **never** manually inputs width, height, or aspect ratios into the JSON or Excel.
- A Node.js automation script (`scripts/sync-excel.js` / `scripts/process-images.js`):
  1. Scans each project folder inside `public/projects/[slug]/`.
  2. Reads image binary headers in milliseconds using `image-size`.
  3. Automatically captures `width`, `height`, and computes `aspectRatio = width / height`.
  4. Automatically tags each image with `"orientation": "landscape"` (ratio > 1.15), `"portrait"` (ratio < 0.85), or `"square"`.
  5. Automatically writes this enriched array into `projects.json`.

### B. Single Project Page Visual Hierarchy
Every project detail page follows an editorial architectural structure:
1. **Header / Breadcrumb**: `← Back to Works / Houses`
2. **Project Specification Header**: Title, Location, Client, Scope, Status/Year.
3. **Hero Image**: Prominent widescreen showcase banner.
4. **Project Narrative / Overview**: Thoughtful description of the design intent, spatial qualities, and material palette.
5. **Image Gallery**: Down-scroll gallery rendered in an uncropped editorial layout.
6. **Fullscreen Uncropped Lightbox**: Clicking any gallery image opens a full-resolution modal with `object-contain` and image counter (`Photo 3 of 11`).

### C. Carousel Image Sizing Strategy
Unlike a scrolling gallery, the homepage Hero Carousel occupies a fixed viewport height (`h-[65vh] md:h-[80vh]`). To handle varying aspect ratios:
1. **Editorial Landscape Curation (Recommended)**:
   - For the high-impact homepage carousel, only horizontal/landscape images are selected in `Hero_Carousel` tab. Tall mobile photos are kept for the project gallery.
2. **Smart Focus Alignment (`object-cover` with focal point)**:
   - Landscape renders scale edge-to-edge; non-standard aspect ratios maintain center-point framing without distorting architecture.
3. **Responsive Framing**:
   - On mobile displays, the carousel dynamically switches to a framed container with an architectural matte backdrop so vertical details remain fully visible without severe top/bottom cropping.

---

## 7. Interaction & Routing Nuances

### A. The Grayscale-to-Color Hover Rule
- **Clickable Navigation Cards / Thumbnails ONLY**:
  - Works listing thumbnails, Homepage featured project cards, Instagram cards, and Category cards use the architectural monochrome-to-color hover transition: `grayscale group-hover:grayscale-0 transition-all duration-500`.
- **Project Detail Gallery (NO Grayscale)**:
  - Inside the project detail page, all gallery photos appear in **full, vivid architectural color immediately**. Visitors never see dimmed or grayscale photos in the project gallery.

### B. Canonical Single-Route Linking Rule
- Previously, different pages linked to disjointed mock routes (`/works/project-1`, `/works/houses/house-1`, `/works/offices/...`).
- **Unified Rule**: Every project has a single canonical URL: `/works/:category/:id` (e.g. `/works/houses/kse-farm-house`, `/works/offices/stonecraft-experience-centre`, `/works/masterplans/prana`).
- Whichever page a clickable project card appears on (Homepage Carousel, Homepage Featured Grid, Works Index, or Footer Quick Links), clicking the link **always points to the exact same canonical project detail page**.

---

## 8. Netlify Image CDN & WebP Asset Management Lifecycle

1. **Asset Conversion & Optimization Pipeline**:
   - Original raw presentation assets in `ppt_images/` (including non-browser-supported `.tif` files and heavy 5MB+ PNGs) are processed into web-standard `.webp` and compressed `.jpg` files in `public/projects/[slug]/`.
   - Max hero width: 1920px; Max gallery width: 1200px.
   - Total asset footprint drops from ~60MB to ~8–12MB.
2. **Netlify Image CDN in Production**:
   - Netlify provides on-demand edge image transformation at `/.netlify/images?url=...&w=...&fm=webp&q=80`.
   - A custom `<ResponsiveImage />` component renders dynamic `srcSet` (widths: 400px, 800px, 1200px, 1600px). Mobile visitors receive lightweight 30-50KB images, while 4K displays receive crisp high-res versions.
3. **Local Dev Compatibility**:
   - In `npm run dev`, the `<ResponsiveImage />` component automatically falls back to serving the local static asset directly from `/projects/...`, ensuring zero broken images during local development.

---

## 9. Step-by-Step Implementation Plan & Execution Roadmap

### Phase 1: Asset Pipeline & Raw Ingestion
- **Source Directory**: `C:\Users\MeltingArk12\Desktop\RKA PROFILE\ppt_images` (102 images across 14 folders).
- **Special Mappings**:
  - `New folder` maps to `stonecraft-woods-banjara` (2 images: 1 .tif, 1 .png).
  - `MR. RAJESH & MRS.MRUDULA’S FARM HOUSE` is currently empty; assign an architectural blueprint/rendering placeholder (`placeholder.svg` or temporary visual).
- **Processing Engine (`scripts/process-images.mjs`)**:
  - Ingest raw assets from presentation folders into `public/projects/[slug]/`.
  - Convert non-browser `.tif` files and large `.png` files into web-standard `.webp` and optimized `.jpg`.
  - Cap hero image widths to 1920px and gallery details to 1200px.

### Phase 2: Master Excel & Data Synchronization Engine
- **Excel Source of Truth**: `studio_data.xlsx` (created in project root with 6 sheets: `Projects`, `Hero_Carousel`, `About`, `Team`, `Contact`, `Instagram`).
- **Dependencies**: `xlsx` (installed) + `image-size` (for binary dimension detection).
- **Sync Engine (`scripts/sync-excel.mjs`)**:
  - Parse all 6 sheets into `src/data/*.json` (`projects.json`, `home.json`, `about.json`, `team.json`, `contact.json`, `instagram.json`).
  - Automatically scan `public/projects/[slug]/` to capture `width` and `height`, compute `aspectRatio`, and assign orientation tags (`landscape`, `portrait`, `square`).
  - Inject the enriched images array directly into each project in `projects.json`.
- **Workflow & Build Scripts**:
  - Add npm script: `"sync:data": "node scripts/sync-excel.mjs"`.
  - Add watcher script: `"dev:watch": "node scripts/watch-excel.mjs"`.
  - Update `"build"` in `package.json`: `"node scripts/sync-excel.mjs && vite build"`.

### Phase 3: Component Architecture & Dynamic Routing
- **Canonical Route Unification**:
  - Configure `App.tsx` routes with canonical pattern `/works/:category/:id`.
  - Consolidate disparate detail pages (`HouseDetail.tsx`, `ApartmentDetail.tsx`, `OfficeDetail.tsx`, `MasterPlanDetail.tsx`) into a single, high-performance `ProjectDetail.tsx` (or route them dynamically).
  - Implement uncropped architectural gallery layout with fullscreen lightbox modal (`object-contain` + image counter).
- **Visual Styling Rules**:
  - Enforce the grayscale hover rule (`grayscale group-hover:grayscale-0 transition-all duration-500`) on thumbnails/cards (Home featured, Works listing, Instagram).
  - Ensure project detail gallery photos display in **full vivid architectural color immediately** (no grayscale).
- **Page Data Wiring**:
  - **Home (`Home.tsx`)**: Wire `HomeCarousel.tsx` to `home.json`, featured project grid to `projects.json`, and approach narrative.
  - **Works Catalog (`Works.tsx`)**: Wire category filter tabs (`All`, `Houses`, `Offices`, `Apartments & Housing`, `Master Plans`) and listing cards to `projects.json`.
  - **Category Pages (`Houses.tsx`, `Offices.tsx`, `Apartments.tsx`, `MasterPlans.tsx`)**: Filter `projects.json` dynamically by category.
  - **About (`About.tsx`)**: Wire Vision, Process, and Commitment sections to `about.json`.
  - **Team (`Team.tsx`)**: Wire leadership and associate profiles to `team.json`.
  - **Contact (`Contact.tsx`)**: Wire coordinates, hours, map link, and form to `contact.json`.
  - **Footer (`Footer.tsx`)**: Wire branding, quick links, and social links to `contact.json`/`footer.json`.
  - **Instagram (`Instagram.tsx`)**: Wire feed grid to `instagram.json`.

### Phase 4: Netlify Image CDN & Local Dev Fallback
- Create `<ResponsiveImage />` component:
  - Production mode: outputs Netlify Image CDN URLs `/.netlify/images?url=...&w=...&fm=webp&q=80` with dynamic `srcSet` (400w, 800w, 1200w, 1600w).
  - Development mode: serves local static file directly from `/projects/...`.
- Verify SPA redirect rule in `public/_redirects` (`/* /index.html 200`).

### Phase 5: Verification & Quality Assurance
- Run `npm run sync:data` to verify clean JSON generation.
- Run `npm run build` to confirm zero TypeScript/Vite bundling errors.
- Test real-time Excel updates locally: edit a cell in `studio_data.xlsx`, save, and verify HMR update in browser.
