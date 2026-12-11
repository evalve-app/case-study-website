for (const root of document.querySelectorAll<HTMLElement>('[data-archmap]')) {
  const views: { id: string; n: number }[] = JSON.parse(root.dataset.views!);
  const tabs = [...root.querySelectorAll<HTMLAnchorElement>('.am-tab')];
  const panels = [...root.querySelectorAll<HTMLElement>('.am-panel')];
  const step: Record<string, number> = {};
  let at = 0;

  // Light up the boxes and arrows of the current step, and dim the rest.
  const draw = (panel: HTMLElement, id: string) => {
    const a = step[id] || 0;
    for (const el of panel.querySelectorAll<SVGElement>('[data-st]')) {
      const on = !!a && el.dataset.st!.includes(String(a));
      el.classList.toggle('on', on);
      el.classList.toggle('dim', !!a && !on);
    }
    for (const b of panel.querySelectorAll<SVGElement>('[data-b]')) b.classList.toggle('dim', !!a && +b.dataset.b! !== a);
    const n = views.find((v) => v.id === id)!.n;
    const btns = [...panel.querySelectorAll<HTMLButtonElement>('.am-steps button')];
    btns.forEach((b) => b.setAttribute('aria-pressed', String(+b.dataset.s! === a)));
    const now = panel.querySelector<HTMLElement>('.am-now')!;
    now.innerHTML = a ? `<b>Step ${a} of ${n}.</b> ` + btns[a - 1].querySelector('span')!.innerHTML : 'Showing everything. Use <b>Next step</b> to go through it one piece at a time.';
  };

  const show = (i: number) => {
    at = Math.max(0, Math.min(views.length - 1, i));
    tabs.forEach((t, n) => {
      t.setAttribute('aria-selected', String(n === at));
      t.tabIndex = n === at ? 0 : -1;
    });
    panels.forEach((p, n) => (p.hidden = n !== at));
  };

  // Turn on the interactive version.
  root.classList.add('ready');
  panels.forEach((p, n) => {
    const id = views[n].id;
    step[id] = 0;
    p.querySelector<HTMLElement>('.am-walk')!.hidden = false;
    p.querySelector<HTMLElement>('.am-now')!.hidden = false;
    draw(p, id);
    p.querySelector('.am-steps')!.addEventListener('click', (e) => {
      const b = (e.target as HTMLElement).closest('button');
      if (!b) return;
      step[id] = step[id] === +b.dataset.s! ? 0 : +b.dataset.s!;
      draw(p, id);
    });
    p.querySelector('.am-walk')!.addEventListener('click', (e) => {
      const b = (e.target as HTMLElement).closest('button');
      if (!b) return;
      const a = step[id], total = views[n].n;
      step[id] = b.dataset.a === 'all' ? 0 : b.dataset.a === 'next' ? (a % total) + 1 : a <= 1 ? total : a - 1;
      draw(p, id);
    });
  });

  // A link to #map-<id> (a tab, the sidebar, or a shared URL) opens that diagram and scrolls to it.
  const fromHash = (scroll: boolean) => {
    const n = views.findIndex((v) => `#map-${v.id}` === location.hash);
    if (n < 0) return false;
    show(n);
    if (scroll) root.scrollIntoView({ block: 'start' });
    return true;
  };
  const go = (n: number, focusTab = false) => {
    show(n);
    history.replaceState(null, '', `#map-${views[at].id}`);
    if (focusTab) tabs[at]?.focus();
  };
  tabs.forEach((t, n) => t.addEventListener('click', (e) => { e.preventDefault(); go(n); }));
  root.addEventListener('keydown', (e) => {
    if (!(e.target instanceof HTMLAnchorElement) || tabs.length < 2) return;
    if (e.key === 'ArrowRight') { e.preventDefault(); go(at + 1, true); }
    if (e.key === 'ArrowLeft') { e.preventDefault(); go(at - 1, true); }
  });
  addEventListener('hashchange', () => fromHash(true));
  if (!fromHash(true)) show(0);
}
