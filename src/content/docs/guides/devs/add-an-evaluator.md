---
title: Add an evaluator
description: Write and register an evaluator for your agent, including an LLM judge that gets its API key on AWS.
---

By the end of this guide you'll have an evaluator registered in Kitaru that a Loop can use to grade your agent. If you need an [LLM judge](../../../glossary/#llm-as-judge), it will also get its API key when it runs on AWS.

An [evaluator](../../../glossary/#eval--evaluation) is a check that scores one recorded [session](../../../glossary/#session). A [Loop](../../../glossary/#loop) replays your sessions with a change, then runs each selected evaluator on the result. Kitaru ships built-in evaluators. Write your own when none of them checks what matters for your agent.

There are two kinds, and they differ in one way that matters on AWS:

* A **deterministic evaluator** runs plain code, such as counting tool calls. It needs no key.
* An **LLM judge** calls a model provider to grade a session. On AWS it needs a key, and the key can come from only one place. See [Write an LLM judge for AWS](#write-an-llm-judge-for-aws).

## Before you start

* Your agent is connected. See [Connect your agent](../connect-your-agent/).
* The Kitaru CLI, `kitaru`, in your terminal, with `KITARU_API_URL` and `KITARU_API_KEY` set as in that guide.
* For an LLM judge, an API key for the judge's provider. One default connection per provider serves the whole team, so ask your admin before you add one.

:::note[Kitaru version]
The commands in this guide match Kitaru 0.27.6. Other versions can differ. For example, newer Kitaru docs mention a `kitaru evaluator update` command that 0.27.6 does not have.
:::

## How a Loop reads an evaluator's result

* An evaluator gives each session a verdict, pass or fail. A result with no verdict is an N/A.
* The [Control](../../../glossary/#control) Experiment decides where an evaluator applies. If an evaluator gives a session an N/A in the Control, it does not count for that session in any later [Run](../../../glossary/#run). Where an evaluator does apply, an N/A after the Control counts as a fail.
* A session passes in a Run when every evaluator that applies to it passes.
* An evaluator that applies to no session is dropped from the Loop. If no evaluator applies to any session, the Loop ends as an error.

## Write a deterministic evaluator

1. Create a starter script.

   ```sh
   kitaru evaluator scaffold <evaluator-name>
   ```

   This writes a Python file in the current folder.

2. Edit the script. An evaluator is a function, usually named `evaluate`, that receives a `SessionView` and returns an `EvaluationResult`. This one passes when the agent called a refund tool:

   ```python
   from kitaru.task.evaluator import EvaluationResult, SessionView


   def evaluate(session: SessionView, **params) -> EvaluationResult:
       refund_calls = [
           node
           for node in session.nodes
           if node.node_type == "tool_call" and node.tool_name == "refund_payment"
       ]
       return EvaluationResult(
           name="refund_issued",
           score=bool(refund_calls),
           passed=bool(refund_calls),
           explanation=f"{len(refund_calls)} refund tool call(s) in the session",
       )
   ```

   `session.session` holds the session's inputs, outputs and metadata. `session.nodes` lists its steps, each with a type, a tool name, a status, and its inputs and outputs. You can return one result or a list of results.

3. If your script needs packages, list them in a `# /// script` block at the top of the file.

   ```python
   # /// script
   # dependencies = ["<package>==<version>"]
   # ///
   ```

   A Loop task installs nothing else for your evaluator, so every package it imports must be in this block. Pin the versions you tested.

4. Check that the script loads.

   ```sh
   kitaru evaluator test <script>.py --entrypoint evaluate
   ```

   This loads the script and checks the function's signature. It does not run `evaluate`.

5. Register the evaluator.

   ```sh
   kitaru evaluator register <evaluator-name> --script <script>.py --entrypoint evaluate
   ```

   Add `--agent-id <agent-uuid>` to limit the evaluator to one agent. Without it, the evaluator is available to every agent.

To change the script later, register the next version:

```sh
kitaru evaluator version register <evaluator-name> --script <script>.py --entrypoint evaluate
```

A Loop pins one version of each evaluator, so select the new version when you set up your next Loop.

## Write an LLM judge for AWS

A Loop task on AWS holds no provider keys, has no AWS role and reads nothing from AWS Secrets Manager. Kitaru gives a judge its key by putting the values from a **provider connection** in the judge's environment. Kitaru does this only when the judge was registered with a provider and a connection schema. Setting it up takes four steps.

1. Write the judge. It reads its key from the environment, as the model provider's SDK normally does. This one asks OpenAI whether a reply is professional:

   ```python
   # /// script
   # dependencies = ["openai>=2"]
   # ///
   from kitaru.task.evaluator import EvaluationResult, SessionView
   from openai import OpenAI


   def evaluate(session: SessionView, **params) -> EvaluationResult:
       reply = str(session.session.outputs or "")
       verdict = (
           OpenAI()
           .responses.create(
               model=params.get("judge_model", "gpt-5-nano"),
               input=f"Customer-support reply:\n{reply}\n\n"
               "Is this reply professional? yes/no, one reason.",
           )
           .output_text
       )
       ok = verdict.strip().lower().startswith("yes")
       return EvaluationResult(name="tone", score=ok, passed=ok, explanation=verdict)
   ```

   `OpenAI()` reads `OPENAI_API_KEY` from the environment. Test the script with `kitaru evaluator test`, as above.

2. Write a connection schema. This is a JSON Schema file that names the environment variables the judge reads. Save it as `openai_connection.schema.json`:

   ```json
   {
     "type": "object",
     "properties": {
       "OPENAI_API_KEY": { "type": "string", "writeOnly": true }
     },
     "required": ["OPENAI_API_KEY"]
   }
   ```

   Each property is an environment variable. `writeOnly` marks a secret, so Kitaru hides it when it asks for the value and never shows it back.

   :::note[About this file]
   The Kitaru docs do not describe the format of this file. This is the shape the Evalve pilot uses for an OpenAI judge.
   :::

3. Register the judge with the provider and the schema.

   ```sh
   kitaru evaluator register <judge-name> \
     --script <judge-script>.py --entrypoint evaluate \
     --provider openai --connection-schema openai_connection.schema.json
   ```

   :::caution[Do this the first time]
   `kitaru evaluator version register` has no `--provider` or `--connection-schema` flags, and Kitaru 0.27.6 has no `kitaru evaluator update`. A judge registered without them runs with no key on AWS. To fix one, register a new evaluator with a new name. The start check does not catch this, because it only looks for a connection when the evaluator declares a connection schema.
   :::

4. Create a connection for the provider and make it the default.

   ```sh
   kitaru connection create <connection-name> --evaluator <judge-name> --default
   ```

   Kitaru asks for each value in the schema and hides the secret ones. `--default` makes this the default connection for the provider. A provider has one default, and a new default replaces the old one. A Loop uses the default unless you give it a `connection_id`.

   To avoid the prompts, pass the values as flags:

   ```sh
   kitaru connection create <connection-name> --provider openai \
     --set-secret OPENAI_API_KEY=<your-api-key> --default
   ```

   Use `--set-secret` for keys and `--set` for plain values. Kitaru stores `--set` values unencrypted.

   :::caution[To confirm]
   The Kitaru docs show this flag form for other providers. This exact command for OpenAI has not been run.
   :::

   To change a key later, run `kitaru connection update <connection-name> --set-secret OPENAI_API_KEY=<new-key>`. `--set-secret` replaces all the stored secret values, so include every secret you want to keep.

Kitaru encrypts the secret values and never prints them. `kitaru connection get <connection-name>` shows only the names of the keys that are set.

:::tip[Why there is no other way]
Provider keys on AWS come only from Kitaru, as a secret on the agent version for your agent and as a connection for your judges. Evalve stores no provider keys itself.
:::

### Judge cost

Evalve counts a judge's cost against your Loop's budget.

* When your coding agent starts a Loop, it gives Evalve the model ID that each judge calls. It looks for the model in the evaluator's config or code, and asks you if it cannot find one. If nothing says, it sends `unknown` and Evalve estimates the cost.
* A judge can report its token counts so the charge is exact. Before it returns its verdict, it sends one report of all its provider calls to `POST /evalve/v1/evaluator-tasks/{task_id}/usage`, with the Kitaru task's bearer token. Each call lists an ID, the provider, the exact model ID, and the input and output tokens. Without a report, Evalve estimates the cost.

The full format is in the [Judge usage reporting](https://github.com/evalve-app/evalve-backend#judge-usage-reporting) section of the `evalve-backend` README.

## Use the evaluator in a Loop

In the **New loop** form, evaluators appear as `name@version`. Kitaru's built-in evaluators stay hidden until you select **Show N built-in Kitaru evaluators**, where N is how many there are. The list also leaves out evaluators that you scoped to a different agent.

## Check that it worked

1. List your evaluators.

   ```sh
   kitaru evaluator list
   ```

   You'll see your evaluator. In the dashboard, open **Evaluators** to see its name, description, scope and latest version.

2. For an LLM judge, list your connections.

   ```sh
   kitaru connection list
   ```

   You'll see a connection for the judge's provider.

3. Open **New loop** for your agent. Your evaluator appears in the list. When you start a Loop with it, the start check finds the connection.

## If something goes wrong

* **`The evaluator <name> needs a connection for the provider <provider>.`** The evaluator has a connection schema, but no default connection exists for its provider. Do step 4, or give a `connection_id` when you start the Loop.
* **The judge runs and its provider call fails.** The judge was probably registered without `--provider` and `--connection-schema`. Register a new evaluator with both, and select it in the Loop.
* **The evaluator is missing from New loop.** It may be a built-in one, which is hidden by default, or scoped to another agent. Run `kitaru evaluator list` to check.
* **The evaluator fails with an import error.** Add the package to the `# /// script` block, register the next version and select it.
* **You updated one secret and the others vanished.** `kitaru connection update --set-secret` replaces all stored secrets. Send every secret again.

## Next

[Run your first Loop](../run-your-first-loop/).
