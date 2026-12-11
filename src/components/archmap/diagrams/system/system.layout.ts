import type { Layout } from '../../types';

// The drawing for this diagram. The title, steps and "why" text are in system.md next to this file.
// `st` on each box, arrow and zone lists the step numbers it belongs to ('13' = steps 1 and 3), so
// if you add, remove or reorder a step in system.md, update the `st` numbers here to match.
// The "AWS infra" zone has no `st`: it frames everything running in AWS and never dims.
export default {
  id: 'system', tab: 'System',
  box: [850, 592], minw: 640,
  z: [
    { x: 258, y: 12, w: 580, h: 568, t: 'AWS infra', v: 'i', st: '' },
    { x: 12, y: 44, w: 230, h: 372, t: 'Where people are working from', v: 's', st: '1' },
    { x: 274, y: 44, w: 308, h: 372, t: 'Evalve server (EC2)', v: 'e', st: '2' },
    { x: 618, y: 44, w: 200, h: 372, t: 'Data stores', v: 'r', st: '3' },
    { x: 274, y: 436, w: 544, h: 132, t: 'ECS Fargate', v: 'f', st: '4' },
  ],
  n: [
    { x: 28, y: 92, w: 168, h: 64, t: 'Dashboard', s: 'in a browser', by: 'ev', st: '1', b: 1 },
    { x: 28, y: 202, w: 168, h: 64, t: 'Coding agent', s: '+ Evalve MCP', by: 'ev', st: '1' },
    { x: 302, y: 84, w: 240, h: 52, t: 'Caddy', s: 'HTTPS, routes /api, /evalve', st: '2' },
    { x: 302, y: 182, w: 240, h: 64, t: 'Kitaru server', s: 'cohorts, replays, evals', by: 'ki', st: '2', b: 2 },
    { x: 302, y: 294, w: 240, h: 64, t: 'Evalve backend', s: 'Loop state and rules', by: 'ev', st: '2' },
    { x: 634, y: 84, w: 168, h: 56, t: 'Agent images', s: 'Amazon ECR', st: '3' },
    { k: 'cyl', x: 634, y: 176, w: 168, h: 76, t: 'Kitaru database', s: 'traces, results', by: 'ki', st: '3', b: 3 },
    { k: 'cyl', x: 634, y: 288, w: 168, h: 76, t: 'Evalve database', s: 'Loop state', by: 'ev', st: '3' },
    { x: 286, y: 476, w: 512, h: 76, t: 'Fargate container', s: 'replays saved sessions with the agent image, then scores the results', by: 'ev', st: '4', b: 4 },
  ],
  e: [
    { d: 'M196,124H302', st: '12' },
    { d: 'M196,234H266V100H302', st: '12' },
    { d: 'M422,136V182', st: '2', l: [430, 164, '/api', 's'] },
    { d: 'M542,110H564V326H542', st: '2' },
    { d: 'M422,294V246', st: '2' },
    { d: 'M542,214H634', st: '23' },
    { d: 'M542,326H634', st: '23' },
    { d: 'M422,358V476', st: '24', l: [430, 432, 'starts and stops', 's'] },
    { d: 'M292,476V214H302', st: '24' },
  ],
} satisfies Layout;
