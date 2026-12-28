---
title: Requirements
description: What your store needs before you install CartBay, including WordPress, WooCommerce, PHP, email delivery, and licensing.
---

Before you install CartBay, check that your store meets the requirements below.

## Versions

CartBay Pro needs newer versions than the free plugin. If you run Pro, follow the Pro column.

| Software | CartBay (free) | CartBay Pro <span class="cb-badge cb-badge--pro">Pro</span> |
|---|---|---|
| WordPress, minimum | `6.6` | `6.9` |
| WordPress, tested up to | `7.2` | `7.1` |
| WooCommerce, minimum | `9.8` | `10.7` |
| WooCommerce, tested up to | `11.3` | `11.2` |
| PHP, minimum | `8.0` | `8.2` |
| CartBay (free plugin), minimum | Not needed | `1.1.1` |

Newer versions are better. We suggest PHP `8.3` or newer when your host offers it.

## WordPress

| Requirement | Details |
|---|---|
| Admin access | Administrator or a user who can manage WooCommerce settings. |
| Permalinks | Normal WordPress permalinks should work for admin and frontend URLs. |

## WooCommerce

You need WooCommerce. If it is inactive, CartBay does not start its recovery features.

| Requirement | Details |
|---|---|
| Checkout | Classic checkout or WooCommerce Block Checkout. |
| Orders | CartBay uses WooCommerce order CRUD APIs and declares HPOS compatibility. |
| Action Scheduler | Provided by WooCommerce and required for background jobs. |

## System

| Requirement | Details |
|---|---|
| Server cron | Recommended so Action Scheduler can process jobs promptly. |
| HTTPS | Recommended for checkout, restore links, and admin security. |

## Email Service

CartBay sends recovery emails through WordPress and WooCommerce mail. Cart recovery only works if the emails reach shoppers, so we strongly recommend a reliable email delivery service.

**Recommended setup:**

- Use an [SMTP plugin or transactional email service](/cartbay/getting-started/email-delivery-setup/).
- Set up sender authentication (SPF, DKIM, and DMARC) where your email provider supports it.
- Send test emails before you turn on recovery emails.
- After launch, watch for failed or retry-queued notifications.

CartBay can detect some mail delivery and email logger plugins, and may show an admin warning when it finds no delivery plugin. It only looks for the plugin. That does not prove your emails reach the inbox.

**Test your email delivery:**
- Go to WooCommerce → Settings → Cart → Notifications (bottom of the page)
- Identify "Email Delivery Test"
- Enter your email address in the "Send to" field
- Click "Send Test Email"

Related docs:

- [Email Delivery Setup](/cartbay/getting-started/email-delivery-setup/) shows you how to choose and set up an SMTP or ESP-native plugin, add SPF, DKIM, and DMARC, and test delivery.
- [Notifications](/cartbay/user-guide/notifications/) explains sent, failed, retry-queued, and canceled recovery email records.
- [Templates](/cartbay/user-guide/templates/) explains recovery email editing and the test flow.
- [Settings](/cartbay/user-guide/settings/) explains mail environment warnings and log links.
- [Troubleshooting](/cartbay/user-guide/troubleshooting/) explains common delivery and queue problems.

## License <span class="cb-badge cb-badge--pro">Pro</span>

The free CartBay plugin needs **no license key**. It installs from WordPress.org and updates through WordPress like any other free plugin.

Only [CartBay Pro](/cartbay/getting-started/license-activation/) <span class="cb-badge cb-badge--pro">Pro</span> needs a WPAnchorBay license key. The key enables private updates and support checks. CartBay Pro also needs the free CartBay plugin (see [Versions](#versions)). You get the Pro key after purchase, and you can find it in your WPAnchorBay account dashboard.

Read [License Activation](/cartbay/getting-started/license-activation/).

## Browser and Checkout Compatibility

CartBay works with classic checkout and WooCommerce Block Checkout. Before launch, test the one your store uses.

## Pre-Launch Checklist

- WooCommerce is active.
- You can place test orders on the checkout page.
- Your email delivery service is set up.
- Your consent wording is approved.
- Action Scheduler is processing jobs.
- You have your CartBay Pro license key (only if you run CartBay Pro). <span class="cb-badge cb-badge--pro">Pro</span>
