---
title: Quick Start
description: Deploy Evalve to your AWS account and see your agent's first session in the dashboard.
---

By the end of this guide you'll have Evalve running in your AWS account and your agent's first [session](../../glossary/#session) showing in the dashboard.

Two roles share the work:

* **Admins** set up the AWS infrastructure and invite teammates. That is Part 1.
* **Devs** connect their agents and run Loops. That is Part 2.

On a one-person team you are both, so do the parts in order. If your admin already set up Evalve, skip to [Part 2](#part-2-connect-your-agent-devs).

## Before you start

* An AWS account you can create servers and databases in. If you're interested in costs see [what Evalve costs](../admins/before-you-install/#what-evalve-costs).
* Python 3.11.4 or newer, Git, uv, the AWS CLI v2 (2.32.0 or newer) and Terraform 1.11 or newer. [Before you install](../admins/before-you-install/) shows how to install and check each one.
* For devs, the Kitaru CLI, `kitaru`, with Kitaru's skills and MCP tools, installed in your agent's repository at the version of the Kitaru server. [Get started](../devs/get-started/#check-your-tools) shows how to install and check it.

:::note[TODO(?)]
Should we include the below bullet for Kitaru recording? Or, is this something that we abstract out and assume the user can set this up if they wish. The assumption is that a user will likely import their traces, right?
:::
* An agent whose code is in a Git repository. [Kitaru](../../glossary/#kitaru), the replay engine Evalve is built on, records its sessions through an adapter that you add to your code. If you want to record sessions through Kitaru you'll need to have this set up first, otherwise you can import existing traces. The [Kitaru recording guide](https://docs.zenml.io/kitaru/adapters/record-in-production) covers how to set up this recordingeach framework.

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

5. Enter your monthly cost estimate when `up` asks for it. The prompt is `Reviewed monthly AWS estimate in USD before credits:`.

  :::note[TODO(?)]
  Keep this cost estimate and/or the AWS Pricing Calucator link below?
  :::
   For these sizes, the estimate was $36.27 (on November 10, 2026). Check current rates with the [AWS Pricing Calculator](https://calculator.aws/).

6. Read the account, region, resources and estimate that `up` prints. Once confirmed, answer with `y` to apply Evalve to your AWS account.

7. Wait for `up` to print two addresses. Copy both.

   * `https://<kitaru-server-hostname>` is the Bundled dashboard, Kitaru's own dashboard. Admins use it to invite people.
   * `https://dashboard.<kitaru-server-hostname>` is the Evalve dashboard, where devs work.

8. Print the default login.

   ```sh
   evalve credentials
   ```

   You'll see the `default` username and a bootstrap password. Open `https://<kitaru-server-hostname>` and sign in with them.

9. Invite a teammate in the Bundled dashboard.

   * Navigate to **Settings > Members**.
   * Select **Create User** and enter a username.
   * Select **Invite User** and copy the invitation link.

   Send the teammate that link and the Evalve dashboard address.

## Part 2: Connect your agent (devs)

1. Open your invitation link and set your password.

2. Sign in at the Evalve dashboard address from your admin, `https://dashboard.<kitaru-server-hostname>`.

3. Open **Settings**. Under **API keys**, enter a name in **Name of the new key** and select **Create key**.

4. Select **Copy key**.

   The dashboard shows the key once, so copy it (ideally to somewhere private and secure) before you leave the page.

5. In the terminal where you work on your agent, set the Evalve server address and your key.

   ```sh
   export KITARU_API_URL=https://<kitaru-server-hostname>
   export KITARU_API_KEY=<your-api-key>
   ```

   `<kitaru-server-hostname>` is the Evalve dashboard address without `dashboard.`.

6. Register your agent in Kitaru. Run these in your agent's folder, where the `kitaru` command is installed.

   ```sh
   kitaru login https://<kitaru-server-hostname>
   kitaru agent register <agent-name> \
     --command '<command-that-runs-your-agent>' \
     --working-dir "$PWD" \
     --timeout-seconds 300 \
     --description '<one line about your agent>'
   kitaru agent list
   ```

   `kitaru agent list` prints your agent's ID. Replace `<command-that-runs-your-agent>` with the command that runs your agent, with its Kitaru wrapper. Kitaru runs it again each time it replays a session. [Connect your agent](../devs/connect-your-agent/) shows the other way to register, with a prompt for your coding agent.

7. Make your agent record its sessions. Registering does not record anything. Wrap your agent with the Kitaru adapter for your framework and pass the wrapper the agent ID from step 6. If your framework has no adapter, import your traces from the tool you already use. [Record your agent's sessions](../devs/connect-your-agent/#record-your-agents-sessions) has the details.

8. Run your agent once with a made-up input.

9. In the Evalve dashboard, open **Agents** and select your agent. Open the **Sessions** tab and select the newest session.

## Check that it worked

The session opens with its input, its output and the steps the agent took. That recorded session is what Evalve replays in a [Loop](../../glossary/#loop).

A new deployment has no agents until one is registered in Kitaru, so the **Agents** page is empty until step 6.

## If something goes wrong

* **`evalve up` stops before it finishes.** Run the same command with the same options again. [Deploy Evalve](../admins/deploy-evalve/) lists the known failures.
* **Your agent is not on the Agents page.** It is not registered in Kitaru yet. Do step 6 and check that `KITARU_API_URL` points at this deployment.
* **Your session does not appear.** Check that your agent is wrapped with a Kitaru adapter (step 7), that `KITARU_API_URL` and `KITARU_API_KEY` are set where the agent runs, and that your integration has the agent ID. If all three are right, send your admin the agent name and the time you ran it. Leave passwords and API keys out of the message.
* **Your invitation link expired.** Ask your admin for a new one.

## Next

* [Install the Evalve MCP](../devs/install-the-evalve-mcp/) so your coding agent can run Loops.
* [Case study: How Evalve works](../../case-study/#how-evalve-works) explains what runs on AWS and why.
