---
title: Changelog
description: What changed in each version of CartBay and CartBay Pro, newest first.
---

CartBay is the free plugin and CartBay Pro is the paid add-on. Each has its own version numbers, listed separately below.

## CartBay (free)

### CartBay 1.1.6

Check your recovery email settings after updating.

#### Added

- A **Send this reminder** switch for each step on the Recovery Sequence screen, and an On/Off column on the Templates screen.

#### Fixed

- Unticking **Enable this email notification** for a recovery email in WooCommerce now stops that email. If you unticked one before this update, your store stops sending it now. Emails already queued for it stay in the Pending Queue until they fall due, then are cancelled.
- Turning recovery sending off now also stops emails that were already scheduled. Each one is cancelled when it falls due and is not sent later.
- Marking an already paid order as completed could count a newer cart as recovered by that older order.
- One order could recover two carts and count its revenue twice.
- Running the setup wizard again turned every coupon off.
- On Block Checkout, a recovery through a restore link was not recorded when the shopper paid with a different email.
- Unticking the consent box while the cart was still being saved could leave the cart saved.
- Opening a recovery link with items still in the cart could add them a second time. This also happened on stores where a discount plugin, such as CampaignBay, adds its own details to the cart.
- Shops that enter prices including tax showed "Some prices have changed" after a restore when nothing had changed.
- Variations with non-Latin attribute names could be restored wrongly or added twice.
- Opening the same recovery link again after emptying the cart showed an empty cart.
- A security limit on repeated requests could stop a shopper's cart from being saved or removed for longer than intended. Removing a saved cart now has its own limit.
- Sessions past the retention period piled up on busy stores, because only 100 were removed each day.
- Sending email 2 or 3 could also record email 1 as sent.
- Each reactivation added another copy of the email templates.
- A background job could be queued twice and then run twice every time. The update clears the extra copy.
- With the consent box set to start unticked, a shopper who had ticked it before could find it already ticked on Block Checkout. CartBay then saved the cart when the page opened.
- A paid order from an email address used with Trigger Test Flow could count the test cart as recovered revenue.
- Selecting Unsubscribe in a test email stopped later test flows to that address.

### CartBay 1.1.5

#### Changed

- Tested with WordPress 7.2.
- The consent answer is no longer shown on the order confirmation page or in customer emails.
- Opening a recovery link keeps the email already set at checkout, for a logged-in customer or a guest who has one.
- Unsubscribing no longer lets a recovered cart's record be pruned, and the data retention setting is kept between 7 and 90 days.
- The setup wizard's email step shows the "No SMTP plugin detected" warning once.
- The recovery sequence settings and the setup wizard now say that the shortest delay is 15 minutes.
- The suggested privacy policy text now describes how recovered carts and unsubscribe records are kept.

#### Fixed

- The WordPress personal data eraser and exporter now include shoppers who unsubscribed.

### CartBay 1.1.4

#### Changed

- Tested with WooCommerce 11.3.

### CartBay 1.1.3

#### Changed

- Recovery emails are no longer sent to a shopper who pays before the abandonment timer runs.
- Orders placed with bank transfer or cheque, which stay on hold, now stop recovery emails.
- Before each recovery email, CartBay checks again that the address has not ordered since. If it has, CartBay skips the email and records the reason in the log.
- After a purchase, the next cart in the same browser starts a fresh session, so it can be recovered on its own.
- The readme now says that WooCommerce removed its own abandoned cart recovery in WooCommerce 11.2.

#### Fixed

- A background cleanup task is now unscheduled correctly.

### CartBay 1.1.2

#### Fixed

- A recovery email that failed to send was counted as pending, so Emails Failed stayed at 0 until every retry was used up. A failed send now counts under Emails Failed straight away, including while it waits to be retried. Pending Queue counts only the emails that have not been tried yet.
- The unsubscribe link in an earlier recovery email stopped working once a later email in the sequence was sent. Every unsubscribe link now stays valid.

### CartBay 1.1.1

#### Added

- CartBay now works alongside the abandoned cart recovery built into WooCommerce 11, so a shopper never receives reminder emails from both.

#### Changed

- The Overview and reporting screens stay fast on stores that have built up a lot of recovery sessions.
- The email delivery check now tells you which email plugin it found.

