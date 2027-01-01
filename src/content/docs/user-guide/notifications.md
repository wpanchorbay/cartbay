---
title: Notifications
description: Check how many recovery emails are waiting, sent, or failed, and test your email delivery.
---

Notifications shows how your CartBay recovery emails are doing: how many are waiting, sent, or failed, and whether your store can send email.

## Where to Find It

Open `WooCommerce > CartBay > Notifications` or `WooCommerce > Settings > Cart > Notifications`.

<img src="/cartbay/assets/screenshots/cartbay-notifications-section.png" alt="CartBay Notifications section" data-lightbox="true" />   

## Purpose

CartBay creates one notification record for each scheduled recovery email. A reminder that is [turned off](/cartbay/user-guide/recovery-sequence/#turn-a-single-reminder-off) when a cart is abandoned gets no record. The records are stored on the CartBay session. CartBay updates them as the email is queued, tried, sent, failed, retried, or canceled, and when a shopper clicks the restore link or buys.

Open this page to check that emails are going out and to test your mail setup.

## Filter by Days

The period selector sets the date range for this page.

| Filter | Use it for |
|---|---|
| 7 Days | Launch checks, template tests, or delivery problems. |
| 30 Days | Your regular email review. |
| 90 Days | Longer trends in the sequence and delivery. |

It applies to the cards and, with CartBay Pro, to the performance table and the delivery CSV export.

## Stat Cards

CartBay Free shows the main delivery cards (**Pending Queue**, **Emails Sent**, **Emails Failed**, and **Email Acceptance Rate**) and the email delivery test.

:::note[CartBay Pro]
With [CartBay Pro](/cartbay/getting-started/license-activation/), this page also shows a recovery email performance table, a count of failed restores, and a delivery CSV export.
:::

### Pending Queue

Pending Queue shows recovery emails that are waiting for their first send attempt. An email that failed and is waiting for a retry is counted under Emails Failed, not here.

If you turn a reminder, or all recovery sending, off, emails already queued stay here until they fall due and are then canceled.

If this number stays high, check that Action Scheduler is processing jobs.

### Emails Sent

Emails Sent shows recovery emails accepted by WordPress/WooCommerce mail.

`Sent` means WordPress/WooCommerce accepted the send. It does not mean the email reached the shopper's inbox.

### Emails Failed

Emails Failed shows recovery emails, for sessions in the selected period, that have currently failed to send. This includes those waiting for a retry. A failed send is counted here right away, before the retries run out.

To find the cause, run the **Email Delivery Test** on this page and check [CartBay Logs](/cartbay/user-guide/settings/#cartbay-logs). With CartBay Pro, the delivery CSV export also shows the last error for each email.

### Email Acceptance Rate

Email Acceptance Rate compares sent emails with attempted sends.

A low rate usually points to a problem with your WordPress mail settings, SMTP, or mail provider.

## Recovery Email Performance <span class="cb-badge cb-badge--pro">Pro</span>

With a valid CartBay Pro license, a **Recovery Email Performance (Pro)** table appears under the cards. It compares your recovery emails for the selected period.

| Column | Meaning |
|---|---|
| Email | Email 1, 2, or 3 in the sequence. |
| Recoveries | Carts recovered at that step. |
| Recovered Revenue | Order value recovered at that step. |

Below the table, **Failed restores in period** counts valid restore links that restored no items. Expired, invalid, and rate-limited links are not counted.

## Export Delivery CSV <span class="cb-badge cb-badge--pro">Pro</span>

Click **Export delivery CSV (Pro)** to download one row for each recovery email. The file covers abandoned and recovered carts that were abandoned in the selected period.

| Column | Meaning |
|---|---|
| Session ID | CartBay session the email belongs to. |
| Email | Shopper email address. |
| Recovery email | Which recovery email it is. |
| Delivery status | See the table below. |
| Attempts | Number of send attempts. |
| Queued at | When the email was queued (UTC). |
| Sent at | When the email was sent (UTC). |
| Last error | The last recorded send error. |

| Delivery status | Meaning |
|---|---|
| `queued` | Waiting for its send job. |
| `attempted` | CartBay began a send attempt. |
| `sent` | WordPress/WooCommerce accepted the message for sending. |
| `delivered` | Reserved. CartBay does not set it in this version. |
| `retry_queued` | A failed attempt will be retried. |
| `failed` | CartBay could not send it. |
| `canceled` | No longer needed, its reminder or all recovery sending was off when it fell due, or its restore link was cancelled. |

:::caution
The file includes customer email addresses. Share it only with people you trust, and delete it when you no longer need it.
:::

## How Notifications Interact With Recovery

- Abandonment schedules a recovery email job for each reminder that is turned on.
- Each recovery job creates or updates notification tracking.
- `wp_mail_succeeded` marks mail as sent when WordPress accepts it.
- `wp_mail_failed` records failure details and can trigger retry behavior.
- Restore clicks can link back to the related notification.
- Recovered sessions cancel future pending notifications.
- Unsubscribed sessions cancel pending notifications.
- [Cancel restore link](/cartbay/user-guide/overview/#cancel-restore-link) cancels the session's pending notifications (CartBay 1.2.0 or later).
- An email that falls due while its reminder or all recovery sending is off is canceled. Other steps are left as they are.

## Troubleshooting

| Symptom | Likely cause | Action |
|---|---|---|
| Many queued notifications | Action Scheduler is not running promptly. | Check WooCommerce scheduled actions and server cron. |
| Many failed notifications | WordPress mail is failing. | Configure SMTP or transactional email and check WooCommerce logs. |
| Sent but no inbox delivery | WordPress accepted the email, but the provider may have rejected, delayed, or spam-foldered it. | Check SMTP or ESP logs. |
| Notifications canceled | Session recovered, shopper unsubscribed or already ordered, restore link cancelled, or the reminder or all recovery sending was off. | Check the session, the [Recovery Sequence](/cartbay/user-guide/recovery-sequence/) switches and the CartBay logs. |
| No notifications after abandonment | Recovery sending or every reminder may be off. | Check [Recovery Sequence](/cartbay/user-guide/recovery-sequence/). |

## Email Delivery Test

At the bottom of the Notifications page, the Email Delivery Test lets you check that WordPress can send mail before you depend on recovery emails.

### Delivery Service Detection

CartBay looks for the active SMTP or transactional email plugin. It checks for known delivery plugins first, then for plugins whose details mention mail delivery. Last, it checks the mail hooks for a callback, not from WordPress or WooCommerce, whose name points to a delivery service.

| Detection | Detail column shows |
|---|---|
| High confidence | Known plugin name (e.g. WP Mail SMTP, FluentSMTP, Brevo, Mailgun, Post SMTP) |
| Medium confidence | Plugin name, or "A mail delivery plugin is handling delivery." for a match on `phpmailer_init` / `pre_wp_mail` |
| Low confidence | "A mail delivery plugin is handling delivery." for a match on `wp_mail` |

### Mail Configuration Details

Below the status notice, a table shows the mail settings in use:

| Field | Source |
|---|---|
| **From email** | Your **WooCommerce store sender** address (`WooCommerce > Settings > Emails`). Falls back to the site admin email if unset. |
| **From name** | Your **WooCommerce store sender** name (`WooCommerce > Settings > Emails`). Falls back to the site title if unset. |
| **Delivery service** | The detected plugin or integration name. Only shown when a service is found. |
| **Detected via** | The callback CartBay matched. Only shown when a mail hook gave the match. |

Recovery emails use your WooCommerce store sender details, the same From name and address as your other WooCommerce emails. Change them under `WooCommerce > Settings > Emails`. If your SMTP plugin replaces the from address when sending, shoppers see the replaced one.

### Sending a Test Email

1. Enter the recipient email address (filled in with your own user email).
2. Click **Send Test Email**.
3. A status message appears next to the button. Check the recipient inbox within a few minutes.

The test email uses `wp_mail()`, the standard WordPress mail function. It comes from the same WooCommerce store sender as real recovery emails, so you see the From name and address shoppers see. It works with **any** SMTP plugin (WP Mail SMTP, Post SMTP, FluentSMTP, Brevo, Mailgun, SendGrid, etc.). If the send fails, CartBay takes the real error from the `wp_mail_failed` hook and adds it to the result message, for example "Failed to send test email. SMTP Error: Could not authenticate."
### When the Test Fails

| Symptom | Likely cause | Action |
|---|---|---|
| "Failed to send test email." followed by a specific reason (e.g. `SMTP Error: Could not authenticate.`) | `wp_mail()` returned `false`, and WordPress reported the underlying PHPMailer/SMTP error. | Fix the reported problem first (usually bad login details, an unreachable host, or a blocked port), then check that your SMTP plugin is set up correctly. |
| "Failed to send test email." with no further detail | `wp_mail()` returned `false` without a captured reason. | Check that your SMTP plugin is configured with valid credentials and the WordPress site can reach the SMTP server. |
| Status message reports success, but the email is not received | The SMTP provider may have rejected, spam-foldered, or delayed the message. | Check the SMTP plugin's log, your provider's dashboard, or the recipient spam folder. |

[Email Delivery Setup](/cartbay/getting-started/email-delivery-setup/) walks you through choosing and setting up an SMTP or ESP-native plugin.

---

## Best Practices

- Check Notifications after you change the sequence timing.
- Sort out failed and retry-queued emails before you change templates.
- Use your provider's logs to check bounces, spam, and inbox placement.
- CartBay does not confirm delivery with your mail provider. Check the provider's own logs for that.
