---
title: Troubleshooting
description: Fix problems with capture, recovery emails, delivery, templates, coupons, restore links, reports, and licensing.
---

Come here if CartBay is not saving carts, sending recovery emails, restoring carts, applying coupons, or showing the numbers you expect.

CartBay has no separate Troubleshooting screen. The tools are built into the WooCommerce settings sections below.

## Where to Find Troubleshooting Tools

| Tool | Location | Use it for |
|---|---|---|
| CartBay Logs | **WooCommerce > Settings > Cart > Settings > CartBay Logs** > **Open CartBay Logs** | CartBay-owned sanitized log history and log configuration. |
| WooCommerce Logs | **WooCommerce > Settings > Cart > Settings > WooCommerce Logs** > **View Logs** | WooCommerce log entries filtered to the `cartbay` source. |
| Test Mode | **WooCommerce > Settings > Cart > Settings > Test Mode** | Quick tests with `Trigger Test Flow` and dummy sessions. It does not shorten your normal recovery schedule. |
| Trigger Test Flow | **WooCommerce > Settings > Cart > Templates > Trigger Test Flow** | Create a test abandoned session and schedule the first recovery email quickly. Requires Test Mode. |
| Email Delivery Test | **WooCommerce > Settings > Cart > Notifications > Email Delivery Test** | Send a test email and inspect detected mail delivery configuration. |

## First Checks

Before you look into one feature, check that:

- WooCommerce is installed and active.
- CartBay is active.
- Capture is turned on in [Capture](/cartbay/user-guide/capture/).
- `Send recovery emails` and each reminder you want are turned on in [Recovery Sequence](/cartbay/user-guide/recovery-sequence/).
- Action Scheduler is processing scheduled actions.
- WordPress can deliver mail through SMTP or a transactional provider.
- The WooCommerce logs include the `cartbay` source.
- CartBay Logs are turned on, if support asks for more detail.

## Capture Problems

| Problem | Likely cause | Fix |
|---|---|---|
| Consent checkbox does not appear | Capture is disabled or the page is not checkout. | Enable Capture and test on the checkout page. |
| Block Checkout field is missing | WooCommerce additional field registration did not run. | Confirm WooCommerce Blocks checkout is active and check CartBay logs. |
| No sessions are created | Invalid email, unchecked consent, suppressed email, disabled capture, or rate limit. | Enter a valid email, check consent, inspect CartBay and WooCommerce logs, and reduce repeated test requests. |
| Session disappears after capture | Shopper withdrew consent. | This is expected. CartBay deletes the active session and pending jobs. |
| `429` capture responses | The public capture endpoint hit its rate limit. | Wait up to 10 minutes from the first request in the window, then test again. For `too_many_open_carts`, one email address already has 3 open carts from the last 24 hours: test with another address. |

## Recovery Sequence Problems

| Problem | Likely cause | Fix |
|---|---|---|
| No email jobs are scheduled | `Send recovery emails` is off, or every reminder is off. | Turn on sending and the reminders you want, then save the section. |
| Only some of the three emails are queued | The missing reminders are turned off. | Turn on `Send this reminder`. This applies to carts abandoned afterwards. |
| A queued email was canceled when it fell due | Its reminder or all sending was off at that time (logged as `email_disabled` or `sequence_disabled`). | Check the Recovery Sequence switches. |
| Email sends later than expected | Action Scheduler was delayed by server cron or traffic. | Check scheduled actions and WooCommerce logs with source `cartbay`. |
| Email step is skipped | Session recovered, suppressed, not abandoned, step already sent, reminder or sending off, or the shopper has since placed an order (logged as `shopper already ordered`). | Review the Notifications section and the relevant log entries. |
| Step timing seems reordered | CartBay adjusted the timing to keep the steps in order. | Check the saved timing values in Recovery Sequence. |

## Notification and Email Delivery Problems

| Problem | Likely cause | Fix |
|---|---|---|
| Many queued notifications | Action Scheduler is not running promptly. | Check WooCommerce scheduled actions and server cron. |
| Many failed notifications | WordPress mail is failing. | Configure SMTP or a transactional email provider, then use **Email Delivery Test**. |
| Sent but no inbox delivery | WordPress accepted the message, but provider or inbox delivery failed. | Check SMTP/ESP logs, spam placement, and the Notifications section. |
| Test email fails | Mail delivery configuration is missing or blocked. | Use **WooCommerce > Settings > Cart > Notifications > Email Delivery Test** and review the detected delivery status. |

[Email Delivery Setup](/cartbay/getting-started/email-delivery-setup/) has step-by-step plugin setup, domain authentication, and more troubleshooting.

## Template Problems

