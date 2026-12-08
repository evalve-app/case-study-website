---
title: What is Evalve?
description: What evalve is and where it lives.
---

Evalve is a self-hosted automatic AI agent improvement tool for teams.

Point Evalve at an agent and a set of recorded [sessions](../terms-to-know/) and Evalve gets to work improving that agent!

Evalve replays the sessions and judges each replay with the provided [evals](../terms-to-know/). Trying one change to the agent at a time (such as a prompt edit), it then runs the evals again and repeats this process until the agent reaches a target success criteria or limit.

This is the same loop a dev would otherwise manually do, which [The Problem](../problem-abstract/) walks through.

If Evalve finds a change that reaches the success criteria, it can open a draft pull request with the winning changes.

## What it looks like

*"Okay, but what does that actually look like?"*

Say a support agent keeps getting refund questions wrong. You give Evalve a set of recorded sessions flagged with the issue, plus the evals that check for it.

Evalve first replays them with the agent as it is today, to get a baseline. Then it tries a prompt edit that better explains the refund policy, replays the sessions and runs the evals again. Say the pass rate jumps from 50% to 90%. Evalve stops there and opens a draft PR with that prompt edit for your team to review.

[Use Case & Trade Offs](../use-case/) covers more situations like this.

## Self-Hosted

*"Sounds great, but where does this all live?"*

In a nutshell, Evalve provides an easy deployment to AWS, which includes the replay-based eval engine (Kitaru), a dashboard and Evalve's Loop backend server (see [Architecture](../architecture/) for more).

And since Evalve is self-hosted, all of that runs in *your* AWS account. Your recorded sessions live on your own server and your secrets stay in your own AWS Secrets Manager, not with a third party.
