# Every part of Evalve on one map

The same four pieces, with every box and call between them.

## Steps

1. The developer's laptop has a coding agent with the Evalve MCP, git and Docker. The developer builds the agent image here and pushes it, starts Loops from here, and opens the dashboard in a browser. This is the local half of the system.
2. The EC2 server sits behind Caddy. It serves the dashboard and runs the Kitaru server and the Evalve backend, which call each other as the Loop owner.
3. The data stores sit beside the server. RDS holds the Kitaru and Evalve databases, ECR holds the agent images, Secrets Manager holds the keys, S3 holds the deployment state, and CloudWatch holds the Fargate logs.
4. Loops run on Fargate. Each Fargate container pulls the agent image from ECR, claims Replays from Kitaru, and calls the model providers, both for the agent and for any LLM-as-Judge evaluators.
5. The admin sets everything up from their laptop with `evalve up`. Outside AWS are GitHub, where the draft PR goes, the places releases are downloaded from, the LLM price catalog, and the model providers.
