import fs from 'fs';
import path from 'path';
import XLSX from 'xlsx';

const EXCEL_PATH = path.resolve(process.cwd(), 'studio_data.xlsx');
const DATA_DIR = path.resolve(process.cwd(), 'src', 'data');
const PROJECTS_PUBLIC_DIR = path.resolve(process.cwd(), 'public', 'projects');

function getCategorySlug(category) {
  const cat = String(category || '').toLowerCase();
  if (cat.includes('house')) return 'houses';
  if (cat.includes('office')) return 'offices';
  if (cat.includes('apartment') || cat.includes('housing')) return 'apartments';
  if (cat.includes('master') || cat.includes('plan')) return 'masterplans';
  return cat.replace(/[^a-z0-9]+/g, '-');
}

function syncExcelData() {
  if (!fs.existsSync(EXCEL_PATH)) {
    console.error(`Error: Master workbook not found at ${EXCEL_PATH}`);
    process.exit(1);
  }

  fs.mkdirSync(DATA_DIR, { recursive: true });
  const wb = XLSX.readFile(EXCEL_PATH);

  // 1. Parse Projects
  const rawProjects = XLSX.utils.sheet_to_json(wb.Sheets['Projects'] || {});
  const projects = rawProjects.map(row => {
    const id = String(row.ID || '').trim();
    const category = String(row.Category || '').trim();
    const categorySlug = getCategorySlug(category);
    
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
        console.warn(`Could not parse images.json for ${id}`);
      }
    }

    const heroImage = images.length > 0 ? images[0].src : `/projects/${id}/picture-1.webp`;
    const heroImageFallback = images.length > 0 ? images[0].fallback : `/projects/${id}/picture-1.jpg`;

    return {
      id,
      title: String(row.Title || '').trim(),
      category,
      categorySlug,
      subcategory: String(row.Subcategory || '').trim(),
      client: String(row.Client || '').trim(),
      location: String(row.Location || '').trim(),
      scope: String(row.Scope || '').trim(),
      status: String(row.Status || '').trim(),
      year: String(row.Year || '').trim(),
      featured: String(row['Featured_On_Home (Y/N)'] || '').trim().toUpperCase() === 'Y',
      folderName: String(row.Folder_Name || '').trim(),
      description: String(row.Description || '').trim(),
      heroImage,
      heroImageFallback,
      images
    };
  });

  const projectMap = new Map(projects.map(p => [p.id, p]));

  // 2. Parse Hero Carousel & Homepage
  const rawCarousel = XLSX.utils.sheet_to_json(wb.Sheets['Hero_Carousel'] || {});
  const heroSlides = rawCarousel.map(row => {
    const projId = String(row.Project_ID || '').trim();
    const proj = projectMap.get(projId);
    const catSlug = proj ? proj.categorySlug : 'houses';
    return {
      projectId: projId,
      headline: String(row.Headline || '').trim(),
      tagline: String(row.Tagline || '').trim(),
      image: proj ? proj.heroImage : `/projects/${projId}/picture-1.webp`,
      imageFallback: proj ? proj.heroImageFallback : `/projects/${projId}/picture-1.jpg`,
      link: `/works/${catSlug}/${projId}`
    };
  });

  const homeData = {
    heroSlides,
    featuredProjectIds: projects.filter(p => p.featured).map(p => p.id),
    approach: {
      title: "Architecture of Restraint and Context",
      paragraphs: [
        "At Studio RKA, architecture is not an imposition on nature; it is a sensitive dialogue with landscape, light, and material honesty.",
        "From expansive lakefront residences to dense ecological master plans, our work synthesizes contemporary spatial rigor with regional vernacular craftsmanship."
      ]
    }
  };

  // 3. Parse About
  const rawAbout = XLSX.utils.sheet_to_json(wb.Sheets['About'] || {});
  const aboutData = {
    sections: rawAbout.map(row => ({
      sectionName: String(row.Section_Name || '').trim(),
      title: String(row.Title || '').trim(),
      paragraph: String(row.Paragraph_Text || '').trim(),
      image: String(row.Image_File || '').trim()
    }))
  };

  // 4. Parse Team
  const rawTeam = XLSX.utils.sheet_to_json(wb.Sheets['Team'] || {});
  const teamData = {
    members: rawTeam.map(row => ({
      name: String(row.Name || '').trim(),
      role: String(row.Role || '').trim(),
      bio: String(row.Bio || '').trim(),
      image: String(row.Image_File || '').trim()
    }))
  };

  // 5. Parse Contact
  const rawContact = XLSX.utils.sheet_to_json(wb.Sheets['Contact'] || {});
  const contactData = {};
  rawContact.forEach(row => {
    if (row.Field_Key) {
      contactData[String(row.Field_Key).trim()] = String(row.Field_Value || '').trim();
    }
  });

  // 6. Parse Instagram
  const rawInsta = XLSX.utils.sheet_to_json(wb.Sheets['Instagram'] || {});
  const instagramData = {
    handle: contactData.Instagram_Handle || '@studio.rka',
    url: contactData.Instagram_URL || 'https://instagram.com/studio.rka',
    posts: rawInsta.map(row => ({
      id: String(row.Post_ID || '').trim(),
      image: String(row.Image_File || '').trim(),
      caption: String(row.Caption || '').trim(),
      likes: Number(row.Likes) || 0,
      comments: Number(row.Comments) || 0
    }))
  };

  // Write all JSON files
  fs.writeFileSync(path.join(DATA_DIR, 'projects.json'), JSON.stringify(projects, null, 2));
  fs.writeFileSync(path.join(DATA_DIR, 'home.json'), JSON.stringify(homeData, null, 2));
  fs.writeFileSync(path.join(DATA_DIR, 'about.json'), JSON.stringify(aboutData, null, 2));
  fs.writeFileSync(path.join(DATA_DIR, 'team.json'), JSON.stringify(teamData, null, 2));
  fs.writeFileSync(path.join(DATA_DIR, 'contact.json'), JSON.stringify(contactData, null, 2));
  fs.writeFileSync(path.join(DATA_DIR, 'instagram.json'), JSON.stringify(instagramData, null, 2));

  console.log(`Successfully synced 6 datasets to ${DATA_DIR}:`);
  console.log(`- projects.json (${projects.length} projects)`);
  console.log(`- home.json (${heroSlides.length} hero slides, ${homeData.featuredProjectIds.length} featured)`);
  console.log(`- about.json (${aboutData.sections.length} sections)`);
  console.log(`- team.json (${teamData.members.length} members)`);
  console.log(`- contact.json (${Object.keys(contactData).length} fields)`);
  console.log(`- instagram.json (${instagramData.posts.length} posts)`);
}

syncExcelData();
