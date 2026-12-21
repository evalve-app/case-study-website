# Review: "agent" → "agentic application"

We want one name for StudyBot and products like it: **agentic application**, not **agent**. This file lists every place the site says "agent" in that sense, page by page, so the team can approve, reject or comment on each change before any copy is edited.

Nothing has been changed yet. To see the same marks on the real pages, run `npm run dev` on the `review/agentic-application` branch.

## How to review

- Each row is one change. The **Change** column shows the sentence with the old wording ~~struck through~~ and the new wording in **bold**.
- In **OK?** write `yes` or `no`. Use **Comment** for another wording or a question. Refer to a row by its ID, such as `ARC-12`.
- **Replace** rows are plain swaps.
- **Decide** rows are compound terms such as "agent image", where the swap reads awkwardly. Settle those once in the table below instead of row by row.
- **Decide (dashboard label)** rows quote a label from the Evalve dashboard, such as the **Agents** page. The guides have to match the dashboard, so these change only if the dashboard does.
- "coding agent", "OpenAI Agents SDK", code and commands are not listed. They stay as they are.

## Summary

| Page | ID prefix | Replace | Decide |
|---|---|---|---|
| Overview | OV | 11 | 0 |
| Why Evalve | WHY | 6 | 1 |
| How Evalve Works | HOW | 9 | 0 |
| Proving it Works | PRV | 3 | 0 |
| Architecture | ARC | 21 | 22 |
| Going Further | FUR | 1 | 0 |
| Appendix | APP | 4 | 7 |
| Glossary | GLO | 6 | 1 |
| Home page | HOME | 7 | 0 |
| Quick Start | QS | 21 | 6 |
| Deploy Evalve | DEP | 2 | 3 |
| Run and maintain Evalve | RUN | 2 | 3 |
| Get started | GET | 6 | 1 |
| Connect your agent | CON | 32 | 9 |
| Install the Evalve MCP | MCP | 3 | 2 |
| Build your agent image | IMG | 21 | 19 |
| Add an evaluator | EVA | 7 | 1 |
| Run your first Loop | LOOP | 7 | 16 |
| Read the result | RES | 4 | 1 |
| **Total** | | **173** | **92** |

## Decide these terms first

One decision per term covers every **Decide** row that uses it. Note that Kitaru's own commands say "agent" (`kitaru agent register`, `--agent`), so "agent version", "agent ID" and "agent name" are also Kitaru's names for these things.

| Term today | Literal swap | Uses | Pages | Keep, swap, or other wording? | Comment |
|---|---|---|---|---|---|
| agent image | agentic application image | 29 | ARC, APP, DEP, RUN, GET, MCP, IMG, EVA, LOOP | | |
| agent version | agentic application version | 27 | ARC, QS, CON, IMG, LOOP, RES | | |
| agent repository | agentic application repository | 11 | ARC, IMG, LOOP | | |
| agent session | agentic application session | 5 | ARC, APP, GLO, DEP | | |
| agent ID | agentic application ID | 4 | QS, CON | | |
| agent name | agentic application name | 3 | QS, IMG | | |
| agent change | agentic application change | 1 | WHY | | |
| agent code | agentic application code | 1 | ARC | | |
| agent repo | agentic application repo | 1 | APP | | |
| OpenAI agent | OpenAI agentic application | 1 | IMG | | |
| Dashboard labels: **Agents** page, **New agent** button, **Agent version** field | Needs the same change in the dashboard | 9 | QS-19, QS-23, DEP-04, CON-15, CON-16, CON-33, CON-37, LOOP-10, LOOP-13 | | |

## Case study


### Overview (OV)

`/case-study/` · 11 to replace, 0 to decide

| ID | Section | Where | Change, in context | Type | OK? | Comment |
|---|---|---|---|---|---|---|
| OV-01 | Overview | Text | ~~AI agents~~ **Agentic applications** can answer customers, write code or carry out tasks on their own. They… | Replace | | |
| OV-02 | Overview | Text | …be confidently wrong, and asked the same question again, the very same ~~agent~~ **agentic application** might get it right, which makes them hard to improve. When a developer… | Replace | | |
| OV-03 | Overview | Text | …changes something and gets a better answer, they still have to see if the ~~agent~~ **agentic application** gets that better answer reliably, and check that the change didn’t make… | Replace | | |
| OV-04 | Overview | Text | …that runs those checks. It tests one change at a time, to see whether the ~~agent~~ **agentic application** gets better across a range of recorded interactions. | Replace | | |
| OV-05 | Overview | Text | Before users can rely on an ~~agent~~ **agentic application**, its developers need to know where it makes mistakes. | Replace | | |
| OV-06 | Overview | Text | StudyBot is a demo ~~AI agent~~ **agentic application** that we built to tutor students in JavaScript. We’ll follow one of its… | Replace | | |
| OV-07 | Evals | Text | An eval is a test that checks whether an ~~agent~~ **agentic application**’s response meets the criteria its developers set. | Replace | | |
| OV-08 | Evals | Text | …comes first. Developers who read sessions themselves see the ways their ~~agent~~ **agentic application** fails, called its failure modes. Those show which evals to write. | Replace | | |
| OV-09 | Replay evals | Text | …the same question. To replay a session, we ask a changed version of the ~~agent~~ **agentic application** that question again. The same eval then grades the new answer, and that… | Replace | | |
| OV-10 | Replay evals | Text | It passes, but an ~~agent~~ **agentic application** can answer differently each time. So we replay the session three times… | Replace | | |
| OV-11 | Experiments | Table | Is the ~~agent~~ **agentic application** better overall? | Replace | | |

### Why Evalve (WHY)

`/case-study/why-evalve/` · 6 to replace, 1 to decide

| ID | Section | Where | Change, in context | Type | OK? | Comment |
|---|---|---|---|---|---|---|
| WHY-01 | The problem | Text | Every new idea for an ~~agent change~~ **agentic application change** means another Experiment to test that change. | Decide | | |
| WHY-02 | Today’s replay-based eval workflow | Text | …like an edit to the system prompt. The developer first measures the ~~agent~~ **agentic application** as it is today, so there’s a baseline to compare against. | Replace | | |
| WHY-03 | Today’s replay-based eval workflow | Text | Replay: They feed the recorded inputs from each session back to the ~~agent~~ **agentic application** with the change in place, and collect its new responses. | Replace | | |
| WHY-04 | Today’s replay-based eval workflow | Text | Diagnose: They work out why the ~~agent~~ **agentic application** failed, then decide what to change next. | Replace | | |
| WHY-05 | The problem with manual Experiments | Text | …that works. Each trip around this cycle takes their time and focus. An ~~agent~~ **agentic application** can answer the same question differently each time, so one pass could be… | Replace | | |
| WHY-06 | The problem with manual Experiments | Text | …session several times. That leaves them with fewer tries at improving the ~~agent~~ **agentic application**, and a reason to give up early or ship an agent that only looks good… | Replace | | |
| WHY-07 | The problem with manual Experiments | Text | …tries at improving the agent, and a reason to give up early or ship an ~~agent~~ **agentic application** that only looks good enough. | Replace | | |

### How Evalve Works (HOW)

`/case-study/how-evalve-works/` · 9 to replace, 0 to decide

