---
title: Hooks & Jobs
description: The WordPress and WooCommerce hooks, Action Scheduler jobs, filters, and extension points that CartBay uses.
---

CartBay is event-driven. `Core/Plugin.php` registers most of its behavior, which then runs on WordPress, WooCommerce, and Action Scheduler hooks.

## Core Hooks

| Hook | Purpose |
|---|---|
| `before_woocommerce_init` | Declare HPOS compatibility. |
| `init` | Register custom statuses, private CPTs, restore/unsubscribe handlers. |
| `woocommerce_register_shop_order_statuses` | Register CartBay statuses with WooCommerce. |
| `wc_order_statuses` | Add CartBay statuses to status lists. |
| `rest_api_init` | Register REST routes. |
| `admin_menu` | Register WooCommerce menu shortcut and hidden wizard page. |
| `admin_init` | Handle wizard redirect. |

## Frontend Hooks

| Hook | Purpose |
|---|---|
| `wp_enqueue_scripts` | Enqueue classic checkout capture asset when eligible. |
| `woocommerce_blocks_enqueue_checkout_block_scripts_after` | Enqueue Block Checkout capture asset. |
| `woocommerce_init` | Register Block Checkout additional consent field. |
| `woocommerce_get_default_value_for_cartbay/marketing-consent` | Return configured default checkbox state. |
| `template_redirect` | Untick a consent box that WooCommerce remembered as ticked, unless the store pre-ticks it. |
| `woocommerce_checkout_get_value` | Prefill the restored email for a guest with no saved billing email. |
| `wp` | Queue the WooCommerce notices for an unsubscribe or a restore error. |
| `wp_body_open`, `wp_footer` | Print those notices on the page the visitor lands on, once. Added in 1.2.1. |

## Recovery Hooks

| Hook | Purpose |
|---|---|
| `woocommerce_payment_complete` | Attempt recovery matching after payment completion. |
| `woocommerce_order_status_changed` | Attempt matching when an order moves to an ordered status (by default processing, completed or on-hold) from a status other than processing or completed. Only processing and completed orders are recorded as recovered. |
| `woocommerce_checkout_create_order` | Attach CartBay attribution identity to the new order (classic checkout). |
| `woocommerce_store_api_checkout_update_order_from_request` | Attach the same identity on Block Checkout. Added in 1.1.6. |

## Email Hooks

| Hook | Purpose |
|---|---|
| `woocommerce_email_classes` | Register CartBay recovery email classes. |
| `wp_mail_failed` | Mark notification failures and retry when applicable. |
| `wp_mail_succeeded` | Mark notifications sent when WordPress accepts mail. |

## Reminder Switches

Each recovery email respects WooCommerce's enabled setting. Added in 1.1.6.

In the names below, `{n}` is the email number, `1` to `3`. The `step` value in event data and log lines starts at `0`, so `step` `0` is Email 1.

- **At scheduling:** CartBay reads only the stored option `woocommerce_cartbay_recovery_{n}_settings['enabled']`. A step stored as `no` gets no job and no notification record. A filter cannot turn it back on.
- **At send time:** CartBay calls the email's `is_enabled()`, so WooCommerce's `woocommerce_email_enabled_cartbay_recovery_{n}` filter applies, with the session order as the email object. A `false` result cancels that step.

When a send is skipped, `cartbay_session_event` fires with the event `email_skipped` and a `reason` in its data:

| Reason | Meaning |
|---|---|
| `status_changed` | The session is no longer abandoned. |
| `already_ordered` | The shopper has placed an order. |
| `suppressed` | The email address is suppressed. Test flow sessions are exempt. |
| `duplicate_step` | That step was already sent. |
| `sequence_disabled` | Recovery sending is off. Test flow sessions are exempt. |
| `email_disabled` | That reminder is off. |
| `link_cancelled` | A store manager cancelled the restore link. Added in 1.2.0. |

Cancelling a restore link also fires `cartbay_session_event` with the event `restore_link_cancelled` and the `user_id` in its data.

## Action Scheduler Jobs

