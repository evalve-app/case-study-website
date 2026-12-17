import type { View } from './types';

// Reads a diagram's .md file:
//
//   # Title
//   One line saying what the diagram shows.
//   ## Steps        a numbered list, one step per item
//   ## Why          optional: a short paragraph
export function parseDiagram(src: string, id: string): Pick<View, 'title' | 'purpose' | 'steps' | 'why'> {
  const sections: Record<string, string[]> = {};
  let name = '';
  src = src.replace(/\r\n?/g, '\n'); // Windows checkouts have CRLF line endings
  for (const line of src.split('\n')) {
    const h = line.match(/^(#{1,2}) (.*)$/);
    if (h) { name = h[1] === '#' ? '#' : h[2].trim().toLowerCase(); sections[name] = h[1] === '#' ? [h[2].trim()] : []; }
    else if (name) sections[name].push(line);
  }
  const text = (n: string) => (sections[n] || []).join(' ').replace(/\s+/g, ' ').trim();
  const need = (n: string) => { if (!sections[n]) throw new Error(`${id}.md is missing "${n}"`); };
  need('#'); need('steps');

  // A step is a "1." line, plus any indented lines that continue it.
  const steps: string[] = [];
  for (const line of sections.steps) {
    if (/^\d+\.\s/.test(line)) steps.push(line.replace(/^\d+\.\s+/, '').trim());
    else if (steps.length && line.trim()) steps[steps.length - 1] += ' ' + line.trim();
  }

  // The purpose is the text between the title and the first "##" heading.
  const purpose = src.split(/^## /m)[0].replace(/^# .*$/m, '').replace(/\s+/g, ' ').trim();
  return { title: sections['#'][0], purpose, steps, why: text('why') };
}
