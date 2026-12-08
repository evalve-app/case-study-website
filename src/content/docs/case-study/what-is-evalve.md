---
title: What is Evalve?
description: What evalve is and where it lives.
---

Evalve is a self-hosted automatic AI agent improvement tool for teams.

Point Evalve at an agent and a set of recorded sessions and Evalve gets to work improving that agent!

Evalve replays the sessions and judges each replay with the provided evals. It then tries one change to the agent at a time (such as a prompt edit), it then runs the evals again and repeats this process until the agent reaches a target success criteria or limit.

If Evalve finds a change that reaches the success criteria, it can open a draft pull request with the winning changes.

*"Sounds great, but where does this live?"*

In a nutshell, Evalve provides an easy deployment to AWS, which includes the replay-based eval engine (Kitaru), a dashboard and Evalve's Loop backend server (see [Architecture](/case-study/architecture/) for more).
