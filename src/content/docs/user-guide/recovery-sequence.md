---
title: Recovery Sequence
description: Set up the three recovery emails, their timing and coupons, and see how restore links, unsubscribes, and order matching work.
---

The Recovery Sequence section decides what happens after a saved cart becomes abandoned. You can turn recovery emails on or off, switch off single reminders, set when each of the three emails goes out, and choose whether each one includes a coupon.

## Where to Find It

Open `WooCommerce > CartBay > Recovery Sequence`.

<img src="/cartbay/assets/screenshots/cartbay-recovery-sequence.png" alt="CartBay Recovery Sequence page" data-lightbox="true" />


## Purpose

CartBay always detects abandoned sessions so it can report on them. The sequence decides whether it also emails those shoppers.

You plan three messages: an early reminder, a follow-up, and a final email. The delays count from the moment a cart becomes abandoned, not from when the shopper first reaches checkout.

## Email Sending

`Send recovery emails` is the master sending toggle.

Default: enabled.

When enabled:

- Captured carts can become abandoned after the abandonment timeout.
- Abandoned sessions schedule recovery email actions.
- Each email step that is turned on runs through Action Scheduler.
- Email jobs still check session state before sending.

When disabled:

- CartBay continues to capture carts.
- CartBay continues to mark inactive carts abandoned.
- No new recovery email sequence is scheduled for newly abandoned sessions.
- A recovery email that was already scheduled is canceled when it falls due, and is not sent later. One that is not due yet still sends if you turn sending back on in time.
- [Trigger Test Flow](/cartbay/user-guide/templates/#trigger-test-flow) still sends its test email.
- Overview analytics still show tracked and abandoned activity.

Turn this off to pause the emails while checkout capture stays on.

Canceling already scheduled emails requires CartBay 1.1.6 or later.

## Turn a Single Reminder Off

Each email card has a `Send this reminder` switch. It is the same setting as `Enable this email notification` on that email under `WooCommerce > Settings > Emails` (`CartBay: Recovery Email 1`, `2` or `3`), so changing it in one place changes it in the other.

When a reminder is off:

- Carts abandoned from then on do not get that email queued.
- An email already queued for it stays in the Pending Queue until it falls due, then is canceled. If you turn the reminder back on before then, it sends.
- Turning it back on does not add the email to carts that were abandoned while it was off.
- The other reminders send as usual.

If all three reminders are off, the Recovery Sequence screen warns that no recovery emails will be sent.

If you unchecked `Enable this email notification` for a recovery email before 1.1.6, that email stops when you update.

Requires CartBay 1.1.6 or later.

### Send Only the First Reminder

1. Open `WooCommerce > CartBay > Recovery Sequence`.
2. Keep `Send recovery emails` on.
3. Keep `Send this reminder` on for Email 1.
4. Turn `Send this reminder` off for Email 2 and Email 3.
5. Save changes.

## Email 1: Initial Reminder

Default timing: `45 minutes` after abandonment.

Default coupon: off.

Purpose: remind the shopper while they still want to buy.

Recommended use:

- Keep the text short.
- Make the restore button easy to see.
- Skip the discount, unless you discount on the first contact on purpose.

## Email 2: Value Follow-Up

Default timing: `24 hours` after abandonment.

Default coupon: off.

Purpose: remind them of the cart after they have had time to compare options or step away.

Recommended use:

- Show why the product is worth buying.
- Answer common doubts.
- Mention shipping, guarantees, support, or other reasons to trust you, if they apply.
- Use a coupon only if price is a common reason shoppers leave.

## Email 3: Final Recovery Email

Default timing: `72 hours` after abandonment.

Default coupon: off.

Purpose: make one last try with your most persuasive message.

Recommended use:

- Give a clear reason to come back now.
- Use urgency with care, and only if it is true.
- If you use recovery discounts, this is the best place for one. Turn on **Include a recovery coupon** here.

## Timing Controls

Each email card includes a delay value and unit selector.

Units:

- Minutes.
- Hours.
- Days.

Rules:

- Minimum delay is 15 minutes. With the unit set to minutes, the delay field starts at 15.
- Maximum delay is 7 days (`10080` minutes).
- Internally, CartBay converts all timing to minutes.
- Each email waits at least 15 minutes after the one before. If it is set sooner, CartBay moves it to 15 minutes after that step, up to the 7-day maximum.
- When you save and CartBay raises a delay, the screen says which email it raised and to what.

For example, if you set Email 2 earlier than Email 1 by mistake, CartBay saves a safe value that keeps the order. The emails do not overlap.

The field minimum, the message, and the 15-minute gap when you set one email less than 15 minutes after another require CartBay 1.2.0 or later.

## Include a Recovery Coupon

Each email step has an `Include a recovery coupon` toggle.

When enabled (CartBay Free):

- CartBay inserts the single **static coupon code** you configured in [Offers](/cartbay/user-guide/offers/) into that email step.
- The static code points to a WooCommerce coupon you already have. CartBay adds it to the email as plain text. It does not create, change, or expire that coupon.
- The `{coupon_code}` placeholder resolves to that static code. The same code is used for every coupon-enabled step and every session.
- If the code is missing or unusable when the email is sent (no matching coupon, expired, or out of uses), CartBay leaves it out of that email instead of sending a code that fails. See [Safe Send-Time Handling](/cartbay/user-guide/offers/#safe-send-time-handling).

When disabled:

- No coupon code is inserted for that step.
- Coupon placeholders should not be used in that step's email copy.

:::note[CartBay Pro]
CartBay Free inserts a single static coupon code. A **unique per-session coupon** <span class="cb-badge cb-badge--pro">Pro</span> is part of [CartBay Pro](/cartbay/getting-started/license-activation/). It is a one-time `CARTBAY-` code that is single-use, limited to the shopper's email, and has an expiry date. It is applied automatically when the cart is restored. With Pro, both `{coupon_code}` and `{coupon_expiry}` show that coupon's details. See [Offers](/cartbay/user-guide/offers/) for the full behavior.
:::

:::tip
By default, coupons are **off for all three emails**. No discount goes out unless you turn one on. If you use recovery discounts, we suggest adding the coupon to Email 3.
:::

## Background Processing

CartBay uses Action Scheduler for recovery jobs.

| Hook | Type | Purpose |
|---|---|---|
| `cartbay_detect_session_abandonment` | Single action | Checks one captured session at its exact timeout boundary. |
| `cartbay_detect_abandonment` | Recurring every 5 minutes | Fallback scanner for inactive captured sessions. |
| `cartbay_send_recovery_email` | Single action | Sends one recovery email step for one session. |

If cron, traffic, or a server problem delays the queue, Action Scheduler runs the pending actions when it starts again. CartBay does not drop a recovery email only because it is late. The [send guards](#send-guards) still apply when it runs.

## Send Guards

Before it sends any recovery email, CartBay checks that:

- The session still exists.
- The session is still abandoned.
- The email is not suppressed (test flow sessions are exempt).
- That step has not been sent already.
- Recovery email sending is on (test flow sessions are exempt).
- That reminder is turned on.
- The restore link for this cart has not been cancelled (added in 1.2.0).

The sending and reminder checks cancel only the email that is due. Added in 1.1.6.

CartBay can retry a failed send, up to three attempts. It waits `15 * attempts` minutes before a retry. Retries cover mail failures in WordPress or WooCommerce. They do not cover bounces at your mail provider, unless an integration reports delivery or failure back to CartBay.

## Restore Links

Every recovery email includes a secure restore link. Restore links use the `cartbay_restore` query parameter and hashed token storage.

Opening a restore link pre-fills the checkout billing email only for a guest who has no billing email yet. It never replaces the email of a logged-in customer or of a guest whose email the store has already saved, so a forwarded link does not change another person's email. On the classic checkout, WooCommerce saves a typed email when the shopper applies a coupon or places the order. On the classic checkout, this requires CartBay 1.2.1 or later.

When a shopper clicks the link, CartBay checks the token, rebuilds the cart, saves the checkout attribution in the WooCommerce session, and sends them to checkout. It **merges the saved items into the shopper's current cart** instead of replacing it, and it **limits each quantity to what is in stock**. It reports what happened to each item, so the cart is still restored even if some items are partly or fully out of stock.

CartBay only adds what is missing, so items already in the cart are not added twice. If a shopper opens the same link again in the same browser and the cart still has items, they go straight to checkout. If they have emptied it, CartBay rebuilds it. This behavior requires CartBay 1.1.6 or later.

In CartBay Free the shopper enters the static coupon code from the email manually; automatically applying a unique per-session coupon on restore is part of [CartBay Pro](/cartbay/getting-started/license-activation/) <span class="cb-badge cb-badge--pro">Pro</span>.

You can stop one cart's links and remaining reminders with [Cancel restore link](/cartbay/user-guide/overview/#cancel-restore-link) on the Overview page. Requires CartBay 1.2.0 or later.

## Unsubscribe Links

Recovery emails can include an unsubscribe link using the `cartbay_unsubscribe` query parameter.

When a shopper clicks it, CartBay saves a hashed suppression record, marks the session suppressed, cancels the pending recovery emails, and sends no more recovery messages to that email. A session that is already recovered stays recovered, so its record is not pruned.

Each recovery email's unsubscribe link stays valid after later emails in the sequence are sent, so the link in Email 1 still works once Email 2 has gone out.

The unsubscribe link in a test email from [Trigger Test Flow](/cartbay/user-guide/templates/#trigger-test-flow) is the exception: it stops that test session and adds no suppression record.

## Recovery Matching

CartBay marks a session as recovered when a completed or processing WooCommerce order matches an abandoned session.

CartBay tries to match in this order:

1. CartBay session ID.
2. Restore token hash.
3. Billing email hash fallback.

A test session is never matched.

One order recovers at most one session. An order that is already processing or completed is not matched again when its status changes, so marking an older paid order as completed does not claim a newer cart. An on-hold order that moves to processing is still matched. If the session that an order points to was already recovered by a different order, CartBay moves on to the other matching methods.

Restore-link attribution is recorded on both classic checkout and Block Checkout, so a shopper who pays with a different email is still counted. If a shopper has a second cart that is still being captured when they pay for an order, CartBay treats that cart as ordered too. It is not marked abandoned and gets no recovery emails.

These rules require CartBay 1.1.6 or later.

Orders completed before abandonment are recorded separately as `completed_before_abandonment` and are not counted as recovered abandoned revenue.

## Shoppers Who Already Ordered

CartBay does not email a shopper who has already bought. Since 1.1.3:

- If the shopper's email has a processing, completed or on-hold WooCommerce order placed after the cart was captured, the session is not marked abandoned and no recovery emails are scheduled. On-hold covers bank transfer and cheque orders, which wait for payment.
- Before each recovery email is sent, CartBay checks again. If the address has ordered since, the email is skipped and the reason is written to the log.
- Only processing and completed orders count as recovered revenue. An on-hold order stops the emails but is not attributed as recovered.
- After a purchase, the next cart in the same browser starts a fresh session, so it can be recovered on its own.

To change which order statuses count as "ordered", use the `cartbay_ordered_order_statuses` filter (see [Hooks & Jobs](/cartbay/developers/hooks-and-jobs/)).

Requires CartBay 1.1.3 or later.

## Best Practices

- Start with the default three emails.
- Improve the email text before you change timing or discounts.
- Leave coupons out of Email 1, unless you already discount on the first contact.
- Watch [Notifications](/cartbay/user-guide/notifications/) after you change the timing.
- Read [Offers](/cartbay/user-guide/offers/) before you turn on coupons for more steps.
