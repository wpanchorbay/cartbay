---
title: How to send only the first cart reminder
description: Send one cart recovery email instead of three. Turn off reminders 2 and 3 in CartBay, then check that it worked.
guide:
  added: 2026-12-28T15:00:00+06:00
  label: Send only the first reminder
  summary: Send one cart reminder instead of three.
---

Untick **Send this reminder** under Email 2 and Email 3 on the Recovery Sequence screen, then save.
Newly abandoned carts then get only the first email. Carts already waiting will not get email 2 or 3 either.

**Free** · CartBay 1.1.6 or newer · Updated: 29 December 2026

## Before you start

- **Already turned Email 2 and 3 off under `WooCommerce > Settings > Emails`?** Then you have nothing to change. Update CartBay, then go straight to [Check](#check). **Send this reminder** is already unticked for them.
- You need CartBay 1.1.6 or newer. Your version is shown under `Plugins`.
- If CartBay opens its setup wizard, finish the wizard first. Then start at step 1.
- The **Send this reminder** box and the email's switch under `WooCommerce > Settings > Emails` are the same setting. Changing one changes the other, and the last one you save wins.
- Updating does not switch any email off. If **Enable sending** was already unticked, CartBay now cancels waiting emails when their time comes, and does not send them.

## Steps

### 1. Open the Recovery Sequence screen

In the WordPress menu, select `WooCommerce > CartBay`. CartBay opens inside WooCommerce settings, on the **Cart** tab. Select **Recovery Sequence** in the row of links under the tabs.

Under **Send recovery emails**, leave **Enable sending** ticked. Under Email 1, leave **Send this reminder** ticked.

<img src="/cartbay/assets/screenshots/how-to/first-reminder-only-1-open.png" alt="Recovery Sequence screen with Enable sending ticked and Send this reminder ticked under Email 1" data-lightbox="true" />

### 2. Turn off Email 2

Under Email 2, untick **Send this reminder**.

<img src="/cartbay/assets/screenshots/how-to/first-reminder-only-2-email-2.png" alt="Email 2 card with Send this reminder unticked" data-lightbox="true" />

### 3. Turn off Email 3

Under Email 3, untick **Send this reminder**.

<img src="/cartbay/assets/screenshots/how-to/first-reminder-only-3-email-3.png" alt="Email 3 card with Send this reminder unticked" data-lightbox="true" />

### 4. Save

Select **Save changes** at the bottom of the screen. Wait for "Your settings have been saved." If the button is greyed out, you have changed nothing and there is nothing to save.

<img src="/cartbay/assets/screenshots/how-to/first-reminder-only-4-saved.png" alt="Recovery Sequence screen showing the message Your settings have been saved" data-lightbox="true" />

## Carts that are already waiting

Saving does not remove emails that CartBay has already scheduled. For a cart that was abandoned before you saved:

- Email 1 is still sent at its time, if it has not gone out yet.
- Emails 2 and 3 stay scheduled until their time comes. Then CartBay cancels them and sends nothing. Until then, they are still counted under **Pending Queue** on the Notifications screen.

If you tick a box again before an email's time comes, that email is sent. A cart abandoned while the box was off does not get that email later.

## Check

Open `WooCommerce > CartBay > Templates`. The **Sending** column should show **On** for Recovery Email 1 and **Off** for Recovery Email 2 and 3. This column does not show the main switch, so also check that **Enable sending** is ticked on the Recovery Sequence screen. If both are right, you are done.

<img src="/cartbay/assets/screenshots/how-to/first-reminder-only-6-templates.png" alt="Templates screen with Sending set to On for Recovery Email 1 and Off for Recovery Email 2 and 3" data-lightbox="true" />

### See the scheduled emails (optional)

If you also want to see what is scheduled for each cart:

1. Open `WooCommerce > Status > Scheduled Actions`.
2. Select **Pending**.
3. Search for `cartbay_send_recovery_email`.

Each row is one email for one cart. In the **Arguments** column, the number after `0 =>` is the cart. The number after `1 =>` is the email: `0` is Email 1, `1` is Email 2, and `2` is Email 3.

A cart abandoned after you saved has one row only, with `1 => 0`. In the picture, cart 18 was abandoned after saving. Carts 15 and 16 were abandoned before, so they still have three rows each.

<img src="/cartbay/assets/screenshots/how-to/first-reminder-only-5-check.png" alt="Pending scheduled actions: cart 18 has one reminder, carts 15 and 16 still have three" data-lightbox="true" />

If no cart has been abandoned since you saved, look again later. A cart appears here only after it counts as abandoned (30 minutes without activity by default, checked every 5 minutes).

:::caution[Complete does not mean sent]
When the time for a turned-off email comes, its row moves to **Complete** even though no email went out. CartBay writes `skipped: email_disabled` for it in the `cartbay` log under `WooCommerce > Status > Logs`. The log counts from 0 too: `Step 1` means Email 2, and `Step 2` means Email 3.
:::

## Related pages

- [Recovery Sequence settings](/cartbay/user-guide/recovery-sequence/)
- [Edit the email text](/cartbay/user-guide/templates/)
- [Watch sent and waiting emails](/cartbay/user-guide/notifications/)
