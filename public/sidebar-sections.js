// The case study is one page, and the sidebar links to its sections by #anchor.
// Starlight only marks a sidebar link as current by page, so this marks the section on screen instead.
(() => {
  const links = [...document.querySelectorAll('#starlight__sidebar a[href*="#"]')].filter((a) => !a.hash.startsWith('#map-'));
  if (!links.length) return;
  const byId = new Map();
  for (const a of links) {
    const url = new URL(a.href, location.href);
    if (url.pathname !== location.pathname) continue;
    const id = decodeURIComponent(url.hash.slice(1));
    // Links to map steps (#map-...) open a step instead of marking where you are.
    if (id.startsWith('map-')) continue;
    const el = document.getElementById(id);
    if (el) byId.set(el, a);
  }
  // "Overview" links to the page itself, with no anchor.
  const top = document.querySelector('#starlight__sidebar a[aria-current="page"]');
  const targets = [...byId.keys()];
  if (!targets.length) return;

  const mark = (a) => {
    for (const l of [...links, top]) l && l.removeAttribute('aria-current');
    if (a) a.setAttribute('aria-current', 'page');
  };
  let queued = false;
  const pick = () => {
    queued = false;
    const line = innerHeight * 0.25;
    let hit = null;
    for (const el of targets) if (el.getBoundingClientRect().top <= line) hit = el;
    mark(hit ? byId.get(hit) : top);
  };
  addEventListener('scroll', () => { if (!queued) { queued = true; requestAnimationFrame(pick); } }, { passive: true });
  pick();
})();
