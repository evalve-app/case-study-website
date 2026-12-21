// The case study used to be one page, so old links look like /case-study/#runtime. The server never sees the part
// after the #, so the Overview page runs this to send each one to the page that section is on now. Anchors not listed here
// (like #evals) are still on the Overview page.
(() => {
  const pages = {
    'why-evalve': [
      'the-problem', 'todays-replay-based-eval-workflow',
    ],
    'how-evalve-works': ['how-evalve-solves-it'],
    architecture: ['agent-image', 'runtime', 'deploying-evalve'],
    'proving-it-works': [
      'which-coding-agent-drives-best', 'confirming-the-winner', 'testing-on-new-sessions', 'can-we-trust-the-judge',
      'how-we-checked', 'what-we-found',
    ],
    'going-further': ['bonus-features', 'llm-price-catalog', 'dynamic-compute', 'future-work', 'try-evalve'],
    appendix: ['who-evalve-is-for', 'trade-offs', 'when-evalve-fits'],
  };
  // Sections whose anchor changed or is gone.
  const moved = {
    'the-4-guiding-principles': 'how-evalve-works/#how-evalve-solves-it',
    'whats-wrong-with-that-workflow': 'why-evalve/#the-problem-with-manual-experiments',
    'how-a-loop-runs': 'how-evalve-works/#how-evalve-solves-it',
    'setup-and-deployment': 'architecture/#deploying-evalve',
    'how-evalve-uses-kitaru': 'architecture/#runtime',
    'full-system-map': 'appendix/#detailed-architecture-diagram',
    'is-evalve-for-you': 'appendix/#who-evalve-is-for',
    'is-this-you': 'appendix/#when-evalve-fits',
  };
  const go = () => {
    const id = decodeURIComponent(location.hash.slice(1));
    if (!id) return;
    const page = Object.keys(pages).find((name) => pages[name].includes(id));
    const to = Object.hasOwn(moved, id) ? moved[id] : Object.hasOwn(pages, id) ? `${id}/` : page && `${page}/#${id}`;
    if (to) location.replace(`/case-study/${to}`);
  };
  go();
  addEventListener('hashchange', go);
})();
