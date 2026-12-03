import fs from 'fs';
import path from 'path';
import * as XLSX from 'xlsx';

// 1. Projects Sheet Data
const projectsData = [
  {
    ID: 'kse-farm-house',
    Title: 'KSE Farm House',
    Category: 'Houses',
    Subcategory: 'Farmhouse',
    Client: 'K. Suchitra Ella & Dr. Ella (Bharat Biotech)',
    Location: 'Turkapally',
    Scope: 'Architecture & Landscape Design',
    Status: 'Completed',
    Year: '[e.g. 2022]',
    'Featured_On_Home (Y/N)': 'Y',
    Folder_Name: 'KSE FARM HOUSE',
    Description: 'Bespoke private farmhouse retreat set in Turkapally, blending contemporary pavilion architecture with native greenery.'
  },
  {
    ID: 'narendar-reddy-residence',
    Title: 'Mr. Narendar Reddy’s Residence',
    Category: 'Houses',
    Subcategory: 'Residence',
    Client: 'Mr. Narendar Reddy',
    Location: 'Legend Chimes, Kokapet',
    Scope: 'Architectural Design & Interior Planning',
    Status: 'Completed',
    Year: '[e.g. 2021]',
    'Featured_On_Home (Y/N)': 'Y',
    Folder_Name: 'MR.NARENDAR REDDY’S RESIDENCE',
    Description: 'Luxury gated villa residence featuring clean minimalist lines, expansive glazing, and seamless indoor-outdoor living.'
  },
  {
    ID: 'av-reddy-residence',
    Title: 'Mr. A.V. Reddy’s Residence',
    Category: 'Houses',
    Subcategory: 'Residence',
    Client: 'Mr. A.V. Reddy',
    Location: 'Kokapet',
    Scope: 'Architectural Design',
    Status: 'Completed',
    Year: '[e.g. 2023]',
    'Featured_On_Home (Y/N)': 'N',
    Folder_Name: 'MR. A.V. REDDY’S RESIDENCE',
    Description: 'Modern residential villa emphasizing privacy, natural day-lighting, and understated material elegance.'
  },
  {
    ID: 'twin-houses-sriman',
    Title: 'Twin Houses for Sriman',
    Category: 'Houses',
    Subcategory: 'Twin Houses',
    Client: 'Mr. Sriman Reddy',
    Location: 'Jubilee Hills',
    Scope: 'Architectural Design',
    Status: 'Completed',
    Year: '[e.g. 2022]',
    'Featured_On_Home (Y/N)': 'N',
    Folder_Name: 'TWIN HOUSES FOR SRIMAN',
    Description: 'Dual residential pavilions designed as a unified architectural composition within an exclusive Jubilee Hills neighborhood.'
  },
  {
    ID: 'apparao-residence',
    Title: 'Mr. Apparao’s Residence',
    Category: 'Houses',
    Subcategory: 'Residence',
    Client: 'Mr. Apparao',
    Location: 'Jubilee Hills',
    Scope: 'Architectural Design',
    Status: 'Completed',
    Year: '[e.g. 2020]',
    'Featured_On_Home (Y/N)': 'N',
    Folder_Name: 'MR.APPAROA’S RESIDENCE',
    Description: 'Sophisticated urban residence characterized by bold cantilevers, stone cladding, and private courtyard gardens.'
  },
  {
    ID: 'karnati-srinivas-residence',
    Title: 'Mr. Karnati Srinivas’s Residence',
    Category: 'Houses',
    Subcategory: 'Residence',
    Client: 'Mr. Karnati Srinivas',
    Location: 'MAK BTR Layout, Tukkuguda',
    Scope: 'Architecture & Landscape',
    Status: 'Completed',
    Year: '[e.g. 2023]',
    'Featured_On_Home (Y/N)': 'Y',
    Folder_Name: 'MR. KARNATI SRINIVAS’S RESIDENCE',
    Description: 'Expansive luxury villa designed with volumetric massing, shaded verandahs, and integrated landscape courts.'
  },
  {
    ID: 'pratap-reddy-residence',
    Title: 'Mr. Pratap Reddy’s Residence',
    Category: 'Houses',
    Subcategory: 'Residence',
    Client: 'Mr. Pratap Reddy',
    Location: 'MAK BTR Layout, Tukkuguda',
    Scope: 'Architecture & Landscape',
    Status: 'Completed',
    Year: '[e.g. 2023]',
    'Featured_On_Home (Y/N)': 'Y',
    Folder_Name: 'MR. PRATAP REDDY’S RESIDENCE',
    Description: 'Contemporary bespoke residence crafted with rich natural textures, double-height volumes, and open garden views.'
  },
  {
    ID: 'vinayak-satya-residence',
    Title: 'Mr. Vinayak & Mrs. Satya’s Residence',
    Category: 'Houses',
    Subcategory: 'Residence',
    Client: 'Mr. Vinayak & Mrs. Satya',
    Location: 'Gandipet',
    Scope: 'Architectural Design',
    Status: 'Under Construction',
    Year: '[2024]',
    'Featured_On_Home (Y/N)': 'N',
    Folder_Name: 'MR. VINAYAK & MRS.SATYA’S RESIDENCE',
    Description: 'Lakefront-adjacent private residence currently underway, balancing thermal comfort and expressive form.'
  },
  {
    ID: 'rajesh-mrudula-farmhouse',
    Title: 'Mr. Rajesh & Mrs. Mrudula’s Farm House',
    Category: 'Houses',
    Subcategory: 'Farmhouse',
    Client: 'Mr. Rajesh & Mrs. Mrudula',
    Location: 'Gandipet Lake Front',
    Scope: 'Architecture & Master Planning',
    Status: 'Under Design',
    Year: '[2025]',
    'Featured_On_Home (Y/N)': 'N',
    Folder_Name: 'MR. RAJESH & MRS.MRUDULA’S FARM HOUSE',
    Description: 'Serene lakeside farmhouse concept currently on the drafting boards, celebrating panoramic water views.'
  },
  {
    ID: 'stonecraft-experience-centre',
    Title: 'Stonecraft Experience Centre',
    Category: 'Offices',
    Subcategory: 'Experience Centre',
    Client: 'Mr. Keerthi — Stonecraft Developers',
    Location: 'Kokapet',
    Scope: 'International Office & Experience Centre Design',
    Status: 'Completed',
    Year: '[e.g. 2023]',
    'Featured_On_Home (Y/N)': 'Y',
    Folder_Name: 'STONECRAFT experience centre',
    Description: 'Flagship commercial experience centre and international workspace highlighting biophilic materials and raw concrete finishes.'
  },
  {
    ID: 'living-spaces',
    Title: 'Living Spaces',
    Category: 'Apartments & Housing',
    Subcategory: 'Group Housing',
    Client: 'Mr. Srinivas Reddy, Sri Venkateshwara Constructions',
    Location: 'Kompally',
    Scope: 'Group Housing Masterplan & Architecture',
    Status: 'Completed',
    Year: '[e.g. 2022]',
    'Featured_On_Home (Y/N)': 'Y',
    Folder_Name: 'LIVING SPACES',
    Description: 'Community-centric group housing development blending generous communal courtyards with efficient modern dwelling units.'
  },
  {
    ID: 'kondapur-woods',
    Title: 'Woods (Kondapur Woods)',
    Category: 'Apartments & Housing',
    Subcategory: 'Group Housing',
    Client: 'Mr. Nedurumalli Goutham',
    Location: 'Kondapur',
    Scope: 'Group Housing Architecture',
    Status: 'Completed',
    Year: '[e.g. 2022]',
    'Featured_On_Home (Y/N)': 'N',
    Folder_Name: 'KONDAPUR Woods',
    Description: 'Modern multi-family residential enclave structured around green buffer zones in high-density Kondapur.'
  },
  {
    ID: 'stonecraft-woods-banjara',
    Title: 'Stonecraft-Woods Banjara Hills',
    Category: 'Apartments & Housing',
    Subcategory: 'Boutique Apartment',
    Client: 'Mr. Keerthi — Stonecraft Developers',
    Location: 'Banjara Hills',
    Scope: 'Boutique Apartment Architecture',
    Status: 'Completed',
    Year: '[e.g. 2023]',
    'Featured_On_Home (Y/N)': 'N',
    Folder_Name: 'New folder',
    Description: 'Exclusive low-density boutique luxury apartments offering bespoke single-floor residences in prime Banjara Hills.'
  },
  {
    ID: 'prana',
    Title: 'PRANA',
    Category: 'Master Plans',
    Subcategory: 'Ecological Masterplan',
    Client: 'Jayabheri, Greentatva',
    Location: 'Amdapur, Moinabad',
    Scope: 'Masterplan Design, Experience Centre & Landscape (Miyawaki Forest)',
    Status: 'Completed',
    Year: '[e.g. 2023]',
    'Featured_On_Home (Y/N)': 'Y',
    Folder_Name: 'PRANA',
    Description: 'Flagship ecological master plan and experiential sanctuary featuring dense Miyawaki micro-forests, water retention, and sustainable architecture.'
  },
  {
    ID: 'stonecraft-woods-shamshabad',
    Title: 'Stonecraft-Woods Shamshabad',
    Category: 'Master Plans',
    Subcategory: 'Studio & Masterplan',
    Client: 'Mr. Keerthi — Stonecraft Developers',
    Location: 'Shamshabad',
    Scope: 'Masterplan, Studio Design & Miyawaki Forest',
    Status: 'Ongoing',
    Year: '[e.g. 2024]',
    'Featured_On_Home (Y/N)': 'Y',
    Folder_Name: 'STONECRAFT-Woods SHAMSHABAD',
    Description: 'Holistic master-planned creative campus integrating architectural design studios with resilient native forests.'
  }
];