| Problem | Likely cause | Fix |
|---|---|---|
| Test flow button disabled | Test Mode is off. | Enable **WooCommerce > Settings > Cart > Settings > Test Mode**, then return to **Templates > Trigger Test Flow**. |
| Test flow says Email 1 is turned off | The test flow sends Email 1. | Turn on `Send this reminder` for Email 1 in Recovery Sequence. |
| Placeholder is empty | Placeholder is unavailable for that email context. | Confirm coupons are enabled before using coupon placeholders. |
| Restore link missing | Template content removed or did not include the restore placeholder/button. | Re-add `{restore_url}` or restore button text in WooCommerce email settings. |
| Email styling looks wrong | WooCommerce global email settings or a template override changed the layout. | Review WooCommerce email settings and theme/plugin template overrides. |

## Offer and Coupon Problems

:::note[CartBay Pro]
In CartBay Free, Offers is a single static coupon code, so the rows about coupon generation, automatic application on restore, and subscription-cart exclusion apply to [CartBay Pro](/cartbay/getting-started/license-activation/) <span class="cb-badge cb-badge--pro">Pro</span>.
:::

| Problem | Likely cause | Fix |
|---|---|---|
| Coupon not generated | Coupon is disabled for that recovery step. | Enable coupon use on the step in Recovery Sequence. |
| Coupon placeholder empty | Email step does not include a coupon. | Use coupon placeholders only in coupon-enabled steps. |
| Coupon missing even though the step has one enabled | The code set in Offers is missing or unusable (no matching WooCommerce coupon, expired, or out of uses), so CartBay omitted it at send time. | Check the Offers screen warning; create or publish a valid WooCommerce coupon, or fix its expiry / usage limit. |
| Coupon not applied on restore | Coupon expired, email/session identity did not match, or the cart includes a subscription product. | Find the coupon under **Marketing > Coupons**, check its expiry and email restriction, and review the cart contents. |
| Discount too high | Percentage discount applied to the full cart total. | Use a fixed-cart discount or lower the percentage amount. |

## Restore Problems

| Problem | Likely cause | Fix |
|---|---|---|
| Restore link expired | Restore token TTL passed, or someone used **Cancel restore link** on the session. | Send a newer recovery email or use **Trigger Test Flow** during controlled QA. A session marked **Restore link cancelled** on Overview gets no more reminders, and this cannot be undone. |
| Cart restores partially | Product is deleted, unavailable, out of stock, or not purchasable. | Review product availability. |
| Restore fails before cart changes | Token or session validation failed. | Check CartBay Logs and WooCommerce logs with source `cartbay`. |
| Redirect does not reach checkout | WooCommerce checkout page or session configuration issue. | Verify WooCommerce checkout page settings and session behavior. |

## Settings and License Problems

:::note[CartBay Pro]
Licensing applies to [CartBay Pro](/cartbay/getting-started/license-activation/) <span class="cb-badge cb-badge--pro">Pro</span>. The License rows below appear only when CartBay Pro is installed; the free plugin has no license to troubleshoot.
:::

| Problem | Likely cause | Fix |
|---|---|---|
| License shows Server Error | License server unreachable or returned an error instead of an answer. | Pro stays active and runtime recovery flows continue. Pro does not ask the server again for 15 minutes; retry the status check later. |
| Updates unavailable | No valid local license key. | Activate or check the license in **WooCommerce > Settings > Cart > Settings**. |
| Data removed after uninstall | Delete Data on Uninstall was enabled. Deleting CartBay Pro also removes the coupons it generated. | Restore from backup if needed. |

## Analytics Problems

| Symptom | Explanation |
|---|---|
| Completed checkout is not counted as recovered | The order completed before the cart became abandoned. |
| Recovery rate looks low | Recovery rate is recovered carts divided by abandoned carts for the selected period. |
| Click-to-recovery rate differs from recovery rate | It only measures link-restored purchases divided by restore clicks. |
| Metrics lag briefly | Analytics are cached and refreshed after key events and scheduled refreshes. |

## Logs to Collect for Support

When you contact support, include:

- WooCommerce log entries from **WooCommerce > Settings > Cart > Settings > WooCommerce Logs**.
- CartBay log entries from **WooCommerce > Settings > Cart > Settings > CartBay Logs**.
- Relevant Action Scheduler rows for `cartbay_*` hooks.
- The CartBay Log lines for failed or skipped recovery emails. With CartBay Pro, you can add the matching rows from the delivery CSV export, without customer email addresses.
- The coupon code and its settings under **Marketing > Coupons** when the issue involves discounts.
- Session ID, approximate timeframe, and the affected workflow.

:::danger
Do not put raw restore tokens, unsubscribe tokens, full license keys, or customer personal data that support does not need in your ticket.
:::

With **CartBay Logging** off, only warnings and errors are written, to the WooCommerce log. Information messages, such as skipped emails, are not recorded. Turn logging on before you reproduce a problem.

## Support

For help with licensing, setup, email delivery, cart recovery, or your account, email [support@wpanchorbay.com](mailto:support@wpanchorbay.com).
