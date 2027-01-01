---
title: Data & Storage
description: Where CartBay keeps its data, including options, order-backed sessions, statuses, meta keys, transients, suppression records, coupons, and retention.
---

CartBay stores recovery sessions as WooCommerce orders. There are no custom recovery-session database tables in v1.

## Session Entity

A CartBay session is a WooCommerce order with:

- `created_via` set to `cartbay`.
- Billing email set to the captured checkout email.
- A CartBay lifecycle status.
- CartBay metadata prefixed with `_cartbay_`.

## Statuses

| Status | Meaning |
|---|---|
| `wc-cartbay-captured` | Shopper consented and the cart was captured. |
| `wc-cartbay-abandoned` | Captured session exceeded the inactivity timeout. |
| `wc-cartbay-recovered` | A later order matched the abandoned session. |
| `wc-cartbay-suppress` | Shopper unsubscribed or was suppressed. |

:::note
`wc-cartbay-expired` is a **reserved** status. CartBay registers it at install time, but no session gets it in v1, so do not rely on it. Retention deletes pruned sessions instead of moving them to `expired`.
:::

## Important Meta Keys

Free session meta keys:

| Meta key | Purpose |
|---|---|
| `_cartbay_session_id` | CartBay session identity. |
| `_cartbay_email` | Captured email. Use carefully; this is PII. |
| `_cartbay_consent`, `_cartbay_consent_text`, `_cartbay_consent_at` | Consent state and context. |
| `_cartbay_source` | `classic`, `block`, or `test` for a test flow session. |
| `_cartbay_cart_hash`, `_cartbay_cart_fingerprint` | Cart identity and dedupe/update inputs. |
| `_cartbay_cart_total`, `_cartbay_currency`, `_cartbay_cart_item_count` | Cart value summary. |
| `_cartbay_cart_snapshot` | Restore-ready cart snapshot. |
| `_cartbay_captured_at`, `_cartbay_last_activity_at`, `_cartbay_abandoned_at` | Lifecycle timestamps. |
| `_cartbay_recovered_at`, `_cartbay_recovered_order_id`, `_cartbay_recovered_revenue` | Recovery attribution. |
| `_cartbay_ordered_order_id` | The order a shopper placed before the session was abandoned. A session with this key is never marked abandoned or emailed, and the next cart starts a new session. Added in 1.1.3. |
| `_cartbay_notifications` | Notification lifecycle records. |
| `_cartbay_token_hash`, `_cartbay_token_hashes`, `_cartbay_token_expires_at` | Restore token hashes and expiry. |
| `_cartbay_restore_cancelled_at` | Time a store manager cancelled the restore link. The session gets no more reminders. Added in 1.2.0. |
| `_cartbay_unsub_token_hash` | Unsubscribe token hashes. The key can hold several values, one for each recovery email sent, so earlier links stay valid. |

### Pro session and coupon meta <span class="cb-badge cb-badge--pro">Pro</span>

CartBay Pro adds its own persisted event/analytics data and dynamic coupon context. These keys exist only when the Pro add-on is active.

| Meta key | Stored on | Purpose |
|---|---|---|
| `_cartbay_pro_events` | Session order | Persisted session event history for Pro analytics. |
| `_cartbay_pro_notifications` | Session order | Persisted per-notification reporting data. |
| `_cartbay_coupon_code`, `_cartbay_coupon_expires_at` | Session order | Generated recovery coupon code and expiry for the session. |
| `_cartbay_generated`, `_cartbay_session_id` | Generated coupon | Marks a coupon as CartBay-generated and links it to its session. |

## Event Names

