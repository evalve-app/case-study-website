---
title: Use Case & Trade Offs
description: When Evalve's benefits outweigh its costs, and what each benefit costs.
---

A **use case** is a circumstance where the benefits of Evalve outweigh its cost. 

A **trade off** is the cost that comes attached to a given benefit. 

This page covers both, so you can decide if your team is a fit for Evalve.

## How it works in practice

A Teammate picks an agent, a collection of real sessions, and the evals that define what "good" agent behavior looks like. Their coding agent starts a Loop through the Evalve MCP. Evalve first measures the agent as it is today, known as the Control. Each new Experiment then makes one change and is scored by its mean `pass^k` over repeated Runs. The Loop stops when an Experiment reaches the passing criteria or when it hits a limit on number of Experiments, cost or time. 

The Teammate follows progress on the Evalve dashboard and ends up with a clear result: a Winner and an optional draft PR, or a Best Experiment and a record of what was tried.

---

## Use cases

Having an agent, evals and recorded sessions is the entry fee, not a use case. 

A use case is more specific: a situation where a Loop is likely to find a win, and that win is worth more than the compute and resources spent finding it.

Experiments change configuration, such as a system prompt or a model, so each use case below is a problem that a configuration change can plausibly fix.

### A failure pattern repeated across many sessions

The evals show the same kind of failure again and again: the agent ignores a formatting rule, skips a tool, or over-explains. A pattern across a Cohort is what one prompt change can fix, and it is the kind of problem the Loop is good at trying candidate fixes for.

The benefit is that the fix is found and checked against every affected session. The cost is the compute for each attempt. Failures that are scattered one-offs with no shared cause are a poor fit.

### Moving to a different model

A team wants to switch to a cheaper, faster or newer model and needs to know whether the agent still passes. A replay with an Experiment answers that on real sessions before anything ships. If the new model fails some of them, a Loop can then try prompt changes to win those back.

The benefit is a model change backed by evidence. The cost is a Loop's worth of replays.

### A cycle too slow to run by hand

Each manual round of replaying, evaluating and guessing takes engineer time, and agents answer differently each time, so every Experiment has to be repeated before it can be trusted. The more rounds a problem would take, the more Evalve saves.

A one-time tweak that takes a single round is cheaper to do by hand.

### A pass rate to hit by a deadline

A team has a target, such as a pass rate needed before a launch. A Loop works toward a target success criteria and stops at limits on Experiments, cost or time, so the search is bounded.

The benefit is a budgeted attempt at the target. The cost is that the Loop may stop at its limit with only a Best Experiment, not a Winner.

---

## Trade offs

Each row is a benefit Evalve gives you and the cost that comes with it.

| Benefit | Cost |
| --- | --- |
| **More attempts with no engineer running them.** The Loop runs Experiments on its own. | **Compute spend.** Every Experiment replays every session in the Cohort, more than once. Loops have limits on Experiments, cost and time so spend cannot run away. |
| **Results you can trust.** Each Experiment is scored by mean pass^k over repeated Runs, and a confirmation round has to agree before a Winner is declared. | **Slower and costlier attempts.** Agents give different answers to the same question, so every Experiment is repeated, and it takes longer to finish each one. |
| **Clear cause and effect.** Each Experiment makes one change, so a result points to that change. | **No combined fixes in one step.** A problem that only goes away when two things change together takes more than one Experiment to find, if it is found at all. |
| **Moves a whole Cohort in the right direction.** Evalve steers the herd, not the individual session. | **No debugging of single sessions.** Evalve is not for root-cause analysis or inspecting one conversation. |
| **Automation after your team's taste is in the evals.** Once the evals are good, the loop can run without a human at every step. | **The evals have to be good first.** Evalve optimizes toward whatever the evals reward, so weak evals produce a Winner that is only good at passing them. |
| **Self-hosted on your AWS account.** The Kitaru server, database and secrets stay in your account, and `evalve up` provisions it with Terraform. | **You run the infrastructure.** It needs an AWS account and an Operator, and the Operator owns the deployment. |
| **A simple pilot deployment.** One shared server is quick to stand up. | **Not built for production scale or compliance.** The current setup is a single server and a single-AZ database for a small team. |

---

## Is this you?

If your agent's failures follow a pattern a configuration change could fix, you are weighing a model change, or the manual cycle is eating your team's time, you are in a use case. If the fix would need more than a configuration change, or the problem takes a single round to solve by hand, the costs below probably outweigh the benefit.
