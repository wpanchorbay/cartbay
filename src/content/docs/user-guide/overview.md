---
title: CartBay Overview
description: Read your CartBay Overview, including the stat cards, sessions table, filters, exports, status guide, and period selector.
---

CartBay Overview is the home page for your cart recovery reports. It shows capture, abandonment, restore, recovery, revenue, and session status data, so you can see quickly whether CartBay is tracking carts and winning orders back.

## Where to Find It

Open `WooCommerce > CartBay (> Overview)` or `WooCommerce > Settings > Cart (> Overview)`.

<img src="/cartbay/assets/screenshots/cartbay-overview-section.png" alt="CartBay Overview section or landing page or home page" data-lightbox="true" />

## Purpose

Come here to check that capture is working, how many carts are abandoned and recovered, how much money is in abandoned carts, and which sessions need a closer look. Apart from [Cancel restore link](#cancel-restore-link), this page only reports. You change your settings in the other CartBay sections.

## Filter by Days

The period selector sets the date range for the stat cards and the Sessions table.

| Filter | Use it for |
|---|---|
| 7 Days | Quick tests, launch week, and recent changes. |
| 30 Days | Your normal monthly review. This is the default view. |
| 90 Days | Longer trends and results over a quarter. |

The period is set by the `period` query parameter. If the value is not supported, CartBay shows 30 days.

:::note
The stat cards use the period you selected. The Status Guide counts current sessions by status, so its numbers may not match the period exactly.
:::

## Stat Cards

CartBay Free shows the main recovery cards on the page: **Tracked Carts**, **Abandoned Carts**, **Recovered Carts**, **Abandoned Cart Value**, **Recovered Revenue**, and **Recovery Rate**.

:::note[CartBay Pro]
With [CartBay Pro](/cartbay/getting-started/license-activation/), the page also shows these cards: **Restore-Link Clicks**, **Link-Restored Purchases**, **Click-to-Recovery Rate**, **Avg. Time to Recovery**, **Repeat Abandoners**, and **Best Recovery Email**. Pro also adds a CSV export of sessions.
:::

#### Tracked Carts

Tracked Carts is the number of checkout sessions CartBay captured during the selected period.

This card tells you if capture is working. If it shows zero after real checkout traffic, check that Capture is enabled, the consent checkbox appears, and shoppers are entering valid email addresses.

#### Abandoned Carts

Abandoned Carts is the number of tracked carts that passed the configured inactivity timeout during the selected period.

It depends on the `Abandonment Timeout` setting in [Capture](/cartbay/user-guide/capture/). A cart has to be captured before it can become abandoned.

#### Recovered Carts

Recovered Carts is the number of abandoned CartBay sessions that matched a later WooCommerce order during the selected period.

CartBay can match recovered orders by restored session identity, restore token, or billing email hash fallback.

#### Link-Restored Purchases <span class="cb-badge cb-badge--pro">Pro</span>

Link-Restored Purchases counts recovered carts where the shopper first clicked a CartBay restore link from a recovery email.

It separates the sales that clearly came from a click in a recovery email from sales that CartBay matched in other ways.

#### Abandoned Cart Value

Abandoned Cart Value is the total cart value for sessions that became abandoned during the selected period.

This is money you might win back. It is not a sure loss. Use it to judge how big the opportunity is.

#### Recovered Revenue

Recovered Revenue is revenue from WooCommerce orders matched to recovered CartBay sessions during the selected period.

This card shows how much money CartBay recovery brings in.

#### Recovery Rate

Recovery Rate is recovered carts divided by abandoned carts for the selected period.

If it is low, check that emails arrive, that your email text and offer are strong enough, that restore links work, and that checkout is easy.

#### Restore-Link Clicks <span class="cb-badge cb-badge--pro">Pro</span>

Restore-Link Clicks counts sessions where the shopper clicked a CartBay restore link during the selected period.

This shows how many shoppers act on your emails. Many clicks but few purchases can point to a problem with checkout, stock, coupons, shipping, or payment.

#### Click-to-Recovery Rate <span class="cb-badge cb-badge--pro">Pro</span>

Click-to-Recovery Rate is link-restored purchases divided by restore-link clicks for the selected period.

This is not your overall recovery rate. It only shows how often a restore-link click turns into a sale.

#### Avg. Time to Recovery <span class="cb-badge cb-badge--pro">Pro</span>

Avg. Time to Recovery is the average time between a cart becoming abandoned and its recovery.

#### Repeat Abandoners <span class="cb-badge cb-badge--pro">Pro</span>

Repeat Abandoners counts shoppers who abandoned more than one cart during the selected period.

#### Best Recovery Email <span class="cb-badge cb-badge--pro">Pro</span>

Best Recovery Email shows which email in the sequence brought the most recovered revenue.

## Sessions Table

The Sessions table lists the recovery sessions in the selected period. It lets you look at the single carts behind the totals.

| Column | Meaning |
|---|---|
| Session | WooCommerce order-backed CartBay session ID. The ID links to a session detail URL. |
| Email | Captured checkout email address. |
| Status | Current CartBay lifecycle status for the session. |
| Cart Total | Stored cart total for the captured session. |
| Created | Local date/time when the CartBay session was created. |
| Last Activity | Local date/time of the latest captured cart activity. |
| Emails Sent | Count of successful recovery notifications for the session. `sent` and `delivered` notifications count here. |

### Cancel restore link

Use **Cancel restore link** when a shopper's link should stop working, for example if an email reached the wrong person. In the Sessions table, point at a row, or move to it with the Tab key, and the action appears under the session ID. It shows only after a reminder has issued a restore link for that session.

CartBay asks you to confirm. Then:

- Every link already emailed for that cart stops working.
- The remaining reminders for that cart are cancelled.
- You cannot undo it.

A shopper who opens an old link sees this message: "This cart recovery link has expired. Please add items to your cart again." The row then shows **Restore link cancelled**. If CartBay logging is on, the cancellation is written to the log.

Requires CartBay 1.2.0 or later.

### Sorting

You can sort by Session, Cart Total, Created, Last Activity, and Emails Sent. Click a column header to sort by it. Click it again to switch between ascending and descending order.

### Searching

Use the search box above the table to find a session. Search by the exact **Session ID**, or by part of the captured **Email** address.

### Status Filter

The status dropdown filters the Sessions table by lifecycle status.

| Filter | Shows |
|---|---|
| All statuses | Captured, abandoned, recovered, and suppressed sessions in the selected period. |
| Captured | Sessions still inside the abandonment timeout. |
| Abandoned | Sessions eligible for recovery emails. |
| Recovered | Sessions matched to later WooCommerce orders. |
| Suppressed | Sessions excluded from recovery messaging. |

Filter to focus on the carts that need attention. For example, choose `Abandoned` to see the carts that can get recovery emails now.

### Pagination

The table shows 20 sessions per page. Pagination controls appear when the selected period and filters return more than one page of sessions.

### Export Sessions <span class="cb-badge cb-badge--pro">Pro</span>

Click **Export CSV (Pro)** to download your CartBay sessions. The file follows the status filter. The date period does not limit it.

| Column | Meaning |
|---|---|
| Session ID | CartBay session ID. |
| Email | Captured email address. |
| Status | Session status. |
| Cart Total | Stored cart total. |
| Recovered Revenue | Revenue matched to the session. |

:::caution
Exports can include customer email addresses. Share them only with people on your team you trust, and delete the files when you no longer need them.
:::

## Status Guide

The Status Guide explains each CartBay status and shows how many sessions have it right now.

| Status | Meaning |
|---|---|
| Captured | Shopper email and cart data were captured and the cart is still inside the abandonment timeout. |
| Abandoned | The cart passed the inactivity timeout and is eligible for recovery emails. |
| Recovered | A later WooCommerce order matched this CartBay session. |
| Suppressed | The shopper or email is excluded from recovery messaging. |

If the table filter shows something you did not expect, check the Status Guide. Keep in mind that the guide shows current counts, while the cards above use the period you selected.

## Help Section

The Help section is at the bottom of the Overview page. It links to support and setup:

- Documentation: A link to this documentation site.
- Support Email: A direct link (`support@wpanchorbay.com`) to the support team.
- Open Setup Wizard: A button to open the CartBay Setup Wizard again and change your basic settings.

## Best Practices

- After launch or a settings change, check the 7-day view.
- For your normal reports, use the 30-day view.
- Before a big change to your emails or offers, look at the 90-day view.
- If Tracked Carts is zero, find out why before you edit any email.
- With CartBay Pro, if **Failed restores in period** on the Notifications page is high, find out why before you offer bigger discounts.
- Treat exports as sensitive files, because they may contain customer email addresses.
