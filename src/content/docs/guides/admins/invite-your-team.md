---
title: Sign in and invite your team
description: Sign in as the first admin and send invitation links to your devs.
---

By the end of this guide you'll be signed in to your new deployment and each dev will have an invitation link.

## Before you start

* A finished deployment from [Deploy Evalve](../deploy-evalve/), with both addresses: `https://<kitaru-server-hostname>` and `https://dashboard.<kitaru-server-hostname>`.
* The same AWS profile and region you deployed with.

## Sign in

1. Print the first login.

   ```sh
   evalve credentials
   ```

   Add `--profile <your-aws-profile>` or `--region <aws-region>` if you used them for `evalve up`. You'll see the `default` username and a bootstrap password.

2. Open `https://<kitaru-server-hostname>` in your browser and sign in with those details. If you changed the password in Kitaru, use your current password instead.

   This is the Bundled dashboard, Kitaru's own dashboard. It is the only dashboard where you can invite members.

## Invite a dev

Repeat these steps for each person.

1. In the Bundled dashboard, open **Settings**.

2. Select **Members**, then **Create User**.

3. Enter a username for the dev.

4. Select **Invite User**.

5. Copy the invitation link.

6. Send the dev the link and the Evalve dashboard address, `https://dashboard.<kitaru-server-hostname>`. Include a link to the [Get started](../../devs/get-started/) guide. Send them directly, and keep invitation links and passwords out of shared logs and chats.

## Check that it worked

Ask the dev to open the invitation link, set a password and sign in at `https://dashboard.<kitaru-server-hostname>`. When they can, they have an account.

:::note[A new deployment is empty]
Evalve does not create a demo agent. The **Agents** page stays empty until a dev registers an agent in Kitaru.
:::

:::caution[To confirm]
Whether a one-person team should create its own user instead of using the `default` bootstrap login.
:::

## If something goes wrong

* **The dev's link expired.** Devs are told to contact you when this happens. You'll need to send a new link.

  :::caution[To confirm]
  How to send a new invitation link to a user that already exists.
  :::
* **The dev cannot sign in at the Evalve dashboard.** Check that you sent `https://dashboard.<kitaru-server-hostname>` and not `https://<kitaru-server-hostname>`.
* **You lost the bootstrap password.** Run `evalve credentials` again with the same profile and region. If the password was changed in Kitaru since, that command does not show the new one. Sign in with the changed password, or ask whoever changed it.

## Next

[Run and maintain Evalve](../run-and-maintain/): stop it to save money, upgrade it and take it down.
