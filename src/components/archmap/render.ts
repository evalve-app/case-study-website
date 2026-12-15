import type { Layout, Node, Zone } from './types';

export const esc = (s: string) => {
  const t = s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
  return t.includes('^k') ? t.replace('^k', '<tspan dy="-5" font-size="10">k</tspan><tspan dy="5">') + '</tspan>' : t;
};
// Inline code in a step is written with backticks, and pass^k gets a superscript.
export const md = (s: string) => s.replace(/`([^`]+)`/g, '<code>$1</code>').replace(/pass\^k/g, 'pass<sup>k</sup>');
export const plain = (s: string) => s.replace(/<[^>]+>|`/g, '');
const T = (x: number, y: number, s: string, c: string, a = 'middle') => `<text class="${c}" x="${x}" y="${y}" text-anchor="${a}">${esc(s)}</text>`;
const AN = { s: 'start', m: 'middle', e: 'end' } as const;

function node(n: Node) {
  const { x, y, w, h } = n;
  const cx = x + w / 2, cy = y + h / 2, k = n.k || '';
  let shape: string, text = '';
  if (k === 'cyl') {
    const e = 9;
    shape = `<path d="M${x},${y + e}V${y + h - e}A${w / 2},${e} 0 0 0 ${x + w},${y + h - e}V${y + e}Z"/><ellipse cx="${cx}" cy="${y + e}" rx="${w / 2}" ry="${e}"/>`;
  } else if (k === 'dia') {
    shape = `<polygon points="${cx},${y} ${x + w},${cy} ${cx},${y + h} ${x},${cy}"/>`;
  } else {
    shape = `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${k === 'grp' ? 14 : 10}"/>`;
  }
  if (k === 'grp') text = T(x + 16, y + h - 16, n.t, 'ns', 'start');
  else if (n.L && (n.mid || k === 'dia')) {
    const ty = cy - n.L.length * 9 + 2;
    text = T(cx, ty, n.t, 'nt') + n.L.map((l, i) => T(cx, ty + 20 + i * 18, l, 'ns')).join('');
  } else if (n.L || n.Y) {
    text = T(cx, y + 24, n.t, 'nt') + (n.s ? T(cx, y + 42, n.s, 'ns') : '');
    if (n.L) {
      const b = y + (n.s ? 60 : 46);
      text += n.L.map((l, i) => T(cx, b + i * 18, l, 'ns')).join('');
    }
    if (n.Y) {
      const b = y + (n.s ? 54 : 40);
      text += n.Y.map((l, i) => `<rect class="ly" x="${x + 12}" y="${b + i * 28}" width="${w - 24}" height="24" rx="6"/>` + T(cx, b + i * 28 + 16.5, l, 'lt')).join('');
    }
  } else if (n.s) {
    const yy = k === 'cyl' ? cy + 5 : cy;
    text = T(cx, yy - 4, n.t, 'nt') + T(cx, yy + 15, n.s, 'ns');
  } else text = T(cx, cy + 5, n.t, 'nt');
  const cls = ['nd', k, n.by ? `by-${n.by}` : '', n.dash ? 'dsh' : '', n.mute ? 'mute' : ''].filter(Boolean).join(' ');
  return `<g class="${cls}" data-st="${n.st}">${shape}${text}</g>`;
}

export function render(v: Layout) {
  const halo = (x: number, y: number) => {
    let best: Zone | null = null, area = Infinity;
    for (const z of v.z) if (x > z.x && x < z.x + z.w && y > z.y - 14 && y < z.y + z.h && z.w * z.h < area) { area = z.w * z.h; best = z; }
    return `v-${best ? best.v || 's' : 'none'}`;
  };
  let o = `<defs><marker id="ah-${v.id}" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="10" markerHeight="10" markerUnits="userSpaceOnUse" orient="auto-start-reverse"><path d="M0,1L10,5L0,9z" class="ah"/></marker></defs>`;
  o += v.z.map((z) => `<g class="zn"${z.st ? ` data-st="${z.st}"` : ''}><rect class="zr v-${z.v || 's'}" x="${z.x}" y="${z.y}" width="${z.w}" height="${z.h}" rx="16"/>` +
    T(z.x + 16, z.bottom ? z.y + z.h - 14 : z.y + 24, z.t, `zl v-${z.v || 's'}`, 'start') + '</g>').join('');
  o += v.e.map((e) => `<path class="eg${e.dash ? ' dsh' : ''}" data-st="${e.st}" d="${e.d}" marker-end="url(#ah-${v.id})"${e.two ? ` marker-start="url(#ah-${v.id})"` : ''}/>`).join('');
  o += v.n.map(node).join('');
  o += v.e.filter((e) => e.l).map((e) => {
    const [x, y, s, a, mono] = e.l!;
    return `<text class="el ${halo(x, y)}${mono ? ' mono' : ''}" data-st="${e.st}" x="${x}" y="${y}" text-anchor="${AN[a]}">${esc(s)}</text>`;
  }).join('');
  const dots = v.n.filter((n) => n.b).map((n): [number, number, number] => (n.k === 'dia' ? [n.x + n.w * 0.125, n.y + n.h * 0.375, n.b!] : [n.x, n.y, n.b!])).concat(v.badges || []);
  o += dots.map((b) => `<g class="bg" data-b="${b[2]}"><circle cx="${b[0]}" cy="${b[1]}" r="11"/><text x="${b[0]}" y="${b[1] + 4.5}" text-anchor="middle">${b[2]}</text></g>`).join('');
  return o;
}
