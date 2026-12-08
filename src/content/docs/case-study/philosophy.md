---
title: Philosophy
description: The guiding opinions and principles of the project.
---

These are the guiding opinions and principles of this project:

1. Human-in-the-loop is necessary for creating good evals.
   Evalve is not a replacement for well crafted evals.
2. Once (good) guardrails and evals are in place, moving fast and taking more shots on net is optimal. This is where we diverge from general human-in-the-loop philosophy, believing that once your team has injected its taste into the evaluation process, experimenting with new changes, evaluating them and implementing those changes when success is reached - can and should be automated.
3. Steering agent behavior > debugging individual agent responses
   Evalve is not a debugging tool nor is it used for root-cause analysis.
   It's not designed for inspecting individual agent sessions - it's designed for steering the herd in a direction. Your evals tell you what is good, and you try to navigate an entire collection of agent sessions towards that good.
