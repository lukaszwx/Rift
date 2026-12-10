import { getFlavor } from '../data/flavors.js';

export function resolveRoute(pathname) {
  const path = decodeSafe(pathname).replace(/\/+$/, '') || '/';
  if (['/', '/index.html'].includes(path)) return { page: 'home', path: '/' };
  if (path === '/catalogo') return { page: 'flavors', path: '/flavors', alias: true };
  if (path.startsWith('/sabores/')) {
    const route = resolveRoute(path.replace('/sabores/', '/flavors/'));
    return { ...route, alias: true };
  }
  if (path === '/flavors') return { page: 'flavors', path };
  if (path === '/experience') return { page: 'experience', path };
  if (path === '/about') return { page: 'about', path };
  const match = path.match(/^\/flavors\/([^/]+)$/);
  const flavor = match && getFlavor(match[1]);
  if (flavor?.available) return { page: 'detail', flavor, path };
  return { page: '404', path };
}

function decodeSafe(path) {
  try { return decodeURI(path); } catch { return path; }
}
