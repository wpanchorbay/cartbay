/**
 * The roadmap page is built from this list: the cards under each stage and the markdown copies.
 * When something ships, set its status to "shipped". Keep it in step with the public list at
 * PUBLIC_ROADMAP, and tag "pro" only what needs CartBay Pro. Cards show in the order given here.
 */
export const PUBLIC_ROADMAP = "https://wpanchorbay.com/roadmap-wpanchorbay-sales-suite/";

export type Status = "shipped" | "next" | "then" | "later";

export interface RoadmapRow {
  name: string;
  status: Status;
  pro?: boolean;
  text: string;
}

export const STATUS_LABEL: Record<Status, string> = {
  shipped: "Shipped",
  next: "Next",
  then: "Then",
  later: "Later",
};

export const ROADMAP: RoadmapRow[] = [
  // Capture
  { name: "Capture with consent", status: "shipped",
    text: "Saves the cart once the consent box is ticked and an email is entered, on classic and block checkout." },
  { name: "Remember checkout fields", status: "next",
    text: "Keeps more than the email a shopper typed, so an interrupted checkout can be picked up again." },
  { name: "Exit and tab reminders", status: "next",
    text: "Asks for an email, with consent, when a shopper is about to leave, can offer a discount code, and nudges them from the browser tab." },
  { name: "Add-to-cart popup", status: "next", pro: true,
    text: "Asks for an email, with consent, when a product goes in the cart, targeted by product or category." },
  { name: "Unpaid order reminders", status: "next",
    text: "Follows up on orders that were placed but never paid." },
  { name: "Consent by country", status: "next", pro: true,
    text: "Choose how the consent box starts for each country. It starts unticked everywhere by default." },
  { name: "Capture across your site", status: "later", pro: true,
    text: "Newsletter and form fields feed recovery too, and returning customers are recognised." },
  // Reminders
  { name: "Three reminders", status: "shipped",
    text: "Up to three emails with your own timing, each one on or off, edited in WooCommerce." },
  { name: "Cart items in the email", status: "next",
    text: "Shows the products left behind, with images." },
  { name: "Ready-made designs", status: "next",
    text: "More email looks to start from, plus a plain-text version of each email." },
  { name: "Quiet hours and limits", status: "next",
    text: "Send only at sensible hours, and cap how often one shopper is emailed." },
  { name: "Longer sequences", status: "then",
    text: "More than three reminder steps." },
  { name: "Targeting rules", status: "then", pro: true,
    text: "Different reminders by cart value, product, category or customer type." },
  { name: "Multilingual reminders", status: "then", pro: true,
    text: "Reminders in the shopper's own language." },
  { name: "Email builder", status: "later", pro: true,
    text: "Design emails by drag and drop, with more templates, related products and a coupon countdown." },
  // Restore and coupons
  { name: "Restore links", status: "shipped",
    text: "A secure link rebuilds the cart and opens checkout. Emails carry an unsubscribe link unless you switch it off." },
  { name: "Coupon in a reminder", status: "shipped",
    text: "Add a coupon code you already have in WooCommerce." },
  { name: "Unique coupons", status: "shipped", pro: true,
    text: "A single-use code for each cart, locked to the email and applied for the shopper." },
  { name: "Carts that survive sign-in", status: "next",
    text: "A guest cart stays after sign-in or registration, and the shopper's own coupons come back with it." },
  { name: "Subscription cart coupons", status: "next", pro: true,
    text: "Applies the recovery coupon to subscription carts too." },
  { name: "Coupon history", status: "next", pro: true,
    text: "See which codes were made, used or expired." },
  { name: "Popup coupons", status: "then", pro: true,
    text: "A single-use code for each shopper who signs up in the exit popup." },
  { name: "Discount rules", status: "then", pro: true,
    text: "Different coupons for each reminder, free shipping, and bigger discounts for bigger carts." },
  { name: "One-click sign-in restore", status: "later", pro: true,
    text: "The shopper returns to the cart already recognised." },
  // Other channels
  { name: "WhatsApp", status: "then", pro: true,
    text: "Reminders through your own WhatsApp Business account." },
  { name: "SMS", status: "then", pro: true,
    text: "Text message reminders through the provider you choose." },
  { name: "Web push", status: "then", pro: true,
    text: "Reach shoppers who left no email or phone number." },
  // Reports
  { name: "Recovery overview", status: "shipped",
    text: "Tracked, abandoned and recovered carts and revenue, with a list of sessions you can filter." },
  { name: "Advanced analytics", status: "shipped", pro: true,
    text: "Restore clicks and click-to-recovery rate, plus CSV export of sessions and email delivery." },
  { name: "Dashboard widget and live carts", status: "next",
    text: "Recovery numbers on your WordPress dashboard, and a live view of the carts that are active now." },
  { name: "Recovery funnel", status: "next",
    text: "Adds reminded carts, so you can see each step from captured to recovered." },
  { name: "Delivery history", status: "next", pro: true,
    text: "Every email for each saved cart, on screen, beyond the CSV export." },
  { name: "Failure reasons", status: "then",
    text: "See on screen why an email failed, beyond the Pro CSV export." },
  { name: "Open and click tracking", status: "then", pro: true,
    text: "Adds opens and clicks for each email, beyond the restore clicks counted today." },
  { name: "Deeper reports", status: "then", pro: true,
    text: "Product-level results, trends and scheduled email reports." },
  { name: "A/B testing", status: "later", pro: true,
    text: "Test subject lines and discounts, and keep the winner." },
  // Store tools and privacy
  { name: "Test mode and delivery results", status: "shipped",
    text: "Try the flow safely and see whether each email was sent or failed." },
  { name: "Privacy tools", status: "shipped",
    text: "A data retention period, hashed unsubscribe records and WordPress privacy export and erase." },
  { name: "Manual controls", status: "next",
    text: "Resend a reminder, mark a cart recovered or pause a sequence by hand." },
  { name: "Full test runs", status: "next",
    text: "Test mode runs the whole reminder schedule in minutes." },
  { name: "Switch from other plugins", status: "next",
    text: "Bring settings and data over from other cart recovery plugins." },
  { name: "Connect other tools", status: "next",
    text: "Webhooks, campaign tags on restore links and command-line tools." },
  { name: "Consent log", status: "next",
    text: "See and export the record of who gave consent." },
  { name: "Deliverability checklist", status: "next",
    text: "A full checklist of mail settings, beyond the current check for a mail plugin." },
  { name: "Bounce handling and pacing", status: "next", pro: true,
    text: "Stops mailing dead addresses and paces large sends." },
  // AI, scale and agencies
  { name: "AI assistant access", status: "next",
    text: "Ask your AI assistant how recovery is doing." },
  { name: "AI suggestions", status: "later", pro: true,
    text: "Draft email copy and suggested timing and discounts, always approved by you." },
  { name: "Multi-currency and multisite", status: "later", pro: true,
    text: "Totals and coupons follow the shopper's currency, and network installs are supported." },
  { name: "Agency tools", status: "later", pro: true,
    text: "One dashboard for many client stores, with reports under your own brand." },
];

/** In the markdown copy of the page, write out what the roadmap component renders. */
export function expandRoadmap(source: string) {
  if (!source.includes("<Roadmap")) return source;

  return source
    .replace(/^import Roadmap\w+ .*\n+/gm, "")
    .replace(
      /<RoadmapStage\s+stage="(\w+)">\s*([\s\S]*?)\s*<\/RoadmapStage>/g,
      (_tag, stage, intro) => {
        const rows = ROADMAP.filter((row) => row.status === stage).map((row) => {
          const state = row.status === "shipped" ? "Shipped" : `Planned: ${STATUS_LABEL[row.status]}`;
          return `- **${row.name}** (${state}${row.pro ? ", CartBay Pro" : ""}): ${row.text}`;
        });
        return `${intro}\n\n${rows.join("\n")}`;
      },
    );
}
