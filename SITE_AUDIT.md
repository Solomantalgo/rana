# Rana Home Health Care — demo discovery audit

Date: 2026-12-17. Scope: read-only review of the public site for planning a one-homepage demo. This is not a production audit or approval of the claims below.

## Sources and evidence

- Live site: https://ranahomehealthcare.net/ (HTTP 200 in dedicated Customer Chrome)
- Service listing: https://ranahomehealthcare.net/services/
- Contact page: https://ranahomehealthcare.net/contact/
- Desktop and mobile captures were inspected at 1440 px and 390 px. The large PNG files were removed because the local disk was full; findings below are from that inspection.
- Browser method: dedicated Chrome Customer Debug profile on CDP port 9222, per shared `BROWSER_AUTOMATION.md`.
- Browser checks: no page errors or failed requests observed during homepage load; no horizontal overflow at either width. These checks do not establish that forms or all routes work.

## Confirmed public-site content

- Homepage identifies the business as “RANA HOMEHEALTH CARE SOLUTIONS INC.”; logo says “Rana home healthcare solutions.” Exact preferred public name needs confirmation.
- Public phone: +1 (774) 719-3515. Public email: info@ranahomehealthcare.net. Contact page lists 152 Broadway, Apt 3, Arlington, MA 02474. Confirm for client-facing demo.
- Site lists companionship, personal care/ADLs, dementia and Alzheimer’s care, live-in and 24-hour care, non-emergency transport with HHA support, transition-to-home coordination, and hospice care. Exact scope, coverage, and wording need approval, especially clinical and 24/7 claims.
- Homepage says hospice care is available through private pay. Verify before highlighting.
- Existing visual assets include a logo and care stock photography. Reuse rights and whether client has genuine team/care photos need confirmation.

## Observed UX and content issues

1. The hero is dominated by an all-caps legal name over a photo. It does not immediately explain who is served, where, or the next step. The prominent header action is “Webmail,” which serves staff rather than prospective clients.
2. Contact is present as a number in a dense tile, but there is no clear, repeated “speak with us” journey through the homepage.
3. The mobile page stacks lengthy text and many testimonials into an exceptionally long scroll. Important care and contact information becomes harder to find.
4. Service discovery relies partly on a carousel and generic “Read More” buttons. The homepage's service summaries repeat content and vary in specificity.
5. Several testimonial cards visibly contain apparent payment spam and unrelated links. This is a live trust and moderation issue; remove/moderate these entries on the production site through an authorized site-maintenance step.
6. Visible public copy has inconsistencies and typos (for example “live inn,” “HomeHealth,” punctuation and capitalization). Claims such as staff counts, years of experience, and care availability are unverified and should not be carried into the demo as facts.
7. The current imagery is repeated and mostly generic stock imagery. The final demo should have one coherent, licensed image direction, with no invented staff or facility portrayal.

## Recommended demo journey

Primary visitor: a family member or person arranging care. This is a working assumption pending owner confirmation.

Primary action: call or request a conversation about care. A real phone link can use the site's public number after confirmation. Do not imply a functional booking or clinical intake system in the demo.

Suggested homepage sequence: clear care promise and CTA → concise service overview → how starting care works → trust proof using verified facts/testimonials → focused contact CTA. Mobile should surface the phone action early and keep sections compact and scannable.

## Workflow next step

Resolve demo audience, primary action, brand/asset permissions, and approved claims. Then create `DEMO_PLAN.md`, generate three substantially different desktop/mobile visual samples, get owner direction selection, and build/iterate only that selected responsive homepage. A production site would require a separate scope, factual review, and package/hosting decision.
