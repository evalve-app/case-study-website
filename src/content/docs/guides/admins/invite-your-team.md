---
title: Sign in and invite your team
description: Sign in as the first admin and send invitation links to your developers.
---

By the end of this guide you'll be signed in to your new deployment and each developer will have an invitation link.

## Before you start

* A finished deployment from [Deploy Evalve](../deploy-evalve/), with both addresses: `https://<server-hostname>` and `https://dashboard.<server-hostname>`.

## Sign in

1. Print the first login.

   ```sh
   evalve credentials
   ```

   Add `--profile <your-aws-profile>` or `--region <aws-region>` if you used them for `evalve up`. You'll see the `default` username and a password.

2. Open `https://<server-hostname>` in your browser and sign in with the credentials.

   This is the Bundled dashboard, the dashboard where you can invite members.

## Invite a developer

Repeat these steps for each person.

1. In the Bundled dashboard, open **Settings**.

2. Select **Members**, then **Create User**.

3. Enter a username for the developer.

4. Select **Invite User**.

5. Copy the invitation link.

6. Send your developer the link and the Evalve dashboard address, `https://dashboard.<server-hostname>`. Include a link to the [Get started](../../devs/get-started/) guide.

7. The developer opens the invitation link, sets a password and signs in at `https://dashboard.<server-hostname>`.

## If something goes wrong

* **The link expired.** Developers are told to contact you when this happens. You'll need to send a new link.
* **They can't sign into the Evalve dashboard.** Check that you sent `https://dashboard.<server-hostname>` and not `https://<server-hostname>`.
* **You lost the default password.** Run the same `evalve credentials` command again. This will provide you the default username and password.

## Next

[Run and maintain Evalve](../run-and-maintain/): stop it to save money, upgrade it and take it down.
