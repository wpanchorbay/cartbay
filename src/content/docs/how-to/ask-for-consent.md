---
title: How to ask for consent before you keep an email
description: Show a consent box at checkout so CartBay saves a shopper's email and cart only when the box is ticked. Keep the box unticked by default.
guide:
  added: 2026-12-28T15:12:00+06:00
  label: Ask for consent
  summary: Show a consent box at checkout and keep it unticked by default.
---

CartBay shows a box at checkout and saves the email and cart only when that box is ticked.
Keep **Consent Checkbox Default State** on **Unchecked (recommended)**, so the shopper is the one who ticks it.

**Free** · CartBay 1.1.6 or newer · Updated: 28 December 2026

## Before you start

- WooCommerce and CartBay are both active.
- If CartBay opens its setup wizard when you go to its screens, finish the wizard first.
- This guide is about what CartBay saves at checkout. Your store and other plugins can keep data of their own.

## Steps

### 1. Open the Capture screen

Go to `WooCommerce > CartBay > Capture`. Leave **Capture email and cart data at checkout** ticked. With it unticked, CartBay saves no carts from checkout.

<img src="/cartbay/assets/screenshots/how-to/consent-1-settings.png" alt="CartBay Capture Settings with Enable Capture ticked, the Consent Text field and the default state set to Unchecked" data-lightbox="true" />

### 2. Write what the shopper agrees to

In **Consent Text**, say in plain words what happens if the box is ticked. For example: "Save my email and cart, and send me a reminder if I leave." Use plain text only.

If you leave the field empty, the box shows the standard sentence: "Save my email to recover my cart if I leave."

### 3. Keep the box unticked

Set **Consent Checkbox Default State** to **Unchecked (recommended)**, then select **Save changes**.

### 4. Look at your checkout

Open your store in a private browser window, add a product and go to the checkout. The box sits under the email address field and is not ticked. The checkout block adds "(optional)" after your text.

<img src="/cartbay/assets/screenshots/how-to/consent-2-unticked.png" alt="Checkout contact section with an email address and the consent box not ticked" data-lightbox="true" />

Type an email address and leave the box unticked. CartBay saves nothing.

### 5. Tick the box

Now tick it. CartBay saves the email and the cart.

<img src="/cartbay/assets/screenshots/how-to/consent-3-ticked.png" alt="Checkout contact section with the consent box ticked" data-lightbox="true" />

If the shopper unticks the box again on the same checkout tab, CartBay deletes the saved cart and cancels its emails.

## Check

Go to `WooCommerce > CartBay`. Under **Sessions**, your ticked test shows as one row with the status **Captured**. An address you typed without ticking the box is not in the list.

<img src="/cartbay/assets/screenshots/how-to/consent-4-saved.png" alt="Sessions list with one captured cart for guest1@example.test" data-lightbox="true" />

:::note[After a page reload]
With **Unchecked**, the box starts unticked each time the checkout opens, even if the shopper ticked it before. A cart that CartBay saved from that earlier tick stays saved. With **Checked**, the box starts ticked, and on the checkout block a shopper who unticked it finds it unticked.
:::

## How long CartBay keeps a saved cart

Under `WooCommerce > CartBay > Settings`, **Retention Period (days)** sets how long saved carts are kept. It starts at 30 days, and you can use 7 to 90. CartBay deletes older ones once a day. Recovered carts are kept.

## Related pages

- [Capture settings](/cartbay/user-guide/capture/)
- [Set up cart recovery emails](/cartbay/how-to/set-up-recovery-emails/)
- [General settings](/cartbay/user-guide/settings/)