// 2. Hero Carousel Sheet Data
const heroCarouselData = [
  {
    Project_ID: 'prana',
    Headline: 'PRANA Ecological Sanctuary',
    Tagline: 'Harmonizing contemporary master planning with native Miyawaki forests',
    Image_File: 'Picture1.jpg'
  },
  {
    Project_ID: 'stonecraft-experience-centre',
    Headline: 'Stonecraft Experience Centre',
    Tagline: 'Crafting high-performance international office environments',
    Image_File: 'Picture1.jpg'
  },
  {
    Project_ID: 'kse-farm-house',
    Headline: 'KSE Farm House',
    Tagline: 'Minimalist pavilions embedded within the Turkapally countryside',
    Image_File: 'Picture1.jpg'
  },
  {
    Project_ID: 'pratap-reddy-residence',
    Headline: 'Pratap Reddy Residence',
    Tagline: 'Bespoke luxury residences anchored by sculptural architectural forms',
    Image_File: 'Picture1.jpg'
  }
];

// 3. About Sheet Data
const aboutData = [
  {
    Section_Name: 'Vision',
    Title: 'Architecture Rooted in Context and Restraint',
    Paragraph_Text: 'RK Architects is a contemporary architectural and master planning practice based in Hyderabad. We believe exceptional spaces emerge from an uncompromising respect for site topography, climatic honesty, and material authenticity.',
    Image_File: '[about-vision.webp]'
  },
  {
    Section_Name: 'Process',
    Title: 'From Conceptual Topography to Built Precision',
    Paragraph_Text: 'Every commission begins with rigorous contextual inquiry. We balance intuitive sculptural form with microclimate responsiveness, ensuring structures age gracefully alongside their natural surroundings.',
    Image_File: '[about-process.webp]'
  },
  {
    Section_Name: 'Commitment',
    Title: 'Ecological Stewardship & Built Performance',
    Paragraph_Text: 'Through pioneering master planning and initiatives like integrated Miyawaki afforestation, our developments actively restore natural ecologies while delivering enduring architectural value.',
    Image_File: '[about-commitment.webp]'
  }
];

