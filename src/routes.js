export const SITE_URL = 'https://www.rgnli.com';
export const DEFAULT_OG_IMAGE = `${SITE_URL}/rgnli.jpg`;

export const ROUTES = [
  {
    path: '/',
    title: 'Regina Li – Digital Designer',
    description:
      "Regina Li is a Web Designer & Developer at NASA's Goddard Space Flight Center, turning complex topics into engaging visual narratives, interactive stories, and design systems.",
    ogImage: DEFAULT_OG_IMAGE,
  },
  {
    path: '/editorial-illustrations',
    title: 'Editorial Illustrations – Regina Li',
    description:
      'Selected editorial illustrations, collages, and visual storytelling artwork by digital designer Regina Li.',
    ogImage: DEFAULT_OG_IMAGE,
  },
  {
    path: '/whynot-website-redesign',
    title: 'WHYNOT News Magazine Website Redesign – Regina Li',
    description:
      'Case study of the WHYNOT digital news magazine website redesign: UX research, information architecture, modular design system, and visual identity by Regina Li.',
    ogImage: `${SITE_URL}/wainao-redesign/wainao-redesign-1.jpg`,
  },
];

export function normalizePath(pathname) {
  if (!pathname || pathname === '/') return '/';
  return pathname.replace(/\/+$/, '') || '/';
}

export function getRouteMeta(pathname) {
  const normalized = normalizePath(pathname);
  return ROUTES.find((route) => route.path === normalized) || ROUTES[0];
}
