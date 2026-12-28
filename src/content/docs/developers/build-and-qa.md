---
title: Build & QA
description: For CartBay contributors. Development setup, coding standards, build commands, Plugin Check rules, translations, and release checks.
---

CartBay is a free WooCommerce plugin on WordPress.org, with an optional CartBay Pro add-on. If you contribute, keep the WooCommerce-native APIs, HPOS compatibility, and Action Scheduler usage. The free plugin must also keep passing `wp plugin check` cleanly for WordPress.org.

## Requirements

- PHP 8.2 (recommended 8.3+) for Composer development alignment.
- [WordPress](https://wordpress.org/) and [WooCommerce](https://wordpress.org/plugins/woocommerce/) matching the plugin support matrix.
- [Composer](https://getcomposer.org/).
- [Bun](https://bun.com/) (only needed for dev) or Node tooling for WordPress scripts, depending on the local environment.

## PHP Commands

```sh
composer install
composer phpcs
composer phpstan
composer test
composer plugin-check
```

The **free** plugin ships on WordPress.org and must pass `composer plugin-check` (`wp plugin check`) cleanly, with no ignored findings.

plugin-check flags private updaters and proprietary license metadata on WordPress.org. Only the **CartBay Pro** add-on has these, and it is distributed outside the directory. Those findings belong to Pro and do not apply to the free plugin. <span class="cb-badge cb-badge--pro">Pro</span>

## JavaScript Commands

```sh
bun install
bun run build
bun run i18n:make-pot
bun run i18n:make-json
```

Run `bun run build` when changing JS source. Run `bun run i18n:make-pot` after adding or changing translatable strings.

## Coding Standards

- Namespace PHP under `WPAnchorBay\CartBay\`.
- Use tabs for PHP indentation.
- Sanitize input immediately and escape output late.
- Use `manage_woocommerce` for admin actions.
- Use WooCommerce CRUD APIs for order data.
- Use Action Scheduler for jobs.
- Store tokens as hashes.
- Keep frontend assets scoped to their pages.

## High-Risk Areas

Changes in these areas are high risk:

- Checkout capture.
- Restore/cart mutation.
- Coupons and subscriptions. <span class="cb-badge cb-badge--pro">Pro</span>
- Order matching and recovered revenue.
- License enforcement. <span class="cb-badge cb-badge--pro">Pro</span>
- Data deletion and uninstall behavior.

## Verification Checklist

- Classic checkout capture works.
- Block Checkout consent field renders and submits.
- Consent withdrawal deletes active capture and cancels pending work.
- Abandonment jobs mark inactive sessions abandoned.
- Every email step that is turned on sends in order, and a step that is turned off is not sent.
- Restore links rebuild cart and redirect to checkout.
- Generated coupons validate only in the matching recovery flow. <span class="cb-badge cb-badge--pro">Pro</span>
- Recovered orders are attributed correctly.
- Unsubscribe suppresses future capture/recovery for the email. A link in a test email only stops that test session.
- Logs do not expose raw tokens or full license keys.
