---
title: Build your agent image
description: Build, check and register an image of your agent so Evalve can replay it in a Loop on AWS.
---

By the end of this guide you'll have an image of your agent in your Evalve image repository, a new agent version registered in Kitaru, and sessions recorded on that version.

A [Loop](../../../glossary/#loop) replays your recorded sessions against your agent in a container on AWS. Evalve builds that container from your committed code, so you build the image once for each version of the agent you want to improve.

## Before you start

* Your agent is registered in Kitaru, which [Connect your agent](../connect-your-agent/) covers. A build that pushes checks that the agent exists before it builds anything.
* Your agent's code is wrapped with a Kitaru adapter. The image runs that code in each replay, and without the adapter a Loop cannot apply its changes. See [Add a Kitaru adapter](../connect-your-agent/#add-a-kitaru-adapter).
* Python 3.11.4 or newer, Git, uv, and Docker with its daemon running, or Podman.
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

## Build and check, without pushing

Do this first to catch Dockerfile problems before anything leaves your computer.

1. Set the server address.

   ```sh
   export KITARU_API_URL=https://<server-hostname>
   ```

2. Build and check the image.

   ```sh
   evalve build --agent <agent-name> --command '<command-that-starts-your-agent>' --no-push
   ```

   Replace `<agent-name>` with the name of your agent in Kitaru. A command that starts with `uv run` must include `--no-sync`, for example `uv run --no-sync python <your-entry-file>.py`. 
   
   An explicit environment Python also works, for example `/app/.venv/bin/python <your-entry-file>.py`.

   You'll see a local image name and the line `Nothing was pushed and nothing was registered.`

## Build, push and register

1. Set the server address and your key.

   ```sh
   export KITARU_API_URL=https://<server-hostname>
   export KITARU_API_KEY=<your-api-key>
   ```

2. Run the build. Replace each `<placeholder>` with your own agent's value. The table below explains each flag.

   ```sh
   evalve build --agent <agent-name> \
     --command '<command-that-starts-your-agent>' \
     --timeout-seconds 300 \
     --tool <tool-name> --tool <another-tool-name> \
     --secret <secret-name> --secret <another-secret-name> \
     --env <SETTING_NAME>=<value>
   ```

   | Flag | What it does |
   | --- | --- |
   | `--agent` | The name of your agent in Kitaru. |
   | `--command` | The command Kitaru runs for each replay, inside the image. It must run your agent with its Kitaru adapter. |
   | `--timeout-seconds` | The time limit for one run of your agent, in seconds. |
   | `--tool` | The name of a tool your agent can call. Repeat it for each tool. |
   | `--secret` | The name of a Kitaru secret your agent needs, such as your model provider's API key. Repeat it for each one. |
   | `--env` | A plain setting, written `NAME=value`, such as the model name your agent reads. Repeat it for each one. |

   `--env` and `--secret` names cannot start with `EVALVE_` or `KITARU_`.

3. Enter secret values if Evalve asks.

   If Kitaru already has a secret with that name, Evalve attaches it as it is. If not, Evalve needs the value once. It reads the environment variable with the same name, or asks you at a hidden prompt.

4. Read the result. Evalve builds and checks the image, pushes it to your image repository, and registers one new agent version in Kitaru. It prints the agent name, the ID and number of the new agent version, the image tag and digest, and `found` or `made` for each secret. Copy the agent version ID.

   :::caution[Keep secrets out of `--env`]
   Every Kitaru account can read `--env` values. Put keys and passwords in `--secret`.
   :::

Each build registers a new agent version from only the flags you give it. Give the full set every time.

## Build with your coding agent

You can ask your coding agent to run the build. With the [Evalve MCP](../install-the-evalve-mcp/) started in your agent repository, ask it to call `evalve_agent_build` with your agent name and run command: `{"agent": "<agent-name>", "command": "<command-that-starts-your-agent>"}`. It takes the same options as `evalve build`, including `no_push`. Set values for any new Kitaru secrets in the environment where your coding agent started.

The call waits for the build. A coding agent with a short tool timeout may stop waiting while the build is still running.

## Add sessions on the new version

A Loop's cost estimate comes from the sessions in its cohort, and every one must belong to the agent version you pick. Sessions recorded or imported before the build carry an older version. A Loop that you set up in the dashboard refuses to start on a cohort like that, with `No cost is recorded for this cohort on this agent version.`

1. Add sessions on the new version, in either way:

   * **Record them.** Give the new agent version ID to your Kitaru adapter, the way its docs describe, so sessions are labelled with the version that produced them. Then run your agent on a set of realistic inputs.
   * **Import them.** Import your traces onto the new version with `kitaru session import ... --agent <agent-name>@<version>`. See Kitaru's [guide to importing traces](https://docs.zenml.io/kitaru/import-your-traces/import-your-traces.md).

2. Make a cohort from those sessions. [Make a cohort](../run-your-first-loop/#make-a-cohort) shows how.

## Let a Loop try other models

A Loop can change your agent's model only to a model on the agent version's model list. For now, Evalve can make that list only for agents that call OpenAI Chat Completions directly, with text output and function calling. For an agent on any other model provider, a Loop can change the system prompt but not the model.

To make the list for an OpenAI agent, add `--discover-openai-models` to your full build command, next to the matching `--secret`.

```sh
evalve build --agent <agent-name> \
  --command '<command-that-starts-your-agent>' \
  --timeout-seconds 300 \
  --tool <tool-name> --tool <another-tool-name> \
  --secret <openai-key-secret-name> --secret <another-secret-name> \
  --env <SETTING_NAME>=<value> \
  --discover-openai-models <openai-key-secret-name>
```

Replace `<openai-key-secret-name>` with the name of the Kitaru secret that holds your OpenAI API key, such as `OPENAI_API_KEY`. Use the same name in `--secret` and `--discover-openai-models`.

Evalve asks OpenAI which models your key can see, then keeps only these IDs: `gpt-5.4`, `gpt-5.4-2026-03-05`, `gpt-5.4-mini` and `gpt-5.4-mini-2026-03-17`. Other models, such as `gpt-4o-mini`, are left off the list. Your agent's own model is still the baseline, even if it is not on the list.

To refresh the list later, run:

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
* **A push fails while another build runs.** The build that ends first logs the engine out, and the other push can then fail. Run one build at a time on one computer.

## Next

[Add an evaluator](../add-an-evaluator/), unless you already have the ones you need. Then [run your first Loop](../run-your-first-loop/).
