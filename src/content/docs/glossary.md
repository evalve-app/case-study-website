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
The AI product a team builds and wants to improve (StudyBot, in this case study). Not to be confused with the coding agent, the developer's AI coding tool that starts a Loop.

## Eval / Evaluation:
A test that checks whether an agent's response meets the criteria its developers set. An eval can be a rule in code, an LLM-as-judge or a person.

## LLM-as-judge:
An eval that asks another LLM to grade an answer against the criteria it is given. In the case study, the judge grades whether StudyBot's answers are correct.

## Session:
A recording of the steps an agent took from getting an input to giving a final output (a collection of traces).

## Replay:
To play a Session over again.

## Experiment:
A test of one change, like a new model or system prompt, on the sessions in a cohort.

## A Replay with an Experiment:
Answers the question: "What would have happened in this session, if I changed these configurations?"

## Cohort:
A named collection of sessions that exhibit similar behaviors.

## Run:
The Replay of ***all*** ***the*** sessions in a cohort.

## Reliability Score (pass<sup>k</sup>):
A reliability score for one session across repeated Runs: the chance that *k* Runs picked at random from all of its Runs are passes. It punishes a flaky agent much harder than a plain pass rate does. For example, with 3 Runs and *k* = 2 (pass<sup>2</sup>), a session that passes all 3 scores 100%, 2 passes score 33%, and 1 or none score 0%.

Evalve judges an Experiment by its mean pass<sup>k</sup>: the average over every session in the cohort. The [Appendix](../case-study/appendix/#how-the-reliability-score-works) has a worked example.

## Loop:
A series of experiments with session Replays where each is an attempt to improve the agent.

## Control:
The first Experiment of a Loop: the agent as it is today, replayed and scored. Every later Experiment is compared against it.

## Rigor:
Low, Medium or High. How much evidence developers want before they trust a change. It sets the target, the number of Runs and *k*.

## Target:
The Reliability Score an Experiment has to reach: the Control's score plus part of its gap to 100%. The Rigor sets how big that part is.

## Confirmation:
A second set of Runs for an Experiment that reached the target. It passes only if those Runs alone reach the target too.

## Winner:
An Experiment that reached the target and confirmed it. The best Experiment of a Loop that hit a limit is not a winner.

## Kitaru:
The replay-based eval engine Evalve is built on. It records agent sessions, replays them with changes and runs the evals on the results. Evalve deploys it as the server.

## MCP:
Model Context Protocol, a standard way for a coding agent to use outside tools. A coding agent starts and follows a Loop through the Evalve MCP.
