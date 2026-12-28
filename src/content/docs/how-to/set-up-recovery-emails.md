---
title: How to set up cart recovery emails
description: Set up CartBay from a new install, edit the three recovery emails in WooCommerce, and send yourself a test email.
guide:
  added: 2026-12-28T15:12:30+06:00
  label: Set up recovery emails
  summary: Set up CartBay from a new install, edit the three emails, and send yourself a test.
---

Run the CartBay setup wizard with recovery emails turned on, then edit the emails in WooCommerce.
Then use **Trigger Test Flow** to get Email 1 in your own inbox before a shopper does.

**Free** · CartBay 1.1.6 or newer · Updated: 28 December 2026

## Before you start

- WooCommerce and CartBay are both active.
- Your site can send email. You test this in step 4.
- Your store has at least one published product that is in stock. The test puts it in the test cart.
- Your WordPress user has an email address you can read. The test email goes there.

## Steps

### 1. Open the setup wizard

Go to `WooCommerce > CartBay`. On a new install, the setup wizard opens. Select **Next**.

<img src="/cartbay/assets/screenshots/how-to/set-up-1-welcome.png" alt="First screen of the CartBay Setup Wizard with the Next button" data-lightbox="true" />

If you finished the wizard before, change the same things under `WooCommerce > CartBay > Capture` and `WooCommerce > CartBay > Recovery Sequence`.

### 2. Write the consent text

In **Consent Text**, keep the sentence or write your own. This is the label of the box your shoppers see at checkout. Leave **Consent Checkbox Default State** on **Unchecked (recommended)**.

<img src="/cartbay/assets/screenshots/how-to/set-up-2-consent.png" alt="Consent and Timing screen with the Consent Text field and the default state set to Unchecked" data-lightbox="true" />

### 3. Set the times

Check **Abandonment Timeout (minutes)** and the three times under **Recovery Email Schedule**, then select **Next**.

<img src="/cartbay/assets/screenshots/how-to/set-up-3-timing.png" alt="Abandonment timeout of 30 minutes and email times of 45 minutes, 1 day and 3 days" data-lightbox="true" />

Each email time counts from the moment the cart is marked as abandoned. With the starting values, Email 1 goes out about 75 minutes after the shopper stops: 30 minutes for the timeout, then 45 minutes.

### 4. Send a test email

Enter your address in **Send to** and select **Send Test Email**. Check that the message arrives, then select **Next**.

<img src="/cartbay/assets/screenshots/how-to/set-up-4-test-email.png" alt="Email Delivery screen with the message Test email sent" data-lightbox="true" />

If your site has no SMTP plugin, this screen also shows a warning about that. If the message does not arrive, see [how to fix emails that do not arrive](/cartbay/how-to/fix-emails-not-arriving/).

### 5. Finish with sending turned on

Keep **Start sending recovery emails to abandoned carts** ticked and select **Finish Setup**. CartBay starts with this turned on when you activate it.

<img src="/cartbay/assets/screenshots/how-to/set-up-5-launch.png" alt="Launch screen with Start sending recovery emails ticked and the Finish Setup button" data-lightbox="true" />

### 6. Check the three emails

Go to `WooCommerce > CartBay > Templates`. The **Sending** column should show **On** for each email you want to send. The **Timing** column shows the times you set.

<img src="/cartbay/assets/screenshots/how-to/set-up-6-templates.png" alt="Templates screen listing three recovery emails, all On" data-lightbox="true" />

Want one email instead of three? See [how to send only the first reminder](/cartbay/how-to/send-only-the-first-reminder/).

### 7. Edit the text

Next to Recovery Email 1, select **Edit in WooCommerce**. Change **Subject**, **Email heading**, **Preheader**, **Email body** and **Button label**, then select **Save changes**. Do the same for Email 2 and Email 3.

<img src="/cartbay/assets/screenshots/how-to/set-up-7-edit-email.png" alt="WooCommerce settings for Recovery Email 1 with subject, heading, preheader, body and button label" data-lightbox="true" />

### 8. Turn on test mode

Go to `WooCommerce > CartBay > Settings`. Under **Debug & Testing**, tick **Enable test mode** and select **Save changes**.

<img src="/cartbay/assets/screenshots/how-to/set-up-8-test-mode.png" alt="Debug and Testing section with Enable test mode ticked" data-lightbox="true" />

### 9. Trigger the test

Go back to `WooCommerce > CartBay > Templates` and select **Trigger Test Flow**. A message says the email will arrive in about 30 seconds. It can take longer on a quiet site.

<img src="/cartbay/assets/screenshots/how-to/set-up-9-trigger.png" alt="Trigger Test Flow button on the Templates screen" data-lightbox="true" />

### 10. Open the email

Open your inbox. The email goes to the address of the WordPress user you are signed in as.

<img src="/cartbay/assets/screenshots/how-to/set-up-10-email.png" alt="Recovery Email 1 with the heading You left something behind and the Return to My Cart button" data-lightbox="true" />

If you select **Unsubscribe** in this test email, CartBay stops that test cart only. Your address is not blocked, so you can run the test again.

## Check

Select **Return to My Cart** in the test email. The checkout opens with the product in the cart and a message. With an empty cart it says "Your saved cart has been restored." If the cart already had items, it says "We added your saved items to your cart."

<img src="/cartbay/assets/screenshots/how-to/set-up-11-restored.png" alt="Checkout with the message Your saved cart has been restored and one product in the order summary" data-lightbox="true" />

Then turn test mode off again under `WooCommerce > CartBay > Settings`.

:::note[What the test does not check]
The test sends Email 1 only. It does not check the consent box at checkout, the abandonment timeout, or whether **Enable sending** is on. To check the box and what happens after it, see [how to ask for consent](/cartbay/how-to/ask-for-consent/).

The test cart also appears under **Sessions** on the CartBay **Overview** screen and in the **Status Guide** counts. An order from your address does not turn a test cart into recovered revenue.
:::

## Related pages

- [Recovery Sequence settings](/cartbay/user-guide/recovery-sequence/)
- [Ask for consent before you keep an email](/cartbay/how-to/ask-for-consent/)
- [Fix recovery emails that do not arrive](/cartbay/how-to/fix-emails-not-arriving/)
