# Each agent version points to one exact image

How a developer's agent is packaged so it can run in AWS, and what happens after a fix.

## Steps

1. The developer's agent repository holds a Dockerfile that starts from Kitaru's worker image, and a `uv.lock` that pins Kitaru to the server's version. Here "agent" is the AI product being improved, not the developer's coding agent.
2. The developer's coding agent calls the Evalve MCP tool `evalve_agent_build`. The MCP archives the committed code, builds the Dockerfile on the developer's laptop, and adds a layer with the Evalve Supervisor. Uncommitted changes never get in. Evalve does this step; Kitaru isn't involved.
3. The MCP asks the Evalve backend for a short-lived credential that can only push images, then pushes the image straight to ECR.
4. After the push, the MCP registers a new agent version in Kitaru, with the image digest and the Git commit. Kitaru keeps the record of agent versions. A Loop later runs that exact digest.
5. After a fix, the developer commits and builds again. That makes a new image and a new agent version, and older versions stay. An image only starts running when a Loop needs it, in Fargate (see Runtime). Experiments inside a Loop don't rebuild it: each one changes the prompt or the model on top of the same image.

## Why

Pinning each agent version to an exact image means every replay runs the same code, not whatever is on someone's laptop. This infra keeps the agent replays consistent across devs. The local build gives devs control over their team's agent images.
