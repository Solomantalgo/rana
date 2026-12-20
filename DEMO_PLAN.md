# Rana Home Health Care — client presentation demo

**Status:** Direction 07 approved; hero, About, Featured Support 03, and homepage inquiry 02 implemented
**Last updated:** 2026-12-20  
**Planning session:** Current Rana planning session  
**Project path:** `C:\Solomon\Projects\Clients\Rana`  
**Audience:** Rana, as a pre-deal presentation  
**Production package:** Not assumed; scope separately if the client proceeds

## 1. Brief and scope

- Business: Rana Home Health Care / Rana Homehealth Care Solutions Inc. (preferred public name not yet confirmed).
- Goal: show an unusually polished redesign concept that feels exclusive, caring, and easy to use.
- Primary audience assumption: people and families seeking home care. Confirm with Rana if the project proceeds.
- Primary action: send a contact inquiry from the homepage. The owner later clarified that this presentation is a homepage-only demo, so the form and key contact details sit in the final homepage section.
- Secondary access: a compact floating contact control may expose inquiry, phone, and email if it remains accessible and does not obscure content.
- Visual mood: premium and emotionally warm, with ambitious but purposeful motion. Use the current logo. Current-site imagery may be reused for demo concepts; source or generate additional illustrative imagery where it improves quality.
- Facts, services, and contact details currently visible on the public site are recorded in `SITE_AUDIT.md`. They are source material, not client approval. Omit unverified counts, qualifications, availability, and clinical promises.
- The demo must not imply a live booking, secure medical intake, or functioning backend without one.

## 2. Decision log

| Date | Owner decision or feedback | Effect |
| --- | --- | --- |
| 2026-12-17 | Demo will be shown to Rana before a deal. | Presentation quality, memorable design, and honest prototype status matter. |
| 2026-12-17 | Use contact inquiry; include a separate contact page with form and required details. | Two-page demo scope; define safe form behavior before implementation. |
| 2026-12-17 | Use site's logo and individual images; generate when imagery is insufficient. | Asset manifest below. |
| 2026-12-17 | Explore bold animation, including a native CSS scroll-driven video reveal where useful. | Motion treatment differs by concept; no video is assumed to exist. |
| 2026-12-17 | Rejected the initial HTML/CSS-rendered directions. Requested imagegen-only samples, with no HTML or code used to produce them. | Removed the earlier sample files and replaced the review set with six imagegen mockups. No direction is approved. |
| 2026-12-18 | Requested six to eight further imagegen samples of Open Frame covering the hero, other homepage sections, and contact before any build. The native scroll-driven clip-path idea may use still images instead of video. | Prepare a coherent section sequence. Treat Open Frame as the direction to explore, not as approval to implement. |
| 2026-12-18 | “okay lets go with this direction lets proceed” after reviewing the eight Open Frame section samples. | Open Frame is the selected direction and local demo implementation is authorized. Build the homepage and matching contact page. |
| 2026-12-19 | Approved `06-full-frame-desktop.png` and `06-full-frame-mobile.png`; animation should feel distinctive but restrained. | Replace the homepage hero with the full-frame photographic direction and use a small number of purposeful entrance and scroll effects. |
| 2026-12-20 | Requested three additional imagegen redesign samples to compare with another agent's three directions. | Six current comparison boards live in `samples/site-redesign-directions/`. Pause further visual implementation until a direction is selected. |
| 2026-12-20 | Selected `03-living-frame.png` and requested a faithful implementation checked through the connected Chrome browser. | Rebuilt homepage sequence around the reference, added custom house outlines and generated care/approach imagery, and reviewed desktop and mobile rendering. |
| 2026-12-20 | Rejected the Living Frame build and section studies; requested three fresh, complete redesign boards using the original logo, original site images, and all original homepage content areas. Each board must show desktop and mobile with clear section separation. | Prepared boards 07–09 in `samples/site-redesign-directions/` with imagegen. Do not continue implementation until the owner chooses a direction. Generated words and claims are visual placeholders to verify. |
| 2026-12-20 | Selected direction 07 and said to proceed. | Implement The Journey Home homepage and matching contact page styling. Use original logo/photos, preserve the broad original homepage journey, verify desktop/mobile in connected Chrome. |
| 2026-12-20 | Approved the overall direction and requested three improved hero samples, each with desktop and mobile, before choosing one to implement. | Imagegen-only options are in `samples/journey-hero-options/`. Do not edit the current hero until one is selected. |
| 2026-12-20 | Selected Human Moment hero option 01. | Adjusted photo crop, fade, type spacing, copper line and mobile composition to match the selected board; verified in connected Chrome. |
| 2026-12-20 | Requested three stronger About-section samples before another build step. | Imagegen-only desktop/mobile boards are in `samples/journey-about-options/`; current site code unchanged pending selection. |
| 2026-12-20 | Selected About option 03, Everyday Portrait, and asked that each improvement blend into the whole site. | Built the apricot About section with two original Rana photos, a curved transition into services, and existing typography and copper details. Changed two immediately following service photos to supporting images to avoid repeating the About collage. Reviewed desktop and mobile in connected Chrome. |
| 2026-12-20 | Requested new Featured Support samples and clarified that this demo is homepage only, with contact on the homepage. | Generated three desktop/mobile Featured Support boards in `samples/journey-featured-options/`. Moved the inquiry form into the homepage contact section, routed active calls to action there, removed the separate contact build entry, and generated three desktop/mobile form boards in `samples/journey-contact-options/` for visual selection. |
| 2026-12-20 | Selected Featured Support option 03 and inquiry form option 02; all services must remain available. | Built the navy three-photo story wall and continued it into the full seven-service list. Built the editorial ivory inquiry section with a distinct supporting photograph, correct Rana contact details, and the email-draft form. Checked desktop/mobile rendering and service preselection in connected Chrome. |
| 2026-12-20 | Said the selected boards looked more premium than the implementation, especially Featured Support. | Reworked the gallery's staggered photo proportions, curved apricot-to-navy transition, copper arcs and centered serif captions. Restored the tiny original transportation photo into a high-resolution illustrative asset and used the original Rana companion photo in the selected form composition. Compared desktop and mobile renders in Chrome. |
| 2026-12-20 | Asked for UI/UX improvements to appearance and structure, keeping current photos and the Stories placeholder. | Loosened headline letter-spacing; made the header sticky and condensing with active-section highlight, mobile call button and Escape/outside-click menu close; merged Mission and Values into About; added a "How care starts" three-step section; rebuilt Stories as a full navy band (placeholder text unchanged); showed service descriptions on mobile; replaced the care-interest dropdown with multi-select chips including "Not sure yet"; added email and Back to top to the footer; hid the featured arcs on mobile. Sections renumbered 01–07. Checked desktop/mobile rendering and menu/form behaviour. |

