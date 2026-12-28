---
title: Offers
description: Set the coupon code CartBay Free adds to recovery emails, and see how CartBay Pro makes a unique coupon for each cart.
---

Offers sets the coupon CartBay adds to a recovery email, when that step includes one. In CartBay Free, this is a single **static coupon code** that points to a WooCommerce coupon you already have. CartBay Pro replaces it with a unique coupon for each session.

## Where to Find It

Open `WooCommerce > CartBay > Offers`.

<img src="/cartbay/assets/screenshots/cartbay-offers-page.png" alt="CartBay Offers page" data-lightbox="true" />

## Purpose

Two settings work together. The [Recovery Sequence](/cartbay/user-guide/recovery-sequence/) decides which emails include a coupon. Offers decides which code they include.

## Static Coupon Code

In CartBay Free, Offers is a single **static coupon code** field, stored in `cartbay_settings[static_coupon_code]`.

- Enter the code of an **existing WooCommerce coupon** you have already created under `Marketing > Coupons`.
- If a step has `Include a recovery coupon` turned on, CartBay puts this code into that email as plain text, using the `{coupon_code}` placeholder.
- CartBay Free does **not** create, change, restrict, or expire the coupon. The discount type, amount, usage limits, and expiry date are the ones you set on the WooCommerce coupon.
- Every coupon-enabled email and every session gets the same code. Shoppers type it in at checkout.

:::tip
Create the WooCommerce coupon first (`Marketing > Coupons`), then paste its exact code into Offers. If the code can't be used, CartBay warns you on the settings screen. It also leaves that code out of recovery emails, so shoppers don't get one that fails at checkout (see below).
:::

## Coupon Setup Checks

CartBay checks your coupon setup and shows a notice on the CartBay settings screens when something needs your attention:

- A recovery email has **Include a recovery coupon** enabled, but no coupon code is set in Offers. The notice names the email step(s) so you know where to add one. Reminders that are turned off are ignored.
- The configured code has **no matching WooCommerce coupon** (it was never created, or the coupon is a draft or in the trash).
- The coupon has **expired**.
- The coupon has **reached its usage limit**.
- The coupon is **restricted to specific email addresses**. Shoppers who left a cart rarely match, so it will usually fail. Use a coupon with no email restriction for recovery emails.

A coupon with cart restrictions (a minimum spend, or specific products or categories) gets an information note instead. WooCommerce applies those rules at checkout, so some shoppers may not qualify.

## Safe Send-Time Handling

When an email is about to be sent, CartBay checks the coupon again. If it is missing or clearly unusable (no matching coupon, expired, or out of uses), CartBay **leaves it out of that recovery email**. The email still goes out without the discount, and the session's event history records this.

This matters most for later emails. A coupon that worked when you set it up can expire or run out before the final email.

## Dynamic Recovery Coupons <span class="cb-badge cb-badge--pro">Pro</span>

:::note[CartBay Pro]
Automatic coupons for each session are part of [CartBay Pro](/cartbay/getting-started/license-activation/). CartBay Free uses the single static code described above. Pro replaces it with a unique coupon for each recovery session.
:::

With CartBay Pro, a coupon-enabled step creates a unique coupon for the session instead of using the static code.

Generated coupon behavior:

- Code prefix is `CARTBAY-` followed by 8 random alphanumeric characters, unique to the session.
- One coupon is generated per CartBay session.
- Coupons are single-use and individual-use.
- Coupons are restricted to the captured email address.
- Coupons carry an expiry date and are applied automatically when the shopper restores the cart from a recovery email.
- Session meta stores `_cartbay_coupon_code` and `_cartbay_coupon_expires_at`; the coupon stores its CartBay session and generated-coupon context.
- The `{coupon_code}` and `{coupon_expiry}` placeholders resolve to the generated coupon and its expiry.

The current CartBay Pro creates fixed cart coupons worth `10` in your store currency, with a `7`-day expiry. You can't change these values. There is no screen for the coupon type, amount, or expiry.

### Coupon Validation <span class="cb-badge cb-badge--pro">Pro</span>

CartBay Pro checks each generated coupon against the restored session and the restored or checkout email, so the coupon only works in its own recovery. CartBay Pro also does not apply recovery coupons when the cart has WooCommerce Subscription products or subscription variations.

## Best Practices

- In CartBay Free, every recovery email shares one code. Create the WooCommerce coupon first and set careful usage limits and expiry.
- Offer coupons in later emails, unless you already know a first-email discount works for you.
- Avoid percentage or large discounts on products with low margins.
- With CartBay Pro, check the generated coupons under **Marketing > Coupons** before you change how you discount.
