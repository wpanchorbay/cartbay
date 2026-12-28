---
title: Email Delivery Setup
description: Make sure CartBay's emails arrive. Set up an SMTP or ESP-native plugin, add SPF, DKIM, and DMARC, and test delivery.
---

CartBay does not send email itself. It hands every recovery email to WordPress and WooCommerce. So if sending is unreliable, you need to fix your site's mail setup, not CartBay. This page shows you how to choose a delivery plugin, set it up, authenticate your domain, and check that emails really arrive.

:::tip
If you already have an SMTP plugin installed, you can skip this step.
:::

## 1. How CartBay Sends Email

CartBay schedules and triggers recovery emails, but every email goes through `wp_mail()`. WooCommerce uses this same WordPress function for order confirmations, and so does every other plugin on your site.

By default, `wp_mail()` falls back to PHP's built-in `mail()` function. On most shared hosting, PHP `mail()` sends unauthenticated messages. Receiving mail servers often mark them as spam, slow them down, or reject them. This is not only a CartBay problem. It affects every transactional email your WordPress or WooCommerce site sends, including order emails and password resets.

The fix is the one WooCommerce stores have always needed: connect WordPress to an authenticated mail service instead of relying on PHP `mail()`.


## 2. Two Ways to Get Reliable Delivery

| Approach | How it works |
|---|---|
| SMTP plugin | Replaces PHP `mail()` with an authenticated SMTP or API connection to a mail relay. You enter a host, port, and login details (or an API key) once. After that, every WordPress email, including CartBay's, goes through it. |
| ESP-native plugin | A transactional email provider's own WordPress plugin (Mailgun, SendGrid, Postmark, Brevo, Amazon SES, and others each publish one). It connects straight to that provider's API instead of generic SMTP. If you have already chosen a provider, it is usually easier to set up. |

Both give WordPress an authenticated way to hand off mail, and neither is better by itself. Pick the one that fits the provider you use or want to use.

## 3. Compare Supported Delivery Plugins

CartBay can recognize the plugins below. If one is active, CartBay treats it as a strong sign that reliable delivery is set up. You see the result in the [Setup Wizard](/cartbay/getting-started/setup-wizard/)'s Email Delivery step and on the [Notifications](/cartbay/user-guide/notifications/) page.

