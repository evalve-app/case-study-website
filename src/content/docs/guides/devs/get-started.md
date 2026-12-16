---
title: Get started
description: Sign in to the Evalve dashboard with your admin's invitation and check the tools you need.
---

By the end of this guide you'll be signed in to the Evalve dashboard and have the tools the next guides use.

## Before you start

Ask your admin for two things:

* The Evalve dashboard address, which looks like `https://dashboard.<server-hostname>`.
* Your invitation link.

If you are also the admin, do [Deploy Evalve](../../admins/deploy-evalve/) and [Sign in and invite your team](../../admins/invite-your-team/) first.

From here you can sign in:

1. Open your invitation link.

2. Set your password when the page asks for it.

3. Go to the Evalve dashboard address and sign in for the first time.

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
   curl -fsSL https://kitaru.ai/install | bash -s -- --version <kitaru-version> --server https://<server-hostname>
   ```

   `<server-hostname>` is the hostname of the Kitaru server that Evalve runs on. It is your Evalve dashboard address without `dashboard.` prepended to `<server-hostname>`. For example, if your dashboard is at `https://dashboard.203-0-113-10.sslip.io`, use `203-0-113-10.sslip.io`. 
   
   The installer adds `kitaru[cli,mcp,worker]` to your agent's project with `uv add`, then runs `kitaru setup`. That installs Kitaru's skills and adds the Kitaru MCP to each coding agent it finds, such as Claude Code, Codex, Cursor and Windsurf. For any other coding agent, it prints the configuration to add yourself. If you install a coding agent later, run `uv run kitaru setup` again. Run the installer again to upgrade. The [Kitaru installation guide](https://docs.zenml.io/kitaru/getting-started/installation) lists every option.

   Check the install:

   ```sh
   kitaru doctor
   ```

   It checks the CLI and the skills. Its server connection and sign-in checks fail until you sign in, in [Connect your agent](../connect-your-agent/).

6. A coding agent that supports MCP servers, such as Claude Code, Codex or Cursor.

## If something goes wrong

* **Your invitation link expired, or the dashboard does not load.** Contact your admin with the address you tried.
* **You cannot sign in.** Check that you are using `https://dashboard.<server-hostname>` and the password you set from the invitation link.

## Next

[Connect your agent](../connect-your-agent/) so its sessions show up in Evalve.
