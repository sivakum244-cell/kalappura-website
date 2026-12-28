# Phase 2 marketing measurement

The site uses its existing GA4/GTM and Meta setup. No new vendor, analytics IDs or database migration are required.

## Funnel definitions
- `booking_intent_click`: one delegated link event, with `action` and `page_group` only. Actions: whatsapp, phone, email, directions, booking, browse_boats, four_bedroom, extended_cruise. It means intent, not a sent WhatsApp message.
- `contact_click`: legacy contact links continue to report this as a click. Do not sum it with booking_intent_click as unique leads.
- `booking_form_view`: the interactive booking form loads; it is not checkout or a submitted enquiry.
- `generate_lead`: emitted when the booking API returns success for a saved enquiry; Meta Lead is emitted only for this new server-accepted booking step. It is not a paid or confirmed booking. Existing unrelated forms may have their own tracking.
- `purchase`: the existing verified Razorpay payment callback reports the amount actually collected (advance or full payment). No purchase is emitted when an enquiry is merely saved. Existing PayU/bank transfer flows have not been changed or verified for payment analytics.

GA4 needs NEXT_PUBLIC_GA_ID configured; GTM-only deployments need a Custom Event trigger for booking_intent_click and generate_lead, and GA4 event tags; don't set both direct and GTM tags to send the same event. Set action and page_group as event-scoped custom dimensions. Treat generate_lead as a key event if it matches reporting goals; don't mark mere clicks as completed enquiries. Check the existing Google Ads conversion labels against the intended paid vs lead objective before enabling/importing anything.

UTM campaign tags are captured on initial public page entry and public route navigation, kept for up to 30 days, and passed through the existing booking attribution fields. UTM attribution is last tagged visit, not exact last-click across all channels. Untagged traffic isn't distinguished by the existing source label. Suggested Google Business Profile link: https://www.alleppeyhouseboat.online/?utm_source=google&utm_medium=organic&utm_campaign=google_business_profile

## Verification
1. Open a public site URL with the above UTM tags, then navigate internally to /booking. In a test environment, confirm attribution is preserved in a test booking; don't submit a fake production booking.
2. Test a WhatsApp or phone CTA and check GA4 DebugView or GTM Preview for booking_intent_click with the expected action and page group and no message or phone number.
3. On a test environment only, save an enquiry and check generate_lead fires once, with no purchase; verify a paid transaction separately.
4. Verify mobile home page navigation and CTA bar at 320px, 375px and 768px.
5. Inspect /international-travellers and the two existing cruise pages in Search Console; request indexing of new pages after deployment. Submit sitemap.xml.
6. Keep monitoring lead-to-confirmed-booking rate from the reservations team. Analytics does not confirm a booking or WhatsApp conversation.

Search Console was not connected to VibeSEO at implementation time. No ranking/traffic improvement is claimed and no paid SEO audit was started.
