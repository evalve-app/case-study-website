---
title: Run your first Loop
description: Set up a Loop in the dashboard, hand it to your coding agent and follow it until it finishes.
---

By the end of this guide you'll have started a [Loop](../../../glossary/#loop) on your agent and be following it in the dashboard.

A Loop replays your recorded [sessions](../../../glossary/#session) against your agent, tries one change at a time, and stops when a change reaches your target or a limit is hit. The case study explains the idea in [How Evalve solves it](../../../case-study/how-evalve-works/#how-evalve-solves-it). This guide shows how to start one.

## Before you start

* A built agent version. See [Build your agent image](../build-your-agent-image/).
* Sessions recorded or imported on that agent version. See [Add sessions on the new version](../build-your-agent-image/#add-sessions-on-the-new-version).
* At least one [evaluator](../../../glossary/#eval--evaluation). See [Add an evaluator](../add-an-evaluator/). If it is an LLM judge, your team also needs a default connection for its provider.
* The [Evalve MCP](../install-the-evalve-mcp/) installed in your agent repository, `KITARU_API_KEY` set, and your coding agent started there.
* A budget in mind. A Loop runs Fargate tasks on AWS and calls models, and both cost money.

## Make a cohort

A [cohort](../../../glossary/#cohort) is the set of sessions a Loop replays. Every session in it must belong to the agent version you built, whether you recorded or imported it.

The dashboard cannot create a cohort itself. It writes a prompt, and your coding agent does the work.

1. Open your agent in the dashboard, open **Sessions** and select **New cohort**.

2. Paste the prompt into your coding agent, in your agent repository.

## Set up the Loop

1. In the Evalve dashboard, open **Agents** and select your agent.

2. Open the **Loop** tab and select **New loop**.

3. Under **Set up the loop**, choose these settings.

   | Setting | What to choose |
   | --- | --- |
   | Loop name | A name you will recognize. The dashboard warns you when a running Loop on this agent already has the name, and the backend refuses it. |
   | Agent version | The version you built. The newest one is selected for you. |
   | Cohort version | The sessions Evalve replays. Pick one whose sessions all belong to the agent version above, whether recorded or imported. |
   | Evaluators | The evals that decide pass or fail. Pick at least one. |
   | Allowed changes | **System prompt**, **Model**, or both. A model change needs the model list from [Build your agent image](../build-your-agent-image/#let-a-loop-try-other-models). |
   | Rigor | Sets `n` and `k`, which decide how many Runs each Experiment gets and how strict the score is. See the table below. Medium is the default. |
   | Experiment limit | The most [Experiments](../../../glossary/#experiment) to try. It starts at six. The first one, the [Control](../../../glossary/#control), does not count. |
   | Budget (USD) | A spending check before each Run. |
   | Create a draft PR | Off by default. Needs **System prompt** in allowed changes. |
   | Hypothesis | Optional. Your guess at what to change. |

4. Pick a Rigor. Evalve repeats each Experiment `n` times. A session's [reliability score](../../../glossary/#reliability-score-passk) is the chance that `k` of its `n` [Runs](../../../glossary/#run), picked at random, all pass.

   | Rigor | 1 to 9 sessions | 10 to 50 sessions | 51 or more sessions |
   | --- | --- | --- | --- |
   | Low | n 3, k 1 | n 2, k 1 | n 2, k 1 |
   | Medium | n 5, k 2 | n 4, k 2 | n 3, k 2 |
   | High | n 10, k 3 | n 6, k 3 | n 5, k 3 |

   In the dashboard, the target depends on how far the Control is from a perfect score. An Experiment must close part of that gap: half of it for Low, three quarters for Medium and 90% for High. For example, if the Control scores 60%, the gap is 40 points. With Medium, an Experiment must close three quarters of it, 30 points, so the target is 90%. **Advanced settings** let you set `n`, `k` or an absolute Target yourself.

5. Select **Approve**. Approve locks the settings. **Cancel** unlocks them. Approve does not start anything.

## Start the Loop

1. Under **Start the Loop**, select **Copy prompt**.

2. Paste the prompt into your coding agent, in your agent repository.

   Your coding agent previews the baseline, then starts the Loop with exactly the settings you approved. If the `evalve_` tools are missing or it finds a problem with the approved setup, it reports that and stops.

3. Read what it reports. Runs go one at a time.

## Follow the Loop

1. Your coding agent checks the Loop about once a minute with `evalve_loop_status`. It stops checking when the Loop ends.

2. When the Control Experiment finishes below the target, your coding agent implements one change for the next Experiment like an edited system prompt. It does all of this on its own automatically.

3. Open your agent in the dashboard, select the **Loop** tab and open your Loop. You'll see its setup, its Experiments and, while a Run is open, how many Replays workers have claimed.

4. To stop early, select **Cancel Loop** on the Loop page.

## Know the limits before you start

* **Loop tasks can reach port 443 only.** If your agent needs another port, such as a database port, ask your admin to add it. See [Let Loop tasks reach other ports](../../admins/run-and-maintain/#let-loop-tasks-reach-other-ports).
* **A model change needs a key for that provider.** The model must belong to a provider whose key is attached to the agent version.
* **A judge's key is not checked.** Evalve checks that a judge's connection exists when the Loop starts, not that its key is valid.
* **Stop other workers outside of AWS.** If you start a worker while a Loop is running on AWS, only use `kitaru worker start --claim importer --claim analyzer` to start them. Any other worker can take a Loop's work and make that Run incomplete.

## If something goes wrong

The backend refuses a bad setup before anything runs, and your coding agent shows you the message.

* **`The agent version <version> has no agent image.`** Build one with `evalve build`. See [Build your agent image](../build-your-agent-image/).
* **`The agent version <version> records no commit, so the Loop cannot get a draft PR.`** Build the agent version again, or approve the setup again with **Create a draft PR** unchecked.
* **`No cost is recorded for this cohort on this agent version.`** Not every session in the cohort belongs to this agent version, or none of them has a usable cost. Record or import sessions on the agent version (see [Add sessions on the new version](../build-your-agent-image/#add-sessions-on-the-new-version)) and make a cohort from them.
* **`The evaluator <name> needs a connection for the provider <provider>.`** Add a default connection for that provider, or give a `connection_id`. See [If you're using an LLM judge](../add-an-evaluator/#if-youre-using-an-llm-judge).
* **A warning about a live worker.** Your coding agent shows it word for word. Stop that worker, or restart it with the `--claim` flags above. The Loop keeps going.
* **A Run is `incomplete`.** Evalve retries it. Two incomplete Runs in a row in the Control Experiment end the Loop.

## Next

[Read the result](../read-the-result/).
