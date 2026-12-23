import fs from 'node:fs';
import path from 'node:path';
import { imageSize } from 'image-size';
import { parse } from 'yaml';
import type { z } from 'zod';
import { makeProjectId } from './project-id';
import * as schema from './schema';

/** Reads and checks everything in content/. Throws one error that lists every problem found. */
export function loadContent(root: string): schema.Content {
  const contentDir = path.join(root, 'content');
  const publicDir = path.join(root, 'public');
  const problems: string[] = [];

  function read<T extends z.ZodTypeAny>(file: string, shape: T): z.infer<T> | undefined {
    const fullPath = path.join(contentDir, file);
    if (!fs.existsSync(fullPath)) {
      problems.push(`${file}: file is missing.`);
      return undefined;
    }
    const match = fs.readFileSync(fullPath, 'utf8').match(/^\uFEFF?---\r?\n([\s\S]*?)\r?\n---[ \t]*(?:\r?\n([\s\S]*))?$/);
    if (!match) {
      problems.push(`${file}: must start with fields between two --- lines.`);
      return undefined;
    }
    let fields: unknown;
    try {
      fields = parse(match[1]);
    } catch (error) {
      problems.push(`${file}: ${(error as Error).message.split('\n')[0]}`);
      return undefined;
    }
    const body = (match[2] ?? '')
      .split(/\r?\n\s*\r?\n/)
      .map(paragraph => paragraph.replace(/\s*\r?\n\s*/g, ' ').trim())
      .filter(Boolean);
    const result = shape.safeParse({ ...(fields as object), body });
    if (result.success) return result.data;
    for (const issue of result.error.issues) {
      problems.push(`${file}: ${issue.path.length ? `"${issue.path.join('.')}" – ` : ''}${issue.message}`);
    }
    return undefined;
  }

  // A photo is a path in public/, or a [placeholder].
  function checkPhoto(file: string, photo: string) {
    if (!photo.startsWith('[') && !fs.existsSync(path.join(publicDir, photo))) {
      problems.push(`${file}: photo "${photo}" is not in public/.`);
    }
  }

  const site = read('site.md', schema.siteFile);
  const home = read('home.md', schema.homeFile);
  const about = read('about.md', schema.aboutFile);
  const team = read('team.md', schema.teamFile);
  const works = read('works.md', schema.worksFile);
  const contact = read('contact.md', schema.contactFile);
  const instagram = read('instagram.md', schema.instagramFile);
  const categories = read('categories.md', schema.categoriesFile)?.categories ?? [];

  categories.forEach(category => checkPhoto('categories.md', category.photo));
  if (about) checkPhoto('about.md', about.photo);
  about?.sections.forEach(section => checkPhoto('about.md', section.photo));
  team?.members.forEach(member => checkPhoto('team.md', member.photo));
  instagram?.posts.forEach(post => checkPhoto('instagram.md', post.photo));

  const fileOfId = new Map<string, string>();
  const ordered: { order: number; project: schema.Project }[] = [];
  for (const name of fs.readdirSync(path.join(contentDir, 'projects')).filter(f => f.endsWith('.md')).sort()) {
    const file = `projects/${name}`;
    const data = read(file, schema.projectFile);
    if (!data) continue;

    const id = makeProjectId(data.title);
    if (fileOfId.has(id)) problems.push(`${file}: has the same title as ${fileOfId.get(id)}. Titles must differ.`);
    fileOfId.set(id, file);

    const category = categories.find(c => c.slug === data.category);
    if (!category) {
      problems.push(`${file}: category "${data.category}" is not in categories.md. Use one of: ${categories.map(c => c.slug).join(', ')}.`);
    }

    const { order, show, photos: photoList, ...fields } = data;
    if (!show) continue;
    if (photoList.length === 0) problems.push(`${file}: has no photos. Add some, or write "show: false".`);

    const photos = photoList.flatMap(({ file: fileName, alt }) => {
      const src = `/projects/${id}/${fileName}`;
      const photoPath = path.join(publicDir, src);
      if (!fs.existsSync(photoPath)) {
        problems.push(`${file}: photo "${fileName}" is not in public/projects/${id}/.`);
        return [];
      }
      const { width, height } = imageSize(fs.readFileSync(photoPath));
      return [{ src, alt, width, height }];
    });
    if (category) ordered.push({ order, project: { ...fields, id, category, photos } });
  }
  const projects = ordered.sort((a, b) => a.order - b.order).map(entry => entry.project);

  const slides = (home?.slides ?? []).flatMap(slide => {
    const project = projects.find(p => p.id === makeProjectId(slide.project));
    const photo = project?.photos[0];
    if (project && photo) return [{ projectId: project.id, photo, headline: slide.headline, tagline: slide.tagline }];
    problems.push(`home.md: slide project "${slide.project}" is not the title of a shown project.`);
    return [];
  });

  if (problems.length > 0 || !site || !home || !about || !team || !works || !contact || !instagram) {
    throw new Error(`content/ has ${problems.length} problem(s) to fix:\n${problems.map(p => `  - ${p}`).join('\n')}`);
  }
  return { site, home: { ...home, slides }, about, team, works, contact, instagram, categories, projects };
}
