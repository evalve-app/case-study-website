---
title: Glossary
description: The terms used throughout the Evalve case study.
prev: false
next:
  link: /case-study/
  label: Case Study
---

These are the terms used throughout the case study. Links in the case study point back here.

## Agent:
The AI product your team builds and wants to improve (StudyBot, in this case study). Not to be confused with the coding agent, the developer's AI coding tool that starts a Loop.

## Eval / Evaluation:
A grading system used to measure an AI Agent on a metric, like accuracy, safety, performance and etc.

## LLM-as-Judge:
An eval that asks an LLM for its verdict, used for qualities that can't be counted, like tone.

## Session:
A recording of the steps an agent took from getting an input to giving a final output (a collection of traces).

## Replay:
To play a session over again.

## Experiment:
A set of configurations, like model or a system prompt changes, that can be applied to the replay of sessions in a cohort.

## A Replay with an Experiment:
Answers the question: "What would have happened in this session, if I changed these configurations?"

## Cohort:
A named collection of sessions.

## Run:
The replay of ***all*** ***the*** sessions in a cohort.

## Reliability Score (`pass^k`):
A reliability score for one session across repeated Runs: the chance that *k* Runs picked at random from all of its Runs are passes. It punishes a flaky agent much harder than a plain pass rate does. For example, with 5 Runs and *k* = 3, a session that passes all 5 scores 1.0, 4 passes score 0.4, 3 passes score 0.1, and 2 or fewer score 0.

Evalve judges an Experiment by its mean pass^k: the average over every session in the cohort. The [Appendix](../case-study/appendix/#how-the-reliability-score-works) has a worked example.

## Loop:
A series of experiments with session replays where each is an attempt to improve your agent.

## Control:
The first Experiment of a Loop: the agent as it is today, replayed and scored. Every later Experiment is compared against it.

## Kitaru:
The replay-based eval engine Evalve is built on. It records agent sessions, replays them with changes and runs the evals on the results. Evalve deploys it as the server.

## MCP:
Model Context Protocol, a standard way for a coding agent to use outside tools. A coding agent starts and follows a Loop through the Evalve MCP.
