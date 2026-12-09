import { defineConfig } from 'astro/config';
import starlight from '@astrojs/starlight';

// Served by GitHub Pages as a project site, so every URL lives under `base`.
// Pushes to main redeploy automatically (.github/workflows/deploy.yml).
export default defineConfig({
  site: 'https://evalve-app.github.io',
  base: '/case-study-website',
  // The case study used to be 10 separate pages. Old links go to the matching section of the one page.
  redirects: {
    '/case-study/terms-to-know': '/case-study-website/case-study/#terms',
    '/case-study/what-is-evalve': '/case-study-website/case-study/#letting-evalve-run-the-loop',
    '/case-study/problem-abstract': '/case-study-website/case-study/#fixing-it-by-hand',
    '/case-study/philosophy': '/case-study-website/case-study/#our-principles',
    '/case-study/use-case': '/case-study-website/case-study/#is-evalve-a-fit-for-your-team',
    '/case-study/not-for': '/case-study-website/case-study/#who-evalve-is-not-for',
    '/case-study/architecture': '/case-study-website/case-study/#architecture',
    '/case-study/design-decisions': '/case-study-website/case-study/#architecture',
    '/case-study/existing-solutions': '/case-study-website/case-study/#other-tools',
    '/case-study/roadmap': '/case-study-website/case-study/#whats-next',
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
        '@fontsource/jetbrains-mono/400.css',
        '@fontsource/jetbrains-mono/500.css',
        './src/styles/tokens.css',
        './src/styles/theme.css',
      ],
      tableOfContents: false,
      head: [{ tag: 'script', attrs: { src: '/case-study-website/sidebar-toggle.js' } }],
      social: [
        { icon: 'github', label: 'GitHub', href: 'https://github.com/evalve-app' },
      ],
      sidebar: [
        { label: 'Case Study', slug: 'case-study' },
        { label: 'Guides', items: [{ label: 'Quick Start', slug: 'guides/quick-start' }] },
        { label: 'Team', slug: 'team' },
      ],
    }),
  ],
});
