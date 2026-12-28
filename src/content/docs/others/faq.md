---
title: FAQ
description: Answers to common questions about CartBay setup, capture, emails, coupons, licensing, privacy, and troubleshooting.
---

## General

#### What is CartBay?

CartBay is a WooCommerce plugin that wins back abandoned carts. It saves carts from shoppers who agree to it, spots abandoned ones, sends up to three recovery emails, brings carts back through secure links, and tracks the revenue you recover.

#### Is there a free version?

Yes. The free CartBay plugin on WordPress.org covers the whole recovery workflow: capture with consent, abandonment detection, up to three recovery emails, restore links, a static recovery coupon, and core analytics. CartBay Pro <span class="cb-badge cb-badge--pro">Pro</span> is a separate licensed add-on for measuring and improving results. It adds advanced analytics, CSV export, and dynamic per-session coupons.

#### Where do I manage CartBay?

Open `WooCommerce > CartBay` or `WooCommerce > Settings > Cart` in WordPress admin.

#### Does CartBay use custom database tables?

No. Each recovery session is stored as a WooCommerce order, through the WooCommerce CRUD APIs.

#### Does CartBay support WooCommerce Block Checkout?

Yes. CartBay works with classic checkout and WooCommerce Block Checkout. On Block Checkout, the consent box is a WooCommerce additional checkout field in the contact section.

#### WooCommerce 11.0 added its own abandoned cart email. Do I still need CartBay?

Yes. WooCommerce 11.0 shipped an experimental **Abandoned cart recovery** email, and later removed it. Current WooCommerce has no cart recovery of its own, so you need a plugin such as CartBay.

Even while it existed, the WooCommerce feature only worked on an **order that already exists**. The shopper pressed *Place Order*, did not pay, and got one email two hours later. Most carts are abandoned before that point. CartBay acts earlier, on the checkout email the shopper agreed to share, before any order exists. It sends up to three emails with delays you set.

#### Will CartBay and an older WooCommerce abandoned cart email both email the same shopper?

No. This only matters on WooCommerce 11.0 or 11.1 with the experimental **Abandoned cart recovery** option switched on. While CartBay's capture is enabled, CartBay stops that email with the `woocommerce_abandoned_cart_recovery_suppress` filter, which WooCommerce provided for this. A shopper never gets recovery mail from both.

Two details worth knowing:

- WooCommerce's automatic sending is **off by default** even when the feature flag is on. It must be enabled under `WooCommerce > Settings > Emails > Abandoned cart recovery`.
- CartBay's own session records are never picked up by WooCommerce's feature. CartBay sessions are created with `created_via = cartbay`, and WooCommerce only considers orders created via `checkout` or `store-api`.

To run both anyway, disable CartBay's suppression:

```php
add_filter( 'cartbay_suppress_woocommerce_recovery_email', '__return_false' );
```

Turning CartBay's capture off leaves the WooCommerce email exactly as configured.

Requires CartBay 1.1.1 or later.

## Capture

#### Why is the consent checkbox not showing?

Check that Capture is enabled, WooCommerce is active, and you are on the checkout page, not the order-received page.

#### What happens if a shopper unchecks consent?

CartBay treats that as withdrawing consent. It deletes the active captured or abandoned session and cancels its pending abandonment checks and recovery emails.

#### Can one email have multiple active sessions?

Yes. CartBay identifies carts by session ID and cart fingerprint, not email alone. One shopper can have multiple active CartBay sessions if the carts are materially different.

## Recovery Emails

#### When does the first recovery email send?

By default, Email 1 sends 45 minutes after the cart becomes abandoned. If the abandonment timeout is 30 minutes, that means Email 1 sends about 75 minutes after the shopper's last captured activity.

#### What if Action Scheduler is delayed?

Pending recovery emails are not dropped. They go out when Action Scheduler starts again, if CartBay's send guards still allow them.

#### What does Sent mean in Notifications?

`Sent` means WordPress/WooCommerce accepted the email. It does not promise that the email reached the inbox, unless a provider integration reports delivery.

#### Can I send only one reminder?