Recurring jobs in group `cartbay` (free):

| Hook | Schedule | Purpose |
|---|---:|---|
| `cartbay_detect_abandonment` | Every 5 minutes | Fallback scanner for inactive captured sessions. |
| `cartbay_refresh_analytics` | Hourly | Refresh analytics cache. |
| `cartbay_prune_sessions` | Daily | Prune expired sessions. |

Since 1.1.6 these three are queued as unique actions. The update to 1.1.6 clears them and queues each one once, which removes any duplicate copy.

Pro adds one recurring job: <span class="cb-badge cb-badge--pro">Pro</span>

| Hook | Schedule | Purpose |
|---|---:|---|
| `cartbay_check_license` | Daily | Refresh license state against the WPAnchorBay license server. |

Single jobs in group `cartbay`:

| Hook | Args | Purpose |
|---|---|---|
| `cartbay_detect_session_abandonment` | `[session_id]` | Exact abandonment boundary check. |
| `cartbay_send_recovery_email` | `[session_id, step_index]` | Send one recovery email step. |

## Filters

Known extension filters include:

| Filter | Purpose |
|---|---|
| `cartbay_mail_delivery_plugins` | Extend known mail delivery plugin detection. |
| `cartbay_email_logger_plugins` | Extend known email logger detection. |
| `cartbay_mail_environment_status` | Override or enrich detected mail environment status. |
| `cartbay_ordered_order_statuses` | Order statuses (without the `wc-` prefix) that count as "the shopper ordered" and stop recovery emails. Default `processing`, `completed`, `on-hold`. Added in 1.1.3. |
| `cartbay_max_open_carts_per_email` | Most carts one email address can have open within 24 hours. Default `3`. Added in 1.1.7. |

## Free/Pro Extension Seams

The free plugin offers stable filters and actions. Add-ons, including CartBay Pro, use them to extend it without changing its core services. These are the ones Pro uses.

Filters:

| Filter | Purpose |
|---|---|
| `cartbay_email_coupon` | Override the coupon code/context injected into a recovery email. |
| `cartbay_offers_coupon_notice_relevant` | Toggle whether the free coupon-configuration notices render on the CartBay settings screens. Return `false` to suppress them (e.g. an add-on that supplies its own coupons and ignores the static code). |
| `cartbay_overview_metric_cards` | Add or modify Overview dashboard metric cards. |
| `cartbay_settings_section_pre_fields` | Inject fields before a settings section renders. |
| `cartbay_wizard_steps` | Add or reorder setup-wizard steps (e.g. Pro's License step). |

:::note[Send-time coupon suppression]
Before applying `cartbay_email_coupon`, the free plugin validates its own configured static code and passes an **empty** default into the filter when that code is missing or unusable (no matching coupon, expired, or usage-exhausted). The filter still runs, so an add-on that supplies its own coupon (like CartBay Pro) overrides the empty default and is unaffected. When the code is suppressed and nothing overrides it, CartBay records a `coupon_suppressed` session event (with `step`, `code`, and `reason`) via `cartbay_session_event`.
:::

Actions:

| Action | Purpose |
|---|---|
| `cartbay_loaded` | Fires after the free plugin finishes bootstrapping; the primary attach point for add-ons. |
| `cartbay_session_event` | Fires on each session lifecycle event (`session_id`, `event`, `data`). |
| `cartbay_restore_apply_discounts` | Fires during cart restore so add-ons can apply discounts/coupons. |
| `cartbay_notification_state_changed` | Fires when a notification transitions state. |
| `cartbay_overview_after_table_actions` | Render extra actions after the Overview table. |
| `cartbay_notifications_after_summary` | Render extra content after the Notifications summary. |
| `cartbay_settings_section_saved` | Fires after a settings section is saved. |

## Extension Guidance

- Prefer adding hooks around service boundaries to bypassing the services.
- Keep recovery job callbacks idempotent.
- Do not schedule duplicate Action Scheduler actions; check existing actions first.
- Keep all order access HPOS-safe through WooCommerce CRUD.
- Treat public REST input as untrusted.
