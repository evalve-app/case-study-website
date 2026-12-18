// REVIEW ONLY. Not for main.
// Shows two naming proposals at once on every page.
//   Rename the other side: every "coding agent" is struck through in yellow, with "AI coding tool" in blue after it.
//   Rename the product: every "agent" that means the product being improved is marked like a git diff, the old word
//     struck through in red and "agentic application" in green after it. Compound terms ("agent image",
//     "agent version") get a purple mark, because the team still has to decide on those.
// The two never mark the same word. Code and commands are never touched.
// It changes what the page shows, never the source.
(() => {
  const SVG_NS = 'http://www.w3.org/2000/svg';
  const SP = '[\\s\\u00a0]+';

  // Text we never touch: code, commands, and marks this script already made.
  const SKIP = 'code,pre,kbd,script,style,noscript,textarea,del,ins,mark,title,desc,.tr-chip,.tr-del,.tr-ins,.tr-ask,.tr-old,.tr-new';
  // Tags that sit inside a sentence, so the words around them still count as context.
  const INLINE = new Set(['STRONG', 'EM', 'B', 'I', 'A', 'SPAN', 'U']);

  // Rename the other side. The article is part of the match, because "a coding agent" becomes "an AI coding tool".
  const TOOL = /\b(a[ \u00a0])?coding[\s\u00a0-]+agent(s?)\b/gi;

  const WORD = /\b(AI[ \u00a0])?(agents?)\b/gi;
  // A different meaning ("coding agent", the roadmap's "driving agent") or a proper name ("OpenAI Agents SDK").
  const OTHER_BEFORE = new RegExp(`\\b(coding|driving)${SP}$`, 'i');
  const OTHER_AFTER = new RegExp(`^${SP}SDK\\b`);
  // Compound terms: flagged for a decision, not replaced.
  const COMPOUND = new RegExp(`^${SP}(images?|versions?|repository|repo|sessions?|code|ids?|name|behavior|changes?)\\b`, 'i');
  const OPENAI_BEFORE = new RegExp(`\\bOpenAI${SP}$`, 'i');
  const SENTENCE_START = /(^|[.!?:]\s+)$/;

  // The words just before or after a text node, in the same sentence.
  const context = (node, dir) => {
    let n = node;
    while (n) {
      const sib = dir < 0 ? n.previousSibling : n.nextSibling;
      if (sib) return sib.textContent || '';
      const p = n.parentNode;
      if (!p || !INLINE.has(p.nodeName)) return '';
      n = p;
    }
    return '';
  };

  const replacement = (ai, word, before) => {
    const plural = /s$/i.test(word);
    const capital = ai ? SENTENCE_START.test(before) : word[0] === 'A';
    return `${capital ? 'A' : 'a'}gentic application${plural ? 's' : ''}`;
  };

  const el = (svg, kind, text, title) => {
    const node = svg ? document.createElementNS(SVG_NS, 'tspan') : document.createElement({ del: 'del', ins: 'ins', ask: 'mark', old: 'mark', new: 'mark' }[kind]);
    node.setAttribute('class', `tr-${kind}`);
    node.textContent = text;
    if (title && !svg) node.title = title;
    // A small gap between the old and new words in a diagram label.
    if (svg && (kind === 'ins' || kind === 'new')) node.setAttribute('dx', '4');
    return node;
  };

  const process = (node, extra) => {
    const text = node.data;
    const svg = node.parentNode.namespaceURI === SVG_NS;
    const out = [];
    let last = 0;
    const push = (start, end, nodes) => {
      if (start > last) out.push(document.createTextNode(text.slice(last, start)));
      out.push(...nodes);
      last = end;
    };

    // Both proposals in one pass, in the order the words appear.
    const matches = [...text.matchAll(TOOL), ...text.matchAll(WORD)].sort((a, b) => a.index - b.index);
    for (const m of matches) {
      if (m.index < last) continue;
      if (/^a?\s*coding/i.test(m[0])) {
        const article = m[1] ? `${m[1][0] === 'A' ? 'An' : 'an'}${m[1].slice(1)}` : '';
        const suggestion = `${article}AI coding tool${m[2]}`;
        push(m.index, m.index + m[0].length, [
          el(svg, 'old', m[0], `Proposed: “${m[0]}” → “${suggestion}”`),
          el(svg, 'new', suggestion),
        ]);
        continue;
      }
      const start = m.index;
      const end = start + m[0].length;
      const before = start > 0 ? text.slice(0, start) : context(node, -1);
      const sameNodeAfter = text.slice(end);
      const after = sameNodeAfter || context(node, 1);
      if (OTHER_BEFORE.test(before) || OTHER_AFTER.test(after)) continue;

      const compound = after.match(COMPOUND);
      const suggestion = replacement(m[1], m[2], before);
      if (compound || OPENAI_BEFORE.test(before)) {
        // Mark the whole compound when it is in this text node.
        const whole = compound && sameNodeAfter ? end + compound[0].length : end;
        const phrase = text.slice(start, whole);
        push(start, whole, [el(svg, 'ask', phrase, `To decide: “${phrase}” → “${suggestion}${text.slice(end, whole)}”?`)]);
      } else {
        push(start, end, [el(svg, 'del', m[0]), el(svg, 'ins', suggestion)]);
      }
    }

    // Extra phrases for one page, flagged for a decision.
    if (!out.length && extra) {
      for (const m of text.matchAll(extra.re)) {
        push(m.index, m.index + m[0].length, [el(svg, 'ask', m[0], extra.title)]);
      }
    }

    if (!out.length) return;
    if (last < text.length) out.push(document.createTextNode(text.slice(last)));
    node.replaceWith(...out);
  };

  const css = `
    del.tr-del { background: #ffebe9 !important; color: #cf222e !important; text-decoration: line-through !important; text-decoration-thickness: 1px !important; padding: 0 0.15em; border-radius: 3px 0 0 3px; -webkit-text-fill-color: #cf222e; }
    ins.tr-ins { background: #dafbe1 !important; color: #1a7f37 !important; text-decoration: none !important; padding: 0 0.15em; border-radius: 0 3px 3px 0; -webkit-text-fill-color: #1a7f37; }
    mark.tr-ask { background: #fbefff !important; color: #8250df !important; padding: 0 0.15em; border-radius: 3px; border-bottom: 1px dashed #a475f9; cursor: help; -webkit-text-fill-color: #8250df; }
    [data-theme='dark'] del.tr-del { background: rgba(248, 81, 73, 0.28) !important; color: #ffa198 !important; -webkit-text-fill-color: #ffa198; }
    [data-theme='dark'] ins.tr-ins { background: rgba(46, 160, 67, 0.28) !important; color: #7ee787 !important; -webkit-text-fill-color: #7ee787; }
    [data-theme='dark'] mark.tr-ask { background: rgba(163, 113, 247, 0.28) !important; color: #d2a8ff !important; -webkit-text-fill-color: #d2a8ff; border-bottom-color: #8957e5; }
    mark.tr-old { background: #fff8c5 !important; color: #7d4e00 !important; text-decoration: line-through !important; text-decoration-thickness: 1px !important; padding: 0 0.15em; border-radius: 3px; cursor: help; -webkit-text-fill-color: #7d4e00; }
    mark.tr-new { background: #ddf4ff !important; color: #0969da !important; padding: 0 0.15em; margin-left: 0.25em; border-radius: 3px; -webkit-text-fill-color: #0969da; }
    [data-theme='dark'] mark.tr-old { background: rgba(187, 128, 9, 0.28) !important; color: #e3b341 !important; -webkit-text-fill-color: #e3b341; }
    [data-theme='dark'] mark.tr-new { background: rgba(56, 139, 253, 0.28) !important; color: #79c0ff !important; -webkit-text-fill-color: #79c0ff; }
    svg tspan.tr-del { fill: #cf222e !important; text-decoration: line-through; }
    /* Arrow labels have a thick outline, and a strike-through drawn with it would cover the word. */
    svg .el :is(tspan.tr-del, tspan.tr-old) { text-decoration: none; font-style: italic; opacity: 0.8; }
    svg tspan.tr-ins { fill: #1a7f37 !important; font-weight: 700; }
    svg tspan.tr-ask { fill: #8250df !important; font-weight: 700; }
    svg tspan.tr-old { fill: #9a6700 !important; font-weight: 700; text-decoration: line-through; }
    svg tspan.tr-new { fill: #0969da !important; font-weight: 700; }
    /* Lighter marks on dark backgrounds: the dark theme, and the filled Evalve and Kitaru boxes in the light theme.
       Those boxes turn pale in the dark theme, so there the marks go back to the darker colours. */
    [data-theme='dark'] svg tspan.tr-del, :root:not([data-theme='dark']) svg :is(.by-ev, .by-ki) tspan.tr-del { fill: #ffa198 !important; }
    [data-theme='dark'] svg tspan.tr-ins, :root:not([data-theme='dark']) svg :is(.by-ev, .by-ki) tspan.tr-ins { fill: #7ee787 !important; }
    [data-theme='dark'] svg tspan.tr-ask, :root:not([data-theme='dark']) svg :is(.by-ev, .by-ki) tspan.tr-ask { fill: #d2a8ff !important; }
    [data-theme='dark'] svg tspan.tr-old, :root:not([data-theme='dark']) svg :is(.by-ev, .by-ki) tspan.tr-old { fill: #f2cc60 !important; }
    [data-theme='dark'] svg tspan.tr-new, :root:not([data-theme='dark']) svg :is(.by-ev, .by-ki) tspan.tr-new { fill: #79c0ff !important; }
    [data-theme='dark'] svg :is(.by-ev, .by-ki) tspan.tr-old { fill: #7d4e00 !important; }
    [data-theme='dark'] svg :is(.by-ev, .by-ki) tspan.tr-new { fill: #0969da !important; }
    [data-theme='dark'] svg :is(.by-ev, .by-ki) tspan.tr-del { fill: #cf222e !important; }
    [data-theme='dark'] svg :is(.by-ev, .by-ki) tspan.tr-ins { fill: #1a7f37 !important; }
    [data-theme='dark'] svg :is(.by-ev, .by-ki) tspan.tr-ask { fill: #6639ba !important; }
    .tr-chip { position: fixed; right: 0.75rem; bottom: 0.75rem; z-index: 9999; display: flex; gap: 0.6rem; align-items: center; padding: 0.4rem 0.7rem; border-radius: 999px; background: #1f2328; color: #fff; font: 500 0.75rem/1.2 ui-monospace, monospace; box-shadow: 0 2px 8px rgba(0, 0, 0, 0.3); }
    .tr-chip i { display: inline-block; width: 0.6rem; height: 0.6rem; margin-right: 0.3rem; border-radius: 2px; }
    .tr-chip i + i { margin-left: -0.2rem; }
    @media print { .tr-chip { display: none; } }
  `;

  const run = () => {
    document.head.appendChild(Object.assign(document.createElement('style'), { textContent: css }));

    // "Your app" on Architecture stands in for the same term, so it needs the same decision.
    const extra = /\/case-study\/architecture\/?$/.test(location.pathname)
      ? { re: /\bYour app\b/g, title: 'To decide: “Your app” → “Your agentic application”?' }
      : null;

    const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
    const nodes = [];
    while (walker.nextNode()) {
      const n = walker.currentNode;
      if (n.parentElement && !n.parentElement.closest(SKIP) && /agent|Your app/i.test(n.data)) nodes.push(n);
    }
    nodes.forEach((n) => process(n, extra));

    // The chip counts the page's own content, not the sidebar or header.
    const scope = document.querySelector('main') || document.body;
    const count = (cls) => scope.querySelectorAll(cls).length;
    const counts = { rename: count('.tr-old'), replace: count('.tr-del'), decide: count('.tr-ask') };
    window.__termReview = counts;
    const chip = document.createElement('div');
    chip.className = 'tr-chip';
    Object.assign(chip.dataset, counts);
    const swatch = (colours, label) => `<span>${colours.map((c) => `<i style="background:${c}"></i>`).join('')}${label}</span>`;
    chip.innerHTML =
      swatch(['#d4a72c', '#54aeff'], `${counts.rename} coding agent → AI coding tool`) +
      swatch(['#ff8182', '#2da44e'], `${counts.replace} agent → agentic application`) +
      swatch(['#a475f9'], `${counts.decide} to decide`);
    document.body.appendChild(chip);
  };

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', run);
  else run();
})();
