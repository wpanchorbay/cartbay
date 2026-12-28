---
title: Installation
description: Install CartBay from WordPress.org, and add the licensed CartBay Pro add-on if you want it.
---

CartBay comes in two parts. The **free CartBay plugin** on WordPress.org has the complete recovery workflow and needs no license key. **CartBay Pro** <span class="cb-badge cb-badge--pro">Pro</span> is an optional add-on: a separate licensed plugin from WPAnchorBay that installs next to the free one.

Install the free plugin first. Add CartBay Pro later only if you want the Pro features.

## Before You Install

Check that your store meets the [Requirements](/cartbay/getting-started/requirements/), especially for WooCommerce, PHP, checkout, and email delivery.

## Install CartBay (Free)

The fastest way is from your WordPress admin. Go to **Plugins > Add New**, search for **CartBay**, then click **Install Now** and **Activate**. You don't need a license key.

You can also download the ZIP from the [WordPress.org plugin page](https://wordpress.org/plugins/cartbay-abandoned-cart-recovery-for-woocommerce/) and upload it:

<img src="/cartbay/assets/screenshots/install/1-install-plugin-page.png" alt="Install Plugin Page - CartBay" data-lightbox="true" />

1. In WordPress admin, go to **Plugins**.
2. Make sure you have already installed [WooCommerce](/cartbay/getting-started/requirements/#woocommerce) and activated it.
3. Click **Add New**.

<img src="/cartbay/assets/screenshots/install/2-add-plugin-page.png" alt="Add New Plugin Page - CartBay" data-lightbox="true" />

4. Click **Upload Plugin**.

<img src="/cartbay/assets/screenshots/install/3-upload-plugin-page.png" alt="Upload Plugin Page - CartBay" data-lightbox="true" />

5. Choose the CartBay ZIP you downloaded from WordPress.org.

6. Click **Install Now**.

<img src="/cartbay/assets/screenshots/install/4-activate-plugin-page.png" alt="Activate Plugin Page - CartBay" data-lightbox="true" />

7. Click **Activate Plugin**.

:::note
If WooCommerce is not active, CartBay shows an admin notice and does not initialize its recovery runtime.
:::

## After Activation

When you activate the plugin, CartBay creates its default options and recovery session statuses, adds default text for the recovery emails, and schedules its recurring Action Scheduler jobs.

To open the CartBay dashboard, click **Overview** on the CartBay row in the plugins list.

<img src="/cartbay/assets/screenshots/install/5-installed-plugin-page.png" alt="Installed Plugin Page - CartBay" data-lightbox="true" />

You can open CartBay in several ways:

- WordPress Admin Settings: `WooCommerce > Settings > Cart`
- WordPress Admin Direct: `WooCommerce > CartBay`
- From Plugins Page: `Plugins > CartBay > Overview`

<img src="/cartbay/assets/screenshots/install/6-access-plugin-page.png" alt="CartBay Access Guide - CartBay" data-lightbox="true" />

<img src="/cartbay/assets/screenshots/install/cartbay-homepage.png" alt="CartBay Plugin Homepage - CartBay" data-lightbox="true" />

**Verify Installation:**

- Check that `WooCommerce > CartBay` and/or `WooCommerce > Settings > Cart` opens.
- Check that the CartBay settings tab appears under `WooCommerce > Settings > Cart`.
- Check that there is no notice saying WooCommerce is missing.
- Continue to [Setup Wizard](/cartbay/getting-started/setup-wizard/).


## Install CartBay Pro <span class="cb-badge cb-badge--pro">Pro</span>

CartBay Pro is an optional add-on with its own license. It does **not** replace the free plugin or unlock it in place. It installs next to it. You need the free CartBay plugin, version `1.1.1` or later, installed and active first.

1. Purchase CartBay Pro from [WPAnchorBay](https://wpanchorbay.com/plugins/cartbay-abandoned-cart-recovery-for-woocommerce/).
2. Download the **CartBay Pro** add-on ZIP from your WPAnchorBay account dashboard (this is a different file from the free WordPress.org plugin).
3. In WordPress admin, go to **Plugins > Add New > Upload Plugin**, choose the Pro ZIP, click **Install Now**, then **Activate Plugin**.
4. Activate your license key to enable private updates and Pro features. See [License Activation](/cartbay/getting-started/license-activation/).

## Updating CartBay

The free CartBay plugin updates through WordPress like any other WordPress.org plugin. You don't need a license key.

[CartBay Pro](/cartbay/getting-started/license-activation/) <span class="cb-badge cb-badge--pro">Pro</span> gets private updates from the WPAnchorBay license server. Activate a valid Pro license key to keep receiving them.
