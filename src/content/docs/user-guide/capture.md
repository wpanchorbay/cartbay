---
title: Capture
description: Set up checkout capture, the consent text and checkbox, and how long CartBay waits before a cart counts as abandoned.
---

The Capture section decides how cart recovery starts. Here you choose whether CartBay may save checkout emails and carts after consent, what consent text shoppers see, whether the checkbox starts checked, and how long CartBay waits before a quiet cart counts as abandoned.

## Where to Find It

Open `WooCommerce > CartBay > Capture` or `WooCommerce > Settings > Cart > Capture`.


<img src="/cartbay/assets/screenshots/cartbay-capture-page.png" alt="CartBay Capture page" data-lightbox="true" />

## Purpose

These settings decide when a checkout visitor becomes a cart you can recover. Capture has to work first. Without it, CartBay cannot mark carts abandoned, send emails, restore carts, or report recovered revenue.

CartBay captures a recovery session when all of these are true:

- Capture is enabled.
- The shopper is on checkout, not the order-received page.
- A valid email address is available.
- The recovery consent checkbox is checked.
- The email is not suppressed by a previous unsubscribe.

Both classic checkout and WooCommerce Block Checkout use the same public endpoint: `POST /wp-json/cartbay/v1/capture`.

## Enable Capture

`Enable Capture` turns cart capture on or off for both checkout types.

Default: enabled.

When enabled:

- CartBay loads the classic checkout capture script on eligible checkout pages.
- CartBay registers the Block Checkout consent field when WooCommerce Blocks checkout is used.
- Consented capture requests are accepted by the REST route and the capture service.
- CartBay can create or update order-backed recovery sessions.
- New captured sessions can later become abandoned and enter the recovery sequence.

When disabled:

- Classic checkout capture script is not loaded.
- Block Checkout consent field registration is skipped.
- New consented capture requests are ignored by the REST route and service layer.
- Existing sessions, already scheduled emails, restore links, reports, and logs remain available.

Turn it off to pause new tracking. Your existing CartBay data stays.

:::note
Turning capture off does not cancel recovery emails that are already scheduled for abandoned sessions.
:::

## Consent Text

`Consent Text` is the message shown next to the recovery consent checkbox at checkout.

Default:

```text
Save my email to recover my cart if I leave.
```

Where it appears:

- Classic checkout: near the billing email field.
- Block Checkout: in the contact section as the `cartbay/marketing-consent` additional checkout field.

Why it matters:

- It tells shoppers why CartBay saves their email and cart.
- It lets them know that recovery emails may follow.
- It should match your privacy policy and marketing consent rules.

What happens when you change it:

- New checkout page loads show the updated consent text.
- New captured sessions store the current consent text as part of consent context.
- Existing captured sessions keep the consent metadata already stored at capture time.

Good examples:

```text
Save my email to recover my cart if I leave.
```

```text
Email me a reminder if I do not finish checkout.
```

Avoid vague text such as `Keep me updated`. It does not say that you will email them about an unfinished cart.

:::caution
Consent rules differ from region to region. Before launch, check your wording and the default checkbox state with your legal or privacy adviser.
:::

## Consent Checkbox Default State

`Consent Checkbox Default State` controls whether the checkout consent checkbox starts checked or unchecked. You can also set this in the [setup wizard](/cartbay/getting-started/setup-wizard/)'s Consent & Timing step.

Default: unchecked. Keep it on **Unchecked**. A pre-ticked box is not valid consent under GDPR. CartBay starts every store on Unchecked, whatever its country, and capture stays opt-in until you change it.

Options:

| Option | Meaning | Capture behavior |
|---|---|---|
| Checked | The checkbox is selected when checkout loads. | CartBay can capture after a valid email appears unless the shopper unchecks it. |
| Unchecked | The checkbox is empty when checkout loads. | CartBay does not capture until the shopper actively checks it. |

Shoppers can change the checkbox either way. CartBay only captures while consent is checked.

The consent answer is not shown on the order confirmation page or in customer order emails. It stays on the order and in the admin order screen.

If a shopper unchecks the box after their cart was saved, CartBay treats it as withdrawing consent. It finds the active captured or abandoned session, cancels its pending abandonment checks and recovery emails, deletes the session order, and stops any further recovery for that cart.

