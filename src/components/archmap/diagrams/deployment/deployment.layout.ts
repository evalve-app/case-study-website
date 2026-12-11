import type { Layout } from '../../types';

// The drawing for this diagram. The title, steps and "why" text are in deployment.md next to this file.
// `st` on each box, arrow and zone lists the step numbers it belongs to ('13' = steps 1 and 3), so
// if you add, remove or reorder a step in deployment.md, update the `st` numbers here to match.
export default {
  id: 'deployment', tab: 'Deployment',
  box: [800, 460], minw: 600,
  z: [
    { x: 12, y: 12, w: 164, h: 446, t: "Admin's laptop", v: 's', st: '125' },
    { x: 252, y: 12, w: 536, h: 446, t: 'Your AWS account', v: 'a', st: '234' },
  ],
  n: [
    { x: 24, y: 64, w: 140, h: 60, t: 'Admin', s: 'signed in to AWS', st: '1', b: 1 },
    { x: 24, y: 196, w: 140, h: 84, t: 'Evalve CLI', L: ['runs Terraform', 'and AWS calls'], by: 'ev', st: '25', b: 2 },
    { x: 276, y: 56, w: 270, h: 160, t: 'EC2 instance', Y: ['Caddy: HTTPS routing', 'Kitaru server', 'Evalve backend', 'Dashboard files'], st: '3', b: 3 },
    { x: 612, y: 96, w: 156, h: 72, t: 'Systems Manager', s: 'installs releases', st: '3' },
    { x: 276, y: 250, w: 180, h: 76, t: 'Amazon RDS', L: ['Kitaru DB: traces', 'Evalve DB: Loop state'], st: '4', b: 4 },
    { x: 468, y: 250, w: 140, h: 76, t: 'Amazon S3', L: ['deployment state', 'restore data'], st: '4' },
    { x: 620, y: 250, w: 148, h: 76, t: 'Amazon ECR', L: ['agent images'], st: '4' },
    { x: 276, y: 346, w: 492, h: 50, t: 'Amazon ECS', s: 'manages Fargate, which runs the Loops', st: '4' },
    { k: 'band', x: 276, y: 410, w: 492, h: 34, t: 'IAM roles, security groups, Secrets Manager', st: '2' },
  ],
  e: [
    { d: 'M94,124V196', st: '1', l: [102, 164, 'evalve up', 's', true] },
    { d: 'M164,238H252', st: '2', l: [208, 230, 'provisions', 'm'] },
    { d: 'M612,132H546', st: '3', l: [579, 124, 'installs', 'm'] },
  ],
  badges: [[24, 280, 5]],
} satisfies Layout;
