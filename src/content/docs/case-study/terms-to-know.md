---
title: Intro
description: Common terms used throughout the project.
---

This section goes over some of the common terms you'll find throughout these docs. 

If you're ever lost, refer to this list!

### Eval / Evaluation:
A grading system used to measure an AI Agent on a metric, like accuracy, safety, performance and etc.

### Session:
A recording of the steps an agent took from getting an input to giving a final output (a collection of traces).

### Replay:
To play a session over again.

### Experiment:
A set of configurations, like model or a system prompt changes, that can be applied to the replay of sessions in a cohort.

### A Replay with an Experiment:
Answers the question: "What would have happened in this session, if I changed these configurations?"

### Cohort:
A named collection of sessions.

### Run:
The replay of ***all*** ***the*** sessions in a cohort.

### pass^k:
A reliability score for one session across repeated Runs: the chance that *k* Runs picked at random from all of its Runs are passes. It punishes a flaky agent much harder than a plain pass rate does. For example, with 5 Runs and *k* = 3, a session that passes all 5 scores 1.0, 4 passes score 0.4, 3 passes score 0.1, and 2 or fewer score 0.

Evalve judges an Experiment by its mean pass^k: the average over every session in the cohort.

### Loop:
A series of experiments with session replays where each is an attempt to improve your agent.