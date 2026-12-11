---
title: Run your first Loop
description: Set up a Loop in the dashboard, hand it to your coding agent and follow it until it finishes.
---

By the end of this guide you'll have started a [Loop](../../../glossary/#loop) on your agent and be following it in the dashboard.

A Loop replays your recorded [sessions](../../../glossary/#session) against your agent, tries one change at a time, and stops when a change reaches your target or a limit is hit. The case study explains the idea in [How a Loop runs](../../../case-study/#how-a-loop-runs). This guide shows how to start one.

## Before you start

* A built agent version. See [Build your agent image](../build-your-agent-image/).
* Sessions recorded on that agent version, and a [cohort](../../../glossary/#cohort) made from them. See [Record sessions on the new version](../build-your-agent-image/#record-sessions-on-the-new-version).
* At least one [evaluator](../../../glossary/#eval--evaluation). If it is an LLM judge, your team needs a default connection for its provider. See [Add a provider connection](#add-a-provider-connection).
* The [Evalve MCP](../install-the-evalve-mcp/) installed in your agent repository, `KITARU_API_KEY` set, and Claude Code started there.
* A budget in mind. A Loop runs Fargate tasks on AWS and calls models, and both cost money.

:::note[Where keys live]
Fargate Loop tasks get provider keys only from Kitaru. Your agent's keys are Kitaru secrets that you attach with `evalve build --secret` (see [Build, push and register](../build-your-agent-image/#build-push-and-register)). An LLM judge's key comes from a provider connection in Kitaru (see [Add a provider connection](#add-a-provider-connection)). The Loop task has no AWS role and reads nothing from AWS Secrets Manager, and Evalve stores no provider keys itself, so there is no other place to put them.
:::

### Make a cohort and an evaluator

The dashboard cannot create these itself. It writes a prompt, and your coding agent does the work.

1. To make a cohort, open your agent in the dashboard, open **Sessions** and select **New cohort**. Paste the prompt into your coding agent.

2. To make an evaluator, open **Evaluators** and select **New evaluator**. Paste the prompt into your coding agent.

:::caution[To confirm]
These prompts ask your coding agent to use a skill named `evalve-investigation`. Kitaru's skill for this work is named `kitaru-investigation`, and `kitaru setup` is expected to install it. If your coding agent says it has no `evalve-investigation` skill, tell it to use `kitaru-investigation`.
:::

### Add a provider connection

An evaluator that uses an LLM judge needs a key for its provider. Evalve takes the key from a default connection for that provider, or from a `connection_id` you give when you start the Loop. One default connection serves the whole team, so ask your admin before you add one. The Evalve pilot uses a default `openai` connection named `openai-judge`.

Create the connection with the Kitaru CLI: `kitaru connection create`, then `kitaru connection update --set-secret` to store the key, then `kitaru connection set-default` to make it the default for its provider. Run `kitaru connection --help` for the arguments.

:::caution[To confirm]
These Kitaru commands are not documented in the Evalve repositories. Check their arguments with `kitaru connection --help`.
:::

## Set up the Loop

1. In the Evalve dashboard, open **Agents** and select your agent.

2. Open the **Loop** tab and select **New loop**.

3. Under **Set up the loop**, choose these settings.

   | Setting | What to choose |
   | --- | --- |
   | Loop name | A name you will recognize. The dashboard warns you when a running Loop on this agent already has the name, and the backend refuses it. |
   | Agent version | The version you built. The newest one is selected for you. |
   | Cohort version | The sessions Evalve replays. Pick one recorded on the agent version above. |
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

   In the dashboard, an Experiment must close a share of the Control's shortfall from 100%. The share is 50% for Low, 75% for Medium and 90% for High. **Advanced settings** let you set `n`, `k` or an absolute Target yourself.

5. Read the workload preview. The worst case is `n × (1 + 2 × Experiment limit)` complete Runs. With `n` of 5 and an Experiment limit of 6, that is 65 Runs. Lower the limit or the Rigor if the count is too high.

6. Select **Approve**. Approve locks the settings. **Cancel** unlocks them. Approve does not start anything.

## Start the Loop

1. Under **Start the Loop**, select **Copy prompt**.

2. Paste the prompt into Claude Code, in your agent repository.

   Your coding agent previews the baseline, then starts the Loop with exactly the settings you approved. It asks you no questions. If the `evalve_` tools are missing, or it finds a problem with the approved setup, it reports that and stops.

3. Read what it reports. It tells you the worst-case number of Runs and the estimated dollars, and the target rule. Runs go one at a time.

:::note[Starting without the dashboard prompt]
You can ask your coding agent for a Loop directly. It then asks you for a Rigor, recommends Medium, and confirms your limits and any model names before it starts. On this path the target share is 75% whatever the Rigor, unless you ask for another Target.
:::

## Follow the Loop

1. Your coding agent checks the Loop about once a minute with `evalve_loop_status`. It stops checking when the Loop ends.

2. When the Control Experiment finishes below the target, your coding agent proposes one change for the next Experiment, such as an edited system prompt. It does this on its own, within your limits.

3. Open your agent in the dashboard, select the **Loop** tab and open your Loop. You'll see its setup, its Experiments and, while a Run is open, how many Replays workers have claimed.

4. To stop early, select **Cancel Loop** on the Loop page. It asks once. Only the person who started the Loop sees the button.

## Know the limits before you start

* **An agent writes only below its home and temporary folders.** In a Loop task, a write to a fixed path such as `/tmp/cache.json` fails, and so does the Replay.
* **Loop tasks can reach port 443 only.** If your agent needs another port, such as a database port, ask your admin to add it. See [Let Loop tasks reach other ports](../../admins/run-and-maintain/#let-loop-tasks-reach-other-ports).
* **A model change needs a key for that provider.** The model must belong to a provider whose key is attached to the agent version. Nothing checks this for you.
* **An evaluator lists its own dependencies.** It declares them in a `# /// script` block at the top. The Loop task installs nothing else for it.
* **A judge gets its key only from a provider connection.** Evalve checks that a connection exists when the Loop starts. It does not check that the key in it is valid.
* **Stop laptop workers.** While a Loop runs, start a worker on your laptop only with `kitaru worker start --claim importer --claim analyzer`. Any other worker can take a Loop's work and make that Run incomplete.
* **Secret names are shared.** One secret name has one value for the whole Kitaru server.

## Check that it worked

Your Loop appears in the **Loop** tab, and your coding agent has told you the worst-case Run count. After a few minutes the Control Experiment shows Runs.

## If something goes wrong

The backend refuses a bad setup before anything runs, and your coding agent shows you the message.

* **`The agent version <version> has no agent image.`** Build one with `evalve build`. See [Build your agent image](../build-your-agent-image/).
* **`The agent version <version> records no commit, so the Loop cannot get a draft PR.`** Build the agent version again, or approve the setup again with **Create a draft PR** unchecked.
* **`No cost is recorded for this cohort on this agent version.`** The cohort's sessions were not recorded on this agent version, or none of them has a usable cost. Record sessions on the version, make a cohort from them, approve the setup again and paste the new prompt. If you start the Loop by asking your coding agent directly, you can give it a `control_estimate_usd` instead. The dashboard prompt cannot send one.
* **`The evaluator <name> needs a connection for the provider <provider>.`** Add a default connection for that provider, or give a `connection_id`. See [Add a provider connection](#add-a-provider-connection).
* **A warning about a live worker.** Your coding agent shows it word for word. Stop that worker, or restart it with the `--claim` flags above. The Loop keeps going.
* **A Run is `incomplete`.** Evalve retries it. Two incomplete Runs in a row in the Control Experiment end the Loop.

## Next

[Read the result](../read-the-result/).
