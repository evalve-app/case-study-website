// A case study page lists its sections under its own sidebar link (see src/routeData.ts).
// This marks the section on screen. The page link keeps Starlight's own "current page" mark.
(() => {
  const links = [...document.querySelectorAll('#starlight__sidebar a[data-subsection]')];
  const sections = links
    .map((link) => ({ link, heading: document.getElementById(decodeURIComponent(link.hash.slice(1))) }))
    .filter((section) => section.heading);
  if (!sections.length) return;

  let queued = false;
  const pick = () => {
    queued = false;
    const line = innerHeight * 0.25;
    let current = sections.findLast(({ heading }) => heading.getBoundingClientRect().top <= line);
    // A short last section can never scroll up to the line, so the end of the page counts as reaching it.
    if (scrollY > 0 && innerHeight + scrollY >= document.documentElement.scrollHeight - 2) current = sections.at(-1);
    for (const { link } of sections) {
      if (link === current?.link) link.setAttribute('aria-current', 'location');
      else link.removeAttribute('aria-current');
    }
  };
  addEventListener('scroll', () => { if (!queued) { queued = true; requestAnimationFrame(pick); } }, { passive: true });
  pick();

  // These links stay on the page, so the mobile menu has to be closed by hand.
  for (const link of links) {
    link.addEventListener('click', () => document.querySelector('starlight-menu-button button[aria-expanded="true"], starlight-menu-button[aria-expanded="true"] button')?.click());
  }
})();
