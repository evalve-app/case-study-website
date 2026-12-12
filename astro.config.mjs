import { defineConfig } from 'astro/config';
import starlight from '@astrojs/starlight';

// Served by GitHub Pages as a project site, so every URL lives under `base`.
// Pushes to main redeploy automatically (.github/workflows/deploy.yml).
export default defineConfig({
  site: 'https://evalve-app.github.io',
  base: '/case-study-website',
  // The case study used to be 10 separate pages. Old links go to the matching section of the one page.
  redirects: {
    '/case-study/terms-to-know': '/case-study-website/glossary/',
    '/case-study/what-is-evalve': '/case-study-website/case-study/#how-evalve-solves-it',
    '/case-study/problem-abstract': '/case-study-website/case-study/#the-problem',
    '/case-study/philosophy': '/case-study-website/case-study/#philosophy',
    '/case-study/use-case': '/case-study-website/case-study/#is-evalve-for-you',
    '/case-study/not-for': '/case-study-website/case-study/#is-evalve-for-you',
    '/case-study/architecture': '/case-study-website/case-study/#architecture',
    '/case-study/design-decisions': '/case-study-website/case-study/#architecture',
    '/case-study/existing-solutions': '/case-study-website/case-study/#other-tools',
    '/case-study/roadmap': '/case-study-website/case-study/#future-work',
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
      head: [
        { tag: 'script', attrs: { src: '/case-study-website/sidebar-toggle.js' } },
        { tag: 'script', attrs: { src: '/case-study-website/sidebar-sections.js', defer: true } },
      ],
      social: [
        { icon: 'github', label: 'GitHub', href: 'https://github.com/evalve-app' },
      ],
      sidebar: [
        // One page, with a sidebar link to each section. public/sidebar-sections.js highlights the one on screen.
        {
          label: 'Case Study',
          items: [
            { label: 'Overview', link: '/case-study/' },
            {
              label: 'Why Evalve',
              items: [
                { label: 'The Problem', link: '/case-study/#the-problem' },
                { label: 'How Evalve solves it', link: '/case-study/#how-evalve-solves-it' },
                { label: 'Deploying Evalve', link: '/case-study/#deploying-evalve' },
                { label: 'Is Evalve for You?', link: '/case-study/#is-evalve-for-you' },
              ],
            },
            {
              label: 'How Evalve works',
              items: [
                { label: 'Philosophy', link: '/case-study/#philosophy' },
                {
                  label: 'Architecture',
                  items: [
                    { label: 'Overview', link: '/case-study/#architecture' },
                    // Each opens that step of the map (see ArchMap.astro).
                    { label: '1. System', link: '/case-study/#map-system' },
                    { label: '2. Deployment', link: '/case-study/#map-deployment' },
                    { label: '3. Image build', link: '/case-study/#map-image-build' },
                    { label: '4. Runtime', link: '/case-study/#map-runtime' },
                    { label: '5. Full map', link: '/case-study/#map-full-map' },
                  ],
                },
              ],
            },
            {
              label: 'Proving it Works',
              items: [
                { label: 'Which coding agent?', link: '/case-study/#which-coding-agent-drives-best' },
                { label: 'Confirming the winner', link: '/case-study/#confirming-the-winner' },
                { label: 'Testing on new sessions', link: '/case-study/#testing-on-new-sessions' },
                { label: 'Can we trust the judge?', link: '/case-study/#can-we-trust-the-judge' },
              ],
            },
            {
              label: 'Going further',
              items: [
                { label: 'Bonus features', link: '/case-study/#bonus-features' },
                { label: 'Future work', link: '/case-study/#future-work' },
              ],
            },
          ],
        },
        { label: 'Glossary', slug: 'glossary' },
        {
          label: 'Guides',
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
              label: 'For Devs',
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
        { label: 'Team', slug: 'team' },
      ],
    }),
  ],
});