### Current redesign comparison

| Board | Direction | Main visual idea |
| --- | --- | --- |
| `samples/site-redesign-directions/01-home-journal.png` | Home Journal | Warm ivory, evergreen and burnt orange editorial design. |
| `samples/site-redesign-directions/02-open-house.png` | Open House | White, navy and vivid orange modern layout. |
| `samples/site-redesign-directions/03-living-frame.png` | Living Frame | Dark plum, lilac framing and chartreuse actions. |
| `samples/site-redesign-directions/04-care-letter.png` | The Care Letter | Aubergine and rose paper textures, intimate editorial photography. |
| `samples/site-redesign-directions/05-clear-day.png` | Clear Day | Powder blue and cobalt, energetic typography and direct service rows. |
| `samples/site-redesign-directions/06-family-atlas.png` | The Family Atlas | Sand and terracotta, museum-like wayfinding and chapter structure. |

Boards 04–06 were made with imagegen only. Their rendered wordmarks, people, and copy are concept illustrations; any build must use Rana's actual logo and verify claims.

**Still needed before publishing to Rana:** confirm the preferred business name, public contact details, service claims, and whether the inquiry form should use a real delivery service. The local demo may use the public site's phone and email as draft contact details. No deployment or package is assumed.

The selected visual references are the eight Open Frame section images below. The user approved proceeding with the build; individual generated text and illustrations remain draft references.

## 3. Source content and assets

| Asset | Path | Provenance and role |
| --- | --- | --- |
| Current logo | `assets/rana-logo.png` | Downloaded from current public site; used in all samples. |
| Existing transport image | `assets/current-hero.jpg` | Downloaded from current site; reference only. Reuse rights for a production site need confirmation. |
| Existing companion image | `assets/current-companion.jpg` | Downloaded from current site; small service thumbnail. Reuse rights need confirmation. |
| Existing live-in image | `assets/current-live-in.jpg` | Downloaded from current site; small service thumbnail. Reuse rights need confirmation. |
| Existing care image | `assets/current-care.jpg` | Downloaded from current site; small service thumbnail. |
| Open Frame hero photo | `assets/web/hero-care.webp` (source `assets/source/hero-care.png`) | Generated illustrative people in a home, for hero. |
| Open Frame reveal photo | `assets/web/reveal-care.webp` (source `assets/source/reveal-care.png`) | Generated illustrative people, for still-image scroll reveal. |
| Open Frame approach photo | `assets/web/approach-care.webp` (source `assets/source/approach-care.png`) | Generated illustrative people, for approach section. |