#### Fixed

- The email delivery check could tell you your email was set up correctly on a store that had no email service at all, and hid the warning you needed to see.
- The consent box at checkout could start already ticked when you had not chosen that. It now stays unticked unless you set it to Checked yourself. A pre-ticked box is not valid consent under GDPR.
- Shoppers you had excluded from recovery emails did not show up under the Suppressed filter, and were left behind if you deleted CartBay. Existing ones are corrected when you update.
- The Abandonment Timeout is now checked wherever it is saved, not only in your browser. A value outside the supported 5 to 1440 minutes could make CartBay treat every cart as abandoned straight away. Existing values are corrected when you update.
- Deleting CartBay could hang in a rare case where a recovery session could not be removed.

#### For developers

- The `cart` field on the `/cartbay/v1/capture` endpoint is now optional and advisory. Cart contents and totals have always been read from the shopper's real cart on your server, never from the request.
- You can switch off the suppression of WooCommerce 11's own recovery email with the `cartbay_suppress_woocommerce_recovery_email` filter.

### CartBay 1.1.0

#### Added

- Coupon setup checks on the **Offers** screen. They warn you when an email includes a coupon but no code is set. They also warn when the code has no matching WooCommerce coupon, has expired, has reached its usage limit or is restricted to specific email addresses.
- The setup wizard now lets you choose the default state of the checkout consent checkbox.
- A developer filter, `cartbay_offers_coupon_notice_relevant`, so extensions can control the new Offers notices.

#### Changed

- Recovery emails no longer include a coupon by default. Turn a coupon on for each email under **WooCommerce > CartBay > Recovery Sequence** when you want one. Existing setups are preserved.
- At send time, recovery emails leave out a coupon that is missing, expired or used up, so shoppers never receive a code that fails at checkout.
- Restoring a cart now merges it into the shopper's current cart, limits each quantity to the available stock and reports the outcome for each item.
- Test emails now use your WooCommerce store sender, so their From name and address match real recovery emails.

#### Fixed

- Recovery emails showed an empty "Expires ." line when the coupon had no expiry date.

### CartBay 1.0.0

Released 2026-06-30. The first public release on WordPress.org.

#### Added

- Email capture at checkout for guests and logged-in shoppers, with explicit consent, on classic checkout and Block Checkout.
- Cart abandonment detection with a timeout you can set.
- A three-step recovery email sequence with delays you can set, and an optional static coupon code.
- A secure restore link, valid for 48 hours, that rebuilds the cart, including product variations.
- One-click unsubscribe.
- Recovery detection from orders, with recovered revenue credited to CartBay.
- An analytics overview of tracked, abandoned and recovered carts, recovered revenue and recovery rate, filtered by 7, 30 or 90 days.
- A session list with status filters and an event log for each session.
- A setup wizard.
- Test mode with faster delivery, to preview the recovery flow.
- Email delivery health checks, including SMTP detection, and a test email tool.
- Rate limits on the public capture and restore endpoints.
- Compatibility with WooCommerce High-Performance Order Storage (HPOS).
- Translation support.

## CartBay Pro

### CartBay Pro 1.0.1

#### Added

- CSV export on the Notifications screen, covering delivery of each recovery email step: status, attempts, queued and sent times, and the last error. Before this, export was available only on the Overview screen.

#### Changed

- CartBay Pro now requires CartBay 1.1.1 or newer.

#### Fixed

- A temporary problem with the license server, such as a server error or an unreadable response, no longer deactivates Pro.
- While the license server is down, Pro waits 15 minutes before checking again, instead of contacting it on every admin page and email send.
- If you activate a license while the license server is having problems, Pro now says the server could not be reached, not that the license is invalid.
- The full license key is no longer sent back to the browser.
- CSV exports and the analytics report now work in batches, so large stores can use them without running out of memory.
- CSV exports are safer to open in spreadsheet programs.
- Uninstalling now deletes the coupons Pro generated, which hold shoppers' email addresses. Coupons you created yourself are kept. It also clears Pro's session data correctly with High-Performance Order Storage.
- Pro now loads its translations.

### CartBay Pro 1.0.0

The first release.
