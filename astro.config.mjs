import { defineConfig } from 'astro/config';
import starlight from '@astrojs/starlight';

// Served by GitHub Pages at the custom domain evalve.app, from the root, so there is no `base`.
// Pushes to main redeploy automatically (.github/workflows/deploy.yml).
export default defineConfig({
  site: 'https://evalve.app',
  // Old links to case study pages that were renamed. Old links to sections of the one-page version
  // (/case-study/#...) are handled by public/case-study-anchors.js.
  redirects: {
    '/case-study/terms-to-know': '/glossary/',
    '/case-study/what-is-evalve': '/case-study/how-evalve-works/#how-evalve-solves-it',
    '/case-study/problem-abstract': '/case-study/why-evalve/#the-problem',
    '/case-study/philosophy': '/case-study/how-evalve-works/#how-evalve-solves-it',
    '/case-study/use-case': '/case-study/appendix/#is-evalve-for-you',
    '/case-study/not-for': '/case-study/appendix/#is-evalve-for-you',
    '/case-study/design-decisions': '/case-study/architecture/',
    '/case-study/existing-solutions': '/case-study/why-evalve/#the-problem',
    '/case-study/roadmap': '/case-study/going-further/#future-work',
  },
  integrations: [
    starlight({
      title: 'evalve',
      description: 'A dashboard for testing and improving AI agents on Kitaru.',
      logo: { src: './src/assets/evalve-mark.svg', alt: '' },
      favicon: '/favicon.svg',
      defaultLocale: 'root',
      locales: { root: { label: 'English', lang: 'en' } },
      customCss: [
        '@fontsource/inter/400.css',
        '@fontsource/inter/500.css',
        '@fontsource/inter/600.css',
        '@fontsource/inter/700.css',
        '@fontsource/source-serif-4/600.css',
        '@fontsource/ibm-plex-sans/700.css',
        '@fontsource/ibm-plex-sans/400.css',
        '@fontsource/ibm-plex-sans/500.css',
        '@fontsource/ibm-plex-sans/600.css',
        '@fontsource/jetbrains-mono/400.css',
        '@fontsource/jetbrains-mono/500.css',
        './src/styles/tokens.css',
        './src/styles/theme.css',
      ],
      tableOfContents: false,
      head: [
        { tag: 'script', attrs: { src: '/sidebar-toggle.js' } },
        // REVIEW ONLY, not for main: marks two naming proposals on every page,
        // "coding agent" → "AI coding tool" and "agent" → "agentic application".
        { tag: 'script', attrs: { src: '/term-review.js', defer: true } },
      ],
      // Section links in the header; the sidebar shows only the current section's pages.
      components: {
        Header: './src/components/overrides/Header.astro',
        Sidebar: './src/components/overrides/Sidebar.astro',
        // A Light/Dark toggle button in place of the Dark/Light/Auto dropdown.
        ThemeSelect: './src/components/overrides/ThemeToggle.astro',
      },
      social: [
        { icon: 'github', label: 'GitHub', href: 'https://github.com/evalve-app' },
      ],
      sidebar: [
        // One link per page. Previous and Next buttons follow this order.
        {
          label: 'Case Study',
          items: [
            { label: 'Glossary', slug: 'glossary' },
            { label: 'Overview', slug: 'case-study' },
            { label: 'Why Evalve', slug: 'case-study/why-evalve' },
            { label: 'How Evalve Works', slug: 'case-study/how-evalve-works' },
            { label: 'Proving it Works', slug: 'case-study/proving-it-works' },
            { label: 'Architecture', slug: 'case-study/architecture' },
            { label: 'Going Further', slug: 'case-study/going-further' },
            { label: 'Appendix', slug: 'case-study/appendix' },
          ],
        },
        {
          label: 'Guides',
          collapsed: true,
          items: [
            { label: 'Quick Start', slug: 'guides/quick-start' },
            {
              label: 'For Admins',
              items: [
                { label: 'Before you install', slug: 'guides/admins/before-you-install' },
                { label: 'Deploy Evalve', slug: 'guides/admins/deploy-evalve' },
                { label: 'Sign in and invite your team', slug: 'guides/admins/invite-your-team' },
                { label: 'Run and maintain Evalve', slug: 'guides/admins/run-and-maintain' },
              ],
            },
            {
              label: 'For Developers',
              items: [
                { label: 'Get started', slug: 'guides/devs/get-started' },
                { label: 'Connect your agent', slug: 'guides/devs/connect-your-agent' },
                { label: 'Install the Evalve MCP', slug: 'guides/devs/install-the-evalve-mcp' },
                { label: 'Build your agent image', slug: 'guides/devs/build-your-agent-image' },
                { label: 'Add an evaluator', slug: 'guides/devs/add-an-evaluator' },
                { label: 'Run your first Loop', slug: 'guides/devs/run-your-first-loop' },
                { label: 'Read the result', slug: 'guides/devs/read-the-result' },
              ],
            },
          ],
        },
        { label: 'Meet the Team', slug: 'team' },
      ],
    }),
  ],
});