Imagegen prompt summary: editorial natural-light image of an older adult and companion in a lived-in home, wide composition, warm cream and deep teal, no logos, text, procedures, or implied actual Rana staff.

## 4. Three imagegen visual samples

| Direction | Visual idea | Desktop | Mobile | Proposed motion |
| --- | --- | --- | --- | --- |
| A — The Quiet Promise | Warm ivory, forest green, copper, flowing home-outline motif, large editorial care image, service band. | `samples/quiet-promise-desktop.png` | `samples/quiet-promise-mobile.png` | Curved mask reveal and subtle typographic entrance, with quiet service-band movement. |
| B — The Open Frame | Midnight teal, cinematic care imagery, oversized sans type, inset frame opening into full-width image. | `samples/open-frame-desktop.png` | `samples/open-frame-mobile.png` | Native CSS scroll-driven clip-path reveal on a still image; video is optional. Static image fallback and reduced-motion treatment required. |
| C — Life in Motion | Pale sage, ink-black condensed type, vivid orange, architectural collage, numbered service rail. | `samples/life-in-motion-desktop.png` | `samples/life-in-motion-mobile.png` | Choreographed image-mask entrances and a progressing service rail, without blocking reading. |

All six samples were generated by the built-in imagegen tool using the site's logo as a reference. Each mobile image was generated from its matching desktop concept and the logo. The source prompts requested straight-on website mockups, few short text lines, no invented statistics or testimonials, and no HTML or code. These images are visual studies, not completed pages or working contact forms. Generated text and the logo rendering must be checked and replaced with exact approved content and the original logo in any implementation. A sample shows “Medication Support,” which is not an approved service claim; do not carry it into the demo without verification. The play symbol in B illustrates the motion concept; no video asset has been obtained.

### Open Frame section sequence for owner review, 2026-12-18

The following eight imagegen mockups extend Open Frame. They are individual desktop composition studies, including two states of a proposed still-image reveal and a separate contact-page study. No HTML or code was used to create these images.

| Sequence | Purpose | Image |
| --- | --- | --- |
| 01 | Refined homepage hero and inquiry action | `samples/open-frame-sections/01-hero.png` |
| 02 | Still-image reveal, rounded inset state | `samples/open-frame-sections/02-image-reveal-closed.png` |
| 03 | Same reveal, full-width open state | `samples/open-frame-sections/03-image-reveal-open.png` |
| 04 | Service discovery through image and text rows | `samples/open-frame-sections/04-services.png` |
| 05 | Warm-ivory “getting started” section | `samples/open-frame-sections/05-getting-started.png` |
| 06 | Human approach / about section | `samples/open-frame-sections/06-approach.png` |
| 07 | Homepage contact CTA and floating contact control | `samples/open-frame-sections/07-homepage-contact.png` |
| 08 | Separate contact page and inquiry form concept | `samples/open-frame-sections/08-contact-page.png` |

The images use illustrative people and scenes. They must not be represented as real Rana clients, staff, or premises. Imagegen approximated the logo; a build must use `assets/rana-logo.png` directly. The visible phone in the contact section and contact page comes from the current public site and still needs confirmation for the client-facing demo. The form is a mockup and does not submit. Sample 08 omits the email from its visual panel because imagegen repeatedly misspelled it; the approved real email can be inserted as exact text during implementation. Service wording, care process, and headline copy are proposed draft content. The generated artwork is a design reference, not a source for exact factual copy.

## 5. Selected design and implementation brief

Build a **local demo** with a responsive homepage and contact page. The first implementation used plain HTML/CSS/JavaScript; after owner review on 2026-12-19, the demo was rebuilt in React and Vite to support a stronger visual sequence and interactive UI. No database, booking, payment, storage, or external form service is included. This is a presentation concept, not a production package.

### Homepage section sequence

