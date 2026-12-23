// Astro supplies the deployment prefix, including the GitHub Pages project name.
const base = import.meta.env.BASE_URL.replace(/\/$/, '');

export function sitePath(path: string) {
  return path.startsWith('/') ? base + path : path;
}

export function homeLink(href: string, homePage: boolean) {
  return sitePath(!homePage && href.startsWith('#') ? '/' + href : href);
}
