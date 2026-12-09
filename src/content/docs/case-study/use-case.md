---
title: Use Case & Trade Offs
description: When Evalve's benefits outweigh its costs, and what each benefit costs.
---

A **use case** is a circumstance where the benefits of Evalve outweigh its cost.

A **trade off** is the cost that comes attached to a given benefit.

This page covers both, so you can decide if your team is a fit for Evalve.

## How it works in practice

A teammate picks an agent, a collection of real [sessions](../terms-to-know/#session), and the [evals](../terms-to-know/#eval--evaluation) that define what *"good"* agent behavior looks like.

Their coding agent starts a [Loop](../terms-to-know/#loop) through the Evalve MCP. First, Evalve measures the agent as it is today, known as the control.

Each new [Experiment](../terms-to-know/#experiment) makes one change and is scored by its mean [`pass^k`](../terms-to-know/#passk) over repeated [Runs](../terms-to-know/#run). The Loop stops when an Experiment reaches the passing criteria or when it hits a limit on number of Experiments, cost or time.

The teammate follows along and watches the progression via the Evalve dashboard and eventually ends up with a clear result:
a winner and an optional draft PR *(or a best Experiment and a record of what was tried)*.

---

## Use cases

Having an agent, evals and recorded sessions is the price of admission, not a use case.

A use case is more specific: a scenario where a Loop is likely to find a winning change, and that win is worth more than the resources spent finding it.

**Here are some of those use cases:**

### A problematic behavior repeated across many sessions

The evals show the same kind of failure again and again: the agent ignores a formatting rule, hallucinates certain facts, skips a tool, or over-explains. A pattern across a [Cohort](../terms-to-know/#cohort) is what one prompt change can fix, and this is the kind of problem the Loop is good at testing fixes for.

The benefit is that the fix is found and checked against every affected session. The cost is the compute for each attempt.

One-off failures with no shared cause are a poor fit here.

### Moving to a different model

A team wants to switch to a cheaper, faster or newer model and needs to know whether the agent still passes. [A replay with an Experiment](../terms-to-know/#a-replay-with-an-experiment) answers that on real sessions before anything ships. If the new model fails some of them, a Loop can then try system prompt changes to win those back.

The benefit is a model change backed by evidence. The cost is a Loop's worth of replays.

### A cycle too slow to run by hand

Each manual round of replaying, evaluating and guessing takes engineer time, not to mention that agents answer differently each time, so every Experiment has to be repeated before it can be trusted, adding even more to the time investment.

More rounds = more time saved with Evalve.

A one-time tweak that takes a single round is cheaper to do by hand. Evalve is not a fit for these one-time changes.

---

## Trade offs

Each row is a benefit Evalve gives you and the cost that comes with it.

| Benefit | Cost |
| --- | --- |
| **More attempts with no engineer running them.** The Loop runs Experiments on its own. | **Compute spend.** Every Experiment replays every session in the Cohort, more than once. Loops have limits on Experiments, cost and time so spend cannot run away. |
| **Results you can trust.** Each Experiment is scored by mean `pass^k` over repeated Runs, and a confirmation round has to agree before a winner is declared. | **Slower and costlier attempts.** Agents give different answers to the same question, so every Experiment is repeated, and it takes longer to finish each one. |
| **Moves a whole Cohort in the right direction.** Evalve steers the herd, not the individual session. | **No debugging of single sessions.** Evalve is not for root-cause analysis or inspecting a single agent session. |
| **Automation after your team's taste is in the evals.** Once the evals are good, the Loop can run without a human at every step. | **The evals have to be good first.** Evalve optimizes toward whatever the evals reward, so weak evals produce a winner that is only good at passing them. |
| **Self-hosted on your AWS account.** The Kitaru server, database and secrets stay in your account, and `evalve up` provisions it with Terraform. | **You run the infrastructure.** It needs an AWS account and an operator, and the operator owns the deployment. |
| **Modest deployment.** One shared server is quick to stand up. | **Not built for production scale or compliance.** The current setup is a single server and a single-AZ database for a small team. |

---

## Is this you?

If your agent's behavior follows a pattern a configuration change could fix, you are in a use case. If the fix would need more than a configuration change, or the problem takes a single round to solve by hand, the costs probably outweigh the benefit.

To get even more clear, next, we'll explore who Evalve is **NOT** for.
