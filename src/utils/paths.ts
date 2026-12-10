/**
 * Prefixes a public asset path with Astro's configured BASE_URL.
 * Works seamlessly both locally ('/') and on GitHub Pages ('/plantillascanva').
 */
export function withBase(path: string): string {
  const base = import.meta.env.BASE_URL.replace(/\/$/, '');
  const cleanPath = path.startsWith('/') ? path : `/${path}`;
  return `${base}${cleanPath}`;
}
