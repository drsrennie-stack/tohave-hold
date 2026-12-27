# Accessibility compliance notes

1. **Project:** To Have & Hold website. **Files:** index, rentals, bundle-designer, appointments, privacy-policy, terms-of-use, accessibility-statement and 404 (.html), with site.css and catalog.js. **Date:** December 27, 2026.

2. **WCAG 2.2, target AA.** axe-core reports no A, AA or best-practice violations on all eight pages at 1360, 390 and 320 pixels wide. It also checks enhanced (AAA) contrast, and that passes. This is an automated check, not a full audit.

3. **Contrast on white**

| Use | Color | Ratio | Result |
|---|---|---|---|
| Main text, buttons, focus outline | #38393B | 11.6:1 | AAA |
| Secondary text | #55575A | 7.3:1 | AAA |
| Error text | #9B2C2C | 7.5:1 | AAA |
| Form field borders | #85878A | 3.6:1 | Passes 3:1 for controls |

4. **Keyboard:** native links, buttons and form fields throughout, a skip link on every page, and a visible 3 pixel focus outline. Sending the appointment form with a required field empty moves focus to that field.

5. **Screen readers:** not tested with a real screen reader yet. The pages use landmarks, ordered headings, labeled fields and announced status messages. On the rentals page, photos have empty alt text because the piece's name is in the same link.

6. **Known limits and plan**
   - Test with VoiceOver or NVDA on the rentals and appointments pages.
   - The Booqable store, where people reserve and pay, is a separate website that this project doesn't control. The accessibility page offers help by phone, text or email.
   - Some store photos contain words that aren't repeated as text.

7. **Reviewer:** automated checks by Claude. Dr. Sharilyn Rennie to review.
