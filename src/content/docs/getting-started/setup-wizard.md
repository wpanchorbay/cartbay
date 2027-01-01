---
title: Setup Wizard
description: How to use the CartBay setup wizard when you first install the plugin.
---

## First-Run Wizard

When you first install CartBay, it may send you to a setup wizard. The free wizard has **four steps** (Welcome, Consent & Timing, Email Delivery, and Launch). It helps you set up consent, timing, and launch settings, and check your email delivery.

When [CartBay Pro](/cartbay/getting-started/license-activation/) <span class="cb-badge cb-badge--pro">Pro</span> is active, the wizard adds a **License** step (covered at the end of this page).

### 1. Welcome

This step introduces CartBay. You set up a sequence of up to three recovery emails for abandoned carts. If you have turned a reminder off, this step says so.

<img src="/cartbay/assets/screenshots/setup-wizard/1-CartBay-setup-wizard.png" alt="Welcome Step" data-lightbox="true" />

### 2. Consent & Timing

Choose when a cart counts as abandoned and how shoppers agree to recovery emails.

* Consent Text: The text beside the checkout consent checkbox. It tells shoppers that CartBay may save their email and cart to send recovery reminders.
* Consent Checkbox Default State: Keep it on **Unchecked (recommended)**. A pre-ticked box is not valid consent under GDPR. The other choice is **Checked**, and the field stays on Unchecked until you change it. CartBay only saves a shopper's email and cart while the box is checked, so an unchecked box keeps capture opt-in.
* Abandonment Timeout: How many minutes CartBay waits after the shopper's last action at checkout before it marks the cart as abandoned.
* Recovery Email Schedule: Set how long after abandonment each of the three recovery emails goes out (in minutes, hours, or days, for example). A reminder that is turned off is marked `(turned off)`. Running the wizard again keeps each step's coupon setting. Delays in minutes start at 15, and each email must be at least 15 minutes after the one before. If CartBay raises a delay when you save, the wizard tells you.

<img src="/cartbay/assets/screenshots/setup-wizard/3-CartBay-setup-wizard.png" alt="Consent & Timing Step" data-lightbox="true" />

### 3. Email Delivery

CartBay checks your site for an active SMTP delivery service or an email logging plugin.
* If it finds an SMTP service, your emails should deliver reliably.
* If it finds none, CartBay warns you that recovery emails may land in spam and suggests an SMTP plugin. The warning appears once on this step.
* Test Email: Enter an email address and send a test email to check that your site can deliver mail.

[Email Delivery Setup](/cartbay/getting-started/email-delivery-setup/) shows you step by step how to choose and set up an SMTP or ESP-native plugin.

<img src="/cartbay/assets/screenshots/setup-wizard/4-CartBay-setup-wizard.png" alt="Email Delivery Step" data-lightbox="true" />

### 4. Launch

Turn on recovery emails to start sending them to abandoned carts right away. Or leave them off if you first want to change the emails. You edit the wording in WooCommerce email settings, which you open from [Templates](/cartbay/user-guide/templates/). You set the coupon code in [Offers](/cartbay/user-guide/offers/), and turn the coupon on for each email in [Recovery Sequence](/cartbay/user-guide/recovery-sequence/). If you run the wizard again and leave sending off, CartBay cancels already scheduled emails when they fall due.

<img src="/cartbay/assets/screenshots/setup-wizard/5-CartBay-setup-wizard.png" alt="Launch Step" data-lightbox="true" />

## License <span class="cb-badge cb-badge--pro">Pro</span>

The License step appears in the wizard **only when [CartBay Pro](/cartbay/getting-started/license-activation/) <span class="cb-badge cb-badge--pro">Pro</span> is installed and active**. The free plugin has no License step and needs no key.

In this step you can enter your CartBay Pro license key to activate it. If your license is already active, the step confirms it. You can also select **"I'll do this later"** and activate the license from the settings.

<img src="/cartbay/assets/screenshots/setup-wizard/2-CartBay-setup-wizard.png" alt="License Step" data-lightbox="true" />

If you skipped the license step, see [License Activation](/cartbay/getting-started/license-activation/).

