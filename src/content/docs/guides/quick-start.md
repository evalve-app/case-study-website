---
title: Quick Start
description: Deploy Evalve to your AWS account and see your agent's first session in the dashboard.
---

By the end of this guide you'll have Evalve running in your AWS account and your agent's first [session](../../glossary/#session) showing in the dashboard.

Two roles share the work:

* **Admins** set up the AWS infrastructure and invite teammates. That is Part 1.
* **Developers** connect their agents and run Loops. That is Part 2.

On a one-person team you are both, so do the parts in order. If your admin already set up Evalve, skip to [Part 2](#part-2-connect-your-agent-developers).

## Before you start

* An AWS account you can create servers and databases in. If you're interested in costs see [what Evalve costs](../admins/before-you-install/#what-evalve-costs).
* Python 3.11.4 or newer, Git, uv, the AWS CLI v2 (2.32.0 or newer) and Terraform 1.11 or newer. [Before you install](../admins/before-you-install/) shows how to install and check each one.
* For developers, the Kitaru CLI, `kitaru`, with Kitaru's skills and MCP tools, installed in your agent's repository at the version of the Kitaru server. [Get started](../devs/get-started/#check-your-tools) shows how to install and check it.

* An agent whose code is in a Git repository and that you can wrap with a Kitaru adapter. [Kitaru](../../glossary/#kitaru), the replay engine Evalve is built on, replays your agent through that adapter, so Loops need one. Kitaru has adapters for PydanticAI, LangGraph, the OpenAI Agents SDK, Mastra and the Vercel AI SDK, and you can write a custom one for another framework. The [Kitaru recording guide](https://docs.zenml.io/kitaru/adapters/record-in-production) covers each framework.

## Part 1: Set up Evalve (admins)

1. Clone the Evalve deploy repository and open it.

   ```sh
   git clone https://github.com/evalve-app/evalve-deploy.git
   cd evalve-deploy
   ```

   If you clone over SSH, use `git@github.com:evalve-app/evalve-deploy.git`.

2. Install the Evalve CLI from the folder you are in.

   ```sh
   uv tool install .
   ```

   Run `evalve --help`. You'll see the list of Evalve commands.

3. Sign in to AWS.

   ```sh
   aws login --profile evalve
   ```

   Follow the sign-in that opens in your browser. Evalve uses the `evalve` profile unless you pass `--profile <your-aws-profile>`.

4. Deploy Evalve.

   ```sh
   evalve up --server-type t3.small --database-class db.t4g.micro
   ```

   `--server-type` is the size of the EC2 server and `--database-class` is the size of the RDS (Relational Database Service) database. Both are required the first time. These sizes are examples.

   :::note[TODO(?)]
   Should we keep the caution not below or should be abstract this out and let the user troubleshoot this?
   :::

   :::caution[Free plan accounts]
   AWS rejected the default seven-day database backup retention on a Free plan pilot account. If yours does too, add `--backup-retention-days 1` and run the command again.
   :::

5. Enter your monthly cost estimate when `up` asks for it *(`Reviewed monthly AWS estimate in USD before credits:`)*.

  :::note[TODO(?)]
  Keep this cost estimate and/or the AWS Pricing Calucator link below?
  :::
   For these sizes, the estimate was $36.27 (on November 10, 2026). Check current rates with the [AWS Pricing Calculator](https://calculator.aws/).

6. Read the account, region, resources and estimate that `up` prints. Once confirmed, answer with `y` to apply Evalve to your AWS account.

7. Wait for `up` to print two addresses. Copy both.

   * `https://<server-hostname>` is the Bundled dashboard, Kitaru's own dashboard. Admins use it to invite people.
   * `https://dashboard.<server-hostname>` is the Evalve dashboard, where developers work.

8. Print the default login.

   ```sh
   evalve credentials
   ```

   You'll see the `default` username and password. Open `https://<server-hostname>` and sign in with them.

9. Invite a teammate in the Bundled dashboard.

   * Navigate to **Settings > Members**.
   * Select **Create User** and enter a username.
   * Select **Invite User** and copy the invitation link.

   Send the teammate that link and the Evalve dashboard address.

## Part 2: Connect your agent (developers)

1. Open your invitation link and set your password.

2. Sign in at the Evalve dashboard address from your admin, `https://dashboard.<server-hostname>`.

3. Open **Settings**. Under **API keys**, enter a name in **Name of the new key** and select **Create key**.

4. Select **Copy key**.

   The dashboard shows the key once, so copy it (ideally to somewhere private and secure) before you leave the page.

5. In the terminal where you work on your agent, set the Evalve server address and your key.

   ```sh
   export KITARU_API_URL=https://<server-hostname>
   export KITARU_API_KEY=<your-api-key>
   ```

   `<server-hostname>` is the Evalve dashboard address without `dashboard.`.

6. Register your agent in Kitaru. Run these in your agent's folder, where the `kitaru` command is installed.

   ```sh
   kitaru login https://<server-hostname>
   kitaru agent register <agent-name> \
     --command '<command-that-runs-your-agent>' \
     --working-dir "$PWD" \
     --timeout-seconds 300 \
     --description '<one line about your agent>'
   kitaru agent list
   ```

    `kitaru agent list` prints your agent's ID. Replace `<command-that-runs-your-agent>` with the command that starts your agent from this folder. Kitaru runs it again each time it replays a session. [Connect your agent](../devs/connect-your-agent/) shows the other way to register, with a prompt for your coding agent.


7. Add a Kitaru adapter to your agent. Wrap your agent with the Kitaru adapter for your framework and pass the wrapper the agent ID from step 6. Kitaru replays sessions by running the command from step 6, so that command needs to start the wrapped agent.

   Loops need this step, even if you import your sessions. The adapter applies the changes a Loop tries, such as a new system prompt or model, and answers tool calls from the recording. [Add a Kitaru adapter](../devs/connect-your-agent/#add-a-kitaru-adapter) has the details.

8. Get your sessions into Kitaru. Use either way, or both:

   * **Record.** Run your agent once with a made-up input, so you have a session to look at when you [check that it worked](#check-that-it-worked).
   * **Import your traces.** If you already use a tracing tool such as Langfuse or LangSmith, import those traces to bring in your history. To start a Loop from the dashboard, your sessions must belong to the agent version the Loop runs, because it estimates its cost from them.

   [Get your sessions into Evalve](../devs/connect-your-agent/#get-your-sessions-into-evalve) has the details for both.

## Check that it worked

After step 8, your sessions now appear in the Evalve dashboard.

To check this, open **Agents**, select your agent, select the **Sessions** tab and select a session.

The session should open and show its input, its output and all the steps the agent took in between. That session is what Evalve replays in a [Loop](../../glossary/#loop).

## If something goes wrong

* **`evalve up` stops before it finishes:** Run the same command with the same options again. [Deploy Evalve](../admins/deploy-evalve/) lists the known failures.
* **Your agent is not on the Agents page:** It is not registered in Kitaru yet. Do step 6 and check that `KITARU_API_URL` points at this deployment.
* **Your sessions do not appear:**
  * *If you imported your traces:* Check that the import finished and that `KITARU_API_URL` points at this deployment. Kitaru's [guide to importing traces](https://docs.zenml.io/kitaru/import-your-traces/import-your-traces.md) covers each tool.
  * *If you recorded with Kitaru:* Check that your agent is wrapped with a Kitaru adapter (step 7), that you ran it, that `KITARU_API_URL` and `KITARU_API_KEY` are set where the agent runs, and that the wrapper has the agent ID.

  If that doesn't fix it, send your admin the agent name and the time you imported or ran it. Leave passwords and API keys out of the message.

## Next

* [Install the Evalve MCP](../devs/install-the-evalve-mcp/) so your coding agent can run Loops.
* [Case study: How Evalve works](../../case-study/#how-evalve-works) explains what runs on AWS and why.
