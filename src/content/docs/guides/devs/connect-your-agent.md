---
title: Connect your agent
description: Create an API key, register your agent in Kitaru and see its first session in the dashboard.
---

By the end of this guide you'll have your agent registered in Kitaru and its first [session](../../../glossary/#session) showing in the Evalve dashboard.

## Before you start

* You are signed in to the Evalve dashboard. See [Get started](../get-started/).
* Your agent's code is in a Git repository, and your agent records its sessions with [Kitaru](../../../glossary/#kitaru), the replay engine Evalve is built on. If this is your agent's first Kitaru integration, follow the adapter setup for your framework in the [Kitaru recording guide](https://docs.zenml.io/kitaru/adapters/record-in-production). Then come back and use the Evalve address and key from this guide.
* The Kitaru CLI, `kitaru`, in your agent's environment.
* The Evalve server address. It is the dashboard address without `dashboard.`, so `https://<hostname>`.

## Create an API key

An API key lets your agent and your coding agent sign in to the Evalve server as you. Each dev makes their own.

1. In the Evalve dashboard, open **Settings**.

2. Under **API keys**, enter a name in **Name of the new key**. Pick one you will recognize later, such as `studybot-laptop`.

3. Select **Create key**.

4. Select **Copy key**.

   The dashboard shows the key once. Paste it somewhere safe before you leave the page.

## Point your tools at Evalve

In the environment where your agent runs, and in the terminal where you run the `kitaru` commands below, set these two values.

```sh
export KITARU_API_URL=https://<hostname>
export KITARU_API_KEY=<your-api-key>
```

Replace `<hostname>` with your Evalve hostname and `<your-api-key>` with the key you copied.

## Register your agent in Kitaru

A new deployment has no agents. Register yours from the repository it lives in. You can do it with the Kitaru CLI or with a prompt for your coding agent.

### With the Kitaru CLI

1. Open the folder that holds your agent's code.

2. Sign in to the server.

   ```sh
   kitaru login https://<hostname>
   ```

   A `kitaru login` expires. For long-running use, rely on the `KITARU_API_URL` and `KITARU_API_KEY` values you set above.

3. Register the agent.

   ```sh
   kitaru agent register <agent-name> \
     --command '<command-that-starts-your-agent>' \
     --working-dir "$PWD" \
     --timeout-seconds 300 \
     --description '<one line about your agent>'
   ```

   StudyBot, the sample agent in the case study, uses `--command "uv run python -m app.kitaru_entry"`.

4. List your agents.

   ```sh
   kitaru agent list
   ```

   You'll see your agent and its ID. Give that ID to your integration. StudyBot reads it from `KITARU_AGENT_ID` in its `backend/.env`, and records nothing until the variable is set.

### With a prompt for your coding agent

1. In the Evalve dashboard, open **Agents** and select **New agent**.

2. Copy the prompt and paste it into your coding agent, in your agent's repository. It connects the agent to Kitaru for you.

:::caution[To confirm]
The prompt asks your coding agent to use a skill named `evalve-investigation`. Kitaru's skill for this work is named `kitaru-investigation`, and `kitaru setup` is expected to install it. If your coding agent says it has no `evalve-investigation` skill, tell it to use `kitaru-investigation`.
:::

## Record a session

1. If your integration takes a Kitaru agent ID or agent version ID, use the one registered in Evalve.

2. Run your agent once with a made-up input. Use data you do not mind storing.

## Check that it worked

1. In the Evalve dashboard, open **Agents** and select your agent.

2. Open the **Sessions** tab and select the newest session.

   You'll see its input, its output and the steps the agent took.

The sessions you record here are what Evalve replays in a [Loop](../../../glossary/#loop).

## If something goes wrong

* **Your agent is not on the Agents page.** It is not registered in Kitaru yet. Do the registration step above, and check that `KITARU_API_URL` points at this deployment.
* **The session does not appear.** Check that `KITARU_API_URL` and `KITARU_API_KEY` are set in the place where the agent runs, and that your integration has the agent ID. Then run it again.
* **It still does not appear.** Send your admin the agent name and the time you ran it. Leave passwords and API keys out of the message.
* **You lost the key.** Create a new one under **Settings**. To remove a key you no longer use, select **Revoke** next to it.

## Next

[Install the Evalve MCP](../install-the-evalve-mcp/) so your coding agent can run Loops.