| ID | Section | Where | Change, in context | Type | OK? | Comment |
|---|---|---|---|---|---|---|
| HOW-01 | How Evalve Works | Text | Evalve automates iterative Experiments to improve an ~~AI agent~~ **agentic application**. In each one, a coding agent, such as Claude Code or Cursor, proposes a… | Replace | | |
| HOW-02 | How Evalve Works | Text | …we follow StudyBot, the JavaScript tutor from the Overview. Like most ~~agents~~ **agentic applications**, it gets some questions wrong, and we want a change that fixes those… | Replace | | |
| HOW-03 | Start with the agent as it is today | Heading | Start with the ~~agent~~ **agentic application** as it is today | Replace | | |
| HOW-04 | Start with the agent as it is today | Text | …that every change is compared against. Evalve replays the cohort with the ~~agent~~ **agentic application**’s current prompt and model several times to find consistent failures,… | Replace | | |
| HOW-05 | Start with the agent as it is today | Text | …have scored all the Replays, Evalve uses those results to calculate the ~~agent~~ **agentic application**’s starting Reliability Score, which measures how consistently the agent… | Replace | | |
| HOW-06 | Start with the agent as it is today | Text | …agent’s starting Reliability Score, which measures how consistently the ~~agent~~ **agentic application** passes the same sessions. The score is based on pass^k, a metric… | Replace | | |
| HOW-07 | Start with the agent as it is today | Text | …based on pass^k, a metric introduced by τ-bench, a benchmark that tests ~~AI agents~~ **agentic applications** on customer-service tasks. | Replace | | |
| HOW-08 | Set the target | Text | With the Control in place, Evalve can set the target for how much the ~~agent~~ **agentic application** should improve. The target is the score that an Experiment has to reach… | Replace | | |
| HOW-09 | Review the change | Text | …to the developer. The Loop only tests changes in Replays, so the original ~~agent~~ **agentic application** hasn’t changed at all. | Replace | | |

### Proving it Works (PRV)

`/case-study/proving-it-works/` · 3 to replace, 0 to decide

| ID | Section | Where | Change, in context | Type | OK? | Comment |
|---|---|---|---|---|---|---|
| PRV-01 | How we checked | Text | We shuffled the 120 answers and hid which ~~agent~~ **agentic application** wrote each one. That way no one could favor either agent. | Replace | | |
| PRV-02 | How we checked | Text | …and hid which agent wrote each one. That way no one could favor either ~~agent~~ **agentic application**. | Replace | | |
| PRV-03 | What we found | Text | This is one ~~agent~~ **agentic application**, one benchmark and 60 sessions. On new sessions, we only tested the model… | Replace | | |

### Architecture (ARC)

`/case-study/architecture/` · 21 to replace, 22 to decide

| ID | Section | Where | Change, in context | Type | OK? | Comment |
|---|---|---|---|---|---|---|
| ARC-01 | Architecture | Text | …on Kitaru, an open-source engine that records, replays and evaluates ~~agent sessions~~ **agentic application sessions**. On its own, Kitaru runs one Experiment when a developer asks for it, on… | Decide | | |
| ARC-02 | Architecture | Text | Two terms on this page are easy to mix up. The ~~agent~~ **agentic application** is the AI product being improved, like StudyBot. The coding agent is the… | Replace | | |
| ARC-03 | Architecture | Figure | + ~~Agent images~~ **Agentic application images** Built from one commit | Decide | | |
| ARC-04 | Architecture | Figure | Kitaru Records, replays and evaluates ~~agent sessions~~ **agentic application sessions** | Decide | | |
| ARC-05 | Architecture | Collapsed table | ~~Agent versions~~ **Agentic application versions** | Decide | | |
| ARC-06 | Architecture | Collapsed table | A command that runs the ~~agent~~ **agentic application** | Replace | | |
| ARC-07 | Architecture | Text | RDS holds the databases, and ECR holds the ~~agent images~~ **agentic application images**. | Decide | | |
| ARC-08 | Architecture | Text | This page takes it one piece at a time: the deployment, the ~~agent image~~ **agentic application image**, then a running Loop. The detailed architecture diagram in the appendix… | Decide | | |
| ARC-09 | Deploying Evalve | Diagram | ~~agent images~~ **agentic application images** | Decide | | |
| ARC-10 | Deploying Evalve | Text | It’s built from the ~~agent image~~ **agentic application image** in ECR (more on that image next). | Decide | | |
| ARC-11 | Agent image | Heading | ~~Agent image~~ **Agentic application image** | Decide | | |
| ARC-12 | Agent image | Text | Replaying a session means actually running the ~~agent~~ **agentic application** again (StudyBot, in our case), this time in AWS. To get it there, the… | Replace | | |
| ARC-13 | Agent image | Text | …again (StudyBot, in our case), this time in AWS. To get it there, the ~~agent~~ **agentic application** is packed into a container image: its code and everything it needs to… | Replace | | |
| ARC-14 | Agent image | Text | That image is built from the ~~agent repository~~ **agentic application repository**, the Git repo that holds the agent’s code. | Decide | | |
| ARC-15 | Agent image | Text | That image is built from the agent repository, the Git repo that holds the ~~agent~~ **agentic application**’s code. | Replace | | |
| ARC-16 | Agent image | Diagram | ~~Agent repository~~ **Agentic application repository** | Decide | | |
| ARC-17 | Agent image | Diagram | ~~Agent image~~ **Agentic application image** | Decide | | |
| ARC-18 | Agent image | Diagram | ~~Agent code~~ **Agentic application code** | Decide | | |
| ARC-19 | Agent image | Diagram | records the ~~agent version~~ **agentic application version**: image digest + Git commit | Decide | | |
| ARC-20 | Agent image | Diagram | stores the ~~agent image~~ **agentic application image** | Decide | | |
| ARC-21 | Agent image | Text | The ~~agent repository~~ **agentic application repository** holds everything the image is built from. | Decide | | |
| ARC-22 | Agent image | Text | That’s the ~~agent~~ **agentic application**’s code, the Dockerfile and the locked dependencies. | Replace | | |
| ARC-23 | Agent image | Text | The MCP registers a new ~~agent version~~ **agentic application version** in Kitaru. | Decide | | |
| ARC-24 | Agent image | Collapsed, title | Why tie each ~~agent version~~ **agentic application version** to one exact image? | Decide | | |
| ARC-25 | Agent image | Collapsed text | Downloading and installing the ~~agent~~ **agentic application**’s source code each time a container starts. | Replace | | |
| ARC-26 | Agent image | Collapsed text | Any change to the ~~agent~~ **agentic application**’s code needs a new build. So does an upgrade of the Kitaru server. | Replace | | |
| ARC-27 | Runtime | Text | When a Loop starts, the Evalve backend starts a container from the ~~agent image~~ **agentic application image** on Fargate, an AWS service that runs containers without a server to… | Decide | | |
| ARC-28 | Runtime | Text | …uses Kitaru’s results to check whether each change really improves the ~~agent~~ **agentic application**. | Replace | | |
| ARC-29 | Runtime | Diagram | holds the ~~agent image~~ **agentic application image** | Decide | | |
| ARC-30 | Runtime | Diagram | ~~Agent image~~ **Agentic application image** | Decide | | |
| ARC-31 | Runtime | Diagram | the ~~agent~~ **agentic application**, its dependencies, the worker | Replace | | |
| ARC-32 | Runtime | Diagram | through the ~~agent~~ **agentic application** | Replace | | |
| ARC-33 | Runtime | Diagram | called by the ~~agent~~ **agentic application** | Replace | | |
| ARC-34 | Runtime | Diagram | runs the ~~agent~~ **agentic application** | Replace | | |
| ARC-35 | Runtime | Text | The container pulls the ~~agent image~~ **agentic application image** from ECR. | Decide | | |
| ARC-36 | Runtime | Text | Each worker replays one saved session through the ~~agent~~ **agentic application**. | Replace | | |
| ARC-37 | Runtime | Text | The Kitaru adapter, a wrapper around the ~~agent~~ **agentic application**’s code, lets the worker apply the Experiment’s prompt or model change… | Replace | | |
| ARC-38 | Runtime | Text | …the worker apply the Experiment’s prompt or model change first. Then the ~~agent~~ **agentic application** calls its model provider, just like it would in production. The same… | Replace | | |
| ARC-39 | Runtime | Text | …provider, just like it would in production. The same adapter records the ~~agent~~ **agentic application**’s live sessions, and Connect your agent shows how to add one, like we did… | Replace | | |
| ARC-40 | Runtime | Text | …The same adapter records the agent’s live sessions, and Connect your ~~agent~~ **agentic application** shows how to add one, like we did for StudyBot. | Replace | | |
| ARC-41 | Runtime | Collapsed text | It also keeps the ~~agent~~ **agentic application**’s code off the EC2 instance, which can read the deployment’s secrets. | Replace | | |
| ARC-42 | Runtime | Collapsed text | Running Replays on the EC2 instance, or installing the ~~agent~~ **agentic application** from source in AWS CodeBuild. | Replace | | |
| ARC-43 | Runtime | Collapsed text | The ~~agent~~ **agentic application** has to reach its model provider over the internet. Doing that from a… | Replace | | |

