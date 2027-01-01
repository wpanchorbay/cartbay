---
title: How to fix recovery emails that do not arrive
description: Find why CartBay recovery emails are not arriving. Test your site's email, check the saved cart, the schedule, failed sends and the log.
guide:
  added: 2026-12-28T15:16:00+06:00
  label: Fix emails that do not arrive
  summary: Find out why recovery emails are not reaching shoppers.
---

Send a delivery test first. If it fails or never arrives, fix your site's email, because CartBay sends through it.
If it arrives, check that the cart was saved, that sending is on and that the email was scheduled.

**Free** · CartBay 1.1.6 or newer · Updated: 28 December 2026

## Before you start

- You can sign in to WordPress and open `WooCommerce > Status`.
- You have an email address whose inbox and spam folder you can read.

## Steps

### 1. Send a delivery test

Go to `WooCommerce > CartBay > Notifications`. Under **Email Delivery Test**, enter your address in **Send to** and select **Send Test Email**.

<img src="/cartbay/assets/screenshots/how-to/fix-1-delivery-test.png" alt="Email Delivery Test with the message Test email sent" data-lightbox="true" />

**Test email sent** means WordPress accepted the message. It does not prove that it reached the inbox, so look there and in spam.

A red message means your site could not send, and it usually says why.

<img src="/cartbay/assets/screenshots/how-to/fix-3-delivery-failed.png" alt="Email Delivery Test with the message Failed to send test email and an SMTP connection error" data-lightbox="true" />

If the test failed, or the message is not in your inbox, set up an SMTP plugin and check the **From email** shown on this screen. See [email delivery setup](/cartbay/getting-started/email-delivery-setup/). Fix this before you go on.

### 2. Check that the cart was saved

Go to `WooCommerce > CartBay` and look for the address under **Sessions**.

<img src="/cartbay/assets/screenshots/how-to/consent-4-saved.png" alt="Sessions list with one captured cart" data-lightbox="true" />

- **No row:** the shopper did not tick the consent box, **Enable Capture** was off, or the address had unsubscribed before. A saved cart is also deleted when the shopper unticks the box, or when it is older than your retention period.
- **Captured:** the cart does not count as abandoned yet. By default that takes 30 minutes without activity, checked every 5 minutes. It also stays **Captured** if the shopper has already placed an order. If there is no order and it stays **Captured** well past that, your site's scheduled tasks are not running. Ask your host to check WP-Cron.
- **Abandoned:** go on to step 3.
- **Recovered** or **Suppressed:** the shopper has ordered or unsubscribed, so no more emails go out.

### 3. Check that sending is on

Go to `WooCommerce > CartBay > Recovery Sequence`. **Enable sending** must be ticked, and **Send this reminder** must be ticked under each email you expect.

<img src="/cartbay/assets/screenshots/how-to/first-reminder-only-1-open.png" alt="Recovery Sequence screen with Enable sending and Send this reminder ticked" data-lightbox="true" />

A cart that became abandoned while sending was off never gets emails later.

### 4. Check that the email is scheduled

Go to `WooCommerce > Status > Scheduled Actions`, select **Pending** and search for `cartbay_send_recovery_email`. In **Arguments**, the number after `0 =>` is the cart. The number after `1 =>` is the email: `0` is Email 1.

<img src="/cartbay/assets/screenshots/how-to/fix-2-scheduled.png" alt="Three pending recovery emails for cart 23 with their scheduled dates" data-lightbox="true" />

- **Time in the future:** wait. With the starting times, Email 1 goes out about 75 minutes after the shopper's last activity.
- **Time in the past, and it stays there:** your site's scheduled tasks are not running. Ask your host to check WP-Cron.
- **No row:** check the other tabs on the same screen, such as **Complete** and **Canceled**, then read the log in step 6.

### 5. Look for failed sends

On `WooCommerce > CartBay > Notifications`, read **Emails Failed**.

<img src="/cartbay/assets/screenshots/how-to/fix-4-failed.png" alt="Notifications screen showing 1 in Emails Failed" data-lightbox="true" />

CartBay tries a failed email up to three times: 15 minutes after the first try, then 30 minutes after the second. A failure means your site's mail did not take the message, so go back to step 1.

### 6. Read the log

Go to `WooCommerce > Status > Logs` and open the newest `cartbay` log.

<img src="/cartbay/assets/screenshots/how-to/fix-5-log.png" alt="CartBay log with the line Recovery email send failed for cart 23" data-lightbox="true" />

CartBay writes these lines only while **CartBay Logging** is on (see [Settings](/cartbay/user-guide/settings/#cartbay-logs)). A line with `skipped` means CartBay chose not to send. The log counts from 0, so `Step 0` is Email 1. These are normal:

| In the log | Why nothing was sent |
| --- | --- |
| `shopper already ordered` | The shopper bought after leaving. |
| `email suppressed` | The shopper unsubscribed. CartBay has no screen to undo this. |
| `session not abandoned` | The cart was recovered or the shopper unsubscribed. |
| `email_disabled` | That email is turned off. |
| `sequence_disabled` | **Enable sending** was off when the email was due. |

## Check

Turn on test mode and trigger a test, as in [set up cart recovery emails](/cartbay/how-to/set-up-recovery-emails/). The test email should arrive in your inbox.

:::caution[The test is not the whole path]
The test ignores **Enable sending** and skips the consent box and the timeout.
:::

## Related pages

- [Watch sent and waiting emails](/cartbay/user-guide/notifications/)
- [Email delivery setup](/cartbay/getting-started/email-delivery-setup/)
- [Troubleshooting](/cartbay/user-guide/troubleshooting/)
