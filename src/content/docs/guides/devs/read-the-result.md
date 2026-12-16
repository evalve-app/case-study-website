---
title: Read the result
description: Understand how a Loop ended, what it cost, and how to get a winning change into your agent.
---

By the end of this guide you'll know how your [Loop](../../../glossary/#loop) ended, what it spent and what to do with the answer.

## Before you start

* Have a Loop that has ended, from [Run your first Loop](../run-your-first-loop/).
* Your coding agent reports the result when the Loop ended with the outcome.

## Open the result

1. In the Evalve dashboard, open your agent and select the **Loop** tab.

2. Open your Loop.

3. Read **Final results**.

## Find out how it ended

The Loop page shows a status badge and a line that says how the Loop ended.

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
* **The target.** The target is the Control's score plus part of its gap to a perfect 100%. In the dashboard, the part depends on the Rigor you chose: half for Low, three quarters for Medium and 90% for High. A Loop that your coding agent starts without the dashboard prompt uses three quarters. For example, a Control score of 0.62 has a gap of 0.38, and closing three quarters of it gives a target of 0.91.
* **Confirmation.** An Experiment that reaches the target on its first `n` Runs does not pass yet. It gets `n` more Runs, and it passes only if those Runs alone reach the target too. One good mean can be luck. The winner shows both means, as **Winner score** and **Confirmation score**.
* **Sessions that did worse.** Evalve lists each session that passed fewer times than in the Control. An Experiment can still win with some of these, because only the mean decides. Read them before you apply the change.
* **Cost for each session.** Each session shows its cost next to its cost in the Control.

Select **Show runs** to see each Run. A square is one session in one Run: green for a pass, red for a fail, grey when the result does not count, and hatched when the Run could not score the session. Select a square to open that session in a new tab.

:::note[Evalve changes nothing in your agent]
The Loop only changes its own copy. Your agent stays as it was until you apply the winning change.
:::

## Apply the winning change

If the Loop passed and you checked **Create a draft PR** before you approved it, your coding agent opens one for you.

1. Your coding agent gets a `DRAFT PR INSTRUCTION` when it next checks the Loop's status.

2. It works in a separate Git worktree, so it leaves your current branch alone. It makes a branch named `evalve-loop-<loop-id>` from the commit your agent version was built from and commits one change that sets the agent's system prompt to the winning prompt.

3. It pushes the branch and opens a draft pull request with `gh pr create --draft`.

4. It reports the result back to Evalve, with the branch, the commit and the link.

Evalve itself never calls GitHub. Your coding agent does the Git work with your own credentials. The dashboard's **Final results** shows the draft PR's state: **Draft PR opened** with its link, **No draft PR was created** with the reason, or a wait for your coding agent to report.

A draft PR changes the system prompt only. If the winner changed the model, the PR body names the model and you change it yourself. If the winner has no prompt change, your coding agent reports that no PR was created.

## If something goes wrong

* **The draft PR failed.** Your coding agent reports `failed` with a reason, and **Final results** says the draft PR has not been created yet. The instruction comes back on each status call and your coding agent stops and asks you if it cannot fix the problem. A target branch you name allows another try.
* **No draft PR for a passed Loop.** Either you did not check **Create a draft PR** or the winner had no prompt change. Start a new Loop with the box checked if you want one.
* **The Loop ended as `stopped_idle`.** Evalve waited more than 24 hours for the next change. Start a new Loop.
* **The Loop ended as `error`.** Read the reason on the Loop page and diagnose from there.

## Next

* [Case study: Proving it works](../../../case-study/proving-it-works/) shows how Evalve's results were checked.
* [Run and maintain Evalve](../../admins/run-and-maintain/) if you manage the deployment.
