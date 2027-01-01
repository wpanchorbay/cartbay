---
title: Templates & Emails
description: CartBay's WooCommerce email classes, templates, placeholders, notification states, and delivery integrations.
---

CartBay recovery emails are WooCommerce email classes, so they use WooCommerce's email settings, wrappers, previews, and mail system.

## Classes

| Class | Purpose |
|---|---|
| `AbstractCartBayRecoveryEmail` | Shared WooCommerce email behavior, placeholders, URLs, headers, template rendering. |
| `CartBay_Email_Recovery_1` | Step 1 email class. |
| `CartBay_Email_Recovery_2` | Step 2 email class. |
| `CartBay_Email_Recovery_3` | Step 3 email class. |

WooCommerce email IDs:

- `cartbay_recovery_1`
- `cartbay_recovery_2`
- `cartbay_recovery_3`

## Template Files

| File | Step |
|---|---|
| `templates/emails/recovery-email-1.php` | Email 1. |
| `templates/emails/recovery-email-2.php` | Email 2. |
| `templates/emails/recovery-email-3.php` | Email 3. |

Each template has a hidden preheader, body text, a restore button, a plain restore link as a fallback, optional coupon text, additional content, and an unsubscribe link.

## Placeholder Pipeline

`AbstractCartBayRecoveryEmail` replaces:

- `{site_title}`
- `{site_name}`
- `{store_name}`
- `{customer_email}`
- `{restore_url}`
- `{coupon_code}`
- `{coupon_expiry}`
- `{unsubscribe_url}`

Restore and unsubscribe URLs are generated per send using hashed token storage. Coupon placeholders depend on per-step coupon settings and coupon state: in CartBay Free `{coupon_expiry}` is empty (the static coupon has no CartBay-managed expiry), and the email omits the expiry line when it is empty. If the configured static code is missing or unusable at send time, CartBay suppresses it and `{coupon_code}` resolves to empty, so no coupon block is rendered.

## Notification Lifecycle

Notification records are stored on the session in `_cartbay_notifications`.

Lifecycle states:

- `queued`
- `attempted`
- `sent`
- `failed`
- `retry_queued`
- `canceled`
- `delivered` (reserved; not set in this version)

A canceled record carries a `cancel_reason`: `status_changed`, `already_ordered`, `suppressed`, `unsubscribed`, `recovered`, `sequence_disabled`, `email_disabled`, or `link_cancelled`. `sequence_disabled` and `email_disabled` were added in 1.1.6 and cancel only the step that is due. `link_cancelled` was added in 1.2.0. The other reasons cancel every pending step of the session.

Transient context keys use `cartbay_notification_ctx_{notification_id}` so mail hooks can resolve session and notification data.

## Delivery Confirmation

WordPress `wp_mail_succeeded` only confirms WordPress accepted the send. CartBay does not confirm delivery with the mail provider.

Integrations should avoid logging raw emails, raw tokens, or full license keys.

## Template Override Guidance

- Preserve WooCommerce email wrappers unless intentionally changing email structure.
- Keep the restore URL visible as both button and fallback text.
- Keep unsubscribe behavior available in customer-facing recovery emails.
- Escape all output by context.
- Do not directly read order tables for session data.
