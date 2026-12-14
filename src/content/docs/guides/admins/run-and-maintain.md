---
title: Run and maintain Evalve
description: Stop, start, upgrade, take down and restore your Evalve deployment, and open extra ports for Loop tasks.
---

By the end of this guide you'll know how to pause Evalve, bring it back, upgrade it, and take it down without losing your data.

## Before you start

* A deployed Evalve from [Deploy Evalve](../deploy-evalve/).
* The Evalve CLI installed on the computer you run these commands from. Run `evalve --help` to check.
* The AWS profile you deployed with. Add `--profile <your-aws-profile>` and `--region <aws-region>` to each command if you did not use the defaults.

Run Evalve commands from one computer at a time.

## Stop and start Evalve

Stopping Evalve stops the EC2 server. It does not stop every charge.

1. Stop Evalve.

   ```sh
   evalve stop
   ```

   Evalve shows the account, region and server, then asks you to confirm. Answer `y`. It stops the backend, drains the Fargate Loop tasks, then stops Kitaru and the server. It waits up to 150 seconds for AWS to confirm the Loop tasks stopped, and warns about any still running.

   :::caution[RDS keeps billing]
   The database stays running and billable, and the Elastic IP stays attached. Your data and addresses stay the same.
   :::

2. Start it again.

   ```sh
   evalve start
   ```

   Evalve asks you to confirm in the same way. The same instance comes back. `start` checks the HTTPS address, the Evalve dashboard and, if you have one, the Evalve backend.

## Upgrade Evalve

The versions of the backend and the dashboard are pinned inside the CLI, so an upgrade comes with a new version of the `evalve-deploy` repository. One admin runs these commands from the repository folder. Teammates do nothing.

1. Pull the new version.

   ```sh
   git pull
   ```

2. Install it again. The CLI is a copy of the code, so this step updates the pins.

   ```sh
   uv tool install --force .
   ```

3. Apply it.

   ```sh
   evalve up
   ```

   Review what `up` shows, then answer `y`.

Every admin reinstalls after each `git pull`. An older install that runs `up` puts the older versions back.

:::caution[Some upgrades replace the server]
Some releases replace the EC2 server once. You'll see a short outage, and the address and the database stay. A few releases need a fresh deployment, and that loses data. Read the [upgrade section of the README](https://github.com/evalve-app/evalve-deploy#upgrade-the-backend-or-the-dashboard) before you run `evalve up` on a new version.
:::

## Take Evalve down and restore it

1. Take it down.

   ```sh
   evalve down
   ```

   Type `evalve` when asked. Evalve stops everything as `stop` does, takes an encrypted snapshot of the database, checks it, saves the restore details to S3, then deletes the server, the database and the Elastic IP. It prints the snapshot ID and the restore command.

2. Write down the snapshot ID.

   These stay in your AWS account after `down`: the snapshot, its application secret, the S3 state bucket, the ECR repository with your agent images, and the ECS task definitions. Snapshots, images and secrets can keep costing storage or secret fees. Evalve never deletes the repository or the images. Delete them by hand in AWS if you do not need them.

3. Restore later.

   ```sh
   evalve up --restore <snapshot-id>
   ```

   Review the cost again before you confirm.

A restore starts at a new `sslip.io` address with a new Elastic IP, and the dashboard is at `dashboard.<new-kitaru-server-hostname>`. It reuses the saved Kitaru credentials, so the logins and API keys from before the restore still sign in. Tell devs the new address so they update `KITARU_API_URL`.

If you use your own domain, point the `A` records of `<kitaru-server-hostname>` and `dashboard.<kitaru-server-hostname>` at the new Elastic IP, then switch back with `evalve up --domain <kitaru-server-hostname>` (see [Use your own domain](#use-your-own-domain)).

If `down` or a restore is interrupted, run the same command again with the same options. Evalve blocks other lifecycle commands until it finishes.

## Let Loop tasks reach other ports

A Loop task can reach TCP port 443 and nothing else by default. If an agent needs another port, such as `5432` for its database, add it.

```sh
evalve up --loop-task-port 5432
```

Repeat the flag to open more ports. The flags replace the saved list, and port 443 is always open. To go back to 443 only:

```sh
evalve up --no-loop-task-ports
```

## Use your own domain

By default Evalve uses an `sslip.io` address. To switch to a name you own, you need a deployment that already runs on its default address.

1. Find the deployment's Elastic IP. The default hostname spells the IP address with dashes, so `203-0-113-10.sslip.io` is `203.0.113.10`.

2. Point the `A` records for `<kitaru-server-hostname>` and `dashboard.<kitaru-server-hostname>` at that IP address, and wait for DNS to resolve.

3. Switch the deployment to your name.

   ```sh
   evalve up --domain <kitaru-server-hostname>
   ```

`up` checks both names before it changes AWS. Changing the hostname replaces the EC2 server, so expect a short outage. The Elastic IP and the database stay. Tell devs the new address.

## Check that it worked

* After `evalve start`, `https://dashboard.<kitaru-server-hostname>` loads the sign-in page.
* After `evalve down`, the command printed a snapshot ID and a restore command.
* After a restore, `evalve up` printed new addresses and the dashboard loads.

## If something goes wrong

* **`evalve stop` or `evalve down` is refused for permissions.** Your AWS profile needs `ecs:ListTasks`, `ecs:StopTask` and `ecs:DescribeTasks`. `evalve up` and `evalve down` also need `ecr:DescribeRepositories`, and `up` needs `ecr:CreateRepository`.
* **`evalve up --domain` says to run `up` with the default sslip.io address first.** The deployment must run on its default address before you switch to your own name.
* **A new Loop says `Build the agent image again.` after a restore.** A restore does not check agent images, and someone deleted an image or the repository by hand. Devs run `evalve build` again.
* **A Loop that was running when you took Evalve down ends as `failed` after a restore.** This happens after three failed starts, when its agent image is missing. Devs start a new Loop.

## Next

Send your devs to [Get started](../../devs/get-started/).
