---
title: Templates
description: Edit your recovery emails in WooCommerce, use placeholders, and send a test.
---

Templates links each recovery email to its WooCommerce email settings screen. Start here to edit subject lines, headings, preheaders, body text, button labels, and placeholders.

## Where to Find It

Open `WooCommerce > CartBay > Templates`.

To edit a specific recovery email, click `Edit in WooCommerce` for that row.

<img src="/cartbay/assets/screenshots/cartbay-email-templates-page.png" alt="CartBay Email Templates management page" data-lightbox="true" />

## Purpose

CartBay recovery emails are WooCommerce email classes. So they use the WooCommerce email wrapper, your global email styles, previews, and mail sending, and CartBay adds the restore link, unsubscribe link, coupon data, and session details.

Templates shows what each recovery email is, where to edit it, when it goes out, whether it has a coupon, and which placeholders you can use.

## Recovery Email Rows

The table lists all three recovery emails.

| Row | WooCommerce email ID | Purpose |
|---|---|---|
| Recovery Email 1 | `cartbay_recovery_1` | Initial reminder. |
| Recovery Email 2 | `cartbay_recovery_2` | Value follow-up. |
| Recovery Email 3 | `cartbay_recovery_3` | Final recovery email. |

Each row shows whether that reminder is turned on, its current subject, timing, coupon status, and an action button.

## Sending

The Sending column shows `On` or `Off` for each reminder. Change it with `Send this reminder` in [Recovery Sequence](/cartbay/user-guide/recovery-sequence/#turn-a-single-reminder-off), or with `Enable this email notification` in the WooCommerce settings for that email. The column does not reflect the main `Send recovery emails` switch. Added in 1.1.6.

## Subject

This is the subject set in the WooCommerce email settings. If you have not saved your own, the row shows `Default`.

A new subject applies to emails sent from then on. Emails already sent do not change.

## Timing

This is the current delay for the email, taken from [Recovery Sequence](/cartbay/user-guide/recovery-sequence/).

You change timing there, not on this page. The small edit icon beside the value takes you to it.

## Coupon

This shows whether the email includes a recovery coupon.

The edit icon beside the value opens [Offers](/cartbay/user-guide/offers/). You turn the coupon on or off for each email in Recovery Sequence. You set the code itself in Offers.

## Edit in WooCommerce

The `Edit in WooCommerce` button opens the WooCommerce email settings screen for that recovery email.

Depending on your WooCommerce email screen, you may be able to edit:

- Subject.
- Heading.
- Preheader.
- Body content.
- Button text.
- Additional content.
- `Enable this email notification` (unchecking it stops that reminder) and format controls.
- WooCommerce global email colors, header, footer, and styling.
- Preview and test-send tools.

CartBay sends each recovery email to the email captured at checkout, so you don't need to set a recipient.

## Trigger Test Flow

The `Trigger Test Flow` button creates a test abandoned session and schedules the first recovery email in about 30 seconds.

Requirements:

- Test Mode must be enabled in [Settings](/cartbay/user-guide/settings/).
- Email 1 must be turned on. If it is off, the test flow shows an error and creates no test session.
- The current admin user must be allowed to manage WooCommerce.
- WordPress/WooCommerce mail delivery must be configured.

The test flow still sends while `Send recovery emails` is off.

A test session never counts as recovered, so it adds no recovered revenue. The unsubscribe link in a test email stops that test session only and does not block your address.

The test shows whether your templates display, placeholders fill in, Action Scheduler runs, and the email is accepted for delivery.

If Test Mode is off, Templates shows a warning with a link to turn it on.

:::caution
Run test flows on a staging site or during planned testing. Don't use test mode in your normal daily work on a live store.
:::

## Available Placeholders

You can use placeholders in the subject, heading, preheader, body, and button label.

| Placeholder | Replaced with |
|---|---|
| `{site_title}` | Store/site title. |
| `{site_name}` | Store/site title alias. |
| `{store_name}` | Store/site title alias. |
| `{customer_email}` | Captured customer email address. |
| `{restore_url}` | Secure cart restore link. |
| `{coupon_code}` | Coupon code when coupons are enabled for that step. |
| `{coupon_expiry}` | Coupon expiry date when coupons are enabled for that step. |
| `{unsubscribe_url}` | One-click unsubscribe link. |

Coupon placeholders only work when coupons are turned on for that email.

## Template Files

For developers, the template files are in the plugin at:

- `templates/emails/recovery-email-1.php`
- `templates/emails/recovery-email-2.php`
- `templates/emails/recovery-email-3.php`

Each template has a hidden preheader, the main text, a restore cart button, a plain restore link as a backup, an optional coupon line, additional content, and an optional unsubscribe link.

## Recommended Template Strategy

| Step | Recommended copy strategy |
|---|---|
| Email 1 | A friendly reminder with the restore button. Keep it easy. |
| Email 2 | Show why the product is worth it: trust, shipping, or support. |
| Email 3 | A last reminder, with some urgency and, if you want, a coupon. |

## Best Practices

- Make the restore button or link stand out.
- Include an unsubscribe link in every recovery email to customers.
- Don't mention coupons in emails that have coupons turned off.
- Run a test flow after big template changes.
- Use the WooCommerce global email styles so your emails match your brand.
