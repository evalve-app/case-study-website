---
title: Philosophy
description: The guiding opinions and principles of the project.
---

These are the guiding opinions and principles of this project:

## 1. Human-in-the-loop is necessary for creating good evals
Evalve is not a replacement for well-crafted evals.

Evalve steers the agent toward whatever your evals say is *"good"*, so it can only be as good as the target you give it. Weak evals just mean getting to *"wrong"* faster. Deciding what good looks like still requires that human with taste.

## 2. Once good evals are in place, iterating fast is optimal
This is where we diverge from general human-in-the-loop philosophy, believing that once your team has injected its taste into the evaluation process, experimenting with new changes and evaluating them can and should be automated.

## 3. Steering agent behavior > debugging individual agent responses
Evalve is not a debugging tool, and it's not hunting for the exact cause of a failure. It's designed for steering the herd in a direction. Its hypotheses are educated guesses, tried one at a time and judged by your evals. Your evals tell you what is good, and you navigate an entire collection of agent sessions toward that good.

## 4. Trust repeated results, not a single result
Agents give different answers to the same question, so one good result proves little. Evalve repeats each Experiment several times and scores the average, and a change only counts as a win if it holds up.

---

With all this in mind, let's dive into the use cases and trade offs that'll help to decide if Evalve is for you and your team.
