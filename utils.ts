/**
 * One consistent asset strategy: every file in /public is referenced through asset().
 * It adds the GitHub Pages repository sub-path (for example "/portfolio") when needed.
 * Next.js <Link> and metadata already handle basePath on their own, so asset() is only
 * for plain <a href>, <img src> and <iframe src> that point at /public files.
 */
export const basePath = process.env.NEXT_PUBLIC_BASE_PATH ?? "";

export function asset(path: string): string {
  const clean = path.startsWith("/") ? path : `/${path}`;
  return `${basePath}${clean}`;
}

export function cn(...classes: Array<string | false | null | undefined>): string {
  return classes.filter(Boolean).join(" ");
}
