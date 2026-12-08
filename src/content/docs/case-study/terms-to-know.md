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

### Loop:
A series of experiments with session replays where each is an attempt to improve your agent.