<!-- keep in sync with MailEnvironmentDetector::get_delivery_plugins() -->
| Plugin | Type | WordPress.org |
|---|---|---|
| WP Mail SMTP | SMTP plugin | [wp-mail-smtp](https://wordpress.org/plugins/wp-mail-smtp/) |
| Postman SMTP | SMTP plugin | [postman-smtp](https://wordpress.org/plugins/postman-smtp/) |
| Post SMTP | SMTP plugin | [post-smtp](https://wordpress.org/plugins/post-smtp/) |
| Easy WP SMTP | SMTP plugin | [easy-wp-smtp](https://wordpress.org/plugins/easy-wp-smtp/) |
| FluentSMTP | SMTP plugin | [fluent-smtp](https://wordpress.org/plugins/fluent-smtp/) |
| SMTP Mailer | SMTP plugin | [smtp-mailer](https://wordpress.org/plugins/smtp-mailer/) |
| WP SMTP | SMTP plugin | [wp-smtp](https://wordpress.org/plugins/wp-smtp/) |
| Mailgun | ESP-native plugin | [mailgun](https://wordpress.org/plugins/mailgun/) |
| SendGrid | ESP-native plugin | [sendgrid-email-delivery-simplified](https://wordpress.org/plugins/sendgrid-email-delivery-simplified/) |
| Postmark | ESP-native plugin | [postmark-approved-wordpress-plugin](https://wordpress.org/plugins/postmark-approved-wordpress-plugin/) |
| Brevo | ESP-native plugin | [mailin](https://wordpress.org/plugins/mailin/) |
| WP Offload SES | ESP-native plugin (Amazon SES) | [wp-offload-ses](https://wordpress.org/plugins/wp-offload-ses/) |
| WP SES | ESP-native plugin (Amazon SES) | [wp-ses](https://wordpress.org/plugins/wp-ses/) |
| SparkPost | ESP-native plugin | [sparkpost](https://wordpress.org/plugins/sparkpost/) |

CartBay can only name the plugins on this list. Other SMTP plugins and transactional email services can deliver CartBay's recovery emails just as well.

## 4. Set Up an SMTP Plugin

Most SMTP plugins are set up the same way:

1. Install and activate the plugin.
2. Choose a mailer or connection type in the plugin (most support plain SMTP and several providers' APIs).
3. Enter the host, port, encryption, username, and password from your mail provider or host. If the plugin connects with an API key, enter that instead.
4. Send a test email with the plugin's own test tool, then check again with CartBay's **Send Test Email** (see below).

### WP Mail SMTP

[WP Mail SMTP](https://wordpress.org/plugins/wp-mail-smtp/) is one of the most widely used SMTP plugins for WordPress. Activate it, run its setup wizard, choose a mailer, and enter the login details or API key from your provider. It has its own delivery test tool, too.

### FluentSMTP

[FluentSMTP](https://wordpress.org/plugins/fluent-smtp/) can manage several mail connections at once. Add a connection, choose your provider or plain SMTP, and enter the host, port, login details, or API key. It also keeps its own delivery log.

### Post SMTP

[Post SMTP](https://wordpress.org/plugins/post-smtp/) sets up an authenticated SMTP or OAuth connection for WordPress mail. Run its setup wizard, choose your provider, then authorize it or enter your login details. You can compare its delivery log with CartBay's [Notifications](/cartbay/user-guide/notifications/) page.

### Easy WP SMTP

[Easy WP SMTP](https://wordpress.org/plugins/easy-wp-smtp/) has a simple setup wizard. Choose a mailer, enter your provider's login details or API key, and send a test email from the plugin's dashboard.

## 5. Set Up an ESP-Native Plugin

Most provider plugins are set up the same way:

1. Sign up for the provider's transactional email service and verify your sending domain.
2. Create an API key or SMTP login in the provider's dashboard.
3. Install and activate the provider's official WordPress plugin.
4. Enter the API key or login in the plugin's settings to connect it.

### Brevo

Brevo (formerly Sendinblue) connects through its [WordPress plugin](https://wordpress.org/plugins/mailin/). Sign up for a Brevo account, generate an API key, install the plugin, and connect it using that key.

### Mailgun

[Mailgun](https://wordpress.org/plugins/mailgun/)'s official plugin connects WordPress straight to your Mailgun domain. Sign up, verify your sending domain, install the plugin, and enter your API key and domain.

### SendGrid

[SendGrid](https://wordpress.org/plugins/sendgrid-email-delivery-simplified/)'s plugin sends WordPress mail through the SendGrid API. Create an account, generate an API key, install the plugin, and enter the key in its settings.

### Postmark

[Postmark](https://wordpress.org/plugins/postmark-approved-wordpress-plugin/)'s official plugin routes WordPress mail through Postmark. Sign up, verify your sending domain, generate an API token, install the plugin, and connect it with that token.

### Amazon SES

Amazon SES has no single official plugin. Use [WP Offload SES](https://wordpress.org/plugins/wp-offload-ses/) or [WP SES](https://wordpress.org/plugins/wp-ses/). Both send WordPress mail through your Amazon SES account. Create an AWS account, verify your sending domain in SES, request production sending access, create IAM credentials, then install one of these plugins and connect it with them.

Other SMTP or ESP plugins work the same way. Authenticate WordPress with the provider, then send a test email.

## 6. Configure SPF, DKIM, and DMARC

Domain authentication records tell receiving mail servers that your mail is real. They help your emails reach the inbox, whichever SMTP or ESP plugin you use.

| Record | Purpose |
|---|---|
| SPF (Sender Policy Framework) | Lists which servers are allowed to send email for your domain. Receiving servers check the sending server's address against this list. |
| DKIM (DomainKeys Identified Mail) | Adds a cryptographic signature to outgoing messages, verified against a public key published in your DNS. Confirms the message was not altered in transit and really came from your domain. |
| DMARC (Domain-based Message Authentication, Reporting and Conformance) | A DNS policy that tells receiving servers what to do when SPF or DKIM checks fail, and where to send failure reports. |

Mailbox providers more and more often send unauthenticated mail to spam or reject it. Setting up all three makes it much more likely that your recovery emails reach the inbox.

These are DNS records. You add them wherever you manage DNS for your store's domain, usually your registrar or hosting control panel. Your SMTP plugin or ESP dashboard shows the exact values. Use the ones your provider gives you, not values from another service, because each provider has its own.

## 7. Verify Email Delivery Works

CartBay has a built-in **Send Test Email** tool. It checks whether `wp_mail()` can really deliver from your site, so you don't need an outside tool.

You can run it from two places:

- The [Setup Wizard](/cartbay/getting-started/setup-wizard/)'s Email Delivery step, during first-run setup.
- **WooCommerce > CartBay > Notifications**, in the Email Delivery Test section, any time afterward.

To use it:

1. Enter a recipient email address.
2. Click **Send Test Email**.
3. Check the result message next to the button, and check the recipient inbox within a few minutes.

If the test fails, the result message shows the actual error from WordPress (for example, `SMTP Error: Could not authenticate.`), not a general failure notice. The error tells you what to fix, such as wrong login details, an unreachable host, a blocked port, or an unverified domain. [Notifications](/cartbay/user-guide/notifications/) explains detection and the test email in full.

## Troubleshooting

| Symptom | Likely cause | Fix |
|---|---|---|
| Test email fails with an authentication error | Wrong SMTP username/password or API key. | Enter the login details again in your SMTP or ESP plugin, then send the test again. |
| Test email fails with a connection or timeout error | Host, port, or encryption setting is wrong, or your host blocks outbound mail ports. | Check the settings against your provider's documentation, or ask your host whether outbound SMTP is blocked. |
| Test email succeeds, but recovery emails never arrive | Recovery sending or that reminder is turned off, Action Scheduler is delayed, or the session was canceled. | Check [Recovery Sequence](/cartbay/user-guide/recovery-sequence/) and [Notifications](/cartbay/user-guide/notifications/). |
| Emails arrive in spam | SPF, DKIM, or DMARC is missing or doesn't match. | Verify your sending domain and DNS records with your SMTP or ESP provider. |
| "No SMTP plugin detected" warning persists | CartBay does not recognize the active plugin, or none is installed. | Install one of the plugins in the table above, or check that your plugin is active. |
| Works on staging, fails on production (or vice versa) | The two sites have different mail settings, login details, or outbound port access. | Set up and test the delivery plugin on each site. |

---

## Best Practices

- Set up an SMTP or ESP-native plugin on every site that sends real recovery emails, not only your live store.
- Add SPF, DKIM, and DMARC for the domain your recovery emails come from.
- Run CartBay's **Send Test Email** after you change hosting, DNS, or your delivery plugin.
- Check [Notifications](/cartbay/user-guide/notifications/) for failed and retry-queued emails, not only the total sent.
- Keep SMTP passwords and API keys out of version control. If one is ever exposed, replace it.
