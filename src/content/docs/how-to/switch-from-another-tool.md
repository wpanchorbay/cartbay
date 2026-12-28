---
title: How to switch to CartBay from another recovery tool
description: Move cart recovery to CartBay. Turn the old emails off, set CartBay up and copy your text by hand. CartBay has no import.
guide:
  added: 2026-12-28T15:13:00+06:00
  label: Switch from another tool
  summary: Turn the old emails off and move your text to CartBay by hand.
---

Turn off the cart emails in your old tool, then set CartBay up and copy your text across by hand.
CartBay does **not** import carts, contacts, unsubscribes or email templates. It starts with no saved carts.

**Free** · CartBay 1.1.6 or newer · Updated: 28 December 2026

## What does not come across

- **Carts** your old tool has saved. CartBay sends no emails for them.
- **Contacts.** CartBay learns an address only when a shopper ticks the consent box at checkout.
- **Unsubscribes.** CartBay does not know who unsubscribed before, and has no way to load that list. Such a person can get CartBay emails after ticking the box at checkout.
- **Templates.** You copy your subject lines and text yourself.

If any of these matters to your store, deal with it before you switch.

## Before you start

- Keep your old tool installed until you have copied what you need from it.
- Plan to do all the steps in one sitting. CartBay starts saving carts and sending as soon as you activate it.
- Your site can send email.

## Steps

### 1. Write down what you have now

From your old tool, copy the subject and text of each email, when each one is sent, and anything else you want to keep.

### 2. Turn off the old cart emails

Turn off the cart emails and the checkout email capture in your old tool, so shoppers do not get two sets. Also check there what happens to emails that are already waiting to be sent.

### 3. Activate CartBay and set the times

Activate CartBay, go to `WooCommerce > CartBay` and follow the setup wizard. Enter your times under **Recovery Email Schedule**.

<img src="/cartbay/assets/screenshots/how-to/set-up-3-timing.png" alt="CartBay setup wizard with the abandonment timeout and the three email times" data-lightbox="true" />

The free CartBay plugin has three recovery emails. Keep each at least 15 minutes after the one before.

### 4. Copy your text across

Go to `WooCommerce > CartBay > Templates` and select **Edit in WooCommerce** next to each email. Paste your subject, heading and text, then select **Save changes**. With the starting times, the first email to a real shopper goes out about 75 minutes after their last activity, so do this now.

<img src="/cartbay/assets/screenshots/how-to/set-up-7-edit-email.png" alt="WooCommerce settings for Recovery Email 1 with subject, heading, preheader, body and button label" data-lightbox="true" />

Do not paste old restore links or placeholders from the other tool into your text.

### 5. Match the number of emails

If you sent one or two emails before, turn the others off. See [how to send only the first reminder](/cartbay/how-to/send-only-the-first-reminder/) for where the switches are.

<img src="/cartbay/assets/screenshots/how-to/set-up-6-templates.png" alt="Templates screen listing the three recovery emails and whether each one is on" data-lightbox="true" />

### 6. Send a test

Turn on test mode, trigger a test and open the email. The steps are in [set up cart recovery emails](/cartbay/how-to/set-up-recovery-emails/).

## Check

Open your checkout in a private browser window with a product in the cart. You should see one consent box, the CartBay one, and it should not be ticked.

<img src="/cartbay/assets/screenshots/how-to/consent-2-unticked.png" alt="Checkout with a single consent box that is not ticked" data-lightbox="true" />

Then tick the box with a test address. The cart appears under **Sessions** on `WooCommerce > CartBay` with the status **Captured**.

## Related pages

- [Set up cart recovery emails](/cartbay/how-to/set-up-recovery-emails/)
- [Ask for consent before you keep an email](/cartbay/how-to/ask-for-consent/)
- [Edit the email text](/cartbay/user-guide/templates/)