1. **Header and hero:** original `assets/rana-logo.png`; Home / Care / About / Contact links; large “A better day begins at home.” heading; short home-care promise; primary “Send an inquiry” action to `contact.html`; `assets/web/hero-care.webp` in a large rounded frame. Mobile: heading, CTA, then image without cramped side-by-side columns.
2. **Image reveal:** “Care that opens possibilities.” with `assets/web/reveal-care.webp`. Match the closed and open samples: the image element has its full layout width at all times; scrolling changes only `clip-path` from a rounded inset to full width. No transform scale or width/height animation. On unsupported browsers or reduced motion, show the full static image. Keep text stable and contrast sufficient.
3. **Services:** “Support for every kind of day.” Four readable rows: Companionship, Personal Care, Dementia Care, Transition Home. Use existing public-site imagery as small thumbnails when visually suitable: `assets/current-companion.jpg`, `assets/current-care.jpg`, `assets/current-live-in.jpg`; use a crop of generated `assets/web/reveal-care.webp` for Transition Home. The transport image does not match that service and must not be used there. These service names come from the current site; descriptions should stay concise and not add clinical or availability promises. Each row links to `contact.html?service=<matching option>` so the visitor can inquire about that service without going back to the current site.
4. **Getting started:** warm-ivory visual break with “Starting care should feel simple.” Three proposed steps: tell us your needs, talk through options, take the next step. Use a compact crop of the hero photo or a text-led composition. CTA to contact page. Present as a suggested visitor journey, not a promise of automated processing.
5. **Approach:** `assets/web/approach-care.webp` and “Care begins with listening.” Keep copy grounded in the current site's stated values, without suggesting generated people are actual staff or clients.
6. **Closing contact:** bold orange/teal composition, “Let’s talk about care.” Primary link to contact page and secondary click-to-call to the currently public +1 (774) 719-3515. Footer with logo, simple navigation, and the correct public email `info@ranahomehealthcare.net`.

Draft service-row copy, adapted from the current public site for this concept:

| Service | Short description | Inquiry option |
| --- | --- | --- |
| Companionship | Conversation, activities, and everyday connection at home. | `companionship` |
| Personal Care | Respectful help with daily routines and personal needs. | `personal-care` |
| Dementia Care | Patient support built around familiar routines and dignity. | `dementia-care` |
| Transition Home | Support when returning home after a hospital or rehab stay. | `transition-home` |

These are proposed copy, not newly confirmed client claims. The current site is the source for all four service categories and general descriptions; see `SITE_AUDIT.md` and the linked service pages there.

### Contact page and form behavior

- Match the selected `08-contact-page.png` composition, using the real logo and exact HTML text. Include name, email, optional phone, care interest, and a short message field. Use visible labels, basic validation, focus states, and a note asking visitors not to include sensitive medical information.
- The demo form prepares an email inquiry to the public address; it does **not** send, store, or securely process submissions. On valid submission, show a clear handoff state explaining that the visitor must open and send the draft in their email app. Include a direct email link and copyable summary fallback. Do not show a false “message sent” confirmation.
- Show the public phone, public email, and Arlington, Massachusetts location as draft facts from the current site. Omit the full street address until confirmed. Provide click-to-call and email links.
- Floating contact control on both pages: open/close with keyboard and click; expose Inquiry, Call, and Email; do not obscure form fields or primary content. No fake chat service.

### Visual and motion system

- Colours: midnight teal background, warm amber-orange action colour, ivory contrast section, near-white text. Derive precise values from the approved samples and check contrast.
- Type: geometric bold sans headline and legible sans body, with system fallbacks. Keep hero type large but readable at common widths.
- Use the eight imagegen images as composition references only; never put UI mockup PNGs into the live page as section backgrounds. Use the exact original logo and optimized photo assets.
- `animation-timeline: view()` is appropriate for progressive enhancement; wrap the reveal in `@supports` and `prefers-reduced-motion: no-preference`. Keep the image full-sized in layout and animate `clip-path` only. Reduced-motion and unsupported browsers get a full, usable still image. MDN: https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/animation-timeline/view
- Other motion may include restrained hero entrance, service-row hover/focus accents, and a process-line reveal. Do not animate every paragraph or block the contact journey. Respect reduced motion throughout.

### Acceptance checks

Run the demo locally; check desktop around 1440 px and phones around 390 px and 320 px in dedicated Customer Chrome; verify no overflow or broken assets, mobile menu, all page/anchor links, keyboard/focus behavior, contact FAB, form validation/handoff, reduced-motion fallback, scroll reveal supported/fallback behavior, console errors, and visual match to the selected samples. Capture desktop and mobile screenshots. Use `noindex` metadata if published before the client approves facts and production scope.

## 6. Review and presentation gates

