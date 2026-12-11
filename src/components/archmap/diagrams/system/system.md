# Four main pieces make up Evalve

Who uses Evalve, and where its parts run: where people are working from, the Evalve server (EC2), the data stores, and Fargate.

## Steps

1. People work in two places. A developer works on their laptop through a coding agent that has the Evalve MCP, and anyone, admin or developer, can open the Evalve dashboard in a browser. The dashboard is served from the cloud, and the coding agent is local.
2. The server is one EC2 machine with three parts. Caddy is the only way in, over HTTPS, and sends `/api` to Kitaru and `/evalve` to the Evalve backend. Kitaru handles cohorts, replays and evals. The Evalve backend keeps each Loop's state and rules, and calls Kitaru for the work.
3. Kitaru and the Evalve backend each have their own database, side by side in one RDS instance. Kitaru's holds the agent traces and results, and the backend's holds Loop state. The backend's role can't read Kitaru's database. Agent images are kept in ECR.
4. Fargate containers are short-lived. Each one starts the developer's agent image, replays saved sessions with it and scores the results. They claim their work from Kitaru, and the Evalve backend starts and stops them.

## Why

Evalve and Kitaru stay separate services on shared infrastructure. Evalve adds the Loop on top of Kitaru, and doesn't rebuild replays and evals.
