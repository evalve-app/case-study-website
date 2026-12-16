---
title: Add an evaluator
description: Write and register an evaluator for your agent, including an LLM judge that gets its API key on AWS.
---

By the end of this section you'll have an evaluator registered in Kitaru that a Loop can use to grade your agent. 

If you need an [LLM judge](../../../glossary/#llm-as-judge), this section will also get its API key when it runs on AWS.

An [evaluator](../../../glossary/#eval--evaluation) is a check that scores one recorded [session](../../../glossary/#session). A [Loop](../../../glossary/#loop) replays your sessions with a change, then runs each selected evaluator on the result. Kitaru ships built-in evaluators, but you can write your own when none of Kitaru's evaluators check what matters for your agent.

There are two kinds, and they differ in one way that matters on AWS:

* A **deterministic evaluator** runs plain code, such as counting tool calls. It needs no key.
* An **LLM judge** calls a model provider to grade a session. On AWS it needs a key, and the key can come from only one place. See [If you're using an LLM judge](#if-youre-using-an-llm-judge).

## Before you start

* Your agent is connected. See [Connect your agent](../connect-your-agent/).
* The Kitaru CLI, `kitaru`, in your terminal, with `KITARU_API_URL` and `KITARU_API_KEY` set as in that guide.
* For an LLM judge, an API key for the judge's provider. One default connection per provider serves the whole team, so ask your admin before you add one.

## How a Loop reads an evaluator's result

* An evaluator gives each session a verdict, pass or fail (the result's `passed` field). A result with no verdict is an N/A.
* If an evaluator gives a session an N/A in the [Control](../../../glossary/#control), it does not count for that session in any later [Run](../../../glossary/#run). Where an evaluator does apply, an N/A after the Control counts as a fail.
* A session passes in a Run when every evaluator that applies to it passes.
* An evaluator that applies to no session is dropped from the Loop entirely. If none of the evaluators apply to any of the sessions in a Loop, then the Loop ends as an error.

## Write an evaluator

Write, test and register the evaluator with Kitaru's [Write an evaluator](https://docs.zenml.io/kitaru/guides/write-an-evaluator) guide. It covers the starter script, what an evaluator receives and returns, and the `kitaru evaluator` commands.

To have your coding agent draft one instead, open your agent in the Evalve dashboard, open **Evaluators**, select **New evaluator**, and paste the prompt into your coding agent.

For a Loop, list every package your evaluator imports in the `# /// script` block, including a judge's provider SDK. A Loop task installs nothing else for your evaluator. Pin the versions you tested.

```python
# /// script
# dependencies = ["<package>==<version>"]
# ///
```

### If you're using an LLM judge

An LLM judge is an evaluator that calls a model provider, so it needs an API key. A Loop task on AWS holds no provider keys, has no AWS role and reads nothing from AWS Secrets Manager. The only way a judge gets its key there is from a **provider connection** stored in Kitaru, which Kitaru puts in the judge's environment.

Kitaru's guides cover the setup. [Write an evaluator](https://docs.zenml.io/kitaru/guides/write-an-evaluator) shows a judge, [Judge evaluations](https://docs.zenml.io/kitaru/guides/judge-evaluations) shows the connection schema and how to register with it, and [Provider connections](https://docs.zenml.io/kitaru/guides/provider-connections) covers creating and updating connections. For a Loop, a judge also has to follow these rules:

1. **Read the key from an environment variable,** as your provider's SDK normally does.

2. **Register the judge with `--provider` and `--connection-schema` the first time.** The connection schema names the environment variable that holds the key.

   ```sh
   kitaru evaluator register <judge-name> \
     --script <judge-script>.py --entrypoint evaluate \
     --provider <provider-name> --connection-schema <connection-schema>.json
   ```

   :::caution[Do this the first time]
   `kitaru evaluator version register` has no `--provider` or `--connection-schema` flags. A judge registered without them runs with no key on AWS. To fix one, register a new evaluator with a new name. The start check does not catch this, because it only looks for a connection when the evaluator declares a connection schema.
   :::

3. **Store the key as the provider's default connection.** Kitaru also lets a worker hold the key itself, but a Loop task on AWS has no key of its own, so use a connection.

   ```sh
   kitaru connection create <connection-name> --evaluator <evaluator-name> --default
   ```

   A Loop uses the provider's default connection unless you give it a `connection_id`. A provider has one default, shared by the whole team, and a new default replaces the old one. Ask your admin before you add one.

4. **Keep every secret when you change a key.** `kitaru connection update --set-secret` replaces all the stored secret values, so include every secret you want to keep.

## Use the evaluator in a Loop

In the **New loop** form, evaluators appear as `name@version`. Kitaru's built-in evaluators stay hidden until you select **Show `N` built-in Kitaru evaluators**. The list also leaves out evaluators that you scoped to a different agent.

A Loop pins one version of each evaluator. After you change an evaluator and register a new version with `kitaru evaluator version register`, select the new version when you set up your next Loop.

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

* **`The evaluator <name> needs a connection for the provider <provider>.`** The evaluator has a connection schema, but no default connection exists for its provider. Create one, as in step 3 of [If you're using an LLM judge](#if-youre-using-an-llm-judge), or give a `connection_id` when you start the Loop.
* **The judge runs and its provider call fails.** The judge was probably registered without `--provider` and `--connection-schema`. Register a new evaluator with both, and select it in the Loop.
* **The evaluator fails with an import error.** Add the package to the `# /// script` block, register the next version and select it.
* **You updated one secret and the others vanished.** `kitaru connection update --set-secret` replaces all stored secrets. Send every secret again.

## Next

[Run your first Loop](../run-your-first-loop/).
