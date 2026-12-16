import { defineRouteMiddleware } from '@astrojs/starlight/route-data';

// On a case study page, lists the page's sections under its own sidebar link. The other pages stay a single link.
// Previous/Next are worked out before this runs, so the sections never become Previous/Next links.
// theme.css styles the links, and public/sidebar-sections.js marks the section on screen.
export const onRequest = defineRouteMiddleware((context) => {
  const { id, headings, sidebar } = context.locals.starlightRoute;
  if (id !== 'case-study' && !id.startsWith('case-study/')) return;
  for (const group of sidebar) {
    if (group.type !== 'group') continue;
    const at = group.entries.findIndex((entry) => entry.type === 'link' && entry.isCurrent);
    if (at === -1) continue;
    const sections = headings
      .filter((heading) => heading.depth === 2)
      .map((heading) => ({
        type: 'link' as const,
        label: heading.text,
        href: `#${heading.slug}`,
        isCurrent: false,
        badge: undefined,
        attrs: { 'data-subsection': '' },
      }));
    group.entries.splice(at + 1, 0, ...sections);
  }
});