- Open Frame direction selected by owner on 2026-12-18; local two-page demo implemented on 2026-12-19.
- Confirm client-facing facts and asset rights, or keep uncertain claims out of the demo.
- Check responsive layout, menu, CTA, contact prototype, focus/keyboard use, reduced motion, performance, and assets in dedicated Customer Chrome.
- If published, set an honest title/social preview and decide on `noindex` before sharing with Rana.
- Record any production features and hosting/form integration as a separate project scope if the deal proceeds.

## 7. Local demo handoff, 2026-12-19

- Run `npm install` and `npm run dev` from this folder, then visit `http://127.0.0.1:5175/`. Production output is created with `npm run build` in `dist/`.
- The current React homepage has a cinematic full-frame hero, four service inquiry links, a CSS scroll-driven still-image reveal, a mobile menu, and a floating inquiry/call/email control. The contact page has the separate inquiry form and public contact details.
- The form validates required fields and prepares a mailto draft. The visitor must review and send it in their own email app. No message is sent or stored by this demo.
- Generated photos are illustrative. The people shown are not represented as Rana staff or clients. The logo is the original asset from the live site.
- Dedicated Customer Chrome review of the React revision at 1440, 390, and 320 px found no horizontal overflow or broken assets after page scrolling. The service query preselection, form handoff, mobile menu, floating contact control, reduced-motion fallback, and console checks passed. Browser captures are `react-home-1440.jpg`, `react-home-390.jpg`, `react-home-320.jpg`, and `react-contact-390.jpg`.
- The owner found the first build generic and its image reveal hard to see. The revision adds a stronger editorial hero, a care story panel, a moving word band, larger care rows, a progress line, a new contact composition, and more deliberate motion. A browser review found and fixed a `view()` timeline issue: `overflow: hidden` on the reveal stage had made it the nearest scroll container. Using `overflow: clip` lets the root scroll drive the image reveal. The computed `clip-path` now changes from roughly `inset(7.37% 16.59% round 92px)` to `inset(1.60% 3.60% round 20px)` across the checked scroll positions, and finishes at full width later in the sequence.
- In response to feedback that the generated scenes looked too polished, the hero, reveal, approach, transition-home thumbnail, and contact hero now use a more candid, documentary-style illustrative set. Optimized JPEGs are in `assets/web/` and `public/assets/web/`; the original generated PNGs remain in `assets/source/`. These people are still illustrative and are not Rana clients, staff, or premises.
- Before production, confirm phone, email, service wording, and photo usage with Rana. A real form endpoint, privacy handling, hosting, domain setup, and launch checks belong to a later production scope.

## 8. Hero direction samples, 2026-12-19

The first imagegen-only hero direction set was rejected by the owner. It remains archived for reference only. The existing logo and current hero screenshots were used as references. These are visual studies, not final page assets; generated people remain illustrative, and exact logo rendering and copy should be checked if a direction is selected.

| Direction | Art direction | Desktop | Mobile |
| --- | --- | --- | --- |
| 01 — Open Frame | Deep teal and amber with a dramatic curved photo opening and bold sans type. | `samples/hero-directions/01-open-frame-desktop.png` | `samples/hero-directions/01-open-frame-mobile.png` |
| 02 — Warm Editorial | Paper ivory, forest green, clay accents, expressive serif type, and an arched portrait. | `samples/hero-directions/02-warm-editorial-desktop.png` | `samples/hero-directions/02-warm-editorial-mobile.png` |
| 03 — Living Canvas | Marigold, ivory, and deep teal with bold condensed type and an oversized oval photo composition. | `samples/hero-directions/03-living-canvas-desktop.png` | `samples/hero-directions/03-living-canvas-mobile.png` |

### Alternative hero directions

The following second set explores distinct palettes and compositions after the first set was not approved. No direction has been selected or implemented.

| Direction | Art direction | Desktop | Mobile |
| --- | --- | --- | --- |
| 04 — Kinship | Dusty rose, aubergine, coral, rounded humanist type, and a rectangular photo window. | `samples/hero-directions/04-kinship-desktop.png` | `samples/hero-directions/04-kinship-mobile.png` |
| 05 — Clear Sky | Powder blue, navy, and butter yellow with a wide, edge-to-edge photo band. | `samples/hero-directions/05-clear-sky-desktop.png` | `samples/hero-directions/05-clear-sky-mobile.png` |
| 06 — A Moment, Full Frame | Full-bleed documentary imagery, indigo overlays, lilac detail, and chartreuse actions. | `samples/hero-directions/06-full-frame-desktop.png` | `samples/hero-directions/06-full-frame-mobile.png` |

