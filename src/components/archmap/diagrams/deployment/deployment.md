# One command sets up everything in your AWS account

How an admin gets Evalve running.

## Steps

1. The admin runs `evalve up` once, from their own laptop, signed in to the team's AWS account. Everything below is created in that account.
2. The Evalve CLI uses Terraform and AWS calls to create the network, the IAM roles and security groups, and the secrets that hold the keys.
3. One EC2 instance runs Caddy, the Kitaru server and the Evalve backend. Systems Manager installs the dashboard release onto it, after checking the download is the one that was pinned.
4. RDS holds the Kitaru and Evalve databases, S3 holds the deployment's own state and restore data, and ECR holds the developers' agent images. ECS manages Fargate, which runs the Loops.
5. The admin looks after the deployment with a few commands: `evalve stop` and `evalve start` to pause it, `evalve down` to snapshot and remove the runtime (agent images stay), and `evalve up --restore` to bring it back from a snapshot.

## Why

The CLI owns the infrastructure and its lifecycle, so setup stays small for a small team. What it installs is pinned to exact versions, and everything stays in the team's own AWS account.
