/**
 * Prefixes root-relative local asset paths (e.g. "/projects/...") with Vite's
 * configured BASE_URL so the app works both at "/" (Netlify) and under a
 * repository subpath like "/RKA-CANVAS/" (GitHub Pages).
 */
export function assetUrl(path: string): string {
  if (!path || !path.startsWith('/')) return path;
  const base = import.meta.env.BASE_URL;
  if (!base || base === '/') return path;
  return `${base.replace(/\/$/, '')}${path}`;
}
