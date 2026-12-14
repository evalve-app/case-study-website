---
title: Get started
description: Sign in to the Evalve dashboard with your admin's invitation and check the tools you need.
---

By the end of this guide you'll be signed in to the Evalve dashboard and have the tools the next guides use.

## Before you start

Ask your admin for two things:

* The Evalve dashboard address, which looks like `https://dashboard.<kitaru-server-hostname>`.
* Your invitation link.

If you are also the admin, do [Deploy Evalve](../../admins/deploy-evalve/) and [Sign in and invite your team](../../admins/invite-your-team/) first.

## Sign in

1. Open your invitation link.

2. Set your password when the page asks for it.

3. Go to the Evalve dashboard address and sign in. Bookmark it for next time.

4. Open **Agents**.

   A new deployment has no agents, so the page is empty. You'll register yours in the next guide.

:::note[Two dashboards]
Your admin has two addresses. `https://dashboard.<kitaru-server-hostname>` is the Evalve dashboard, where you work: agents, Loops, evaluators and your API keys. `https://<kitaru-server-hostname>` is Kitaru's own dashboard, the Bundled dashboard, where admins invite people. You only need the first one.
:::

## Check your tools

You'll use these in the later guides. Check each one now so a missing tool does not stop you halfway.

1. Python 3.11.4 or newer.

   ```sh
   python3 --version
   ```

2. Git.

   ```sh
   git --version
   ```

3. uv, the Python package manager Evalve uses. Install it with the [uv installation guide](https://docs.astral.sh/uv/) if you do not have it.

   ```sh
   uv --version
   ```

4. Docker with its daemon running, or Podman. You need one of them to [build your agent image](../build-your-agent-image/).

   ```sh
   docker --version
   ```

5. The Kitaru CLI, `kitaru`, with Kitaru's skills and MCP tools. Your coding agent uses them to register your agent and to make cohorts and evaluators. Install them in your agent's repository, at the version of your Kitaru server. Ask your admin for the version.

   ```sh
   curl -fsSL https://kitaru.ai/install | bash -s -- --version <kitaru-version> --server https://<kitaru-server-hostname>
   ```

   `<kitaru-server-hostname>` is the hostname of the Kitaru server that Evalve runs on. It is your Evalve dashboard address without `https://dashboard.`. For example, if your dashboard is at `https://dashboard.203-0-113-10.sslip.io`, use `203-0-113-10.sslip.io`. The installer adds `kitaru[cli,mcp,worker]` to your agent's project with `uv add`, then runs `kitaru setup`. That installs Kitaru's skills and adds a `kitaru` entry to `.mcp.json` for Claude Code. Run it again to upgrade. The [Kitaru installation guide](https://docs.zenml.io/kitaru/getting-started/installation) lists every option.

   Check the install:

   ```sh
   kitaru doctor
   ```

   It checks the CLI and the skills. Its server connection and sign-in checks fail until you sign in, in [Connect your agent](../connect-your-agent/).

   :::caution[To confirm]
   How a dev finds the Kitaru server version before installing. `kitaru status` reports compatibility, but only after the CLI is installed and signed in.
   :::

6. A coding agent. The Evalve MCP's setup command writes a Claude Code configuration, so these guides use Claude Code.

:::caution[To confirm]
Whether other coding agents can use the Evalve MCP, and how to set them up.
:::

## Check that it worked

You can sign in at the Evalve dashboard address and open **Agents**, and each tool above prints a version or a help text.

## If something goes wrong

* **Your invitation link expired, or the dashboard does not load.** Contact your admin with the address you tried. Leave passwords and invitation links out of the message.
* **You cannot sign in.** Check that you are using `https://dashboard.<kitaru-server-hostname>` and the password you set from the invitation link.

## Next

[Connect your agent](../connect-your-agent/) so its sessions show up in Evalve.
