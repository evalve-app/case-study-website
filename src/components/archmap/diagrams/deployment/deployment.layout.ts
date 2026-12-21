import type { Layout } from '../../types';

// The drawing for this diagram. The badge numbers match the numbered list under it in case-study/architecture.mdx.
export default {
  id: 'deployment',
  box: [908, 504], minw: 680,
  z: [
    { x: 12, y: 12, w: 200, h: 132, t: "Sys admin’s laptop", v: 's', st: '' },
    { x: 12, y: 168, w: 200, h: 226, t: "Developer’s laptop", v: 's', st: '' },
    { x: 300, y: 12, w: 596, h: 480, t: 'The team’s AWS account', v: 'a', st: '' },
    { x: 320, y: 48, w: 330, h: 236, t: 'EC2 instance', v: 'e', st: '' },
    { x: 690, y: 48, w: 190, h: 236, t: 'Amazon RDS', v: 'r', st: '' },
    { x: 320, y: 316, w: 330, h: 98, t: 'ECS Fargate', v: 'f', st: '' },
  ],
  n: [
    { x: 28, y: 54, w: 168, h: 76, t: 'Evalve CLI', L: ['runs Terraform', 'and AWS calls'], by: 'ev', st: '' },
    { x: 28, y: 214, w: 168, h: 64, t: 'Coding agent', s: '+ Evalve MCP', by: 'ev', st: '' },
    { x: 28, y: 310, w: 168, h: 64, t: 'Browser', s: 'Evalve dashboard', by: 'ev', st: '' },
    { x: 336, y: 146, w: 112, h: 64, t: 'Caddy', s: 'HTTPS, routing', st: '' },
    { x: 486, y: 92, w: 150, h: 64, t: 'Kitaru server', s: 'sessions, Replays, evals', by: 'ki', st: '' },
    { x: 486, y: 200, w: 150, h: 64, t: 'Evalve backend', s: 'Loop state and rules', by: 'ev', st: '' },
    { k: 'cyl', x: 706, y: 86, w: 158, h: 76, t: 'Kitaru database', s: 'sessions, results', by: 'ki', st: '' },
    { k: 'cyl', x: 706, y: 194, w: 158, h: 76, t: 'Evalve database', s: 'Loop state', by: 'ev', st: '' },
    { x: 336, y: 350, w: 300, h: 50, t: 'One container per running Loop', s: 'replays sessions and runs the evals', by: 'ev', st: '' },
    { x: 706, y: 350, w: 158, h: 50, t: 'Amazon ECR', s: 'agent images', st: '' },
    { k: 'band', x: 320, y: 436, w: 560, h: 40, t: 'Network, IAM roles, secrets, S3 bucket for Terraform state', st: '' },
  ],
  e: [
    { d: 'M196,92H300', st: '', l: [256, 84, 'evalve up', 'm', true] },
    { d: 'M196,246H256V178H336', st: '' },
    { d: 'M196,342H256V178H336', st: '' },
    { d: 'M448,168H467V124H486', st: '' },
    { d: 'M448,188H467V232H486', st: '' },
    { d: 'M561,200V156', st: '' },
    { d: 'M636,124H706', st: '' },
    { d: 'M636,232H706', st: '' },
    { d: 'M561,264V350', st: '', l: [569, 301, 'starts and stops', 's'] },
    { d: 'M636,375H706', st: '', l: [671, 367, 'pulls', 'm'] },
  ],
  badges: [[28, 54, 1], [28, 214, 2], [28, 310, 2], [320, 64, 3], [690, 64, 4], [320, 316, 5]],
} satisfies Layout;
