---
title: Install the Evalve MCP
description: Add the Evalve MCP to your agent repository so your coding agent can build images and run Loops.
---

By the end of this guide you'll have the Evalve [MCP](../../../glossary/#mcp) tools available in your coding agent.

The Evalve MCP runs on your computer. Your coding agent starts it, and it talks to your Evalve server with your own API key. It never runs on AWS.

## Before you start

* An API key from [Connect your agent](../connect-your-agent/).
* The Evalve server address, `https://<kitaru-server-hostname>`.
* Python 3.11.4 or newer and uv. See [Get started](../get-started/#check-your-tools).
* Claude Code installed.

Run every command in this guide in the folder that holds your agent's `pyproject.toml`. `uv add` changes that project, `evalve-mcp setup` writes `.mcp.json` in the current folder, and you start Claude Code from the same folder.

## Install

1. Read the version of your Evalve backend. This route needs no sign-in.

   ```sh
   curl https://<kitaru-server-hostname>/evalve/health
   ```

   You'll see a reply with `version` and `image`, and `"database": "ok"` when the backend can reach its database. Note the `version`.

2. Add the package from the Git tag that matches that version.

   ```sh
   uv add "evalve-mcp @ git+https://github.com/evalve-app/evalve-backend@v<version>#subdirectory=evalve-mcp"
   ```

   Replace `<version>` with the version from step 1, and keep the `v`. If the version is `0.10.0`, the tag is `v0.10.0`. The tag pins the MCP to your backend's version. The package is not on PyPI.

   :::caution[To confirm]
   `uv add` needs a project. If your agent repository has no `pyproject.toml`, run `uv init` first. This has not been checked.
   :::

3. Write the Claude Code configuration.

   ```sh
   uv run evalve-mcp setup --server https://<kitaru-server-hostname>/evalve
   ```

   This adds an `evalve` entry to `.mcp.json` in the current folder. It creates the file if it is missing and changes only the `evalve` entry. If the file is not valid JSON, the command stops and changes nothing. The entry holds no key, so it is safe to commit.

4. Set your API key in the environment where you start Claude Code.

   ```sh
   export KITARU_API_KEY=<your-api-key>
   ```

   This is the same variable Kitaru uses. The MCP sends it to the backend as a Bearer token and never prints or logs it. Loop tools and image builds need it.

5. Start Claude Code in this folder.

## Check that it worked

Ask your coding agent which `evalve_` tools it has. You'll see the Evalve tools next to the Kitaru tools. For example:

* `evalve_agent_build`
* `evalve_loop_baseline_preview`
* `evalve_loop_start`
* `evalve_loop_status`
* `evalve_loop_list`
* `evalve_loop_propose_experiment`
* `evalve_loop_cancel`
* `evalve_loop_run_evidence`
* `evalve_loop_record_draft_pr`

There are more, such as `evalve_loop_experiment_prompt` and `evalve_loop_replay_chunk`.

After you approve a setup on the **New loop** page, the dashboard shows the same install commands for your backend version, under **Install or update the Evalve MCP**.

## If something goes wrong

* **A tool result starts with a line naming two versions.** The MCP and the backend differ in their major or minor version. The line includes the install command. Run it, then start Claude Code again. The tools keep working in the meantime.
* **The server address is refused.** It must use HTTPS unless the host is `localhost`.
* **The tools talk to the wrong server.** An old `.mcp.json` can still hold the address of a previous deployment. Run the `evalve-mcp setup` command again with the current address. It replaces the `evalve` entry and leaves the rest of the file alone. Run it again whenever the server address changes.
* **Loop tools or builds fail.** Check that `KITARU_API_KEY` is set in the environment where Claude Code started. Set it, then restart Claude Code.

## Next

[Build your agent image](../build-your-agent-image/).
