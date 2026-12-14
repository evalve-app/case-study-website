// Numbers for the "Proving it Works" charts. Scores are mean pass^k reliability scores, in percent.

// Each coding agent ran the same Loop. `scores[0]` is the control, then one score per Experiment.
// null means that Experiment could not be scored.
export const agents = [
  { name: 'Opus 5.5', scores: [37.8, 87.8, 94.4, 94.4, 96.7, 100.0], best: 5 },
  { name: 'Astra 6.2', scores: [30.0, 90.0, 86.7, 93.3, null], best: 3 },
  { name: 'Sol 6.2', scores: [45.6, 92.2, 87.8, 91.1, null], best: 1 },
  { name: 'Luna 5.6', scores: [44.4, 44.4, 87.8, 85.6, 90.0], best: 4 },
] as { name: string; scores: (number | null)[]; best: number }[];

// The six Runs of the winning Experiment on the Loop sessions: how many sessions passed in each.
// Runs 1 to 3 qualify, Runs 4 to 6 confirm.
export const winnerRuns = { sessions: 30, passed: [30, 30, 30, 30, 30, 30] };

// How many of the 30 new sessions passed 0, 1, 2 and 3 of their three tries.
export const passCounts = {
  control: [5, 10, 4, 11],
  experiment5: [0, 1, 1, 28],
};

// Judge check: 120 answers (60 questions, 2 answers each); the judge disagreed with the team on one answer, to Q48.
export const judge = { questions: 60, answers: 120, agreed: 119, missed: 48 };
