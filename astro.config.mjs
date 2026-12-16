import { defineConfig } from 'astro/config';
import starlight from '@astrojs/starlight';

// Served by GitHub Pages at the custom domain evalve.app, from the root, so there is no `base`.
// Pushes to main redeploy automatically (.github/workflows/deploy.yml).
export default defineConfig({
  site: 'https://evalve.app',
  // The case study used to be 10 separate pages. Old links go to the matching section of the one page.
  redirects: {
    '/case-study/terms-to-know': '/glossary/',
    '/case-study/what-is-evalve': '/case-study/#how-evalve-solves-it',
    '/case-study/problem-abstract': '/case-study/#the-problem',
    '/case-study/philosophy': '/case-study/#the-4-guiding-principles',
    '/case-study/use-case': '/case-study/#is-evalve-for-you',
    '/case-study/not-for': '/case-study/#is-evalve-for-you',
    '/case-study/architecture': '/case-study/#architecture',
    '/case-study/design-decisions': '/case-study/#architecture',
    '/case-study/existing-solutions': '/case-study/#the-problem',
    '/case-study/roadmap': '/case-study/#future-work',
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
        { tag: 'script', attrs: { src: '/sidebar-toggle.js' } },
        { tag: 'script', attrs: { src: '/sidebar-sections.js', defer: true } },
      ],
      social: [
        { icon: 'github', label: 'GitHub', href: 'https://github.com/evalve-app' },
      ],
      sidebar: [
        { label: 'Glossary', slug: 'glossary' },
        // One page, with a sidebar link to each section. public/sidebar-sections.js highlights the one on screen.
        {
          label: 'Case Study',
          items: [
            { label: 'Overview', link: '/case-study/' },
            {
              label: 'Background',
              items: [
                { label: 'Sessions', link: '/case-study/#sessions' },
                { label: 'Evals', link: '/case-study/#evals' },
                { label: 'Replay evals', link: '/case-study/#replay-evals' },
                { label: 'Experiments', link: '/case-study/#experiments' },
              ],
            },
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
                { label: 'Philosophy', link: '/case-study/#the-4-guiding-principles' },
                { label: 'How Evalve uses Kitaru', link: '/case-study/#how-evalve-uses-kitaru' },
                {
                  label: 'Architecture',
                  items: [
                    { label: 'Overview', link: '/case-study/#architecture' },
                    { label: 'Setup and deployment', link: '/case-study/#setup-and-deployment' },
                    { label: 'Agent image', link: '/case-study/#agent-image' },
                    { label: 'Runtime', link: '/case-study/#runtime' },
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
            {
              label: 'Appendix',
              items: [{ label: 'Full system map', link: '/case-study/#full-system-map' }],
            },
          ],
        },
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
