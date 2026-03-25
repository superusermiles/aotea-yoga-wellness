# Aotea Yoga & Wellness QA Checklist

Use this checklist after deployment to review the live Aotea Yoga & Wellness site across desktop and mobile.

## 1. Responsive Design
- [ ] Home, Classes, Retreats & Training, About, Pricing, and Contact pages all load without layout breaks.
- [ ] Header, navigation, buttons, cards, and footer display correctly on mobile, tablet, laptop, and large desktop.
- [ ] Text remains readable without awkward wrapping or overlapping.
- [ ] Images, section spacing, and content blocks scale cleanly across breakpoints.
- [ ] No horizontal scrolling appears on common viewport sizes.
- [ ] Primary calls to action remain visible and usable on smaller screens.

## 2. Accessibility
- [ ] Each page has one clear H1 and a logical heading structure beneath it.
- [ ] Text contrast is sufficient for body copy, buttons, links, and overlays.
- [ ] Keyboard-only navigation works for menus, links, buttons, forms, and booking actions.
- [ ] Visible focus states appear on all interactive elements.
- [ ] Images and decorative visuals use appropriate alt text or are marked decorative.
- [ ] Form fields have labels, helpful validation, and clear error states.
- [ ] Links and buttons have descriptive text rather than vague labels.

## 3. Booking and Contact Flows
- [ ] Main booking CTA from homepage and relevant service pages opens the correct booking destination.
- [ ] Booking links for classes, retreats, workshops, or teacher training point to the correct pages/products.
- [ ] Contact form submits successfully and confirmation messaging is clear.
- [ ] Email address, phone number, and any WhatsApp/social contact links work correctly.
- [ ] Contact details are consistent across header, footer, contact page, and booking flow.
- [ ] Any external booking experience opens securely and returns a clear path back to the site if needed.

## 4. Pricing Accuracy
- [ ] Pricing page reflects the latest approved offers, pass options, memberships, retreats, and training pricing.
- [ ] Currency formatting is consistent everywhere.
- [ ] Inclusions, exclusions, expiry terms, and conditions are clearly stated where relevant.
- [ ] Pricing shown on landing pages matches booking platform pricing.
- [ ] No outdated promotional pricing or placeholder text remains.

## 5. Schedule and Offering Presentation
- [ ] Class schedule is current, readable, and easy to scan on mobile and desktop.
- [ ] Class names, times, levels, and instructor details are accurate if shown.
- [ ] Retreats, workshops, and teacher training dates are correct and not duplicated.
- [ ] Cancelled, sold out, or past events are handled appropriately.
- [ ] Any timetable embeds or third-party widgets load properly and do not break layout.

## 6. Content Accuracy
- [ ] Brand name is consistently shown as Aotea Yoga & Wellness.
- [ ] Raglan, Waikato location references are accurate and consistent.
- [ ] Home, Classes, Retreats & Training, About, Pricing, and Contact copy is free from typos and placeholders.
- [ ] No incorrect project references remain, including Soul Flow or Harbour Hops content.
- [ ] Service descriptions match verified offerings only.
- [ ] Address, phone, email, and opening or response information are correct.
- [ ] SEO metadata and on-page copy align with approved positioning and target keywords without keyword stuffing.

## 7. Brand Consistency
- [ ] Fonts, colours, imagery, and tone feel consistent across all pages.
- [ ] Buttons, cards, spacing, and section treatments follow the same design system.
- [ ] Messaging feels calm, credible, and aligned with the approved wellness brand direction.
- [ ] Photography and visual assets feel cohesive and relevant to yoga, wellness, and Raglan context.

## 8. SEO and Structured Data Spot Check
- [ ] Page titles and meta descriptions are unique and present for key pages.
- [ ] Canonical URLs are correct.
- [ ] Local business details are consistent anywhere they appear.
- [ ] Structured data is present where implemented and matches verified business details.
- [ ] LocalBusiness/YogaStudio schema uses confirmed business information only.
- [ ] Event schema is accurate for retreats, workshops, or training if published.

## 9. Final Pre-Handover Checks
- [ ] Favicon, social share preview, and browser tab title are correct.
- [ ] Footer copyright and legal or policy links are current.
- [ ] 404 or broken links are not present in main navigation or key CTAs.
- [ ] Site is deployed to the correct domain and loads over HTTPS.
- [ ] Analytics, form notifications, and any booking tracking are working if required.

## Notes / Follow-up
- Final QA should verify exact booking platform links, business contact details, address, retreat schedule, and pricing against the latest approved source of truth.
- Because current workspace content includes mismatched Soul Flow and Harbour Hops references, content cleanup should be explicitly checked during review.