## 9. Approved full-frame hero, 2026-12-19

Direction 06 was selected. The homepage hero uses a full-frame desktop photograph and a dedicated portrait image on mobile, with a dark indigo scrim and chartreuse action color. A generated velvet curtain is split into two matched 960 × 1080 WebP panels in `assets/images/` and `public/assets/images/`; both are preloaded. On page load the panels slide outward over 1.2 seconds with an outer-edge squeeze, then leave the DOM. Reduced motion uses a quick fade. The text still enters with a short stagger and the copy gently recedes while scrolling. The mobile menu uses a three-line icon; the map marker and contact control use conventional inline SVG icons. The rest of the homepage and contact page remain in the existing Open Frame visual system pending separate review.

## 10. Next homepage sections review, 2026-12-19

The owner selected Direction 01 — The Listening Room and authorized implementation. The cream idea statement drops the rotating word orbit; the dark story section pairs its copy with the existing documentary photo on desktop and stacks them on mobile. As the story section enters view, the photo expands quickly from a tiny centered circle, slightly overshoots, and settles into its full frame; unsupported browsers and reduced-motion preferences show the static full image. The existing copy remains intact and the people in the photo are illustrative.

| Direction | Art direction | Desktop | Mobile |
| --- | --- | --- | --- |
| 01 — The Listening Room | Asymmetric editorial text-and-photo layout; candid home moment sits alongside the story copy. | `samples/story-section-directions/01-listening-room-desktop.png` | `samples/story-section-directions/01-listening-room-mobile.png` |
| 02 — The Human Moment | A wide documentary photo bridges the cream statement and indigo story band; story copy follows below. | `samples/story-section-directions/02-human-moment-desktop.png` | `samples/story-section-directions/02-human-moment-mobile.png` |
| 03 — The Everyday Frame (not selected) | Large typographic story grid followed by an inset panoramic photo with a restrained reveal edge. | `samples/story-section-directions/03-everyday-frame-desktop.png` | `samples/story-section-directions/03-everyday-frame-mobile.png` |

## 11. Care services section review, 2026-12-19

The owner selected Direction 01 — The Care Index and authorized implementation. The services section now uses the approved plum and chartreuse visual language, the original site thumbnails for companionship, personal care, and transition home, plus one documentary dementia-care image where the original photos did not fit. The service row passing through the upper reading line becomes a softly illuminated plum card as the visitor scrolls, matching the featured first row in the approved mockup. Its chartreuse edge draws down and its thumbnail blooms from a small circle with a slight overshoot. The first row is featured on entry; keyboard focus can move the emphasis to any row. Reduced-motion preferences disable the scroll effects. The four service labels and descriptions remain unchanged.

| Direction | Art direction and motion idea | Desktop | Mobile |
| --- | --- | --- | --- |
| 01 — The Care Index (selected) | Editorial service index in plum and chartreuse, documentary thumbnails, and scroll-linked active-row emphasis with a photo-bloom reveal. | `samples/service-section-directions/01-care-index-desktop.png` | `samples/service-section-directions/01-care-index-mobile.png` |
| 02 — Care in Color (not selected) | Change to a warm-ivory 2 × 2 photo-card grid; use a small image crop expansion on hover/focus and a one-time scroll reveal on touch layouts. | `samples/service-section-directions/02-care-in-color-desktop.png` | `samples/service-section-directions/02-care-in-color-mobile.png` |
| 03 — The Care Story (not selected) | Pair one large documentary photo with a clean service list; optionally cross-fade the photo as the visitor moves through service rows. | `samples/service-section-directions/03-care-story-desktop.png` | `samples/service-section-directions/03-care-story-mobile.png` |

These are composition studies only. Keep the floating contact control and existing page navigation outside the service-section mockups; do not carry generated medical scenes or altered claims into the implementation.


## 12. Marquee and sticky navigation, 2026-12-19

The owner chose to remove the orange repeated-slogan marquee; the adjacent plum sections now transition directly without a generic ticker or starburst symbols. The navigation stays fixed over the homepage hero and sticky on the contact page. It begins expanded, compacts after scrolling down 160 px and stays compact until returning above 100 px, with eased sizing and a translucent plum backdrop. The mobile menu follows the compact header position.

## 13. Getting started section review, 2026-12-19

Three visual directions were prepared for the “03 / GETTING STARTED” section. These are review samples only; none is selected or implemented yet. Keep the existing copy and CTA when building the chosen direction.

