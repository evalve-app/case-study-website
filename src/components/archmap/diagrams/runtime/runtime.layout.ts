import type { Layout } from '../../types';

// The drawing for this diagram. The badge numbers match the numbered list under it in case-study/architecture.mdx.
export default {
  id: 'runtime',
  box: [912, 550], minw: 660,
  z: [
    { x: 12, y: 12, w: 672, h: 526, t: 'The team’s AWS account', v: 'i', st: '' },
    { x: 28, y: 48, w: 402, h: 120, t: 'EC2 instance', v: 'e', st: '' },
    { x: 28, y: 212, w: 640, h: 310, t: 'Fargate container', v: 'f', st: '' },
    { x: 716, y: 212, w: 184, h: 310, t: 'Outside AWS', v: 's', st: '' },
  ],
  n: [
    { x: 44, y: 92, w: 170, h: 56, t: 'Evalve backend', s: 'starts the container', by: 'ev', st: '', b: 1 },
    { x: 244, y: 92, w: 170, h: 56, t: 'Kitaru server', s: 'hands out Replays', by: 'ki', st: '', b: 2 },
    { x: 464, y: 92, w: 188, h: 56, t: 'Amazon ECR', s: 'holds the agent image', st: '' },
    { x: 44, y: 382, w: 150, h: 56, t: 'Supervisor', s: 'starts the workers', by: 'ev', st: '' },
    { x: 384, y: 236, w: 268, h: 56, t: 'Agent image', s: 'the agent, its dependencies, the worker', st: '' },
    { k: 'grp', x: 230, y: 330, w: 422, h: 176, t: 'Worker, one for each Replay', by: 'ki', st: '' },
    { x: 250, y: 354, w: 180, h: 112, t: 'Replay', L: ['re-runs one saved session', 'through the agent', '(the AI product)'], by: 'ki', st: '', b: 3 },
    { x: 456, y: 354, w: 180, h: 112, t: 'Evaluators', L: ['score the result'], by: 'ki', st: '', b: 4 },
    { x: 732, y: 354, w: 152, h: 112, t: 'Model providers', L: ['called by the agent', 'and by evals that use', 'an LLM-as-judge'], st: '' },
  ],
  e: [
    { d: 'M180,148V382', st: '', l: [188, 194, 'starts and stops', 's'] },
    { d: 'M306,330V148', st: '', l: [314, 194, 'claim Replays, report results', 's'] },
    { d: 'M558,236V148', st: '', l: [566, 194, 'pulled from', 's'] },
    { d: 'M194,410H230', st: '' },
    { d: 'M518,330V292', st: '', l: [526, 316, 'runs the agent', 's'] },
    { d: 'M430,410H456', st: '' },
    { d: 'M652,410H732', st: '' },
  ],
} satisfies Layout;