Yes. Open `WooCommerce > CartBay > Recovery Sequence`, turn `Send this reminder` off for Email 2 and Email 3, and save. See [Send Only the First Reminder](/cartbay/user-guide/recovery-sequence/#send-only-the-first-reminder). Requires CartBay 1.1.6 or later.

#### If I turn recovery emails off, will queued emails still send?

No. An email that falls due while sending, or its reminder, is off is canceled and is not sent later. One that is not due yet still sends if you turn it back on in time. Requires CartBay 1.1.6 or later.

## SMTP or Email Services

#### Do I need an SMTP plugin or email service?

CartBay can send through the normal WordPress/WooCommerce email system. We strongly recommend an SMTP plugin or transactional email service, though, for more reliable inbox delivery.

#### Which email services can I use?

Any service that works with WordPress mail delivery will do, such as SMTP.com, Mailgun, Postmark, SendGrid, Amazon SES, Brevo, or your host's SMTP service.

#### Does CartBay send emails directly through SMTP?

No. CartBay hands recovery emails to WooCommerce and WordPress. Your SMTP plugin or transactional email integration decides how they are sent.

#### Why do Notifications show Sent but customers do not receive emails?

`Sent` means WordPress accepted the request. The email can still fail to arrive because of SMTP settings, domain authentication, spam filters, bounces, or provider limits. Check your email provider's logs and the WooCommerce logs.

#### What DNS records should I configure?

Set up the records your email provider recommends, usually SPF, DKIM, and DMARC. They help mail servers trust the recovery emails sent from your store's domain.

[Email Delivery Setup](/cartbay/getting-started/email-delivery-setup/) covers supported plugins, provider setup, and DNS authentication step by step.

## Templates

#### Where do I edit recovery emails?

Open `WooCommerce > CartBay > Templates`, then click `Edit in WooCommerce` for the recovery email you want to edit.

#### Which placeholders can I use?

Common ones are `{site_title}`, `{customer_email}`, `{restore_url}`, `{coupon_code}`, `{coupon_expiry}`, and `{unsubscribe_url}`. Coupon placeholders only work for emails that have coupons turned on.

#### Why is my coupon placeholder empty?

There are two likely reasons. The email may not have coupons turned on. If so, turn it on in Recovery Sequence and set the coupon in Offers. Or the code you set is missing or unusable (no matching WooCommerce coupon, expired, or out of uses). CartBay then leaves it out on purpose, so shoppers don't get a code that fails. Check the Offers screen for a warning about the code.

## Offers and Coupons

#### How do recovery coupons work?

The free plugin puts one static coupon code (an existing WooCommerce coupon you set in Offers) into the emails you choose. CartBay Pro <span class="cb-badge cb-badge--pro">Pro</span> creates a unique, single-use coupon for each session instead, and applies it automatically when the cart is restored.

#### When are coupons generated? <span class="cb-badge cb-badge--pro">Pro</span>

Only in CartBay Pro. It creates a unique coupon per session for emails that have `Include a recovery coupon` turned on. The free plugin does not create coupons. It reuses the static coupon you set in Offers.

#### Can shoppers share recovery coupons? <span class="cb-badge cb-badge--pro">Pro</span>

Each CartBay Pro coupon can be used once, expires, and is restricted to the captured email address. WooCommerce enforces these limits at checkout.

#### Are coupons applied to subscription products? <span class="cb-badge cb-badge--pro">Pro</span>

No. CartBay Pro does not apply its generated recovery coupons when the cart has WooCommerce Subscription products or subscription variations.

## Licensing

#### Do I need a license to use CartBay?

No. The free CartBay plugin on WordPress.org has the whole recovery workflow and needs no license key. You only need a WPAnchorBay license for CartBay Pro <span class="cb-badge cb-badge--pro">Pro</span>, which adds advanced analytics, CSV export, dynamic per-session coupons, and private updates.

#### Where do I get my license key?

We send your CartBay Pro <span class="cb-badge cb-badge--pro">Pro</span> license key in the purchase confirmation email. You can also find it in your WPAnchorBay account dashboard at `wpanchorbay.com`. The free plugin does not use a license key.

#### Who should I contact for license help?

Email `support@wpanchorbay.com`.

#### Will CartBay stop working if the license server is temporarily unavailable?

No. If the license server is down (network errors, error responses, empty responses, and 429 or 5xx statuses), CartBay Pro <span class="cb-badge cb-badge--pro">Pro</span> "fails open": capture, recovery emails, and restores keep working. The free plugin has no license check, so it is never affected.

## Data and Privacy

#### Does CartBay store raw restore tokens?

No. Restore and unsubscribe tokens are opaque strings, and CartBay stores only their SHA-256 hashes.

#### What happens when a shopper unsubscribes?

CartBay creates a suppression record, marks the session suppressed, and cancels the pending recovery emails. A session that is already recovered keeps its status.

#### Does CartBay support the WordPress personal data tools?

Yes. CartBay registers a personal data exporter and eraser. Both include shoppers who unsubscribed. After an erase, CartBay keeps a one-way hash of the email address so the shopper stays unsubscribed, and the eraser reports this as a retained item. The suggested privacy policy text describes how recovered carts and unsubscribe records are kept.

#### Can I delete CartBay data on uninstall?

Yes. Update to CartBay 1.1.7 or later first: on stores without High-Performance Order Storage, earlier versions could delete shop orders. Then turn on `Delete Data on Uninstall` in Settings before you delete the plugin. Leave it off if you might reinstall CartBay later. Deleting CartBay Pro removes the coupons it generated and keeps coupons you created yourself.

## Troubleshooting

#### Why are emails queued but not sending?

Action Scheduler may not be running on time. Check the WooCommerce scheduled actions and your server cron.

#### Why did restore fail?

The usual causes are an expired token, a deleted session, an unavailable product, an invalid cart snapshot, or a failed cart check.

#### Where are logs?

Find the WooCommerce logs in `WooCommerce > Status > Logs`, with source `cartbay`. CartBay also has a hidden CartBay Logs section, linked from Settings.
