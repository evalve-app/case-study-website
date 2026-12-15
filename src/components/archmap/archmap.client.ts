for (const root of document.querySelectorAll<HTMLElement>('[data-archmap]')) {
  const steps = [...root.querySelectorAll<HTMLButtonElement>('.am-steps button')];
  const walk = root.querySelector<HTMLElement>('.am-walk')!;
  const now = root.querySelector<HTMLElement>('.am-now')!;
  const total = steps.length;
  let at = 0;

  // Light up the boxes and arrows of the current step, and dim the rest. Step 0 shows everything.
  const show = (step: number) => {
    at = step;
    for (const el of root.querySelectorAll<SVGElement>('[data-st]')) {
      const on = !!at && el.dataset.st!.includes(String(at));
      el.classList.toggle('on', on);
      el.classList.toggle('dim', !!at && !on);
    }
    for (const b of root.querySelectorAll<SVGElement>('[data-b]')) b.classList.toggle('dim', !!at && +b.dataset.b! !== at);
    steps.forEach((b) => b.setAttribute('aria-pressed', String(+b.dataset.s! === at)));
    now.innerHTML = at
      ? `<b>Step ${at} of ${total}.</b> ` + steps[at - 1].querySelector('span')!.innerHTML
      : 'Showing everything. Use <b>Next step</b> to go through it one piece at a time.';
  };

  // Turn on the interactive version.
  root.classList.add('ready');
  walk.hidden = false;
  now.hidden = false;
  show(0);
  walk.addEventListener('click', (e) => {
    const b = (e.target as HTMLElement).closest('button');
    if (!b) return;
    show(b.dataset.a === 'all' ? 0 : b.dataset.a === 'next' ? (at % total) + 1 : at <= 1 ? total : at - 1);
  });
}
