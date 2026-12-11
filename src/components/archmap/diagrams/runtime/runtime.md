# Fargate replays saved sessions with the agent image

What runs inside Fargate, and what it produces.

## Steps

1. When a Loop is started, the Evalve backend creates the Fargate container from the agent image, pulled from ECR. One Fargate container serves one Loop.
2. This container's job is to facilitate the environment for replays. Each Replay takes one saved session and runs it again through the agent, with the Experiment's system prompt or model change on top of the image. Just like in production, the agent calls its model providers in the same way.
3. Evaluators then score each Replay's result. This can include making calls to any model providers if an LLM-as-Judge is involved.
4. Workers claim Replay tasks from Kitaru, execute them and report their results back to it. The Evalve backend collects them and checks that this Loop's own workers did every one.

## Why

One Fargate serves one Loop and holds only a token for its own jobs, so Loops can't take each other's work. The interesting part is what the task runs: the developer's real agent, replayed and scored.
