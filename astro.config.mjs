import { defineConfig } from 'astro/config';
import starlight from '@astrojs/starlight';

// Served by GitHub Pages as a project site, so every URL lives under `base`.
// Pushes to main redeploy automatically (.github/workflows/deploy.yml).
export default defineConfig({
  site: 'https://evalve-app.github.io',
  base: '/case-study-website',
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
        {
          label: 'Case Study',
          items: [
            { label: 'Intro', slug: 'case-study/terms-to-know' },
            { label: 'What is Evalve?', slug: 'case-study/what-is-evalve' },
            { label: 'The Problem Evalve Solves', slug: 'case-study/problem-abstract' },
            { label: 'Philosophy', slug: 'case-study/philosophy' },
            { label: 'Use Case & Trade Offs', slug: 'case-study/use-case' },
            { label: 'Who Evalve is NOT for', slug: 'case-study/not-for' },
            { label: 'Architecture', slug: 'case-study/architecture' },
            { label: 'Design Decisions', slug: 'case-study/design-decisions' },
            { label: 'Existing Solutions', slug: 'case-study/existing-solutions' },
            { label: 'Roadmap', slug: 'case-study/roadmap' },
          ],
        },
        { label: 'Guides', items: [{ label: 'Quick Start', slug: 'guides/quick-start' }] },
        { label: 'Team', slug: 'team' },
      ],
    }),
  ],
});
