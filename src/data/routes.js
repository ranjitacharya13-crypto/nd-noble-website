import { insights, programmes } from './content.js';

export const routes = [
  { path: '/', type: 'home', key: 'home' },
  ...programmes.map((programme) => ({
    path: `/programmes/${programme.slug}/`,
    type: 'programme',
    key: `programme-${programme.slug}`,
    data: programme,
  })),
  ...insights.map((insight) => ({
    path: `/insights/${insight.slug}/`,
    type: 'insight',
    key: `insight-${insight.slug}`,
    data: insight,
  })),
];

export const programmePaths = routes.filter((route) => route.type === 'programme').map((route) => route.path);
export const insightPaths = routes.filter((route) => route.type === 'insight').map((route) => route.path);

export function resolveRoute(pathname = '/') {
  const clean = pathname.split('?')[0].split('#')[0];
  const withSlash = clean.endsWith('/') ? clean : `${clean}/`;
  return routes.find((route) => route.path === withSlash) ?? routes[0];
}
