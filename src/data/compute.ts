// Numbers for the Dynamic Compute chart, from the task sizing benchmark.

// The sizing tiers Evalve picks when a Loop starts.
export const tiers = [
  { sessions: '1 session', cpu: '1 vCPU', memory: '4 GiB', replays: '1 Replay at a time' },
  { sessions: '2–12 sessions', cpu: '2 vCPUs', memory: '8 GiB', replays: 'Up to 10 Replays at a time' },
  { sessions: '13+ sessions', cpu: '4 vCPUs', memory: '8 GiB', replays: 'Up to 10 Replays at a time' },
];

// StudyBot's matched full-Loop comparisons against the original 1 vCPU, 4 GiB default.
// Times are median end-to-end seconds; each row is three matched comparisons.
// cost is the change in AWS cost per Loop (Fargate and public IPv4), not model spend.
export const speedups = [
  { sessions: 13, cpu: '1 → 2 vCPUs', before: 357, after: 235, saved: 34.2, cost: '+0.065¢' },
  { sessions: 20, cpu: '1 → 2 vCPUs', before: 728, after: 340, saved: 53.3, cost: '−0.252¢' },
  { sessions: 21, cpu: '1 → 4 vCPUs', before: 825, after: 228, saved: 72.4, cost: '−0.098¢' },
];