### Going Further (FUR)

`/case-study/going-further/` · 1 to replace, 0 to decide

| ID | Section | Where | Change, in context | Type | OK? | Comment |
|---|---|---|---|---|---|---|
| FUR-01 | LLM price catalog | Text | …knows what’s being spent. A Loop’s spend counts the model calls the ~~agent~~ **agentic application** makes during each Replay, plus the calls an LLM-as-judge makes if an eval… | Replace | | |

### Appendix (APP)

`/case-study/appendix/` · 4 to replace, 7 to decide

| ID | Section | Where | Change, in context | Type | OK? | Comment |
|---|---|---|---|---|---|---|
| APP-01 | How the Reliability Score works | Text | An ~~agent~~ **agentic application** can pass a session once and fail it the next time. The Reliability Score,… | Replace | | |
| APP-02 | Detailed architecture diagram | Diagram | builds the ~~agent image~~ **agentic application image** | Decide | | |
| APP-03 | Detailed architecture diagram | Diagram | ~~agent images~~ **agentic application images** | Decide | | |
| APP-04 | Detailed architecture diagram | Diagram | ~~agent~~ **agentic application** and judge calls | Replace | | |
| APP-05 | Detailed architecture diagram | Diagram | ~~agent repo~~ **agentic application repo**, draft PR | Decide | | |
| APP-06 | Detailed architecture diagram | Diagram | pushes the ~~agent image~~ **agentic application image** | Decide | | |
| APP-07 | Detailed architecture diagram | Text | …laptop is where the developer starts Loops, follows along and builds the ~~agent image~~ **agentic application image**. | Decide | | |
| APP-08 | Detailed architecture diagram | Text | They claim Replays, run the ~~agent~~ **agentic application** and the evaluators, and send their logs to CloudWatch. | Replace | | |
| APP-09 | Detailed architecture diagram | Text | That means databases and their snapshots in RDS, ~~agent images~~ **agentic application images** in ECR, keys and passwords in Secrets Manager, logs in CloudWatch, and… | Decide | | |
| APP-10 | Trade-offs | Table | …sessions. Evalve is not for root-cause analysis or inspecting a single ~~agent session~~ **agentic application session**. | Decide | | |
| APP-11 | When Evalve fits | Text | Evalve is a good fit when an ~~agent~~ **agentic application** keeps making the same kind of mistake, and a configuration change could… | Replace | | |

## Glossary and home page


### Glossary (GLO)

`/glossary/` · 6 to replace, 1 to decide

