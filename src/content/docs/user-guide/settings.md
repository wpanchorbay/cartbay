---
title: Settings
description: Set data retention, uninstall cleanup, menu placement, logs, and test mode. With CartBay Pro, manage your license and updates here too.
---

Settings holds the controls for how CartBay runs on your site: how long it keeps data, what happens on uninstall, where the menu appears, logs, test mode, and mail delivery warnings. With CartBay Pro, you also manage your license and updates here.

## Where to Find It

Open `WooCommerce > CartBay > Settings` or `WooCommerce > Settings > Cart > Settings`.

## Purpose

Come here once your recovery emails are set up, to decide how data is kept, make the admin handier, and find problems. With CartBay Pro, you also manage update access.

## License & Updates <span class="cb-badge cb-badge--pro">Pro</span>
Manage the license that gives you private updates and support.

:::note[CartBay Pro]
Licensing and private updates apply to [CartBay Pro](/cartbay/getting-started/license-activation/) only. The free plugin has no License & Updates section. It installs and updates through WordPress.org and needs no license key. You see this section only when CartBay Pro is installed and active.
:::

<img src="/cartbay/assets/screenshots/cartbay-settings-top-license.png" alt="CartBay settings - License & Updates section" data-lightbox="true" />

#### Status

`Status` shows the latest license state saved on your site.

Common statuses:

| Status | Meaning |
|---|---|
| Active | The license server accepted the key. |
| Inactive | No active license state is stored locally. |
| Expired | The license server reported an expired license. |
| Invalid | The stored key was rejected. |
| Server Error | The license server was unreachable or gave no usable answer (a network error, an error response, an empty response, or a 429 or 5xx status). CartBay fails open: Pro stays active, nothing is cached as invalid, and Pro does not ask the server again for 15 minutes. |

If the license server is down for a while, checkout capture, recovery emails, and restore links keep working. A real rejection from the license server (expired, invalid, inactive, not activated, or activation limit reached) is cached for 12 hours, and Pro features stop.

#### Current Key

`Current Key` shows only a masked version of the stored license key.

CartBay stores the full key only in `cartbay_license_data`. After activation, the settings screen does not show the full key.

#### Expires and Plan

If the license server sends expiry or plan data, CartBay shows:

- `Expires`: the date your current license term ends.
- `Plan`: the product plan for the license.

These fields are for your information and depend on what the license server sends. They may not appear for lifetime licenses.

#### Activate New Key

Use `Activate New Key` to activate a WPAnchorBay license key or replace the stored one.

Expected format:

```text
WPAB-XXXXXXXXXXXX-XXXXXXXXXXXX
```

When you activate, your WordPress site sends the key, product slug, and site domain to the WPAnchorBay license server. Your browser does not contact the license server itself.

#### License Actions

You get your CartBay license after purchase. Most people receive the key in the purchase confirmation email. You can also find it in your WPAnchorBay account dashboard at `wpanchorbay.com`.

Can't find your key, or need account help? Contact WPAnchorBay support at `support@wpanchorbay.com`.

##### Check Current License

`Check Current License` asks the license server for the current status.

Use it after you renew, change domains, or work on a problem with support.

#### Remove License

`Remove License` removes the locally stored license key and cached license transient.

After you remove it, this site gets no CartBay updates or support checks until you activate a new key. Cart recovery keeps running.


## Data Retention
Choose how long CartBay keeps data about abandoned carts.

<img src="/cartbay/assets/screenshots/cartbay-settings-data-retention.png" alt="CartBay settings - Data Retention section" data-lightbox="true" />

#### Retention Period

`Retention Period` controls how long CartBay keeps abandoned cart session data.

Default: `30` days.

Allowed range: `7` to `90` days. A saved value outside this range is clamped to it when sessions are pruned.

A daily background job, `cartbay_prune_sessions`, removes expired sessions. Recovered sessions stay with their order and are not pruned. One run removes up to 2,000 expired sessions; any left over are handled by later runs.

Choose a shorter period if your privacy policy or storage limits require it. Choose a longer one if you need more history for reports or support.


#### Delete Data on Uninstall

`Delete Data on Uninstall` controls whether CartBay deletes its data when the plugin is deleted.

Default: off.

:::danger[Update before deleting]
Before CartBay 1.1.7, deleting the plugin with this option on could permanently delete shop orders on stores without High-Performance Order Storage. Update to 1.1.7 or later, or leave the option off.
:::

When off:

- Deleting the plugin keeps your CartBay settings and recovery data, ready for a reinstall.

When on:

- Deleting the plugin removes CartBay settings, campaign settings, sessions, template records, suppression records, scheduled actions, transients, and log entries.

Deleting CartBay Pro removes its license data and the coupons it generated (coupons flagged `_cartbay_generated`, including trashed ones). Coupons you created yourself are kept.

:::danger
Turn this on only if you want to remove CartBay and its data for good.
:::


## Admin Navigation

<img src="/cartbay/assets/screenshots/cartbay-settings-admin-navigation.png" alt="CartBay settings - Admin Navigation section" data-lightbox="true" />

#### WooCommerce Menu Shortcut

`WooCommerce Menu Shortcut` controls whether CartBay appears under the WooCommerce admin menu.

Default: enabled.

When on, `WooCommerce > CartBay` opens the CartBay settings area directly. When off, you can still reach CartBay through `WooCommerce > Settings > Cart`.


## Debug & Testing
Developer tools for quality checks, troubleshooting, and quick tests.

<img src="/cartbay/assets/screenshots/cartbay-settings-debug-and-testing.png" alt="CartBay settings - Debug & Testing section" data-lightbox="true" />

#### Test Mode

`Test Mode` turns on testing tools, such as `Trigger Test Flow` in Templates and dummy test sessions.

Default: off.

Test Mode does not shorten your normal recovery schedule, even though the text on this screen mentions shortened email delays. It lets you send a single test recovery email quickly. Use it on a staging site, or for planned tests on your live store.

Test Mode is required for the Templates section's `Trigger Test Flow` button.

#### WooCommerce Logs

`WooCommerce Logs` opens the WooCommerce Status log viewer filtered to the `cartbay` log source.

Read it to see what CartBay logged about checkout capture, Action Scheduler, restores, and recovery.

#### CartBay Logs

`CartBay Logs` opens CartBay's built-in Logs section.

CartBay stores its sanitized log entries in the database, in the non-autoloaded option `cartbay_log_entries`, which is bounded to roughly the most recent 500 entries. The same messages are also written to the WooCommerce logger under the `cartbay` source, viewable at `WooCommerce > Status > Logs`.

The **CartBay Logging** checkbox in the Logs section is on by default. When it is off, only warnings and errors are written, and only to the WooCommerce log. Information messages are not written anywhere. This behavior requires CartBay 1.2.1 or later.

In the Logs section you can filter, page through entries, open details, and copy entries to send to support.

## Miscellaneous

#### Mail Environment Warnings

CartBay looks for known SMTP, mail delivery, and email logger plugins. If it finds no delivery plugin, the admin screen may warn that recovery emails might not reach inboxes.

This check does not send a test email. To check delivery, use **Send Test Email** on the [Notifications](/cartbay/user-guide/notifications/) page and make sure the email arrives in your inbox. Your SMTP or ESP logs show what happened to it.

#### Best Practices

- With CartBay Pro, keep your license active for private updates and support.
- Keep data for 30 days, unless privacy or reporting rules say otherwise.
- Leave uninstall deletion off, unless you are removing CartBay for good.
- Use Test Mode only for planned testing.
- When you look into a problem, check both WooCommerce Logs and CartBay Logs.
