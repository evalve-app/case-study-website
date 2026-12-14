---
title: Build your agent image
description: Build, check and register an image of your agent so Evalve can replay it in a Loop on AWS.
---

By the end of this guide you'll have an image of your agent in your Evalve image repository, a new agent version registered in Kitaru, and sessions recorded on that version.

A [Loop](../../../glossary/#loop) replays your recorded sessions against your agent in a container on AWS. Evalve builds that container from your committed code, so you build the image once for each version of the agent you want to improve.

## Before you start

* Your agent is registered in Kitaru, which [Connect your agent](../connect-your-agent/) covers. A build that pushes checks that the agent exists before it builds anything.
* Your API key and the Evalve server address, `https://<kitaru-server-hostname>`.
* Python 3.11.4 or newer, Git, uv, and Docker with its daemon running, or Podman. The build needs no AWS profile, AWS CLI or Terraform.
* The agent repository, with every change committed. The image holds the current commit, so commit first.

## Install the Evalve CLI

:::tip[Already installed the CLI as an admin?]
Skip these steps. To check, run `evalve --help`. If it lists the Evalve commands, the CLI is installed.
:::

1. Clone the Evalve deploy repository outside your agent repository.

   ```sh
   git clone https://github.com/evalve-app/evalve-deploy.git
   ```

   If you clone over SSH, use `git@github.com:evalve-app/evalve-deploy.git`.

2. Open the folder.

   ```sh
   cd evalve-deploy
   ```

3. Install the CLI.

   ```sh
   uv tool install .
   ```

4. Check it, then go back to your agent repository.

   ```sh
   evalve --help
   ```

## Check your Dockerfile

Your agent repository needs a `Dockerfile`. Evalve checks the built image and refuses one that does not meet these rules:

* It starts from `zenmldocker/kitaru-worker:<server version>`, with the base layers in their original order. The image targets `linux/amd64`, also on an ARM computer.
* It installs `kitaru[cli]` at that exact server version in `/app/.venv`. If your commit has a `uv.lock`, every `kitaru` entry in it must match the server version too.
* `/app`, everything in it, the working directory and its parent folders belong to root, with no write access for user 1000. For example, use `USER root`, copy your source with `COPY --chown=root:root . /app`, install your dependencies, then run `chown -R root:root /app && chmod -R go-w /app`.
* The source has no `.env` files, `/usr/bin/timeout` and `/usr/local/bin/python3` stay executable, and the working directory exists.

These are the main rules. The [README of `evalve-deploy`](https://github.com/evalve-app/evalve-deploy#the-build-context-and-the-dockerfile) lists every check.

:::caution[To confirm]
How a dev finds the Kitaru server version for the `FROM` line. Ask your admin, or try `kitaru status` after `kitaru login`.
:::

## Build and check, without pushing

Do this first to catch Dockerfile problems before anything leaves your computer.

1. Set the server address.

   ```sh
   export KITARU_API_URL=https://<kitaru-server-hostname>
   ```

2. Build and check the image.

   ```sh
   evalve build --agent <agent-name> --command '<command-that-starts-your-agent>' --no-push
   ```

   Replace `<agent-name>` with the name of your agent in Kitaru. A command that starts with `uv run` must include `--no-sync`, for example `uv run --no-sync python -m app.kitaru_entry`. An explicit environment Python also works, for example `/app/.venv/bin/python -m app.kitaru_entry`.

   You'll see a local image name and the line `Nothing was pushed and nothing was registered.` This step needs no API key. It still reads the server's public `/api/v1/info` page and pulls the matching Kitaru worker base image, so it needs network access.

## Build, push and register

1. Check that every change is committed.

   ```sh
   git status
   ```

   You'll see `nothing to commit, working tree clean`. Untracked and ignored files, such as a local `.env`, stay out of the image. Submodules and Git LFS files are refused.

2. Set the server address and your key.

   ```sh
   export KITARU_API_URL=https://<kitaru-server-hostname>
   export KITARU_API_KEY=<your-api-key>
   ```

3. Run the build. This example is StudyBot, the sample agent in the case study.

   ```sh
   evalve build --agent studybot \
     --command '/app/.venv/bin/python -m app.kitaru_entry' \
     --timeout-seconds 300 \
     --tool search_lessons --tool get_code_example --tool get_mock_progress \
     --secret OPENAI_API_KEY --secret DATABASE_URL \
     --env OPENAI_MODEL=gpt-4o-mini
   ```

   | Flag | What it does |
   | --- | --- |
   | `--agent` | The name of your agent in Kitaru. |
   | `--command` | The command Kitaru runs for each replay, inside the image. It must run your agent with its Kitaru wrapper. |
   | `--timeout-seconds` | The time limit for one run of your agent. |
   | `--tool` | A tool your agent can call. Repeat it for each tool. |
   | `--secret` | The name of a Kitaru secret your agent needs, such as a model key. Repeat it for each one. |
   | `--env` | A plain setting, written `NAME=value`. Repeat it for each one. |

4. Enter secret values if Evalve asks.

   If Kitaru already has a secret with that name, Evalve attaches it as it is. If not, Evalve needs the value once. It reads the environment variable with the same name, or asks you at a hidden prompt.

5. Read the result. Evalve builds and checks the image, pushes it to your image repository, and registers one new agent version in Kitaru. It prints the agent name, the ID and number of the new agent version, the image tag and digest, and `found` or `made` for each secret. Copy the agent version ID.

   :::caution[Keep secrets out of `--env`]
   Every Kitaru account can read `--env` values. Put keys and passwords in `--secret`.
   :::

Each build registers a new agent version from only the flags you give it. Give the full set every time.

## Build with your coding agent

You can ask your coding agent to run the build. With the [Evalve MCP](../install-the-evalve-mcp/) started in your agent repository, ask it to call `evalve_agent_build` with your agent name and run command. For StudyBot, that is `{"agent": "studybot", "command": "/app/.venv/bin/python -m app.kitaru_entry"}`. It takes the same options as `evalve build`, including `no_push`. Set values for any new Kitaru secrets in the environment where Claude Code started.

The call waits for the build. A coding agent with a short tool timeout may stop waiting while the build is still running.

:::caution[To confirm]
How `evalve_agent_build` finds your repository when the folder with `pyproject.toml` is not the repository root. The build uses the folder where the MCP server started.
:::

## Record sessions on the new version

A Loop's cost estimate comes from sessions recorded on the agent version you pick. Sessions recorded before the build carry an older version. A Loop that you set up in the dashboard refuses to start on a cohort like that, with `No cost is recorded for this cohort on this agent version.`

1. Give the new agent version ID to your Kitaru integration, the way its docs describe. Sessions are then labelled with the version that produced them.

2. Run your agent on a set of realistic inputs.

3. Make a cohort from those sessions. [Run your first Loop](../run-your-first-loop/#make-a-cohort-and-an-evaluator) shows how.

## Let a Loop try other models

A Loop can change your agent's model only to a model on the agent version's model list. To make that list, add `--discover-openai-models` to your full build command, next to the matching `--secret`.

```sh
evalve build --agent studybot \
  --command '/app/.venv/bin/python -m app.kitaru_entry' \
  --timeout-seconds 300 \
  --tool search_lessons --tool get_code_example --tool get_mock_progress \
  --secret OPENAI_API_KEY --secret DATABASE_URL \
  --env OPENAI_MODEL=gpt-4o-mini \
  --discover-openai-models OPENAI_API_KEY
```

Evalve asks OpenAI which models your key can see, then keeps only these IDs: `gpt-5.4`, `gpt-5.4-2026-03-05`, `gpt-5.4-mini` and `gpt-5.4-mini-2026-03-17`. StudyBot's `gpt-4o-mini` is not on that list, because OpenAI has announced it will shut that model down on January 14, 2027. The agent's own model is still the baseline.

This works for agents that call OpenAI Chat Completions directly, with text output and function calling. To refresh the list later, run:

```sh
evalve models refresh --agent-version <agent-version-uuid>
```

Read its output before you start a Loop with model changes. It says `ready`, `empty` or `unavailable`.

## Check that it worked

The build printed a new agent version ID and number. When you open **New loop** for your agent, the dashboard selects your newest agent version.

## If something goes wrong

* **The build stopped after the push.** Evalve prints `The image <tag> is in the repository, but no agent version was registered. Run the command again. It makes a new image.` Run the same command again. It attaches the secrets the first run made.
* **Docker is installed but not running.** Start it. Evalve does not switch to Podman when Docker is installed.
* **The check refuses your image.** The error names the path. Fix its owner or permissions in your `Dockerfile`, so that only root owns `/app`.
* **The build is slow on an ARM Mac.** The image targets `linux/amd64`, so it runs under emulation.
* **Docker asks you to log in again.** The build logs the engine in to your image repository and logs it out when it finishes. If you were logged in to that repository yourself, log in again.
* **A push fails while another build runs.** The build that ends first logs the engine out, and the other push can then fail. Run one build at a time on one computer.

`--env` and `--secret` names cannot start with `EVALVE_` or `KITARU_`.

## Next

[Add an evaluator](../add-an-evaluator/), unless you already have the ones you need. Then [run your first Loop](../run-your-first-loop/).
