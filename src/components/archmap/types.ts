export type Zone = { x: number; y: number; w: number; h: number; t: string; v?: 's' | 'a' | 'e' | 'r' | 'f' | 'i'; st: string; bottom?: boolean };
export type Node = {
  x: number; y: number; w: number; h: number; t: string; s?: string; L?: string[]; Y?: string[];
  k?: 'cyl' | 'dia' | 'grp' | 'band'; by?: 'ev' | 'ki'; st: string; b?: number; dash?: boolean; mute?: boolean; mid?: boolean;
};
export type Edge = { d: string; st: string; l?: [number, number, string, 's' | 'm' | 'e', boolean?]; two?: boolean; dash?: boolean };
export type View = {
  id: string; title: string; purpose: string;
  box: [number, number]; minw: number;
  z: Zone[]; n: Node[]; e: Edge[]; badges?: [number, number, number][];
  steps: string[]; why: string;
};

// What a `<name>.layout.ts` file holds: the drawing, without the words.
export type Layout = Pick<View, 'id' | 'box' | 'minw' | 'z' | 'n' | 'e' | 'badges'>;