// 4. Team Sheet Data
const teamData = [
  {
    Name: '[Principal Architect Name]',
    Role: 'Principal Architect & Founder',
    Bio: '[Graduate of ... with over X years directing transformative residential, commercial, and landscape commissions across Telangana.]',
    Image_File: '[team-principal.webp]'
  },
  {
    Name: '[Senior Associate Name]',
    Role: 'Design Lead',
    Bio: '[Leads project conceptualization and master planning with a keen focus on biophilic and contextual modernism.]',
    Image_File: '[team-associate.webp]'
  },
  {
    Name: '[Project Architect Name]',
    Role: 'Project Architect',
    Bio: '[Coordinates on-site technical execution, detail engineering, and material specifications.]',
    Image_File: '[team-architect.webp]'
  }
];

// 5. Contact Sheet Data
const contactData = [
  { Field_Key: 'Firm_Name', Field_Value: 'RK Architects' },
  { Field_Key: 'Email', Field_Value: '[email address]' },
  { Field_Key: 'Phone', Field_Value: '+91 [Phone Number]' },
  { Field_Key: 'Address_Line_1', Field_Value: '[RK Architects, Plot / Suite No.]' },
  { Field_Key: 'Address_Line_2', Field_Value: '[Road No., Jubilee Hills / Banjara Hills / Kokapet]' },
  { Field_Key: 'City_Pincode', Field_Value: 'Hyderabad, Telangana 5000XX' },
  { Field_Key: 'Office_Hours_Weekdays', Field_Value: '9:30 AM – 6:30 PM' },
  { Field_Key: 'Office_Hours_Saturday', Field_Value: '10:00 AM – 2:00 PM (By Appointment)' },
  { Field_Key: 'Office_Hours_Sunday', Field_Value: 'Closed' },
  { Field_Key: 'Google_Maps_URL', Field_Value: 'https://maps.google.com/?q=[RK+Architects+Hyderabad]' },
  { Field_Key: 'Instagram_Handle', Field_Value: '[instagram handle]' },
  { Field_Key: 'Instagram_URL', Field_Value: 'https://instagram.com/' }
];

