import type { Layout } from '../../types';

// The drawing for this diagram. The title, steps and "why" text are in loop.md next to this file.
// `st` on each box, arrow and zone lists the step numbers it belongs to ('13' = steps 1 and 3), so
// if you add, remove or reorder a step in loop.md, update the `st` numbers here to match.
// The "AWS infra" zone has no `st`: it frames everything running in AWS and never dims.
export default {
  id: 'loop', tab: 'Loop',
  box: [832, 712], minw: 640,
  z: [
    { x: 276, y: 12, w: 544, h: 688, t: 'AWS infra', v: 'i', st: '' },
    { x: 12, y: 48, w: 248, h: 636, t: 'Coding agent, on your laptop', v: 's', st: '12345' },
    { x: 292, y: 48, w: 248, h: 636, t: 'Evalve backend', v: 'e', st: '12345' },
    { x: 556, y: 48, w: 248, h: 636, t: 'Kitaru', v: 'r', st: '13' },
  ],
  n: [
    { x: 46, y: 100, w: 180, h: 56, t: 'Start Loop', s: 'Rigor, Target, limits', st: '1', b: 1 },
    { x: 318, y: 100, w: 196, h: 56, t: 'Preflight', s: 'checks image + setup', st: '1' },
    { x: 318, y: 192, w: 196, h: 56, t: 'Control Experiment', s: 'n Runs, the starting point', st: '1' },
    { x: 590, y: 192, w: 180, h: 248, t: 'Kitaru server', L: ['hands out Replays', 'Fargate workers', 'run them'], mid: true, by: 'ki', st: '13' },
    { x: 46, y: 284, w: 180, h: 56, t: 'Propose one change', s: 'prompt or model', st: '2', b: 2 },
    { x: 318, y: 384, w: 196, h: 56, t: 'Experiment', s: 'n Runs on the best so far', st: '3', b: 3 },
    { k: 'dia', x: 312, y: 464, w: 208, h: 108, t: 'Check rules', L: ['mean pass^k', 'vs the Target'], st: '4', b: 4 },
    { x: 596, y: 490, w: 174, h: 56, t: 'Confirmation', s: 'n more Runs', st: '4' },
    { x: 318, y: 608, w: 196, h: 56, t: 'Final report', s: 'outcome + best Experiment', st: '5', b: 5 },
    { x: 46, y: 608, w: 180, h: 56, t: 'Draft PR', s: 'git + gh, optional', dash: true, st: '5' },
  ],
  e: [
    { d: 'M226,128H318', st: '1', l: [272, 120, 'via MCP', 'm'] },
    { d: 'M416,156V192', st: '1' },
    { d: 'M514,220H590', st: '1', two: true, l: [552, 212, 'runs', 'm'] },
    { d: 'M318,220H136V284', st: '12', l: [200, 212, 'what failed', 'm'] },
    { d: 'M226,312H416V384', st: '2', l: [356, 304, 'one change', 'm'] },
    { d: 'M514,412H590', st: '3', two: true, l: [552, 404, 'runs', 'm'] },
    { d: 'M416,440V464', st: '34' },
    { d: 'M312,518H136V340', st: '4', l: [216, 510, 'next change', 'm'] },
    { d: 'M520,518H596', st: '4', l: [558, 510, 'Target hit', 'm'] },
    { d: 'M416,572V608', st: '5', l: [424, 595, 'budget or limit', 's'] },
    { d: 'M680,546V636H514', st: '5', l: [688, 596, 'passes', 's'] },
    { d: 'M318,636H226', st: '5', dash: true, l: [272, 628, 'if asked', 'm'] },
  ],
} satisfies Layout;