If the shopper unchecks the box while the cart is still being saved, CartBay deletes it once the save finishes. Requires CartBay 1.1.6 or later.

## Abandonment Timeout (minutes)

`Abandonment Timeout` is the number of minutes CartBay waits after the shopper's last captured checkout activity before marking the cart abandoned.

Default: `30` minutes.

Allowed range: `5` to `1440` minutes.

Recommended starting values:

| Store type | Suggested timeout |
|---|---:|
| Standard retail | 30 minutes |
| Fast checkout or low-ticket products | 15 to 30 minutes |
| High-consideration products | 45 to 60 minutes |
| B2B or quote-like checkout | 60 minutes or more |

How it affects recovery timing:

- The cart is first captured as `wc-cartbay-captured`.
- CartBay schedules an exact abandonment check for the configured timeout.
- A fallback scanner also checks inactive captured sessions every 5 minutes.
- When the timeout is reached, the session becomes `wc-cartbay-abandoned`.
- Recovery email delays are counted after abandonment, not after the first checkout visit.

Example: if Abandonment Timeout is `30` minutes and Email 1 is scheduled `45` minutes after abandonment, the first email is sent about `75` minutes after the shopper's last captured activity.

## Classic Checkout Behavior

On classic checkout, this is what CartBay does:

- Inserts the consent checkbox near the billing email field.
- Watches billing email changes.
- Waits briefly between capture requests (debouncing), so it does not send one on every keystroke.
- Stores `cartbay_session_id` in browser `sessionStorage` so later updates can target the same session.
- Captures a prefilled billing email when consent is checked.
- Skips initial prefilled-email capture for checkouts already tied to a restored CartBay session.
- Sends `source: classic` to the capture endpoint.

## Block Checkout Behavior

On Block Checkout, CartBay:

- Registers a WooCommerce additional checkout field with ID `cartbay/marketing-consent` in the contact location.
- Applies the configured default checkbox state (checked or unchecked).
- Finds the contact email input and consent checkbox in the checkout block DOM.
- Reads Store API cart data when available.
- Stores `cartbay_session_id` in browser `sessionStorage`.
- Sends `source: block` to the capture endpoint.

## Stored Session Behavior

Each captured cart is stored as a WooCommerce order-backed session with status `wc-cartbay-captured`. CartBay stores the shopper's email address, consent metadata, source, cart total, currency, cart snapshot, cart fingerprint, item count, and timestamps.

One shopper email can have multiple active CartBay sessions when the carts are materially different. Cart identity is based on the CartBay session ID and cart fingerprint, not email alone.

## Rate Limiting

The capture endpoint is public, because checkout visitors may not be logged in. CartBay protects it by validating each request and limiting requests per IP address with a transient.

Default public limit:

```text
10 requests per 600 seconds per endpoint and IP address
```

Consent withdrawal has its own limit of 30 requests per 600 seconds, so capture requests cannot use up the allowance for removing a saved cart. The 600 seconds are counted from the first request.

One email address can also have at most 3 open carts from the last 24 hours. Over that, a new capture returns `429` with code `too_many_open_carts`. The `cartbay_max_open_carts_per_email` filter changes the limit, and `0` removes it.

The transient key shapes are `cartbay_rl_capture_{md5(REMOTE_ADDR)}` and `cartbay_rl_withdraw_{md5(REMOTE_ADDR)}`.

## Troubleshooting Capture

| Symptom | Check |
|---|---|
| Consent checkbox missing | Confirm Capture is enabled and the page is checkout, not order received. |
| Block Checkout consent missing | Confirm WooCommerce Blocks checkout is active and WooCommerce initialized the additional field. |
| Sessions are not created | Confirm a valid email is entered, consent is checked, and the email is not suppressed. |
| Sessions disappear | Confirm the shopper did not withdraw consent by unchecking the box. |
| Capture is delayed | This is expected. The checkout waits briefly before it sends a capture request. |
| Repeated `429` responses | The IP exceeded the public endpoint rate limit, or the email address already has 3 open carts from the last 24 hours. |

## Best Practices

- Set up Capture before you edit the recovery emails.
- Keep your consent sentence short, and have it checked for privacy.
- Keep the checkbox default on **Unchecked**. A pre-ticked box is not valid consent under GDPR.
- Start with a 30-minute abandonment timeout unless you have a clear reason to change it.
- If your store offers both classic and Block Checkout, test both.