// 6. Instagram Sheet Data
const instagramData = [
  {
    Post_ID: 'post-1',
    Image_File: '[insta-1.webp]',
    Caption: 'Framing light and shadow: KSE Farm House pavilion details.',
    Likes: 142,
    Comments: 8
  },
  {
    Post_ID: 'post-2',
    Image_File: '[insta-2.webp]',
    Caption: 'Native flora and Miyawaki canopy flourishing at PRANA, Moinabad.',
    Likes: 215,
    Comments: 14
  },
  {
    Post_ID: 'post-3',
    Image_File: '[insta-3.webp]',
    Caption: 'Textured stone meets raw concrete at Stonecraft Experience Centre.',
    Likes: 189,
    Comments: 11
  },
  {
    Post_ID: 'post-4',
    Image_File: '[insta-4.webp]',
    Caption: 'On-site progress: Cantilevered decks taking shape in Gandipet.',
    Likes: 164,
    Comments: 6
  }
];

// Create workbook
const wb = XLSX.utils.book_new();

// Helper to set column auto-widths
function addSheetWithWidths(workbook, data, sheetName) {
  const ws = XLSX.utils.json_to_sheet(data);
  const keys = Object.keys(data[0] || {});
  const colWidths = keys.map(key => {
    let maxLen = key.length;
    data.forEach(row => {
      const val = row[key] ? String(row[key]) : '';
      if (val.length > maxLen) {
        maxLen = val.length;
      }
    });
    return { wch: Math.min(Math.max(maxLen + 3, 12), 60) };
  });
  ws['!cols'] = colWidths;
  XLSX.utils.book_append_sheet(workbook, ws, sheetName);
}

addSheetWithWidths(wb, projectsData, 'Projects');
addSheetWithWidths(wb, heroCarouselData, 'Hero_Carousel');
addSheetWithWidths(wb, aboutData, 'About');
addSheetWithWidths(wb, teamData, 'Team');
addSheetWithWidths(wb, contactData, 'Contact');
addSheetWithWidths(wb, instagramData, 'Instagram');

const outputPath = path.resolve(process.cwd(), 'site_data.xlsx');
XLSX.writeFile(wb, outputPath);
console.log('Successfully created:', outputPath);

