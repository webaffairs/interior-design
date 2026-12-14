# Aarav Home Interiors — Marked on Site

## Run locally

Extract the ZIP and open `index.html` in a browser. No npm installation or build step is required. For the most reliable navigation, serve the extracted folder using `python -m http.server 8000` and open `http://localhost:8000`. All routes are real HTML files and use relative asset URLs.

The local SVGs, styles and JavaScript are included. Lenis 1.3.29 is bundled with its license. The blueprint's four named typefaces are requested through Google Fonts; offline or blocked connections use the specified CSS fallback families. Font files are not bundled.

## Required owner configuration before publication

Edit `scripts/config.js`:
- `whatsapp`: verified international number including country code (digits).
- `phone`: verified telephone number.
- `email`: replace the supplied example address with the real address.
- `emailEndpoint`: authorized HTTPS endpoint that accepts a JSON POST with `name`, `phone`, `email`, and `message`. A success state is shown only on HTTP success and JSON `{ "confirmed": true }`. Configure server-side validation, anti-spam, and privacy handling on that endpoint.
- `projects`: real, approved image paths and captions only. Each item supports `category`, `caption`, `image` (relative path inside assets), and optionally `location`, `description`, `photos` (array of additional local images), and `lead` (true). With an empty list the site uses the prescribed launch state. The photo-state renderer is implemented but has not been tested with owner-supplied photos.

Without a WhatsApp number, the existing CTA opens a transparent message-preview/copy dialog, not an invented recipient. Without an email endpoint, Send by email validates details and explains the absence of delivery before offering a mail-app handoff. No enquiries were transmitted during QA.

The source requires approval of the Home process, FAQ, service inclusion copy, project-sharing and gallery statements, Pune coverage line, and launch state. No testimonials, staff, map, social profiles, or project photos were fabricated.

## Polished release QA

This version repairs paper positioning conflicts in the brief table and cabinet, fits the mobile cutaway, removes footer overlap, and makes page-specific transition covers persist between documents until the incoming load and critical assets are ready (with a fail-open cap). It also improves interruption behavior for FAQ, menu, tag/index disclosures, cabinet panels, form height, wipe settling, dialogs and pointer states. The original design, route structure, assets, and integration configuration remain intact.

The current release's browser results, previous prototype results, and explicit verification limits are recorded in `QA-RESULTS.json`. The current responsive matrix covers 42 route/width combinations. Normal-motion checks include all five primary destination transitions and the lower cabinet card's position below the fixed header. The following original QA description is retained as historical context.

## Prototype QA (historical)

`QA-RESULTS.json` records automated checks actually run with Playwright and the supplied Chromium headless browser: six routes at 1440×900, 900×900 and 390×844; one H1 each; no broken local image loads; no document-width overflow reported; no page-level JavaScript exceptions; mobile navigation and Escape; tags; room index; brief-table tap completion; FAQ selection; WhatsApp missing-number dialog; cabinet selection/close; keyboard comparison slider; portfolio frame note; five-step brief and email-unconfigured status. Normal-motion checks covered intro skip, pinned walkthrough, route transition to Services and cabinet opening. Browser captures were inspected, including the hero, about/services openings, gallery, contact, walkthrough and process. System Chromium blocked the local test URL; the supplied headless binary succeeded. The browser runs explicitly blocked external font requests, so exact online font rendering was not verified.

Corrections included reduced-motion headline delays, gallery frame collisions and desktop CTA placement, the duplicate decorative doorbell, contrast behind About copy, and skip-scene positioning. A static local link/asset audit and JavaScript syntax checks found no issues.

## Fidelity limitations

This is a usable static launch-state implementation, not a verified pixel-perfect or unconditional production release. Architectural drawings are original SVG reconstructions from prose rather than supplied source artwork. Fine-grained motion is approximated: the loader uses timed path groups and a panel reveal rather than the exact expanding rectangular aperture; the cutaway blends between five SVG states rather than independently drawing every object and includes no final moving front wall or wardrobe/lamp pointer animation; hero colour is a clipped layer, not the exact local brush and independently moving objects; key tags expand rather than reproduce every 3D flip; the process and rulers use scroll progress without every prescribed pencil, ruler numeral and triangle effect; the FAQ uses a sliding desktop answer and native mobile disclosure rather than fully interruption-safe unfolding; cabinet movement and gallery notes are simplified; the sample card does not auto-flip; the doorbell uses a visual ring and image motion rather than a truly hinged 3D door; the cursor uses a contextual circular badge instead of all bracket and caret morphs. Future photo state has a functional basic filter and detail dialog but exact reflow, crop choreography and swipe behavior have not been verified with real assets. Future owner/testimonial/map/social modules remain absent pending supplied content. Reduced motion uses stacked copy with a static cutaway rather than all five stacked drawings. Touch drag, all transition destinations, cold minimum loader timing, runtime preference changes, complete keyboard audit, exact contrast measurements, real-device performance and every individual animation have not been exhaustively tested. The blueprint's external font families require network availability or locally installed fonts.

These items should be resolved or approved before an unconditional production launch. No external reference website was used as a creative source, since the supplied blueprint was the sole creative authority.
