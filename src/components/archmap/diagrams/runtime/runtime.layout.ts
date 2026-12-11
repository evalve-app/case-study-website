import type { Layout } from '../../types';

// The drawing for this diagram. The title, steps and "why" text are in runtime.md next to this file.
// `st` on each box, arrow and zone lists the step numbers it belongs to ('13' = steps 1 and 3), so
// if you add, remove or reorder a step in runtime.md, update the `st` numbers here to match.
// The "AWS infra" zone has no `st`: it frames everything running in AWS and never dims.
export default {
  id: 'runtime', tab: 'Runtime',
  box: [892, 550], minw: 650,
  z: [
    { x: 12, y: 12, w: 672, h: 526, t: 'AWS infra', v: 'i', st: '' },
    { x: 28, y: 48, w: 640, h: 120, t: 'The rest of the system', v: 'a', st: '14' },
    { x: 28, y: 212, w: 640, h: 310, t: 'Fargate', v: 'f', st: '12345' },
    { x: 716, y: 212, w: 164, h: 310, t: 'Outside AWS', v: 's', st: '23' },
  ],
  n: [
    { x: 44, y: 84, w: 190, h: 60, t: 'Evalve backend', s: 'starts a loop', by: 'ev', st: '1', b: 1 },
    { x: 264, y: 84, w: 170, h: 60, t: 'Amazon ECR', s: 'holds the agent image', st: '1' },
    { x: 464, y: 84, w: 190, h: 60, t: 'Kitaru server', s: 'hands out Replays', by: 'ki', st: '4', b: 4 },
    { x: 44, y: 360, w: 150, h: 56, t: 'Supervisor', s: 'starts the workers', mute: true, st: '24' },
    { x: 230, y: 242, w: 340, h: 56, t: 'Agent image', s: 'pulled from ECR, one per container', st: '12' },
    { k: 'grp', x: 230, y: 326, w: 380, h: 180, t: 'Worker, one for each Replay', by: 'ki', st: '234' },
    { x: 246, y: 352, w: 168, h: 110, t: 'Replay', L: ['re-runs one saved session', 'through your agent', '(your AI product)'], by: 'ki', st: '2', b: 2 },
    { x: 434, y: 352, w: 160, h: 110, t: 'Evaluators', L: ['score/grade the results'], by: 'ki', st: '3', b: 3 },
    { x: 728, y: 352, w: 140, h: 110, t: 'Model providers', L: ['called by the agent', 'and by any LLM-as-Judge'], st: '23' },
  ],
  e: [
    { d: 'M180,144V360', st: '1', l: [188, 206, 'starts / stops', 's'] },
    { d: 'M300,144V242', st: '1', l: [308, 222, 'image pulled', 's'] },
    { d: 'M194,388H230', st: '24' },
    { d: 'M420,326V298', st: '23', l: [428, 316, 'runs replays with agent', 's'] },
    { d: 'M414,407H434', st: '3' },
    { d: 'M610,407H728', st: '23', two: true },
    { d: 'M590,326V144', st: '4', l: [582, 190, 'claim Replays, report results', 'e'] },
  ],
} satisfies Layout;
