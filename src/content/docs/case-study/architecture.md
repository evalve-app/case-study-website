---
title: Architecture
description: How Evalve is deployed on AWS.
---

One shared Kitaru server runs on an AWS EC2 instance, with PostgreSQL on RDS.

The Kitaru server acts as the engine for the replay-based evals.

The Operator provisions it from the Evalve CLI with `evalve up`, using Terraform.

Three parts sit on top of this Kitaru server:

- Evalve backend: owns the Loop rules and keeps Loop state in its own database.
- Evalve dashboard: a React web app that replaces Kitaru's bundled UI.
- Evalve MCP: a local tool server on each Teammate's machine, so their coding agent can drive Loops.

Replays run in short-lived Loop tasks on AWS Fargate. Each task uses a container image of the agent at one commit, and a Supervisor program runs one Kitaru worker per Replay. Secrets stay in AWS Secrets Manager and are read only through the server's instance role.
