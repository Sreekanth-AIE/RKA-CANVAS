import { z } from 'zod';

// The fields each file in content/ may have. A missing or misspelt field stops the build with a clear message.
// "body" is the text below the second --- line, split into paragraphs at blank lines.

const text = z.string().trim().min(1);
const body = z.array(text);
const intro = body.min(1, 'write the intro text below the second --- line');

export const siteFile = z.strictObject({
  name: text,
  email: text,
  phone: text,
  address: z.array(text).min(1),
  hours: z.array(z.strictObject({ days: text, time: text })),
  instagram_handle: text,
  instagram_url: z.string().url(),
  footer_note: text,
  body: body.max(0, 'this file has no text part'),
});

export const homeFile = z.strictObject({
  slides: z.array(z.strictObject({ project: text, headline: text, tagline: text })).min(1),
  approach_heading: text,
  body: intro,
});

export const aboutFile = z.strictObject({
  heading: text,
  photo: text,
  sections: z.array(z.strictObject({ title: text, text, photo: text })),
  quote: text,
  team_heading: text,
  team_text: text,
  body: body.max(0, 'this file has no text part'),
});

export const teamFile = z.strictObject({
  heading: text,
  members: z.array(z.strictObject({ name: text, role: text, bio: text, photo: text })),
  body: intro,
});

export const worksFile = z.strictObject({ heading: text, body: intro });

export const contactFile = z.strictObject({
  heading: text,
  form_heading: text,
  form_intro: text,
  form_thanks: text,
  office_heading: text,
  office_intro: text,
  body: intro,
});

export const instagramFile = z.strictObject({
  heading: text,
  posts: z.array(
    z.strictObject({ url: z.string().url(), caption: text, photo: text, likes: z.number(), comments: z.number() }),
  ),
  body: intro,
});

export const categoriesFile = z.strictObject({
  categories: z
    .array(
      z.strictObject({
        slug: z.string().regex(/^[a-z0-9]+(-[a-z0-9]+)*$/, 'use lowercase words joined by hyphens'),
        label: text,
        short: text,
        photo: text,
        intro: text,
        questions: z.array(z.strictObject({ question: text, answer: text })),
      }),
    )
    .min(1),
  body: body.max(0, 'this file has no text part'),
});

export const projectFile = z.strictObject({
  title: text,
  order: z.number(),
  show: z.boolean(),
  featured: z.boolean(),
  category: text,
  type: text,
  client: text,
  location: text,
  scope: text,
  status: text,
  year: z.coerce.string(),
  photos: z.array(z.strictObject({ file: text, alt: text })),
  body: intro,
});

export interface Photo {
  src: string;
  /** What the photo shows, for search engines and people who can't see it. */
  alt: string;
  width: number;
  height: number;
}

export type Category = z.infer<typeof categoriesFile>['categories'][number];

export type Project = Omit<z.infer<typeof projectFile>, 'order' | 'show' | 'category' | 'photos'> & {
  id: string;
  category: Category;
  /** The first photo is the cover. */
  photos: Photo[];
};

export interface Slide {
  projectId: string;
  photo: Photo;
  headline: string;
  tagline: string;
}

export interface Content {
  site: z.infer<typeof siteFile>;
  home: Omit<z.infer<typeof homeFile>, 'slides'> & { slides: Slide[] };
  about: z.infer<typeof aboutFile>;
  team: z.infer<typeof teamFile>;
  works: z.infer<typeof worksFile>;
  contact: z.infer<typeof contactFile>;
  instagram: z.infer<typeof instagramFile>;
  categories: Category[];
  projects: Project[];
}