Session lifecycle events include `captured`, `updated`, `abandoned`, `email_sent`, `email_failed`, `coupon_suppressed`, `restore_clicked`, `cart_restore_started`, `cart_restored`, `cart_restore_partial`, `cart_restore_failed`, `completed_before_abandonment`, `recovered`, `unsubscribed`, and `email_skipped` (see [its reasons](/cartbay/developers/hooks-and-jobs/#reminder-switches)).

The **free** plugin fires each event through the `cartbay_session_event` action (see [Hooks & Jobs](/cartbay/developers/hooks-and-jobs/)) but does **not** persist an event history. The stored, queryable event log (`_cartbay_pro_events`) is a Pro feature. <span class="cb-badge cb-badge--pro">Pro</span>

## Options

Free options:

| Option | Purpose |
|---|---|
| `cartbay_settings` | Capture, consent, timeout, offers, retention, logs, test mode, and admin navigation. |
| `cartbay_campaign_settings` | Recovery sequence enabled state, delay settings, and per-step coupon controls. |
| `woocommerce_cartbay_recovery_{1,2,3}_settings` | WooCommerce email settings for each reminder. The `enabled` key is the only copy of the per-reminder switch; a missing value counts as on. |
| `cartbay_wizard_complete` | First-run wizard completion flag. |
| `cartbay_sequence_defaults_version` | Sequence default migration marker. |
| `cartbay_db_version` | Schema/migration version marker. Upgrade migrations run after WooCommerce has registered its order types, not earlier on the Action Scheduler boot. |
| `cartbay_log_entries` | Bounded (~500) in-database CartBay log buffer (non-autoloaded). |

Pro options: <span class="cb-badge cb-badge--pro">Pro</span>

| Option | Purpose |
|---|---|
| `cartbay_license_data` | Stored license key and license status data. |
| `cartbay_pro_coupon_settings` | Dynamic recovery coupon defaults. |

## Transients

Free transients:

| Transient | Purpose |
|---|---|
| `cartbay_analytics_cache` | Cached analytics metrics. |
| `cartbay_rl_{endpoint}_{md5(REMOTE_ADDR)}` | Public endpoint rate-limit state: request count and the time the window resets. |
| `cartbay_notification_ctx_{notification_id}` | Notification context for mail success/failure hooks. |
| `cartbay_wizard_redirect` | Short-lived first-run redirect flag. |

Pro transients: <span class="cb-badge cb-badge--pro">Pro</span>

| Transient | Purpose |
|---|---|
| `cartbay_license_valid` | Cached license validity for 12 hours. |
| `cartbay_pro_analytics_cache` | Cached Pro (advanced) analytics metrics. |

## Suppression Records

Suppression entries use a private `cartbay_suppressed` post type. The post slug/title is the SHA-256 hash of the normalized email, so CartBay can look up a suppression without keeping the plain email in that identifier.

## Coupon Storage <span class="cb-badge cb-badge--pro">Pro</span>

Dynamic recovery coupons are a Pro feature. The **free** plugin does not generate coupons. Its offer is a single static WooCommerce coupon code referenced from settings (`cartbay_settings['static_coupon_code']`) and inserted into emails as plain text.

When Pro is active, it creates a unique per-session `WC_Coupon` (`CARTBAY-<8 alnum>`, single-use, email-restricted, with an expiry). The generated coupon carries `_cartbay_generated` and `_cartbay_session_id` meta, and the session order stores `_cartbay_coupon_code` and `_cartbay_coupon_expires_at`.

## Order queries

Session lookups no longer use `meta_query`, so stores on legacy (non-HPOS) order storage do not log notices from CartBay.

## Retention

Retention is controlled by `cartbay_settings['data_retention_days']`. The daily `cartbay_prune_sessions` action delegates cleanup to `SessionRepository::prune_expired()`, which clamps `data_retention_days` to 7-90 days (default 30). One run deletes in batches of 100, up to 20 batches. Unsubscribing sets `wc-cartbay-suppress` only on captured or abandoned sessions; a recovered session keeps its status.

:::caution
Use WooCommerce CRUD APIs and CartBay services when extending storage. Do not query `wp_posts`, `wp_postmeta`, or HPOS tables directly.
:::
