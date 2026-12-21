---
title: Connect your agent
description: Create an API key, register your agent in Kitaru, add a Kitaru adapter and see its first session in the dashboard.
---

By the end of this guide you'll have your agent registered in Kitaru, wrapped with a Kitaru adapter, and its first [session](../../../glossary/#session) showing in the Evalve dashboard.

## Before you start

* You are signed in to the Evalve dashboard. See [Get started](../get-started/).
* Your agent's code is in a Git repository.
* Your agent uses a framework Kitaru has an adapter for, or you can write a custom adapter. See [Add a Kitaru adapter](#add-a-kitaru-adapter).
* The Kitaru CLI, `kitaru`, in your agent's environment.
* The Evalve server address. It is the dashboard address without `dashboard.`, so `https://<server-hostname>`.

## Create an API key

An API key lets your agent and your coding agent sign in to the Evalve server as you. Each developer makes their own.

1. In the Evalve dashboard, open **Settings**.

2. Under **API keys**, enter a name in **Name of the new key**. Pick one you will recognize later, such as `my-laptop`.

3. Select **Create key**.

4. Select **Copy key**.

   The dashboard shows the key once. Paste it somewhere safe before you leave the page.

## Point your tools at Evalve

In the environment where your agent runs and in the terminal where you run the `kitaru` commands below, set these two values:

```sh
export KITARU_API_URL=https://<server-hostname>
export KITARU_API_KEY=<your-api-key>
```

Replace `<server-hostname>` with your Kitaru server's hostname and `<your-api-key>` with the key you copied.

## Register your agent in Kitaru

A new deployment has no agents. Register yours from the repository it lives in. You can do it with the Kitaru CLI or with a prompt to your coding agent.

### With the Kitaru CLI

1. Navigate to the directory that holds your agent's code.

2. Sign in to the server with:

   ```sh
   kitaru login https://<server-hostname>
   ```

3. Register the agent.

   ```sh
   kitaru agent register <agent-name> \
     --command '<command-that-runs-your-agent>' \
     --working-dir "$PWD" \
     --timeout-seconds 300 \
     --description '<one line about your agent>'
   ```

   Replace `<command-that-runs-your-agent>` with the command that runs your agent from the directory you're in. Kitaru runs this command again each time it replays a session.

4. List your agents.

   ```sh
   kitaru agent list
   ```

   You'll see your agent and its ID. You give that ID to your Kitaru adapter. [Add a Kitaru adapter](#add-a-kitaru-adapter) shows where it goes.

### With a prompt for your coding agent

1. In the Evalve dashboard, open **Agents** and select **New agent**.

2. Copy the prompt and paste it into your coding agent, in your agent's repository. It connects the agent to Kitaru for you.

## Add a Kitaru adapter

Loops need a Kitaru adapter in your agent's code, even if you import your sessions. For a Replay, a Kitaru worker runs the `--command` you registered and feeds it the recorded inputs. The adapter applies the changes a Loop tries, such as a new system prompt or model, and answers tool calls from the recording. Without an adapter, a Loop's Replays cannot apply those changes. Kitaru cannot check this from the command you registered, so it is up to you.

1. Wrap your agent with the Kitaru adapter for your framework. Kitaru has adapters for PydanticAI, LangGraph and the OpenAI Agents SDK in Python, and for Mastra and the Vercel AI SDK in TypeScript. See Kitaru's [recording guide](https://docs.zenml.io/kitaru/adapters/record-in-production). For another framework, build your own adapter with Kitaru's [custom adapter page](https://docs.zenml.io/kitaru/adapters/custom.md).

2. Pass the adapter the agent ID from `kitaru agent list`. To tie sessions to one agent version, pass the agent version ID as well.

3. Check that the command you registered runs your agent with the adapter. A command that skips the adapter has nothing to apply a Loop's changes.

:::caution[Use your framework's adapter, not an importer-backed one]
Kitaru also has importer-backed adapters. They wrap your agent and record each run by importing its trace from a tool such as Langfuse or LangSmith after the run ends, so they never see the model or tool calls as they happen. That means they cannot apply a Loop's changes. This is about the adapter in your code, not your sessions: imported sessions work in Loops as long as your agent's code uses your framework's adapter or a custom one.
:::

## Get your sessions into Evalve

Evalve shows and replays the sessions stored with Kitaru. Registering an agent does not add sessions.

You can get sessions in with either of two ways, or both. Kitaru's docs cover both:

* **Record them.** With the adapter in place, each run of your agent records a session. See Kitaru's [recording guide](https://docs.zenml.io/kitaru/adapters/record-in-production).
* **Import them.** If you already trace your agent with Langfuse, LangSmith, Braintrust, Logfire, Arize Phoenix or MLflow, Kitaru can import those traces, so your history is there from the start. A Loop replays imported sessions through your adapter, the same as recorded ones. To start a Loop from the dashboard, your sessions must belong to the agent version the Loop runs, and at least one needs a cost, or token counts that Evalve can price. Once you've built that version, you can [record or import sessions on it](../build-your-agent-image/#add-sessions-on-the-new-version). See Kitaru's [guide to importing traces](https://docs.zenml.io/kitaru/import-your-traces/import-your-traces.md).

Either way, send the sessions to this deployment. Set `KITARU_API_URL` and `KITARU_API_KEY` from [Point your tools at Evalve](#point-your-tools-at-evalve) where your agent runs, or where you run the import. Use data you do not mind storing.

### Add a first session

* **If you record**, run your agent once with some mock/test input.
* **If you import**, import a few traces.

## Check that it worked

1. In the Evalve dashboard, open **Agents** and select your agent.

2. Open the **Sessions** tab and select the newest session.

   You'll see its input, its output and the steps the agent took.

You can also list sessions from the terminal:

```sh
kitaru session list --agent <agent-name> --size 5
```

The sessions you add here are what Evalve replays in a [Loop](../../../glossary/#loop).

## If something goes wrong

* **Your agent is not on the Agents page.** It is not registered in Kitaru yet. Do the registration step above, and check that `KITARU_API_URL` points at this deployment.
* **The session does not appear.** Registering an agent adds no sessions. If you record, check that your agent is wrapped with a Kitaru adapter. If you import, check that the import finished without errors. Then check that `KITARU_API_URL` and `KITARU_API_KEY` are set in the place where the agent runs, and that your integration has the agent ID. Then run it again.
* **You lost the key.** Create a new one under **Settings**. To remove a key you no longer use, select **Revoke** next to it.

## Next

[Install the Evalve MCP](../install-the-evalve-mcp/) so your coding agent can run Loops.
