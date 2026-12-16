---
title: Deploy Evalve
description: Install the Evalve CLI and run evalve up to create Evalve in your AWS account.
---

By the end of this guide you'll have Evalve running in your AWS account, with the addresses of both dashboards.

## Before you start

* Everything from [Before you install](../before-you-install/): Python, Git, uv, the AWS CLI, Terraform and a signed-in `evalve` AWS profile.
* Your monthly cost estimate. See [what Evalve costs](../before-you-install/#what-evalve-costs).

## Install the Evalve CLI

1. Clone the Evalve deploy repository.

   ```sh
   git clone https://github.com/evalve-app/evalve-deploy.git
   ```

   If you clone over SSH, use `git clone git@github.com:evalve-app/evalve-deploy.git`.

2. Navigate to the folder.

   ```sh
   cd evalve-deploy
   ```

3. Install the Evalve CLI from that folder.

   ```sh
   uv tool install .
   ```

   The CLI is a copy of the code in the folder. Install it again after each `git pull` (see [Upgrade Evalve](../run-and-maintain/#upgrade-evalve)).

4. Check that it installed.

   ```sh
   evalve --help
   ```

   You'll see the Evalve commands, including `up`, `credentials`, `stop`, `start`, `down` and `build`.

## Deploy

1. Check that you are signed in to AWS.

   ```sh
   aws sts get-caller-identity --profile evalve --query Account --output text
   ```

   You'll see your account ID. If it fails, run `aws login --profile evalve` again.

2. Run `evalve up`.

   ```sh
   evalve up --server-type t3.small --database-class db.t4g.micro
   ```

   `--server-type` is the EC2 server size and `--database-class` is the RDS database size. Both are required the first time. The sizes above are examples. Add `--region <aws-region>` if your profile has no region.

3. Enter your monthly cost estimate in USD, before credits, at the `Reviewed monthly AWS estimate in USD before credits:` prompt.

   To skip the prompt, pass `--monthly-estimate <usd>` in step 2. For the example sizes in `us-east-1`, the estimate was `36.27` (on November 10, 2026).

4. Read what `up` prints. It shows the AWS profile, account and region, the server and database sizes, the backup retention, the endpoint, and which Evalve backend it will deploy. Check that the account is the one you meant.

5. Answer `y` or `yes` to `Apply Evalve in account <account-id>?` and press Enter. Any other answer cancels.

6. Wait for `up` to finish. It creates a private S3 bucket for its state on the first run, then the server, the database, the Evalve backend and the Evalve dashboard.

7. Copy the two addresses that `up` prints at the end.

   * `https://<server-hostname>` is the Bundled dashboard.
   * `https://dashboard.<server-hostname>` is the Evalve dashboard.

   The Bundled dashboard is Kitaru's own dashboard. It is where you invite people. The Evalve dashboard is where developers work.

:::note[What is Kitaru?]
[Kitaru](../../../glossary/#kitaru) is the session-replay engine that Evalve is built on top of. It takes agent sessions, replays them with or without experiments and can apply evaluators to the outputs of those replays.
:::

:::note[What `evalve up` creates]
A server that runs [Kitaru](../../../glossary/#kitaru) and the Evalve backend, a PostgreSQL database, an Elastic IP, secrets in AWS Secrets Manager, the S3 state bucket, and a private ECR (Elastic Container Registry) repository named `evalve-agent-images` for agent images. It also adds a security group for Loop tasks. See [Architecture](../../../case-study/#architecture) for how the pieces fit.
:::

## Check that it worked

Open `https://dashboard.<server-hostname>`. You'll see the Evalve sign-in page. `up` waits for the dashboard to answer and fails if it does not.

Next you sign in and invite your team. A new deployment has no agents and no demo data. The **Agents** page stays empty until a developer registers an agent in Kitaru.

## If something goes wrong

* **`up` stopped or you pressed Ctrl+C.** Run the same command with the same options again. Change any setting that AWS rejected.
* **AWS rejects the backup retention.** `up` keeps database backups for seven days by default. A Free plan pilot account rejected that. Add `--backup-retention-days 1`.
* **Terraform could not save its state to S3.** `evalve` prints the path of a local recovery file and blocks the next operation on that computer. Reconcile the recovery file with the S3 backend, then run the command again.
* **The backend does not come up.** `up` ends with an error that points to `journalctl -u evalve-backend`. Kitaru and the dashboard keep running. Fix the cause and run `evalve up` again.

Later runs of `evalve up` read the sizes, hostname and backup retention from the saved state, so you do not repeat them.

## Next

[Sign in and invite your team](../invite-your-team/).