| Direction | Art direction and motion idea | Desktop | Mobile |
| --- | --- | --- | --- |
| 01 — The Path to Hello | Warm ivory, plum, and chartreuse; one connected step path. Draw the path in as it enters view and softly illuminate each number in sequence. | `samples/getting-started-directions/01-path-to-hello-desktop.png` | `samples/getting-started-directions/01-path-to-hello-mobile.png` |
| 02 — The Conversation | Deep plum with lilac connectors and chartreuse details; three connected panels. Let the connector and numbers activate in sequence as the visitor scrolls. | `samples/getting-started-directions/02-the-conversation-desktop.png` | `samples/getting-started-directions/02-the-conversation-mobile.png` |
| 03 — A Human Start | Editorial split layout with the existing Rana companion photo, warm ivory, plum, and orange. Reveal the photo with a short crop expansion, then bring in the step rows with a small stagger. | `samples/getting-started-directions/03-a-human-start-desktop.png` | `samples/getting-started-directions/03-a-human-start-mobile.png` |

All motion should be brief, run once on entry, and respect reduced-motion settings.

## 14. Photo-led getting started refinements, 2026-12-19

The owner asked to refine Direction 03 — A Human Start before implementation. Three additional photo-led compositions were prepared below. All use the existing Rana companion photo and preserve the section copy. Direction 01 — A Warm Welcome was selected for implementation.

| Direction | Composition | Desktop | Mobile |
| --- | --- | --- | --- |
| 01 — A Warm Welcome (selected) | Spacious ivory intro beside a large photo, with the three steps in a full-width lower row. Reveal the photo with the same tiny-to-full burst used for “Room to be yourself,” then draw the lower rule and activate the step numbers in sequence. | `samples/human-start-refinements/01-warm-welcome-desktop.png` | `samples/human-start-refinements/01-warm-welcome-mobile.png` |
| 02 — The Conversation (not selected) | Large photo paired with a plum copy panel; steps form an airy vertical sequence. | `samples/human-start-refinements/02-plum-conversation-desktop.png` | `samples/human-start-refinements/02-plum-conversation-mobile.png` |
| 03 — The Human Frame (not selected) | Wide photo band above a plum editorial section, with copy and steps sharing the lower field. | `samples/human-start-refinements/03-human-frame-desktop.png` | `samples/human-start-refinements/03-human-frame-mobile.png` |

Keep all motion brief and respect reduced-motion preferences.

## 15. Getting started implementation, 2026-12-19

The owner selected Direction 01 — A Warm Welcome. The existing heading, description, three steps, and inquiry CTA remain. The section pairs its introduction with the original Rana companion photo on desktop, then spans the three steps across a compact lower row; mobile stacks the intro, photo, and step rows. The photo uses the same scroll-linked tiny-centered-circle burst as “Room to be yourself,” with a brief overshoot before settling into its crop. The section uses `overflow: clip` so it does not capture the page's view timeline. The lower rule draws in and the step rows rise in sequence. Reduced-motion preferences show the full static image and settled content.

## 16. Approach section theme and motion, 2026-12-19

The owner asked to keep the existing approach composition, image, and copy while aligning its colors with the site. The section now uses the plum background, warm-white text, and chartreuse accents. As it scrolls into view, the photo eases from a slightly inset crop and the label, heading, paragraph, and link rise in a restrained stagger. The photo and copy containers use `overflow: clip` so their view timelines follow page scroll. Reduced-motion preferences retain the full image and visible copy.

## 17. Footer refresh, 2026-12-19

The footer now uses the plum background, chartreuse accents, a larger highlighted closing message, and a separated navigation/contact row. The logo, existing message, links, email, and copyright stay intact. Extra lower spacing keeps the fixed contact control clear of footer content on desktop and mobile.

## 18. Care image-card shape review, 2026-12-19

Three shape directions were prepared for the existing Care section, with desktop and mobile studies. Direction 02 was briefly applied, then reverted at the owner's request because the cutouts and added motion felt crowded. The Care section currently uses its prior rounded photo cards.

