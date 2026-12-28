---
title: Introduction
description: See what CartBay does, where to find it in WooCommerce, and how it wins back abandoned carts.
---

CartBay is a WooCommerce plugin that helps you win back abandoned carts. When a shopper agrees to it at checkout, CartBay saves their cart. If the cart goes quiet, CartBay can send up to three recovery emails with a secure link back to it. When the shopper orders, CartBay connects that order to the abandoned session.

## What CartBay Does

- Saves the checkout email and cart after the shopper gives consent.
- Works with classic WooCommerce checkout and WooCommerce Block Checkout.
- Stores recovery sessions as WooCommerce order objects, not in custom database tables.
- Uses Action Scheduler to spot abandoned carts.
- Sends up to three WooCommerce-native recovery emails.
- Adds a recovery coupon to emails. The free plugin uses one static WooCommerce coupon code. [CartBay Pro](/cartbay/getting-started/license-activation/) <span class="cb-badge cb-badge--pro">Pro</span> can generate a unique single-use coupon for each cart.
- Brings carts back through secure hashed-token links.
- Shows analytics for notifications, recoveries, and revenue.

## Where CartBay Appears

- Main admin area: `WooCommerce > CartBay`.
- WooCommerce settings tab: `WooCommerce > Settings > Cart`.
- Recovery email editing: WooCommerce email settings, linked from `CartBay > Templates`.
- WooCommerce logs: source `cartbay`.
- CartBay logs: hidden Logs section linked from `CartBay > Settings`.

## Recovery Workflow

1. A shopper reaches checkout.
2. CartBay shows the recovery consent checkbox.
3. If the box is checked and the email is valid, CartBay saves the cart session.
4. If the cart stays inactive for the timeout you set, CartBay marks the session abandoned.
5. If the recovery sequence is on, CartBay schedules up to three recovery emails.
6. Each email includes a restore link, an unsubscribe link (on by default), and an optional coupon.
7. The restore link rebuilds the cart and sends the shopper to checkout.
8. CartBay matches completed or processing WooCommerce orders to abandoned sessions.
9. CartBay updates your recovery analytics and cancels the remaining emails for recovered sessions.

## Recommended Reading Order

1. [Requirements](../requirements/)
2. [Installation](../installation/)
3. [Setup Wizard](../setup-wizard/)
4. [Quick Start](../quick-start/)

## Important Notes

- The core recovery workflow is free. Install it from WordPress.org. You don't need a license key. [CartBay Pro](/cartbay/getting-started/license-activation/) <span class="cb-badge cb-badge--pro">Pro</span> is a separate, licensed add-on that installs next to the free plugin. It unlocks advanced features such as generated single-use coupons and advanced analytics.
- We strongly recommend a working email delivery service before you turn on recovery emails. See [Email Delivery Setup](../email-delivery-setup/) for the steps.
- You are still responsible for your consent wording, privacy policy updates, and local legal requirements.
