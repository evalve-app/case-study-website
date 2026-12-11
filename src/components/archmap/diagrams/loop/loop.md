# The coding agent drives the Loop and the backend enforces the rules

How the coding agent and the backend work together to improve an agent.

## Steps

1. The developer picks a cohort of saved sessions, an agent version and a Rigor, which sets how many Runs each Experiment gets. The Target is the Control score plus 75% of its shortfall from 1.0. Evalve checks the setup, then measures the Control: the agent as it is today. If the Control already meets the Target, the Loop ends.
2. The coding agent studies what failed and proposes one change: a new system prompt, or another model.
3. The backend applies the change on top of the best Experiment so far, without rebuilding the image. The Control is only the first starting point: as soon as an Experiment does better, it becomes the one to beat. The Experiment gets its Runs, which Kitaru hands out and the Fargate workers carry out.
4. The backend compares the Experiment's mean pass^k with the Target. An Experiment that reaches it gets a round of confirmation Runs, and passes only if those Runs alone also reach the Target. Otherwise the Loop goes back for the next change.
5. The Loop ends when an Experiment passes, or the budget or the Experiment limit runs out. The developer gets a report with the outcome and the best Experiment, and the coding agent can open a draft PR if they asked for one.

## Why

The coding agent drives the Loop and each of its calls moves the Loop at most one step. The backend owns the rules and the Loop state, so a Loop with no connected coding agent waits.
