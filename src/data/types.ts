export interface ProjectImage {
  src: string;
  fallback: string;
  width: number;
  height: number;
  aspectRatio: number;
  orientation: 'landscape' | 'portrait' | 'square';
}

export interface Category {
  slug: string;
  label: string;
  heading: string;
  intro: string;
  order: number;
}

export interface Project {
  id: string;
  title: string;
  category: string;
  categorySlug: string;
  subcategory: string;
  client: string;
  location: string;
  scope: string;
  status: string;
  year: string;
  featured: boolean;
  description: string;
  heroImage: string;
  heroImageFallback: string;
  images: ProjectImage[];
}

export interface HeroSlide {
  projectId: string;
  headline: string;
  tagline: string;
  image: string;
  imageFallback: string;
  link: string;
}

export interface HomeData {
  heroSlides: HeroSlide[];
  featuredProjectIds: string[];
  approach: {
    title: string;
    paragraphs: string[];
  };
}

export interface AboutSection {
  sectionName: string;
  title: string;
  paragraph: string;
  image: string;
}

export interface AboutData {
  sections: AboutSection[];
}

export interface TeamMember {
  name: string;
  role: string;
  bio: string;
  image: string;
}

export interface TeamData {
  members: TeamMember[];
}

export interface ContactInfo {
  Firm_Name?: string;
  Email?: string;
  Phone?: string;
  Address_Line_1?: string;
  Address_Line_2?: string;
  City_Pincode?: string;
  Office_Hours_Weekdays?: string;
  Office_Hours_Saturday?: string;
  Office_Hours_Sunday?: string;
  Google_Maps_URL?: string;
  Instagram_Handle?: string;
  Instagram_URL?: string;
  [key: string]: string | undefined;
}

export interface InstagramPost {
  id: string;
  image: string;
  caption: string;
  likes: number;
  comments: number;
}

export interface InstagramData {
  handle: string;
  url: string;
  posts: InstagramPost[];
}
