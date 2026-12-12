---
title: Before you install
description: The tools, AWS sign-in and cost to check before an admin deploys Evalve.
---

By the end of this guide you'll have every tool installed and an AWS profile signed in, ready to deploy Evalve.

This guide is for admins, the people who set up the AWS infrastructure. If your admin already deployed Evalve, go to [Get started](../../devs/get-started/) instead.

## Before you start

* An AWS account you can create servers and databases in.
* A computer where you can install command-line tools.

## What Evalve costs

Evalve runs in your own AWS account, so AWS bills you. This estimate is for a Linux `t3.small` server and a single-zone `db.t4g.micro` database in `us-east-1`, checked on November 10, 2026. It assumes 730 hours a month, one Elastic IP and 20 GiB of storage each for the server and the database.

| Resource | Monthly cost before credits |
| --- | ---: |
| EC2 `t3.small` server | $15.18 |
| Server storage (gp3) | $1.60 |
| Elastic IP | $3.65 |
| RDS `db.t4g.micro` database | $11.68 |
| Database storage (gp3) | $2.30 |
| Three Secrets Manager secrets and their reads | $1.86 |
| **Baseline** | **$36.27** |

S3 requests and stored state, kept snapshots, taxes and data transfer can add to this. Loops add their own cost while they run. Rates change, so check current ones with the [AWS Pricing Calculator](https://calculator.aws/).

## Install the tools

1. Install Python 3.11.4 or newer from [python.org](https://www.python.org/downloads/). Check it:

   ```sh
   python3 --version
   ```

   You'll see `Python 3.11.4` or a higher version.

2. Install Git. Check it:

   ```sh
   git --version
   ```

3. Install uv by following the [uv installation guide](https://docs.astral.sh/uv/). Check it:

   ```sh
   uv --version
   ```

4. Install the AWS CLI v2, version 2.32.0 or newer, by following the [AWS installation guide](https://docs.aws.amazon.com/cli/latest/userguide/getting-started-install.html). The `aws login` command in the next section needs 2.32.0 or newer. Check it:

   ```sh
   aws --version
   ```

   You'll see `aws-cli/2.32.0` or a higher version.

5. Install Terraform 1.11 or newer in the 1.x series. On macOS, use Homebrew:

   ```sh
   brew tap hashicorp/tap
   brew install hashicorp/tap/terraform
   ```

   For other systems, follow the [HashiCorp installation guide](https://developer.hashicorp.com/terraform/install) and make sure `terraform` is on your `PATH`. Check it:

   ```sh
   terraform version
   ```

   You'll see a version that starts with `1.` and is 1.11 or higher.

## Sign in to AWS

1. Sign in with a profile named `evalve`.

   ```sh
   aws login --profile evalve
   ```

   Follow the sign-in that opens in your browser. Evalve commands use the `evalve` profile unless you pass `--profile <your-aws-profile>`.

2. Check that you are in the account you expect.

   ```sh
   aws sts get-caller-identity --profile evalve --query Account --output text
   ```

   You'll see the 12-digit ID of the AWS account.

3. If your profile has no region set, add `--region <aws-region>` to the Evalve commands in the next guide. Evalve uses the profile's region when there is one.

4. Optional: if your account is on the AWS Free plan, check what it allows. This needs billing access.

   ```sh
   aws freetier get-account-plan-state --profile evalve --region us-east-1
   ```

   It reports the plan, its status and any credits left.

## Check that it worked

You have all of these:

* `python3 --version` prints 3.11.4 or higher.
* `git --version` and `uv --version` print a version.
* `aws --version` prints 2.32.0 or higher.
* `terraform version` prints 1.11 or higher in the 1.x series.
* The account ID command prints the account you expect.

## Permissions

Your AWS profile needs permission to create the resources `evalve up` lists before you confirm. A few permissions are not covered by the Terraform that Evalve runs:

* `ecr:DescribeRepositories` and `ecr:CreateRepository` for `evalve up`. `evalve down` needs `ecr:DescribeRepositories`.
* `ecs:ListTasks`, `ecs:StopTask` and `ecs:DescribeTasks` for `evalve stop` and `evalve down`.

:::caution[To confirm]
The full list of AWS permissions a profile needs to deploy Evalve.
:::

## If something goes wrong

* **`Install aws and put it on PATH before running Evalve.`** (or the same message for `terraform`). Install the tool and open a new terminal so it is on your `PATH`.
* **`Install Terraform 1.11 or newer in the 1.x series before running up.`** Install a newer Terraform 1.x.

## Next

[Deploy Evalve](../deploy-evalve/) to your AWS account.
