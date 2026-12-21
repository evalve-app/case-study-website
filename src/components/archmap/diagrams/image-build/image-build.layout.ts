import type { Layout } from '../../types';

// The drawing for this diagram. The badge numbers match the numbered list under it in case-study/architecture.mdx.
export default {
  id: 'image-build',
  box: [860, 550], minw: 640,
  z: [
    { x: 317, y: 12, w: 531, h: 526, t: 'The team’s AWS account', v: 'a', st: '' },
    { x: 12, y: 12, w: 206, h: 526, t: "Developer’s laptop", v: 's', st: '' },
    { x: 337, y: 90, w: 491, h: 232, t: 'EC2 instance', v: 'e', st: '' },
  ],
  n: [
    { x: 30, y: 56, w: 170, h: 52, t: 'Agent repository', s: 'Dockerfile + uv.lock', st: '', b: 1 },
    { x: 30, y: 150, w: 170, h: 150, t: 'Evalve MCP', L: ['takes the latest commit', 'builds the Dockerfile', 'adds the Supervisor', 'pushes the image', 'registers the version'], by: 'ev', st: '', b: 2 },
    { x: 30, y: 346, w: 170, h: 176, t: 'Agent image', s: 'linux/amd64', Y: ['Kitaru worker base', 'Agent code', 'Dependencies', 'Evalve Supervisor'], st: '' },
    { x: 355, y: 150, w: 455, h: 56, t: 'Evalve backend', s: 'issues a temporary push credential', by: 'ev', st: '' },
    { x: 355, y: 246, w: 455, h: 56, t: 'Kitaru server', s: 'records the agent version: image digest + Git commit', by: 'ki', st: '', b: 4 },
    { x: 355, y: 406, w: 455, h: 56, t: 'Amazon ECR', s: 'stores the agent image', st: '', b: 3 },
  ],
  e: [
    { d: 'M115,108V150', st: '' },
    { d: 'M115,300V346', st: '', l: [123, 328, 'builds', 's'] },
    { d: 'M200,178H355', st: '', l: [267, 170, 'asks to push', 'm'] },
    { d: 'M200,274H355', st: '', l: [267, 266, 'registers', 'm'] },
    { d: 'M200,434H355', st: '', l: [267, 426, 'pushes', 'm'] },
  ],
} satisfies Layout;
