---
title: Connect your agent
description: Create an API key, register your agent in Kitaru and see its first session in the dashboard.
---

By the end of this guide you'll have your agent registered in Kitaru and its first [session](../../../glossary/#session) showing in the Evalve dashboard.

## Before you start

* You are signed in to the Evalve dashboard. See [Get started](../get-started/).
* Your agent's code is in a Git repository. [Kitaru](../../../glossary/#kitaru), the replay engine Evalve is built on, records your agent's sessions through an adapter that you add to your code. [Record your agent's sessions](#record-your-agents-sessions) below explains how, and links to the [Kitaru recording guide](https://docs.zenml.io/kitaru/adapters/record-in-production).
* The Kitaru CLI, `kitaru`, in your agent's environment.
* The Evalve server address. It is the dashboard address without `dashboard.`, so `https://<kitaru-server-hostname>`.

## Create an API key

An API key lets your agent and your coding agent sign in to the Evalve server as you. Each dev makes their own.

1. In the Evalve dashboard, open **Settings**.

2. Under **API keys**, enter a name in **Name of the new key**. Pick one you will recognize later, such as `my-laptop`.

3. Select **Create key**.

4. Select **Copy key**.

   The dashboard shows the key once. Paste it somewhere safe before you leave the page.

## Point your tools at Evalve

In the environment where your agent runs, and in the terminal where you run the `kitaru` commands below, set these two values.

```sh
export KITARU_API_URL=https://<kitaru-server-hostname>
export KITARU_API_KEY=<your-api-key>
```

Replace `<kitaru-server-hostname>` with your Kitaru server's hostname, the Evalve dashboard address without `https://dashboard.`, and `<your-api-key>` with the key you copied.

## Register your agent in Kitaru

A new deployment has no agents. Register yours from the repository it lives in. You can do it with the Kitaru CLI or with a prompt for your coding agent.

### With the Kitaru CLI

1. Open the folder that holds your agent's code.

2. Sign in to the server.

   ```sh
   kitaru login https://<kitaru-server-hostname>
   ```

   A `kitaru login` expires. For long-running use, rely on the `KITARU_API_URL` and `KITARU_API_KEY` values you set above.

3. Register the agent.

   ```sh
   kitaru agent register <agent-name> \
     --command '<command-that-runs-your-agent>' \
     --working-dir "$PWD" \
     --timeout-seconds 300 \
     --description '<one line about your agent>'
   ```

   Replace `<command-that-runs-your-agent>` with the command that runs your agent, with its Kitaru wrapper, from this folder. Kitaru runs this command again each time it replays a session.

4. List your agents.

   ```sh
   kitaru agent list
   ```

   You'll see your agent and its ID. Give that ID to your Kitaru integration, the way its docs describe. The next section shows where it goes.

### With a prompt for your coding agent

1. In the Evalve dashboard, open **Agents** and select **New agent**.

2. Copy the prompt and paste it into your coding agent, in your agent's repository. It connects the agent to Kitaru for you.

:::caution[To confirm]
The prompt asks your coding agent to use a skill named `evalve-investigation`. Kitaru's skill for this work is named `kitaru-investigation`, and `kitaru setup` is expected to install it. If your coding agent says it has no `evalve-investigation` skill, tell it to use `kitaru-investigation`.
:::

## Record your agent's sessions

Registering an agent does not record anything. Registration gives Kitaru the agent's identity and a run spec, which is the command and folder that Kitaru uses to replay your agent. Sessions are recorded by code inside your agent. So your agent has to be wrapped with a Kitaru adapter, or you import traces from a tool you already use.

### If your framework has an adapter

Kitaru has adapters for PydanticAI, LangGraph and the OpenAI Agents SDK in Python, and for Mastra and the Vercel AI SDK in TypeScript. You wrap your framework's agent and pass the wrapper the agent ID from `kitaru agent list`. This is Kitaru's example for PydanticAI:

```python
import os
import uuid

from pydantic_ai import Agent
from kitaru_pydantic_ai import KitaruAgent

agent = Agent(
    "openai:gpt-5.4", name="support-agent", system_prompt="You resolve support tickets."
)

support = KitaruAgent(agent, agent_id=uuid.UUID(os.environ["KITARU_AGENT_ID"]))

result = support.run_sync("Refund order #4821.")
```

In this example the ID comes from an environment variable that you set yourself and pass to the wrapper. To tie sessions to one agent version, pass `agent_version_id` as well. The [Kitaru recording guide](https://docs.zenml.io/kitaru/adapters/record-in-production) covers each framework, the adapter packages to install and what happens if the server is unreachable.

### If your framework has no adapter

Kitaru's docs give two ways to get sessions in:

* **Import your traces.** If you already use Langfuse, LangSmith, Braintrust, Logfire, Arize Phoenix or MLflow, Kitaru can import those traces. Your agent's code does not change. See Kitaru's [guide to importing traces](https://docs.zenml.io/kitaru/import-your-traces/import-your-traces.md).
* **Build a project-local adapter.** An adapter is ordinary code that calls Kitaru's recording API. Kitaru's `kitaru-adapter-builder` skill can generate one. See Kitaru's [custom adapter page](https://docs.zenml.io/kitaru/adapters/custom.md).

### What the registered command must do

For a replay, a Kitaru worker runs the `--command` you registered and feeds it the recorded inputs. The wrapper in your code applies the changes a Loop tries, such as a new system prompt or model, and answers tool calls from the recording. So the command has to run your agent with its wrapper. A command that skips the wrapper has nothing to apply those changes.

:::caution[To confirm]
Evalve Loops change an agent's system prompt or model and replay its tool calls. Kitaru rejects a replay when the registered agent version cannot apply those changes. Check that your agent applies them, particularly if its sessions were only imported, before you rely on it for a Loop.
:::

### Record a session

1. If your integration takes a Kitaru agent ID or agent version ID, use the one registered in Evalve.

2. Run your agent once with a made-up input. Use data you do not mind storing.

## Check that it worked

1. In the Evalve dashboard, open **Agents** and select your agent.

2. Open the **Sessions** tab and select the newest session.

   You'll see its input, its output and the steps the agent took.

You can also list recorded sessions from the terminal.

```sh
kitaru session list --agent <agent-name> --origin recorded --size 5
```

The sessions you record here are what Evalve replays in a [Loop](../../../glossary/#loop).

## If something goes wrong

* **Your agent is not on the Agents page.** It is not registered in Kitaru yet. Do the registration step above, and check that `KITARU_API_URL` points at this deployment.
* **The session does not appear.** Registering an agent records nothing, so check that your agent is wrapped with a Kitaru adapter. Then check that `KITARU_API_URL` and `KITARU_API_KEY` are set in the place where the agent runs, and that your integration has the agent ID. Then run it again.
* **It still does not appear.** Send your admin the agent name and the time you ran it. Leave passwords and API keys out of the message.
* **You lost the key.** Create a new one under **Settings**. To remove a key you no longer use, select **Revoke** next to it.

## Next

[Install the Evalve MCP](../install-the-evalve-mcp/) so your coding agent can run Loops.