| Direction | Shape idea | Desktop | Mobile |
| --- | --- | --- | --- |
| 01 — Doorway Arch | Consistent arched top, straight sides, and flat base, like a home doorway. | `samples/image-shape-directions/01-doorway-arch-desktop.png` | `samples/image-shape-directions/01-doorway-arch-mobile.png` |
| 02 — Cut-corner Window (reverted) | Horizontal photos with two clipped diagonal corners and a fine offset chartreuse edge. | `samples/image-shape-directions/02-cut-corner-window-desktop.png` | `samples/image-shape-directions/02-cut-corner-window-mobile.png` |
| 03 — Offset Arch | Opposing curved corners with a slightly offset chartreuse backing frame. | `samples/image-shape-directions/03-offset-arch-desktop.png` | `samples/image-shape-directions/03-offset-arch-mobile.png` |

## 19. Care card shape and motion, 2026-12-19 (reverted)

The temporary Cut-corner Window version used clipped upper-left and lower-right corners, an offset chartreuse edge, a drawing path, and a window-shaped photo reveal. The owner asked to remove those additions because they crowded the section.

## 20. Care cards restored, 2026-12-19

Removed the cut-corner masks, offset frames, added path, and window reveal. Restored the prior rounded thumbnails and the existing active-row photo bloom.

## 21. Visual review below the approved hero, 2026-12-19

The owner approved the full-frame hero on desktop and mobile and asked for the remaining page appearance to be improved one section at a time, with the existing animations left intact. The first pass covers the cream idea statement and the following “Room to be yourself” photo section. The idea statement now uses plum text, a slim editorial divider, and a chartreuse underline; the photo section uses the hero's plum and chartreuse palette, a subtle background field, and an offset frame. No keyframes, timelines, animation ranges, or hero rules were changed. Review images are `first-sections-desktop.jpg` and `first-sections-mobile.jpg`.

## 22. Typography revision, 2026-12-19

The owner asked to make the site typography more beautiful. The current system uses self-hosted Fraunces Variable for the large display headlines and highlighted italic words, paired with Instrument Sans Variable for body copy, navigation, forms, and controls. The wider serif tracking was relaxed to keep the large titles elegant and easy to scan; the getting-started heading retains its approved two-line composition on desktop and mobile. Existing layout and motion remain intact. Both font families load locally through Fontsource, with no external font request. The 1440 px homepage hero and getting-started section, 390 px getting-started view, and contact hero were visually reviewed. The original implementation's successful build is recorded above as historical verification. Sources: [Instrument Sans](https://github.com/Instrument/instrument-sans) and [Fraunces](https://fonts.google.com/specimen/Fraunces), both distributed through Fontsource under open font licenses.

## 23. Approach signature motion, 2026-12-19

The owner approved proceeding with a more distinctive cinematic moment. The Approach photo now uses a scroll-linked camera-focus reveal: it opens from a lightly inset, soft-focus crop, sharpens as it expands, and settles at full frame while the copy appears. The existing photo and split composition stay in place, and reduced-motion preferences show the still image. After the owner approved the transfer, the illustrative photo was uploaded to Canva. Canva requires the owner to declare image rights on its confirmation card before generation; the video was not created, and only the owner can confirm there. The local CSS motion is the current implementation.

## 24. Whole-site redesign concept boards, 2026-12-19

Three complete visual studies were prepared to explore a more cohesive redesign across desktop and mobile. The owner selected Direction 03 — The Living Frame for implementation. Treat board copy and generated imagery as illustrative; retain verified Rana content and the project's approved source photos.

| Direction | Visual approach | Concept board |
| --- | --- | --- |
| 01 — The Home Journal (not selected) | Warm ivory and evergreen with restrained orange; an editorial serif paired with a humanist sans. | `samples/site-redesign-directions/01-home-journal.png` |
| 02 — Open House (not selected) | Chalk white, navy, and orange with a clean modern sans. | `samples/site-redesign-directions/02-open-house.png` |
| 03 — The Living Frame (selected) | Plum, ivory, lilac, and chartreuse with a more cinematic feel. | `samples/site-redesign-directions/03-living-frame.png` |

## 25. The Living Frame redesign implementation, 2026-12-19

The owner selected The Living Frame. The existing two-page React demo now applies its plum and ivory fields, lilac architectural frames, chartreuse actions, and matching typography throughout the homepage and inquiry page. A house-shaped outline frames the hero headline and softly grows into view; house-shaped number marks and photo frames carry the motif through the process, care, approach, and contact sections. The established scroll-triggered image bursts, approach reveal, compacting sticky navigation, contact form draft flow, and reduced-motion behavior remain in place. Exact existing service copy and contact details were retained. Desktop and 390 px mobile states were reviewed in local Chrome, including scrolled reveal states; the owner's active Chrome window could not be attached to because no CDP endpoint was available. `npm run build` completed successfully.
