---
title: Get started
description: Sign in to the Evalve dashboard with your admin's invitation and check the tools you need.
---

By the end of this guide you'll be signed in to the Evalve dashboard and have the tools the next guides use.

## Before you start

Ask your admin for two things:

* The Evalve dashboard address, which looks like `https://dashboard.<hostname>`.
* Your invitation link.

If you are also the admin, do [Deploy Evalve](../../admins/deploy-evalve/) and [Sign in and invite your team](../../admins/invite-your-team/) first.

## Sign in

1. Open your invitation link.

2. Set your password when the page asks for it.

3. Go to the Evalve dashboard address and sign in. Bookmark it for next time.

4. Open **Agents**.

   A new deployment has no agents, so the page is empty. You'll register yours in the next guide.

:::note[Two dashboards]
Your admin has two addresses. `https://dashboard.<hostname>` is the Evalve dashboard, where you work: agents, Loops, evaluators and your API keys. `https://<hostname>` is Kitaru's own dashboard, the Bundled dashboard, where admins invite people. You only need the first one.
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

5. The Kitaru CLI, `kitaru`, in your agent's environment. It comes with the `kitaru[cli]` package that Kitaru's agent integration uses.

   ```sh
   kitaru --help
   ```

6. A coding agent. The Evalve MCP's setup command writes a Claude Code configuration, so these guides use Claude Code.

:::caution[To confirm]
Whether other coding agents can use the Evalve MCP, and how to set them up.
:::

## Check that it worked

You can sign in at the Evalve dashboard address and open **Agents**, and each tool above prints a version or a help text.

## If something goes wrong

* **Your invitation link expired, or the dashboard does not load.** Contact your admin with the address you tried. Leave passwords and invitation links out of the message.
* **You cannot sign in.** Check that you are using `https://dashboard.<hostname>` and the password you set from the invitation link.

## Next

[Connect your agent](../connect-your-agent/) so its sessions show up in Evalve.