| ID | Section | Where | Change, in context | Type | OK? | Comment |
|---|---|---|---|---|---|---|
| GLO-01 | Agent: | Heading | ~~Agent~~ **Agentic application**: | Replace | | |
| GLO-02 | Eval / Evaluation: | Text | A test that checks whether an ~~agent~~ **agentic application**’s response meets the criteria its developers set. An eval can be a rule… | Replace | | |
| GLO-03 | Session: | Text | A recording of the steps an ~~agent~~ **agentic application** took from getting an input to giving a final output (a collection of… | Replace | | |
| GLO-04 | Reliability Score (pass^k): | Text | …picked at random from all of its Runs are passes. It punishes a flaky ~~agent~~ **agentic application** much harder than a plain pass rate does. For example, with 3 Runs and k =… | Replace | | |
| GLO-05 | Loop: | Text | …experiments with session Replays where each is an attempt to improve the ~~agent~~ **agentic application**. | Replace | | |
| GLO-06 | Control: | Text | The first Experiment of a Loop: the ~~agent~~ **agentic application** as it is today, replayed and scored. Every later Experiment is compared… | Replace | | |
| GLO-07 | Kitaru: | Text | The replay-based eval engine Evalve is built on. It records ~~agent sessions~~ **agentic application sessions**, replays them with changes and runs the evals on the results. Evalve… | Decide | | |

### Home page (HOME)

`/` · 7 to replace, 0 to decide

| ID | Section | Where | Change, in context | Type | OK? | Comment |
|---|---|---|---|---|---|---|
| HOME-01 | evalve | Text | Evalve finds the changes that make an ~~AI agent~~ **agentic application** more reliable. | Replace | | |
| HOME-02 | Evalve improves an AI agent, one tested change at a time. | Heading | Evalve improves an ~~AI agent~~ **agentic application**, one tested change at a time. | Replace | | |
| HOME-03 | Evalve improves an AI agent, one tested change at a time. | Text | An ~~AI agent~~ **agentic application** can get a request wrong, then right the next time it is asked, so every… | Replace | | |
| HOME-04 | Evalve improves an AI agent, one tested change at a time. | Text | …worked. Evalve automates that cycle, trying change after change until the ~~agent~~ **agentic application** is measurably better. | Replace | | |
| HOME-05 | Use real conversations | Text | Evalve starts from real requests that users sent the ~~agent~~ **agentic application**, plus tests its developers write for what a good answer looks like. | Replace | | |
| HOME-06 | Measure where it stands | Text | Evalve sends the ~~agent~~ **agentic application** the same user requests again, several times each, to see how often it… | Replace | | |
| HOME-07 | Tested on StudyBot, a demo AI agent built for JavaScript tutoring. | Heading | Tested on StudyBot, a demo ~~AI agent~~ **agentic application** built for JavaScript tutoring. | Replace | | |

## Guides


### Quick Start (QS)

`/guides/quick-start/` · 21 to replace, 6 to decide

| ID | Section | Where | Change, in context | Type | OK? | Comment |
|---|---|---|---|---|---|---|
| QS-01 | Quick Start | Text | …end of this guide you’ll have Evalve running in your AWS account and your ~~agent~~ **agentic application**’s first session showing in the dashboard. | Replace | | |
| QS-02 | Quick Start | Text | Developers connect their ~~agents~~ **agentic applications** and run Loops. That is Part 2. | Replace | | |
| QS-03 | Before you start | Text | …Kitaru CLI, kitaru, with Kitaru’s skills and MCP tools, installed in your ~~agent~~ **agentic application**’s repository at the version of the Kitaru server. Get started shows how… | Replace | | |
| QS-04 | Before you start | Text | An ~~agent~~ **agentic application** whose code is in a Git repository and that you can wrap with a Kitaru… | Replace | | |
| QS-05 | Before you start | Text | …adapter. Kitaru, the replay engine Evalve is built on, replays your ~~agent~~ **agentic application** through that adapter, so Loops need one. Kitaru has adapters for… | Replace | | |
| QS-06 | Part 2: Connect your agent (developers) | Heading | Part 2: Connect your ~~agent~~ **agentic application** (developers) | Replace | | |
| QS-07 | Part 2: Connect your agent (developers) | Text | In the terminal where you work on your ~~agent~~ **agentic application**, set the Evalve server address and your key. | Replace | | |
| QS-08 | Part 2: Connect your agent (developers) | Text | Register your ~~agent~~ **agentic application** in Kitaru. Run these in your agent’s folder, where the kitaru command is… | Replace | | |
| QS-09 | Part 2: Connect your agent (developers) | Text | Register your agent in Kitaru. Run these in your ~~agent~~ **agentic application**’s folder, where the kitaru command is installed. | Replace | | |
| QS-10 | Part 2: Connect your agent (developers) | Text | kitaru agent list prints your ~~agent~~ **agentic application**’s ID. Replace &lt;command-that-runs-your-agent> with the command that starts… | Replace | | |
| QS-11 | Part 2: Connect your agent (developers) | Text | …Replace &lt;command-that-runs-your-agent> with the command that starts your ~~agent~~ **agentic application** from this folder. Kitaru runs it again each time it replays a session.… | Replace | | |
| QS-12 | Part 2: Connect your agent (developers) | Text | …folder. Kitaru runs it again each time it replays a session. Connect your ~~agent~~ **agentic application** shows the other way to register, with a prompt for your coding agent. | Replace | | |
| QS-13 | Part 2: Connect your agent (developers) | Text | Add a Kitaru adapter to your ~~agent~~ **agentic application**. Wrap your agent with the Kitaru adapter for your framework and pass the… | Replace | | |
| QS-14 | Part 2: Connect your agent (developers) | Text | Add a Kitaru adapter to your agent. Wrap your ~~agent~~ **agentic application** with the Kitaru adapter for your framework and pass the wrapper the agent… | Replace | | |
| QS-15 | Part 2: Connect your agent (developers) | Text | …agent with the Kitaru adapter for your framework and pass the wrapper the ~~agent ID~~ **agentic application ID** from step 6. Kitaru replays sessions by running the command from step 6,… | Decide | | |
| QS-16 | Part 2: Connect your agent (developers) | Text | …the command from step 6, so that command needs to start the wrapped ~~agent~~ **agentic application**. | Replace | | |
| QS-17 | Part 2: Connect your agent (developers) | Text | Record. Run your ~~agent~~ **agentic application** once with a made-up input, so you have a session to look at when you… | Replace | | |
| QS-18 | Part 2: Connect your agent (developers) | Text | …To start a Loop from the dashboard, your sessions must belong to the ~~agent version~~ **agentic application version** the Loop runs, because it estimates its cost from them. | Decide | | |
| QS-19 | Check that it worked | Text | To check this, open ~~Agents~~ **Agentic applications**, select your agent, select the Sessions tab and select a session. | Decide (dashboard label) | | |
| QS-20 | Check that it worked | Text | To check this, open Agents, select your ~~agent~~ **agentic application**, select the Sessions tab and select a session. | Replace | | |
| QS-21 | Check that it worked | Text | …session should open and show its input, its output and all the steps the ~~agent~~ **agentic application** took in between. That session is what Evalve replays in a Loop. | Replace | | |
| QS-22 | If something goes wrong | Text | Your ~~agent~~ **agentic application** is not on the Agents page: It is not registered in Kitaru yet. Do step 6… | Replace | | |
| QS-23 | If something goes wrong | Text | Your agent is not on the ~~Agents~~ **Agentic applications** page: It is not registered in Kitaru yet. Do step 6 and check that… | Decide (dashboard label) | | |
| QS-24 | If something goes wrong | Text | If you recorded with Kitaru: Check that your ~~agent~~ **agentic application** is wrapped with a Kitaru adapter (step 7), that you ran it, that… | Replace | | |
| QS-25 | If something goes wrong | Text | …that you ran it, that KITARU\_API\_URL and KITARU\_API\_KEY are set where the ~~agent~~ **agentic application** runs, and that the wrapper has the agent ID. | Replace | | |
| QS-26 | If something goes wrong | Text | …KITARU\_API\_KEY are set where the agent runs, and that the wrapper has the ~~agent ID~~ **agentic application ID**. | Decide | | |
| QS-27 | If something goes wrong | Text | If that doesn’t fix it, send your admin the ~~agent name~~ **agentic application name** and the time you imported or ran it. Leave passwords and API keys out of… | Decide | | |

### Deploy Evalve (DEP)

`/guides/admins/deploy-evalve/` · 2 to replace, 3 to decide

| ID | Section | Where | Change, in context | Type | OK? | Comment |
|---|---|---|---|---|---|---|
| DEP-01 | Deploy | Text | …is the session-replay engine that Evalve is built on top of. It takes ~~agent sessions~~ **agentic application sessions**, replays them with or without experiments and can apply evaluators to the… | Decide | | |
| DEP-02 | Deploy | Text | …ECR (Elastic Container Registry) repository named evalve-agent-images for ~~agent images~~ **agentic application images**. It also adds a security group for Loop tasks. See Architecture for how… | Decide | | |
| DEP-03 | Check that it worked | Text | Next you sign in and invite your team. A new deployment has no ~~agents~~ **agentic applications** and no demo data. The Agents page stays empty until a developer registers… | Replace | | |
| DEP-04 | Check that it worked | Text | …invite your team. A new deployment has no agents and no demo data. The ~~Agents~~ **Agentic applications** page stays empty until a developer registers an agent in Kitaru. | Decide (dashboard label) | | |
| DEP-05 | Check that it worked | Text | …no demo data. The Agents page stays empty until a developer registers an ~~agent~~ **agentic application** in Kitaru. | Replace | | |

### Run and maintain Evalve (RUN)

`/guides/admins/run-and-maintain/` · 2 to replace, 3 to decide

| ID | Section | Where | Change, in context | Type | OK? | Comment |
|---|---|---|---|---|---|---|
| RUN-01 | Take Evalve down and restore it | Text | The ECR repository with your ~~agent images~~ **agentic application images** | Decide | | |
| RUN-02 | Let Loop tasks reach other ports | Text | During a Loop, the ~~agent~~ **agentic application** runs on Loop task in AWS. A Loop task accepts no incoming connections and… | Replace | | |
| RUN-03 | Let Loop tasks reach other ports | Text | …out on TCP port 443 (HTTPS), which covers most LLM and web APIs. If the ~~agent~~ **agentic application** connects to something on another port, such as a PostgreSQL database on… | Replace | | |
| RUN-04 | If something goes wrong | Text | …Build the agent image again. after a restore. A restore does not check ~~agent images~~ **agentic application images**, and someone deleted an image or the repository by hand. Developers run… | Decide | | |
| RUN-05 | If something goes wrong | Text | …failed after a restore. This happens after three failed starts, when its ~~agent image~~ **agentic application image** is missing. Developers start a new Loop. | Decide | | |

### Get started (GET)

`/guides/devs/get-started/` · 6 to replace, 1 to decide

| ID | Section | Where | Change, in context | Type | OK? | Comment |
|---|---|---|---|---|---|---|
| GET-01 | Check your tools | Text | …with its daemon running, or Podman. You need one of them to build your ~~agent image~~ **agentic application image**. | Decide | | |
| GET-02 | Check your tools | Text | …skills and MCP tools. Your coding agent uses them to register your ~~agent~~ **agentic application** and to make cohorts and evaluators. Install them in your agent’s… | Replace | | |
| GET-03 | Check your tools | Text | …your agent and to make cohorts and evaluators. Install them in your ~~agent~~ **agentic application**’s repository, at the version of your Kitaru server. Ask your admin for… | Replace | | |
| GET-04 | Check your tools | Text | The installer adds kitaru[cli,mcp,worker] to your ~~agent~~ **agentic application**’s project with uv add, then runs kitaru setup. That installs Kitaru’s… | Replace | | |
| GET-05 | Check your tools | Text | …connection and sign-in checks fail until you sign in, in Connect your ~~agent~~ **agentic application**. | Replace | | |
| GET-06 | Next | Text | Connect your ~~agent~~ **agentic application** so its sessions show up in Evalve. | Replace | | |
| GET-07 | Next | Text | Connect your ~~agent~~ **agentic application** | Replace | | |

### Connect your agent (CON)

`/guides/devs/connect-your-agent/` · 32 to replace, 9 to decide

| ID | Section | Where | Change, in context | Type | OK? | Comment |
|---|---|---|---|---|---|---|
| CON-01 |  | Page title | Connect your ~~agent~~ **agentic application** | Replace | | |
| CON-02 | Connect your agent | Text | By the end of this guide you’ll have your ~~agent~~ **agentic application** registered in Kitaru, wrapped with a Kitaru adapter, and its first… | Replace | | |
| CON-03 | Before you start | Text | Your ~~agent~~ **agentic application**’s code is in a Git repository. | Replace | | |
| CON-04 | Before you start | Text | Your ~~agent~~ **agentic application** uses a framework Kitaru has an adapter for, or you can write a custom… | Replace | | |
| CON-05 | Before you start | Text | The Kitaru CLI, kitaru, in your ~~agent~~ **agentic application**’s environment. | Replace | | |
| CON-06 | Create an API key | Text | An API key lets your ~~agent~~ **agentic application** and your coding agent sign in to the Evalve server as you. Each developer… | Replace | | |
| CON-07 | Point your tools at Evalve | Text | In the environment where your ~~agent~~ **agentic application** runs and in the terminal where you run the kitaru commands below, set… | Replace | | |
| CON-08 | Register your agent in Kitaru | Heading | Register your ~~agent~~ **agentic application** in Kitaru | Replace | | |
| CON-09 | Register your agent in Kitaru | Text | A new deployment has no ~~agents~~ **agentic applications**. Register yours from the repository it lives in. You can do it with the… | Replace | | |
| CON-10 | With the Kitaru CLI | Text | Navigate to the directory that holds your ~~agent~~ **agentic application**’s code. | Replace | | |
| CON-11 | With the Kitaru CLI | Text | Register the ~~agent~~ **agentic application**. | Replace | | |
| CON-12 | With the Kitaru CLI | Text | Replace &lt;command-that-runs-your-agent> with the command that runs your ~~agent~~ **agentic application** from the directory you’re in. Kitaru runs this command again each time it… | Replace | | |
| CON-13 | With the Kitaru CLI | Text | List your ~~agents~~ **agentic applications**. | Replace | | |
| CON-14 | With the Kitaru CLI | Text | You’ll see your ~~agent~~ **agentic application** and its ID. You give that ID to your Kitaru adapter. Add a Kitaru adapter… | Replace | | |
| CON-15 | With a prompt for your coding agent | Text | In the Evalve dashboard, open ~~Agents~~ **Agentic applications** and select New agent. | Decide (dashboard label) | | |
| CON-16 | With a prompt for your coding agent | Text | In the Evalve dashboard, open Agents and select New ~~agent~~ **agentic application**. | Decide (dashboard label) | | |
| CON-17 | With a prompt for your coding agent | Text | Copy the prompt and paste it into your coding agent, in your ~~agent~~ **agentic application**’s repository. It connects the agent to Kitaru for you. | Replace | | |
| CON-18 | With a prompt for your coding agent | Text | …it into your coding agent, in your agent’s repository. It connects the ~~agent~~ **agentic application** to Kitaru for you. | Replace | | |
| CON-19 | Add a Kitaru adapter | Text | Loops need a Kitaru adapter in your ~~agent~~ **agentic application**’s code, even if you import your sessions. For a replay, a Kitaru worker… | Replace | | |
| CON-20 | Add a Kitaru adapter | Text | Wrap your ~~agent~~ **agentic application** with the Kitaru adapter for your framework. Kitaru has adapters for… | Replace | | |
| CON-21 | Add a Kitaru adapter | Text | Pass the adapter the ~~agent ID~~ **agentic application ID** from kitaru agent list. To tie sessions to one agent version, pass the… | Decide | | |
| CON-22 | Add a Kitaru adapter | Text | …the adapter the agent ID from kitaru agent list. To tie sessions to one ~~agent version~~ **agentic application version**, pass the agent version ID as well. | Decide | | |
| CON-23 | Add a Kitaru adapter | Text | …ID from kitaru agent list. To tie sessions to one agent version, pass the ~~agent version~~ **agentic application version** ID as well. | Decide | | |
| CON-24 | Add a Kitaru adapter | Text | Check that the command you registered runs your ~~agent~~ **agentic application** with the adapter. A command that skips the adapter has nothing to apply a… | Replace | | |
| CON-25 | Add a Kitaru adapter | Text | Kitaru also has importer-backed adapters. They wrap your ~~agent~~ **agentic application** and record each run by importing its trace from a tool such as Langfuse… | Replace | | |
| CON-26 | Add a Kitaru adapter | Text | …code, not your sessions: imported sessions work in Loops as long as your ~~agent~~ **agentic application**’s code uses your framework’s adapter or a custom one. | Replace | | |
| CON-27 | Get your sessions into Evalve | Text | Evalve shows and replays the sessions stored with Kitaru. Registering an ~~agent~~ **agentic application** does not add sessions. | Replace | | |
| CON-28 | Get your sessions into Evalve | Text | Record them. With the adapter in place, each run of your ~~agent~~ **agentic application** records a session. See Kitaru’s recording guide. | Replace | | |
| CON-29 | Get your sessions into Evalve | Text | Import them. If you already trace your ~~agent~~ **agentic application** with Langfuse, LangSmith, Braintrust, Logfire, Arize Phoenix or MLflow,… | Replace | | |
| CON-30 | Get your sessions into Evalve | Text | …To start a Loop from the dashboard, your sessions must belong to the ~~agent version~~ **agentic application version** the Loop runs, and at least one needs a cost, or token counts that Evalve… | Decide | | |
| CON-31 | Get your sessions into Evalve | Text | …and KITARU\_API\_KEY from Point your tools at Evalve where your ~~agent~~ **agentic application** runs, or where you run the import. Use data you do not mind storing. | Replace | | |
| CON-32 | Add a first session | Text | If you record, run your ~~agent~~ **agentic application** once with some mock/test input. | Replace | | |
| CON-33 | Check that it worked | Text | In the Evalve dashboard, open ~~Agents~~ **Agentic applications** and select your agent. | Decide (dashboard label) | | |
| CON-34 | Check that it worked | Text | In the Evalve dashboard, open Agents and select your ~~agent~~ **agentic application**. | Replace | | |
| CON-35 | Check that it worked | Text | You’ll see its input, its output and the steps the ~~agent~~ **agentic application** took. | Replace | | |
| CON-36 | If something goes wrong | Text | Your ~~agent~~ **agentic application** is not on the Agents page. It is not registered in Kitaru yet. Do the… | Replace | | |
| CON-37 | If something goes wrong | Text | Your agent is not on the ~~Agents~~ **Agentic applications** page. It is not registered in Kitaru yet. Do the registration step above,… | Decide (dashboard label) | | |
| CON-38 | If something goes wrong | Text | The session does not appear. Registering an ~~agent~~ **agentic application** adds no sessions. If you record, check that your agent is wrapped with a… | Replace | | |
| CON-39 | If something goes wrong | Text | …Registering an agent adds no sessions. If you record, check that your ~~agent~~ **agentic application** is wrapped with a Kitaru adapter. If you import, check that the import… | Replace | | |
| CON-40 | If something goes wrong | Text | …that KITARU\_API\_URL and KITARU\_API\_KEY are set in the place where the ~~agent~~ **agentic application** runs, and that your integration has the agent ID. Then run it again. | Replace | | |
| CON-41 | If something goes wrong | Text | …set in the place where the agent runs, and that your integration has the ~~agent ID~~ **agentic application ID**. Then run it again. | Decide | | |

### Install the Evalve MCP (MCP)

`/guides/devs/install-the-evalve-mcp/` · 3 to replace, 2 to decide

| ID | Section | Where | Change, in context | Type | OK? | Comment |
|---|---|---|---|---|---|---|
| MCP-01 | Before you start | Text | An API key from Connect your ~~agent~~ **agentic application**. | Replace | | |
| MCP-02 | Before you start | Text | Run every command in this guide in the folder that holds your ~~agent~~ **agentic application**’s pyproject.toml. uv add changes that project, and the Evalve MCP runs… | Replace | | |
| MCP-03 | Next | Text | Build your ~~agent image~~ **agentic application image**. | Decide | | |
| MCP-04 | Next | Text | Connect your ~~agent~~ **agentic application** | Replace | | |
| MCP-05 | Next | Text | Build your ~~agent image~~ **agentic application image** | Decide | | |

### Build your agent image (IMG)

`/guides/devs/build-your-agent-image/` · 21 to replace, 19 to decide

| ID | Section | Where | Change, in context | Type | OK? | Comment |
|---|---|---|---|---|---|---|
| IMG-01 |  | Page title | Build your ~~agent image~~ **agentic application image** | Decide | | |
| IMG-02 | Build your agent image | Text | By the end of this guide you’ll have an image of your ~~agent~~ **agentic application** in your Evalve image repository, a new agent version registered in… | Replace | | |
| IMG-03 | Build your agent image | Text | …you’ll have an image of your agent in your Evalve image repository, a new ~~agent version~~ **agentic application version** registered in Kitaru, and sessions recorded on that version. | Decide | | |
| IMG-04 | Build your agent image | Text | A Loop replays your recorded sessions against your ~~agent~~ **agentic application** in a container on AWS. Evalve builds that container from your committed… | Replace | | |
| IMG-05 | Build your agent image | Text | …your committed code, so you build the image once for each version of the ~~agent~~ **agentic application** you want to improve. | Replace | | |
| IMG-06 | Before you start | Text | Your ~~agent~~ **agentic application** is registered in Kitaru, which Connect your agent covers. A build that… | Replace | | |
| IMG-07 | Before you start | Text | Your agent is registered in Kitaru, which Connect your ~~agent~~ **agentic application** covers. A build that pushes checks that the agent exists before it builds… | Replace | | |
| IMG-08 | Before you start | Text | …which Connect your agent covers. A build that pushes checks that the ~~agent~~ **agentic application** exists before it builds anything. | Replace | | |
| IMG-09 | Before you start | Text | Your ~~agent~~ **agentic application**’s code is wrapped with a Kitaru adapter. The image runs that code in each… | Replace | | |
| IMG-10 | Before you start | Text | The ~~agent repository~~ **agentic application repository**, with every change committed. The image holds the current commit, so… | Decide | | |
| IMG-11 | Install the Evalve CLI | Text | Clone the Evalve deploy repository outside your ~~agent repository~~ **agentic application repository**. | Decide | | |
| IMG-12 | Install the Evalve CLI | Text | Check it, then go back to your ~~agent repository~~ **agentic application repository**. | Decide | | |
| IMG-13 | Check your Dockerfile | Text | Your ~~agent repository~~ **agentic application repository** needs a Dockerfile. Evalve checks the built image and refuses one that… | Decide | | |
| IMG-14 | Build and check, without pushing | Text | Replace &lt;agent-name> with the name of your ~~agent~~ **agentic application** in Kitaru. A command that starts with uv run must include --no-sync, for… | Replace | | |
| IMG-15 | Build, push and register | Text | Run the build. Replace each &lt;placeholder> with your own ~~agent~~ **agentic application**’s value. The table below explains each flag. | Replace | | |
| IMG-16 | Build, push and register | Table | The name of your ~~agent~~ **agentic application** in Kitaru. | Replace | | |
| IMG-17 | Build, push and register | Table | …command Kitaru runs for each replay, inside the image. It must run your ~~agent~~ **agentic application** with its Kitaru adapter. | Replace | | |
| IMG-18 | Build, push and register | Table | The time limit for one run of your ~~agent~~ **agentic application**, in seconds. | Replace | | |
| IMG-19 | Build, push and register | Table | The name of a tool your ~~agent~~ **agentic application** can call. Repeat it for each tool. | Replace | | |
| IMG-20 | Build, push and register | Table | The name of a Kitaru secret your ~~agent~~ **agentic application** needs, such as your model provider’s API key. Repeat it for each one. | Replace | | |
| IMG-21 | Build, push and register | Table | A plain setting, written NAME=value, such as the model name your ~~agent~~ **agentic application** reads. Repeat it for each one. | Replace | | |
| IMG-22 | Build, push and register | Text | …the image, pushes it to your image repository, and registers one new ~~agent version~~ **agentic application version** in Kitaru. It prints the agent name, the ID and number of the new agent… | Decide | | |
| IMG-23 | Build, push and register | Text | …repository, and registers one new agent version in Kitaru. It prints the ~~agent name~~ **agentic application name**, the ID and number of the new agent version, the image tag and digest,… | Decide | | |
| IMG-24 | Build, push and register | Text | …version in Kitaru. It prints the agent name, the ID and number of the new ~~agent version~~ **agentic application version**, the image tag and digest, and found or made for each secret. Copy the… | Decide | | |
| IMG-25 | Build, push and register | Text | …the image tag and digest, and found or made for each secret. Copy the ~~agent version~~ **agentic application version** ID. | Decide | | |
| IMG-26 | Build, push and register | Text | Each build registers a new ~~agent version~~ **agentic application version** from only the flags you give it. Give the full set every time. | Decide | | |
| IMG-27 | Build with your coding agent | Text | …your coding agent to run the build. With the Evalve MCP started in your ~~agent repository~~ **agentic application repository**, ask it to call evalve\_agent\_build with your agent name and run command:… | Decide | | |
| IMG-28 | Build with your coding agent | Text | …in your agent repository, ask it to call evalve\_agent\_build with your ~~agent name~~ **agentic application name** and run command: {"agent": "&lt;agent-name>", "command":… | Decide | | |
| IMG-29 | Add sessions on the new version | Text | …comes from the sessions in its cohort, and every one must belong to the ~~agent version~~ **agentic application version** you pick. Sessions recorded or imported before the build carry an older… | Decide | | |
| IMG-30 | Add sessions on the new version | Text | Record them. Give the new ~~agent version~~ **agentic application version** ID to your Kitaru adapter, the way its docs describe, so sessions are… | Decide | | |
| IMG-31 | Add sessions on the new version | Text | …sessions are labelled with the version that produced them. Then run your ~~agent~~ **agentic application** on a set of realistic inputs. | Replace | | |
| IMG-32 | Let a Loop try other models | Text | A Loop can change your ~~agent~~ **agentic application**’s model only to a model on the agent version’s model list. For now,… | Replace | | |
| IMG-33 | Let a Loop try other models | Text | A Loop can change your agent’s model only to a model on the ~~agent version~~ **agentic application version**’s model list. For now, Evalve can make that list only for agents that… | Decide | | |
| IMG-34 | Let a Loop try other models | Text | …agent version’s model list. For now, Evalve can make that list only for ~~agents~~ **agentic applications** that call OpenAI Chat Completions directly, with text output and function… | Replace | | |
| IMG-35 | Let a Loop try other models | Text | …Chat Completions directly, with text output and function calling. For an ~~agent~~ **agentic application** on any other model provider, a Loop can change the system prompt but not… | Replace | | |
| IMG-36 | Let a Loop try other models | Text | To make the list for an OpenAI ~~agent~~ **agentic application**, add --discover-openai-models to your full build command, next to the… | Decide | | |
| IMG-37 | Let a Loop try other models | Text | …Other models, such as gpt-4o-mini, are left off the list. Your ~~agent~~ **agentic application**’s own model is still the baseline, even if it is not on the list. | Replace | | |
| IMG-38 | Check that it worked | Text | The build printed a new ~~agent version~~ **agentic application version** ID and number. When you open New loop for your agent, the dashboard… | Decide | | |
| IMG-39 | Check that it worked | Text | …a new agent version ID and number. When you open New loop for your ~~agent~~ **agentic application**, the dashboard selects your newest agent version. | Replace | | |
| IMG-40 | Check that it worked | Text | …When you open New loop for your agent, the dashboard selects your newest ~~agent version~~ **agentic application version**. | Decide | | |

### Add an evaluator (EVA)

`/guides/devs/add-an-evaluator/` · 7 to replace, 1 to decide

| ID | Section | Where | Change, in context | Type | OK? | Comment |
|---|---|---|---|---|---|---|
| EVA-01 | Add an evaluator | Text | …have an evaluator registered in Kitaru that a Loop can use to grade your ~~agent~~ **agentic application**. | Replace | | |
| EVA-02 | Add an evaluator | Text | …your own when none of Kitaru’s evaluators check what matters for your ~~agent~~ **agentic application**. | Replace | | |
| EVA-03 | Before you start | Text | Your ~~agent~~ **agentic application** is connected. See Connect your agent. | Replace | | |
| EVA-04 | Before you start | Text | Your agent is connected. See Connect your ~~agent~~ **agentic application**. | Replace | | |
| EVA-05 | Write an evaluator | Text | To have your coding agent draft one instead, open your ~~agent~~ **agentic application** in the Evalve dashboard, open Evaluators, select New evaluator, and paste… | Replace | | |
| EVA-06 | Use the evaluator in a Loop | Text | …The list also leaves out evaluators that you scoped to a different ~~agent~~ **agentic application**. | Replace | | |
| EVA-07 | Check that it worked | Text | Open New loop for your ~~agent~~ **agentic application**. Your evaluator appears in the list. When you start a Loop with it, the… | Replace | | |
| EVA-08 | Next | Text | Build your ~~agent image~~ **agentic application image** | Decide | | |

### Run your first Loop (LOOP)

`/guides/devs/run-your-first-loop/` · 7 to replace, 16 to decide

| ID | Section | Where | Change, in context | Type | OK? | Comment |
|---|---|---|---|---|---|---|
| LOOP-01 | Run your first Loop | Text | By the end of this guide you’ll have started a Loop on your ~~agent~~ **agentic application** and be following it in the dashboard. | Replace | | |
| LOOP-02 | Run your first Loop | Text | A Loop replays your recorded sessions against your ~~agent~~ **agentic application**, tries one change at a time, and stops when a change reaches your target… | Replace | | |
| LOOP-03 | Before you start | Text | A built ~~agent version~~ **agentic application version**. See Build your agent image. | Decide | | |
| LOOP-04 | Before you start | Text | A built agent version. See Build your ~~agent image~~ **agentic application image**. | Decide | | |
| LOOP-05 | Before you start | Text | Sessions recorded or imported on that ~~agent version~~ **agentic application version**. See Add sessions on the new version. | Decide | | |
| LOOP-06 | Before you start | Text | The Evalve MCP installed in your ~~agent repository~~ **agentic application repository**, KITARU\_API\_KEY set, and your coding agent started there. | Decide | | |
| LOOP-07 | Make a cohort | Text | …set of sessions a Loop replays. Every session in it must belong to the ~~agent version~~ **agentic application version** you built, whether you recorded or imported it. | Decide | | |
| LOOP-08 | Make a cohort | Text | Open your ~~agent~~ **agentic application** in the dashboard, open Sessions and select New cohort. | Replace | | |
| LOOP-09 | Make a cohort | Text | Paste the prompt into your coding agent, in your ~~agent repository~~ **agentic application repository**. | Decide | | |
| LOOP-10 | Set up the Loop | Text | In the Evalve dashboard, open ~~Agents~~ **Agentic applications** and select your agent. | Decide (dashboard label) | | |
| LOOP-11 | Set up the Loop | Text | In the Evalve dashboard, open Agents and select your ~~agent~~ **agentic application**. | Replace | | |
| LOOP-12 | Set up the Loop | Table | …you will recognize. The dashboard warns you when a running Loop on this ~~agent~~ **agentic application** already has the name, and the backend refuses it. | Replace | | |
| LOOP-13 | Set up the Loop | Table | ~~Agent version~~ **Agentic application version** | Decide (dashboard label) | | |
| LOOP-14 | Set up the Loop | Table | The sessions Evalve replays. Pick one whose sessions all belong to the ~~agent version~~ **agentic application version** above, whether recorded or imported. | Decide | | |
| LOOP-15 | Set up the Loop | Table | …Model, or both. A model change needs the model list from Build your ~~agent image~~ **agentic application image**. | Decide | | |
| LOOP-16 | Start the Loop | Text | Paste the prompt into your coding agent, in your ~~agent repository~~ **agentic application repository**. | Decide | | |
| LOOP-17 | Follow the Loop | Text | Open your ~~agent~~ **agentic application** in the dashboard, select the Loop tab and open your Loop. You’ll see its… | Replace | | |
| LOOP-18 | Know the limits before you start | Text | Loop tasks can reach port 443 only. If your ~~agent~~ **agentic application** needs another port, such as a database port, ask your admin to add it.… | Replace | | |
| LOOP-19 | Know the limits before you start | Text | …The model must belong to a provider whose key is attached to the ~~agent version~~ **agentic application version**. | Decide | | |
| LOOP-20 | If something goes wrong | Text | …&lt;version> has no agent image. Build one with evalve build. See Build your ~~agent image~~ **agentic application image**. | Decide | | |
| LOOP-21 | If something goes wrong | Text | …&lt;version> records no commit, so the Loop cannot get a draft PR. Build the ~~agent version~~ **agentic application version** again, or approve the setup again with Create a draft PR unchecked. | Decide | | |
| LOOP-22 | If something goes wrong | Text | …on this agent version. Not every session in the cohort belongs to this ~~agent version~~ **agentic application version**, or none of them has a usable cost. Record or import sessions on the… | Decide | | |
| LOOP-23 | If something goes wrong | Text | …or none of them has a usable cost. Record or import sessions on the ~~agent version~~ **agentic application version** (see Add sessions on the new version) and make a cohort from them. | Decide | | |

### Read the result (RES)

`/guides/devs/read-the-result/` · 4 to replace, 1 to decide

| ID | Section | Where | Change, in context | Type | OK? | Comment |
|---|---|---|---|---|---|---|
| RES-01 | Open the result | Text | In the Evalve dashboard, open your ~~agent~~ **agentic application** and select the Loop tab. | Replace | | |
| RES-02 | Read the numbers | Text | Evalve changes nothing in your ~~agent~~ **agentic application** | Replace | | |
| RES-03 | Read the numbers | Text | The Loop only changes its own copy. Your ~~agent~~ **agentic application** stays as it was until you apply the winning change. | Replace | | |
| RES-04 | Apply the winning change | Text | …alone. It makes a branch named evalve-loop-&lt;loop-id> from the commit your ~~agent version~~ **agentic application version** was built from and commits one change that sets the agent’s system prompt… | Decide | | |
| RES-05 | Apply the winning change | Text | …your agent version was built from and commits one change that sets the ~~agent~~ **agentic application**’s system prompt to the winning prompt. | Replace | | |

## Text that is not visible on the page

These do not show in the review view, but they say "agent" too. Decide whether the rename covers them.

| Where | Kind | Text | OK? | Comment |
|---|---|---|---|---|
| `src/content/docs/case-study/architecture.mdx:67` | Diagram description for screen readers | …The backend starts and stops Fargate containers, which pull **agent** images from Amazon ECR." />… | | |
| `src/content/docs/case-study/architecture.mdx:123` | Diagram description for screen readers | …label="On the developer’s laptop, the Evalve MCP builds an **agent** image from the agent repository. It gets a push c… | | |
| `src/content/docs/case-study/architecture.mdx:123` | Diagram description for screen readers | …per’s laptop, the Evalve MCP builds an agent image from the **agent** repository. It gets a push credential from the Ev… | | |
| `src/content/docs/case-study/architecture.mdx:123` | Diagram description for screen readers | …mage to Amazon ECR, and registers the image digest as a new **agent** version in the Kitaru server." />… | | |
| `src/content/docs/case-study/architecture.mdx:173` | Diagram description for screen readers | …bel="The Evalve backend starts a Fargate container from the **agent** image in Amazon ECR. Inside it, a Supervisor star… | | |
| `src/content/docs/case-study/architecture.mdx:173` | Diagram description for screen readers | …play. Workers claim Replays from the Kitaru server, run the **agent** on a saved session, score the result with evaluat… | | |
| `src/content/docs/case-study/architecture.mdx:173` | Diagram description for screen readers | …sion, score the result with evaluators and report back. The **agent** and any LLM-as-judge call model providers outside… | | |
| `src/content/docs/case-study/how-evalve-works.mdx:3` | Page description | …description: How Evalve automates testing **agent** changes, and the principles behind it.… | | |
| `src/content/docs/case-study/index.mdx:3` | Page description | …description: How Evalve takes an **AI agent** from failing to passing by running the improvemen… | | |
| `src/content/docs/case-study/why-evalve.mdx:3` | Page description | …description: Why testing **agent** changes by hand is slow.… | | |
| `src/content/docs/guides/devs/add-an-evaluator.md:3` | Page description | …description: Write and register an evaluator for your **agent**, including an LLM judge that gets its API key on… | | |
| `src/content/docs/guides/devs/build-your-agent-image.md:3` | Page description | …description: Build, check and register an image of your **agent** so Evalve can replay it in a Loop on AWS.… | | |
| `src/content/docs/guides/devs/connect-your-agent.md:3` | Page description | …description: Create an API key, register your **agent** in Kitaru, add a Kitaru adapter and see its first… | | |
| `src/content/docs/guides/devs/install-the-evalve-mcp.md:3` | Page description | …description: Add the Evalve MCP to your **agent** repository so your coding agent can build images… | | |
| `src/content/docs/guides/devs/read-the-result.md:3` | Page description | …ed, what it cost, and how to get a winning change into your **agent**.… | | |
| `src/content/docs/guides/quick-start.md:3` | Page description | …description: Deploy Evalve to your AWS account and see your **agent**'s first session in the dashboard.… | | |
| `src/content/docs/index.mdx:3` | Page description | …description: A dashboard for testing and improving **AI agents** on Kitaru.… | | |
| `astro.config.mjs:24` | Page description | …description: 'A dashboard for testing and improving **AI agents** on Kitaru.',… | | |

## Also affected

| Item | Note | OK? | Comment |
|---|---|---|---|
| Guide URLs | `/guides/devs/connect-your-agent/` and `/guides/devs/build-your-agent-image/`. Renaming them breaks existing links unless redirects are added. | | |
| Sidebar labels | "Connect your agent" and "Build your agent image" in the Guides sidebar follow the page titles (CON-01, IMG-01). | | |
| Glossary link | The case study links to `/glossary/#agent`. Renaming the Glossary entry (GLO-01) changes that anchor. | | |
| Runtime diagram | Four labels run past their boxes with the longer wording (the Diagram rows under Runtime on Architecture). They need shorter wording or wider boxes. | | |
| Text that is not on the site today | The commented-out "How a Loop runs" section in `how-evalve-works.mdx`, its diagram text in `src/components/archmap/diagrams/loop/loop.md`, and the unused `GuidingPrinciples.astro` figure all say "agent". | | |
