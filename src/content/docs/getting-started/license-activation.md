---
title: License Activation
description: Find your CartBay Pro license key, activate it, and see what the license statuses mean.
---

:::note[CartBay Pro]
License Activation applies to [CartBay Pro](/cartbay/getting-started/license-activation/) <span class="cb-badge cb-badge--pro">Pro</span> only. The free CartBay plugin needs **no license key**. It installs from WordPress.org and updates through WordPress as usual. You only need a key if you have bought and installed the Pro add-on.
:::

CartBay Pro <span class="cb-badge cb-badge--pro">Pro</span> uses a WPAnchorBay license key for private updates and support checks. Activate it right after you install the Pro add-on. You need it before Pro updates can arrive.

## Where to Find Your License Key

Most people get the key in the purchase confirmation email after buying CartBay Pro.

You can also find it in your WPAnchorBay account dashboard at [wpanchorbay.com](https://wpanchorbay.com/).

Can't find your key, or need help with your account? Email [support@wpanchorbay.com](mailto:support@wpanchorbay.com).

## Where to Activate

Open **WooCommerce > Settings > Cart > Settings**.

Find the **License & Updates** area and use **Activate New Key**.

<img src="/cartbay/assets/screenshots/cartbay-license-activate.png" alt="CartBay License Activation screen" data-lightbox="true" />


## Activate the Key

1. Copy your license key from the purchase email or WPAnchorBay dashboard.
2. Paste it into **Activate New Key**.
3. Go to the bottom of the page and click **Save Changes**.
<img src="/cartbay/assets/screenshots/save-changes.png" alt="Save Changes" style="border:none" data-lightbox="false" />
4. Check that the license status updates.

Expected key format:

```text
WPAB-XXXXXXXXXXXX-XXXXXXXXXXXX
```

After activation, you will see these license details: 

| Label | Value | Description |
--------|-------|--------------
| **Status** | `Active` | The latest license state returned by CartBay licensing. |
| **Current Key** | `XXXXXXXXXXXXXXXXXXXXXXXXXXXA4C1` | You only see a masked version here. The full key stays stored in the protected license option. |
| **Activate New Key** | Input Box | Enter a key here to activate, reactivate, or update your license. Then click `Save Changes` at the bottom of the page. |
| **Actions** | `Check Current License`, `Remove License` | Check the current license status, or remove the stored key from this site. |



<img src="/cartbay/assets/screenshots/cartbay-active-license-status.png" alt="CartBay License Active screen" data-lightbox="true" />


## License Statuses

| Status | Meaning |
|---|---|
| Active | The license server accepted the key. |
| Inactive | No active license state is stored locally. |
| Expired | The license server reported an expired license. |
| Invalid | The stored key was rejected. |
| Server Error | The license server could not be reached or gave no usable answer (a network error, an error response, an empty response, or a 429 or 5xx status). Pro stays active, nothing is cached as invalid, and Pro does not ask the server again for 15 minutes. |

A real rejection from the license server (expired, invalid, inactive, not activated, or activation limit reached) is cached for 12 hours, and Pro features stop.

## Actions



### Check Current License

Use `Check Current License` in Settings after you renew, change domains, or work on a problem with support.

### Remove License

Use `Remove License` only to disconnect the site from licensed update checks or to replace the key.

Removing the license from your site does not stop capture, recovery emails, restore links, or analytics. It disconnects private updates and support checks until you activate a new key.

## License Server Outages

If CartBay can't reach the license server for a while, it keeps working as usual. It tries again later on its own to check the license status and get updates. 

## Need Help?

Email [support@wpanchorbay.com](mailto:support@wpanchorbay.com) for help with your license, account, purchase, or activation.
