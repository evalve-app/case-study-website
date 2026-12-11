import type { Layout } from '../../types';

// The drawing for this diagram. The title, steps and "why" text are in image-build.md next to this file.
// `st` on each box, arrow and zone lists the step numbers it belongs to ('13' = steps 1 and 3), so
// if you add, remove or reorder a step in image-build.md, update the `st` numbers here to match.
// The "AWS infra" zone has no `st`: it frames everything running in AWS and never dims.
export default {
  id: 'image-build', tab: 'Image build',
  box: [860, 652], minw: 640,
  z: [
    { x: 317, y: 12, w: 531, h: 628, t: 'AWS infra', v: 'i', st: '' },
    { x: 12, y: 48, w: 206, h: 576, t: "Developer's laptop", v: 's', st: '12345' },
    { x: 337, y: 48, w: 206, h: 576, t: 'Evalve server (EC2)', v: 'e', st: '345' },
    { x: 622, y: 48, w: 206, h: 576, t: 'Other AWS services', v: 'a', st: '3' },
  ],
  n: [
    { x: 30, y: 92, w: 170, h: 52, t: 'Agent repository', s: 'Dockerfile + uv.lock', st: '15', b: 1 },
    { x: 30, y: 186, w: 170, h: 200, t: 'Evalve MCP', s: 'runs the build code', L: ['archives the commit', 'builds your Dockerfile', 'adds the Supervisor', 'pushes and registers'], by: 'ev', st: '2345', b: 2 },
    { x: 30, y: 432, w: 170, h: 176, t: 'Agent image', s: 'linux/amd64', Y: ['Kitaru worker base', 'Agent code', 'Dependencies', 'Evalve Supervisor'], st: '25' },
    { x: 355, y: 186, w: 170, h: 52, t: 'Evalve backend', s: 'issues push credential', by: 'ev', st: '3', b: 3 },
    { x: 355, y: 316, w: 170, h: 112, t: 'Kitaru server', s: 'agent versions', L: ['image digest', 'Git commit', 'contract version'], by: 'ki', st: '45', b: 4 },
    { x: 640, y: 494, w: 170, h: 52, t: 'Amazon ECR', s: 'stores the image', st: '35' },
  ],
  e: [
    { d: 'M115,144V186', st: '1' },
    { d: 'M115,386V432', st: '2', l: [123, 414, 'Docker or Podman', 's'] },
    { d: 'M355,212H200', st: '3', l: [267, 204, 'push credential', 'm'] },
    { d: 'M200,520H640', st: '3', l: [420, 512, 'pushes the image directly', 'm'] },
    { d: 'M200,356H355', st: '45', l: [267, 348, 'registers digest', 'm'] },
  ],
  badges: [[200, 92, 5]],
} satisfies Layout;
