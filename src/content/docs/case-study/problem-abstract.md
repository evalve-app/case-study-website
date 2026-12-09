---
title: The Problem Evalve Solves
description: Improving an agent is slow, manual work, and how Evalve automates it.
---

Devs build AI agents: programs that answer customers, write code or carry out tasks on their own.

Now, building agents is no problem, but improving an agent is slow, manual work.

## Before Evalve

Normally, improving an agent's behavior means performing some version of this process:

1. Replay a set of agent sessions with a different configuration (like a system prompt change). This is an [Experiment](../terms-to-know/#experiment).
2. Evaluate the results and see which conversations passed and which failed.
3. Guess why the agent failed.
4. Replay that set of agent sessions with a different configuration, to test that guess.
5. Repeat steps 2 to 4 until your evaluations validate a configuration/change.
6. Implement those changes into your agent.

Even then, after all that manual work you may still not find something that works (ouch).

Each trip around this loop takes an engineer's time and focus.

Agents also give different answers to the same question, so one good result proves little. A team has to repeat each Experiment before it can trust the outcome.

That makes every attempt even more expensive.

***The results:***

* Teams get fewer attempts at improving an agent
* Many give up early or ship a *"looks good enough"* agent

## With Evalve

Evalve automates that loop. It follows the same steps, with no one running them by hand:

1. Replays your saved agent sessions with the agent as it is today, as the Control.
2. Evaluates the results and records which conversations passed and which failed.
3. Forms a hypothesis about why the agent failed, based on those results.
4. Replays the same sessions with a new configuration to test that hypothesis.
5. Repeats steps 2 to 4 on its own until an Experiment passes or a set limit is reached.
6. Auto-magically opens a draft PR with the change implemented *(optional)*.

It also repeats each Experiment several times and scores the average, so one lucky result doesn't count as a win.

Engineers no longer spend their time running each step.

The team gets more shots on net, so the chance of finding a real improvement goes up.

> *"You miss 100% of the shots you don't take."*
>
> *~ Wayne Gretzky*

This naturally leads us into the philosophy and opinions behind Evalve.
