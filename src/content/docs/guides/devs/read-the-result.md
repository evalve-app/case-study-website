---
title: Read the result
description: Understand how a Loop ended, what it cost, and how to get a winning change into your agent.
---

By the end of this guide you'll know how your [Loop](../../../glossary/#loop) ended, what it spent and what to do with the answer.

## Before you start

* A Loop that has ended, from [Run your first Loop](../run-your-first-loop/). A running Loop shows partial results, and they can still change.
* Your coding agent reports the result when the Loop ends: the outcome, the winner or the best [Experiment](../../../glossary/#experiment), the spend, the sessions that did worse, and the draft PR link or the reason there is none.

## Open the result

1. In the Evalve dashboard, open your agent and select the **Loop** tab.

2. Open your Loop.

3. Read **Final results**. It shows the numbers Evalve worked out, with no calculation in the page.

## Find out how it ended

The Loop page shows a status badge and a line that says how the Loop ended. The names in backticks are what your coding agent's report and the API call the outcome.

| Badge and line in the dashboard | Outcome | What happened |
| --- | --- | --- |
| **Completed**. "Experiment N is the winner." | `passed` | An Experiment reached the target and kept it in a second set of [Runs](../../../glossary/#run). |
| **Completed**. "The Control Experiment already met the target." | `already_passing` | The [Control](../../../glossary/#control) already reached the target. Evalve changed nothing. |
| **Stopped**. "The limit on Experiments ended the Loop." | `max_experiments` | The Loop used its Experiment limit without a winner. |
| **Stopped**. "The budget ended the Loop." | `budget_reached` | The next Run would not fit in your budget. |
| **Canceled**. "The Loop owner canceled the Loop." | `stopped_by_user` | You or your coding agent cancelled the Loop. |
| **Canceled**. "Wait limit reached." | `stopped_idle` | The Loop waited more than 24 hours for the next change. |
| **Failed**. "The Loop did not finish." and a reason. | `error` | The Loop failed. The reason is on the page. |

For a limit or the budget, Evalve names the best Experiment, which is the one with the highest mean. That is not a winner. If no Experiment did better than the Control, the page says so.

## Read the numbers

* **The mean.** Evalve judges an Experiment by its mean [reliability score](../../../glossary/#reliability-score-passk): the average over every session in the cohort.
* **The target.** The target is the Control's mean plus a share of its shortfall from 100%. In the dashboard, the share depends on the Rigor you chose: 50% for Low, 75% for Medium and 90% for High. A Loop that your coding agent starts without the dashboard prompt uses 75%. For example, a Control mean of 0.62 and a share of 75% gives a target of 0.91.
* **Confirmation.** An Experiment that reaches the target on its first `n` Runs does not pass yet. It gets `n` more Runs, and it passes only if those Runs alone reach the target too. One good mean can be luck. The winner shows both means, as **Winner score** and **Confirmation score**.
* **Sessions that did worse.** Evalve lists each session that passed fewer times than in the Control. An Experiment can still win with some of these, because only the mean decides. Read them before you apply the change.
* **Cost for each session.** Each session shows its cost next to its cost in the Control.

Select **Show runs** to see each Run. A square is one session in one Run: green for a pass, red for a fail, grey when the result does not count, and hatched when the Run could not score the session. Select a square to open that Replay's session in a new tab.

:::note[Evalve changes nothing in your agent]
The Loop only changes its own copy. Your agent stays as it was until you apply the winning change.
:::

## Apply the winning change

If the Loop passed and you checked **Create a draft PR** before you approved it, your coding agent opens one for you.

1. Your coding agent gets a `DRAFT PR INSTRUCTION` when it next checks the Loop's status.

2. It works in a separate Git worktree, so it leaves your current branch alone. It makes a branch named `evalve-loop-<loop-id>` from the commit your agent version was built from, and commits one change that sets the agent's system prompt to the winning prompt.

3. It pushes the branch without force and opens a draft pull request with `gh pr create --draft`. If it cannot choose the target branch, it asks you.

4. It reports the result back to Evalve, with the branch, the commit and the link.

The pull request body holds the Loop's name, the agent and the commit it was built from, the cohort and its sessions, the evaluators, the Control and winner means, the target and the Rigor. It also has a short summary of the prompt change and a short account of the Experiments. The prompt change itself is in the commit.

Evalve itself never calls GitHub. Your coding agent does the Git work with your own credentials. The dashboard's **Final results** shows the draft PR's state: **Draft PR opened** with its link, **No draft PR was created** with the reason, or a wait for your coding agent to report.

A draft PR changes the system prompt only. If the winner changed the model, the PR body names the model and you change it yourself. If the winner has no prompt change, your coding agent reports that no PR was created.

## What the Loop spent

* **Budget check.** Before each Run, Evalve checks your budget. It ends the Loop as `budget_reached` when the next Run would not fit.
* **Worst case.** The start reply gives the worst-case count, `n × (1 + 2 × Experiment limit)` complete Runs, and the estimated dollars. Incomplete retries are not in it, and neither are AWS infrastructure costs.
* **Judge cost.** If an evaluator is an LLM judge, the spend line says how much of it is an estimate, for example `Spent $1.20 of $5.00 (includes $0.30 Judge cost estimate)`. A judge whose cost cannot be included appears in a warning instead.
* **Incomplete Runs.** Evalve charges an incomplete Run $0 only when no worker claimed any of its agent tasks. If a task was claimed, or Evalve cannot tell, it charges at least the Run's estimate. This accounting does not cover your AWS or model-provider bills.

## Check that it worked

The Loop page shows a badge, **Final results** has numbers, and your coding agent's report matches them. For a passed Loop with a draft PR, the report has the link.

## If something goes wrong

* **The draft PR failed.** Your coding agent reports `failed` with a reason, and **Final results** says the draft PR has not been created yet. The instruction comes back on each status call, and your coding agent stops and asks you if it cannot fix the problem. A target branch you name allows another try.
* **No draft PR for a passed Loop.** Either you did not check **Create a draft PR**, or the winner had no prompt change. Start a new Loop with the box checked if you want one.
* **The Loop ended as `stopped_idle`.** Evalve waited more than 24 hours for the next change. Start a new Loop.
* **The Loop ended as `error`.** Read the reason on the Loop page. For example, Evalve ends a Loop as `error` after two incomplete Runs in a row in the Control Experiment, after two Experiments in a row end incomplete, after three failed starts of a Loop task in a row, or when no evaluator applies to any session.

## Next

* [Case study: Proving it works](../../../case-study/#proving-it-works) shows how Evalve's results were checked.
* [Run and maintain Evalve](../../admins/run-and-maintain/) if you manage the deployment.
