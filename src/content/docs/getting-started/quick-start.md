---
title: Quick Start
description: Set up CartBay with the recommended settings, test it, and watch it through its first week.
---
Before you start, read [Requirements](/cartbay/getting-started/requirements/) and finish [Installation](/cartbay/getting-started/installation/). The free plugin needs no license key. If you also run [CartBay Pro](/cartbay/getting-started/license-activation/) <span class="cb-badge cb-badge--pro">Pro</span>, keep its license active ([License Activation](/cartbay/getting-started/license-activation/)).


## 1. Configure Capture

Open [Capture](/cartbay/user-guide/capture/): **WooCommerce > CartBay > Capture** or **WooCommerce > Settings > Cart > Capture**

Recommended starting values:

| Setting | Recommended value |
|---|---|
| Enable Capture | Enabled |
| Consent Text | A short, clear sentence asking to save the shopper’s email and cart and send recovery emails |
| Consent Checkbox Default State | Unchecked (recommended). A pre-ticked box is not valid consent under GDPR |
| Abandonment Timeout | `30` minutes |

Example consent text:

```text
Save my email to recover my cart if I leave.
```

## 2. Configure the Recovery Sequence

Open [Recovery Sequence](/cartbay/user-guide/recovery-sequence/): **WooCommerce > CartBay > Recovery Sequence** or **WooCommerce > Settings > Cart > Recovery Sequence**

Default sequence:

| Step | Default timing | Default coupon |
|---|---:|---|
| Email 1 | 45 minutes after abandonment | Off |
| Email 2 | 24 hours after abandonment | Off |
| Email 3 | 72 hours after abandonment | Off |

For your first launch, keep the default timing unless you have already tested a schedule that works. To send fewer than three emails, turn `Send this reminder` off on the steps you don't want.

## 3. Review Templates

Open [Templates](/cartbay/user-guide/templates/):  **WooCommerce > CartBay > Templates** or **WooCommerce > Settings > Cart > Templates**

1. Edit each recovery email in WooCommerce email settings.
2. Keep `{restore_url}` in the call to action or body.
3. Keep `{unsubscribe_url}` available, unless your legal process gives shoppers another way to opt out.
4. Use coupon placeholders only on steps where coupons are turned on.

## 4. Configure Offers

Open [Offers](/cartbay/user-guide/offers/):  **WooCommerce > CartBay > Offers** or **WooCommerce > Settings > Cart > Offers**

**Free:** the free plugin uses a **single static coupon code** that points to a WooCommerce coupon you already have. Create the coupon in **Marketing > Coupons** first, then enter its code in Offers. CartBay puts that code into recovery emails as plain text, on the steps where the coupon is turned on.

**Recommended coupon setup <span class="cb-badge cb-badge--pro">Pro</span>:** [CartBay Pro](/cartbay/getting-started/license-activation/) replaces the static code with a unique, single-use coupon for each abandoned cart. Each coupon is limited to the shopper's email, has an expiry date, and is applied automatically when the shopper restores their cart. Generated coupons are fixed cart discounts, and you can't change these values:

| Setting | Value |
|---|---|
| Coupon Type | Fixed Cart Discount |
| Coupon Amount | `10` in your store currency |
| Coupon Expiry | `7` days |

## 5. Verify Email Delivery

Open [Templates](/cartbay/user-guide/templates/), turn on Test Mode, and use `Trigger Test Flow`. It creates a dummy abandoned session and schedules the first recovery email in about 30 seconds. Email 1 must be turned on.

`Trigger Test Flow` sends Email 1 to your own account address. Its success message only means the email is scheduled. To check delivery, follow [Email Delivery Setup](/cartbay/getting-started/email-delivery-setup/) to set up an SMTP or ESP-native plugin. Then use **Send Test Email** on the [Notifications](/cartbay/user-guide/notifications/) page and make sure the email arrives in your inbox.

:::caution
Use Test Mode on a staging site or during planned testing. Turn it off before normal live use if you don't want the test tools available.
:::

## 6. Monitor the First Week

- Check [CartBay Overview](/cartbay/user-guide/overview/) for tracked, abandoned, and recovered carts, abandoned value, revenue, and recovery rate.
- Check [Notifications](/cartbay/user-guide/notifications/) for failed or retry-queued emails.
- If capture or background jobs act strangely, read the WooCommerce logs with source `cartbay`.
- Change the email content before you change timing or discounts.
