import fs from 'fs';
import path from 'path';
import XLSX from 'xlsx';
import { makeProjectId, makeUniqueIds } from './lib/project-id.mjs';

const EXCEL_PATH = path.resolve(process.cwd(), 'site_data.xlsx');
const DATA_DIR = path.resolve(process.cwd(), 'src', 'data');
const PROJECTS_PUBLIC_DIR = path.resolve(process.cwd(), 'public', 'projects');

// A category slug (typed by us in the Categories sheet): lowercase words joined by hyphens, e.g. "master-planning".
const SLUG_PATTERN = /^[a-z0-9]+(-[a-z0-9]+)*$/;

const isYes = value => String(value || '').trim().toUpperCase() === 'Y';
const errors = [];

function syncExcelData() {
  if (!fs.existsSync(EXCEL_PATH)) {
    console.error(`Error: Master workbook not found at ${EXCEL_PATH}`);
    process.exit(1);
  }

  fs.mkdirSync(DATA_DIR, { recursive: true });
  const wb = XLSX.readFile(EXCEL_PATH);

  // 1. Parse Categories (the list of allowed categories, in display order)
  const rawCategories = XLSX.utils.sheet_to_json(wb.Sheets['Categories'] || {});
  const categories = rawCategories
    .map(row => ({
      slug: String(row.Slug || '').trim(),
      label: String(row.Label || '').trim(),
      heading: String(row.Heading || row.Label || '').trim(),
      intro: String(row.Intro || '').trim(),
      order: Number(row.Order) || 999
    }))
    .filter(c => c.slug || c.label)
    .sort((a, b) => a.order - b.order);
  categories.forEach(c => {
    if (!SLUG_PATTERN.test(c.slug)) {
      errors.push(`Categories sheet: Slug "${c.slug}" for "${c.label}" must be lowercase words joined by hyphens (suggestion: "${makeProjectId(c.label)}").`);
    }
  });
  if (categories.length === 0) errors.push('Categories sheet is missing or empty.');

  // A project's Category cell may hold the category's Label or its Slug.
  const findCategory = value => {
    const v = String(value || '').trim().toLowerCase();
    return categories.find(c => c.label.toLowerCase() === v || c.slug === v);
  };

  // 2. Parse Projects (rows with Show_On_Website = N are left out of the site entirely)
  // Each project's ID (its web address /projects/<id> and its photo folder public/projects/<id>/)
  // is made from the Title by scripts/lib/project-id.mjs. IDs are given to every row, hidden or not,
  // so hiding a project never changes another project's ID.
  const rawProjects = XLSX.utils.sheet_to_json(wb.Sheets['Projects'] || {});
  const allIds = makeUniqueIds(rawProjects.map(row => String(row.Title || '').trim()));
  const visibleRows = rawProjects
    .map((row, index) => ({ row, index, id: allIds[index] }))
    .filter(({ row }) => {
      const flag = row['Show_On_Website (Y/N)'];
      return flag === undefined || String(flag).trim() === '' || isYes(flag);
    });
  const projects = visibleRows.map(({ row, index, id }) => {
    const title = String(row.Title || '').trim();
    const where = `Projects sheet, "${title || 'row ' + (index + 2)}"`;
    if (!id) errors.push(`Projects sheet, row ${index + 2}: Title is empty.`);
    const cat = findCategory(row.Category);
    if (!cat) {
      errors.push(`${where}: Category "${row.Category || ''}" is not in the Categories sheet. Use one of: ${categories.map(c => c.label).join(' | ')}.`);
    }
    const category = cat ? cat.label : String(row.Category || '').trim();
    const categorySlug = cat ? cat.slug : '';
    
    // Read processed images if available
    const projectImgManifest = path.join(PROJECTS_PUBLIC_DIR, id, 'images.json');
    let images = [];
    if (fs.existsSync(projectImgManifest)) {
      try {
        const manifest = JSON.parse(fs.readFileSync(projectImgManifest, 'utf8'));
        images = manifest.map(img => ({
          src: `/projects/${id}/${img.filename}`,
          fallback: `/projects/${id}/${img.fallback}`,
          width: img.width,
          height: img.height,
          aspectRatio: img.aspectRatio,
          orientation: img.orientation
        }));
      } catch (err) {
        errors.push(`${where}: photo list public/projects/${id}/images.json could not be read.`);
      }
    }
    if (images.length === 0) {
      errors.push(`${where}: no photos found in public/projects/${id}/. Add photos, or set Show_On_Website to N.`);
    }

    const heroImage = images[0]?.src ?? '';
    const heroImageFallback = images[0]?.fallback ?? '';

    return {
      id,
      title,
      category,
      categorySlug,
      subcategory: String(row.Subcategory || '').trim(),
      client: String(row.Client || '').trim(),
      location: String(row.Location || '').trim(),
      scope: String(row.Scope || '').trim(),
      status: String(row.Status || '').trim(),
      year: String(row.Year || '').trim(),
      featured: isYes(row['Featured_On_Home (Y/N)']),
      description: String(row.Description || '').trim(),
      heroImage,
      heroImageFallback,
      images
    };
  });

  const projectMap = new Map(projects.map(p => [p.id, p]));

  // 3. Parse Hero Carousel & Homepage
  const rawCarousel = XLSX.utils.sheet_to_json(wb.Sheets['Hero_Carousel'] || {});
  // The Project column holds the project's Title, written as in the Projects sheet
  // (capitals, spaces and punctuation don't matter: it is compared through the same ID rule).
  const heroSlides = rawCarousel.map(row => {
    const name = String(row.Project || '').trim();
    const proj = projectMap.get(makeProjectId(name));
    if (!proj) {
      errors.push(`Hero_Carousel sheet: Project "${name}" is not a shown project. Use a Title from the Projects sheet: ${projects.map(p => p.title).join(' | ')}.`);
    }
    return {
      projectId: proj ? proj.id : '',
      headline: String(row.Headline || '').trim(),
      tagline: String(row.Tagline || '').trim(),
      image: proj ? proj.heroImage : '',
      imageFallback: proj ? proj.heroImageFallback : '',
      link: proj ? `/projects/${proj.id}` : ''
    };
  });

  const homeData = {
    heroSlides,
    featuredProjectIds: projects.filter(p => p.featured).map(p => p.id),
    approach: {
      title: "Architecture of Restraint and Context",
      paragraphs: [
        "At Ravi Kumbham Architects, architecture is not an imposition on nature; it is a sensitive dialogue with landscape, light, and material honesty.",
        "From expansive lakefront residences to dense ecological master plans, our work synthesizes contemporary spatial rigor with regional vernacular craftsmanship."
      ]
    }
  };

  // 4. Parse About
  const rawAbout = XLSX.utils.sheet_to_json(wb.Sheets['About'] || {});
  const aboutData = {
    sections: rawAbout.map(row => ({
      sectionName: String(row.Section_Name || '').trim(),
      title: String(row.Title || '').trim(),
      paragraph: String(row.Paragraph_Text || '').trim(),
      image: String(row.Image_File || '').trim()
    }))
  };

  // 5. Parse Team
  const rawTeam = XLSX.utils.sheet_to_json(wb.Sheets['Team'] || {});
  const teamData = {
    members: rawTeam.map(row => ({
      name: String(row.Name || '').trim(),
      role: String(row.Role || '').trim(),
      bio: String(row.Bio || '').trim(),
      image: String(row.Image_File || '').trim()
    }))
  };

  // 6. Parse Contact
  const rawContact = XLSX.utils.sheet_to_json(wb.Sheets['Contact'] || {});
  const contactData = {};
  rawContact.forEach(row => {
    if (row.Field_Key) {
      contactData[String(row.Field_Key).trim()] = String(row.Field_Value || '').trim();
    }
  });

  // 7. Parse Instagram
  const rawInsta = XLSX.utils.sheet_to_json(wb.Sheets['Instagram'] || {});
  const instagramData = {
    handle: contactData.Instagram_Handle || '[instagram handle]',
    url: contactData.Instagram_URL || 'https://instagram.com/',
    posts: rawInsta.map(row => ({
      id: String(row.Post_ID || '').trim(),
      image: String(row.Image_File || '').trim(),
      caption: String(row.Caption || '').trim(),
      likes: Number(row.Likes) || 0,
      comments: Number(row.Comments) || 0
    }))
  };

  // Stop before writing anything if the workbook has mistakes (the Netlify build then fails with this message).
  if (errors.length > 0) {
    console.error(`
site_data.xlsx has ${errors.length} problem(s) to fix:
`);
    errors.forEach(e => console.error(`  - ${e}`));
    console.error('');
    process.exit(1);
  }

  // Write all JSON files
  fs.writeFileSync(path.join(DATA_DIR, 'categories.json'), JSON.stringify(categories, null, 2));
  fs.writeFileSync(path.join(DATA_DIR, 'projects.json'), JSON.stringify(projects, null, 2));
  fs.writeFileSync(path.join(DATA_DIR, 'home.json'), JSON.stringify(homeData, null, 2));
  fs.writeFileSync(path.join(DATA_DIR, 'about.json'), JSON.stringify(aboutData, null, 2));
  fs.writeFileSync(path.join(DATA_DIR, 'team.json'), JSON.stringify(teamData, null, 2));
  fs.writeFileSync(path.join(DATA_DIR, 'contact.json'), JSON.stringify(contactData, null, 2));
  fs.writeFileSync(path.join(DATA_DIR, 'instagram.json'), JSON.stringify(instagramData, null, 2));

  console.log(`Successfully synced 7 datasets to ${DATA_DIR}:`);
  console.log(`- categories.json (${categories.length} categories)`);
  console.log(`- projects.json (${projects.length} projects shown, ${rawProjects.length - projects.length} hidden)`);
  console.log(`- home.json (${heroSlides.length} hero slides, ${homeData.featuredProjectIds.length} featured)`);
  console.log(`- about.json (${aboutData.sections.length} sections)`);
  console.log(`- team.json (${teamData.members.length} members)`);
  console.log(`- contact.json (${Object.keys(contactData).length} fields)`);
  console.log(`- instagram.json (${instagramData.posts.length} posts)`);
}

syncExcelData();
