# CV software design and acceptance specification

## Scope

An employer can read the entire CV in English and Persian, inspect the existing code examples, follow project links and contact the author. The website only serves the public document. Keep the standalone English CV in its original template. Only the owner can authorize edits to the copy and links. Keep the style block, inline styles, section order and font link unchanged. Maintain a bilingual, frontend-first profile. Describe only work confirmed by the author or supported by the referenced projects. Keep private repository details, internal destinations and credentials out of the public output.

## Decisions and boundaries

| Area            | Decision                                                                                                                  | Acceptance                                                                                                                                                         |
| --------------- | ------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| Source          | Read the typed profile, experience, projects, skills, education, social links and samples directly from local modules.    | A clean checkout can build and render with no credentials, provisioning, generated client or external data service.                                                |
| Delivery        | Generate both localized documents at build time. Keep public markup in Server Components.                                 | Both routes appear as prerendered pages and include the CV before JavaScript runs.                                                                                 |
| Routing         | Limit the locale proxy to the root and supported public locales. Validate async parameters in each localized entry point. | Root negotiation works, invalid routes return 404 and the sitemap and alternates use the public origin.                                                            |
| Privacy         | Keep presentation preferences in the browser. Serve assets locally.                                                       | Reading and interacting with the CV sends no application data requests. Removed private routes return 404.                                                         |
| Interactions    | Use native links and disclosures. Scope client code to the few controls with state, animation or browser APIs.            | Menu, language, theme, stamp, clipboard and anchors work with touch and keyboard. The code samples are fixed repository text. Load highlighting near the viewport. |
| Presentation    | Use Material UI, its Emotion App Router cache, RTL styles and self-hosted fonts.                                          | Both themes remain readable in both scripts. Code, phone numbers and handles stay LTR. Theme initialization precedes first paint.                                  |
| Delivery checks | GitHub Actions verifies changes. The existing Vercel Git connection owns previews and production.                         | One frozen install, lint, type checks, tests and a typed build. Publishing requires the owner's separate approval.                                                 |

## Content and ownership

- Identify a frontend engineer on the cover. The expanded introduction illustrates product decisions, frontend leadership and service delivery with examples in both languages.
- Display durations only. Count the starting and current calendar months in Tehran. In December 2026 EatEasily shows four months. Treata shows one year and eleven months as Frontend Tech Lead and Frontend Engineer. Banico shows three months and Galaxy Community four months. Attribute Kubernetes, Rancher and the Agile team’s Scrum practice to Treata.
- Share project ownership and public destinations across locales. Give all four Treata entries their badge and keep the Intelio platform link. Every project without a public URL gets a localized confidentiality notice, even without an owner badge. The EatEasily customer operations system is distinct from the former standalone CRM project.
- List Galaxy In-Game Phone once among the main projects, separate from the Galaxy Community employment entry. Both languages link to the same GitHub repository and show React, FiveM NUI, Lua and JavaScript. Match the public project links in the standalone CV exactly.
- Verify bilingual parity, a single current employer, project ownership and the exact set of public URLs. Check the duration without scripting and after a calendar change. Confirm long labels, technical names and status text fit at narrow widths. List the ongoing master’s before the completed four-year bachelor’s degree.

## Standalone CV

Use the existing static HTML at `/cv/keihan-jafari-cv.html`. Keep it readable without JavaScript and use the same content patterns for additional entries. Verify that EatEasily alone is current, Galaxy appears once in employment, the two degrees have distinct statuses and private destinations stay out of the document. Check screen and print layouts against the original styles. Update the standalone duration when preparing a new edition.

## Language changes

Switch to the translated section or entry under the masthead. Ignore stale URL fragments after manual scrolling. From the cover, open the translated cover. Keep standard anchors, direct section links and the no-script fallback. Opening a translated paragraph also reveals its disclosure. Offsetting content targets keeps the viewport steady when the sticky header receives focus. Test both directions on phone and desktop after leaving the footer, including the expanded introduction and a project in the middle of the list.

## Signed portrait and project index

The name, role and contact action appear on the cover. The same KJ signature appears on the header, stamp and sign-off. The perforated portrait turns to reveal the original photograph. The server renders its illustrated face without scripting. The mobile document keeps the heading intact. Hold back the Persian display font at phone width, then release it and verify that both name columns and the role stay in place.

Each main project uses a distinct postage illustration and a native disclosure. The first opens on entry. The summary and external destination remain independently accessible. Mini projects and job descriptions stay visible. Printing reveals all descriptions and removes decorative controls.

## Floating masthead

Keep the KJ mark, section links and controls in a raised paper bar. Reserve its height in the document so anchor targets, layout and keyboard focus stay clear. On narrow screens align the menu to the same edge and allow it to scroll within the available viewport.

An ink plane rides the lower edge as a reading indicator. Follow the actual document position in both directions, mirror the course for Persian and turn the plane on reversal. Keep the original contact and return flights, showing only one moving plane at a time. Avoid layout reads on scrolling. Maintain a usable static header for reduced motion, printing and no script.

## Motion contract

- Draw the signature and stamp the cancellation as a single short sequence. The portrait and all reading content remain visible throughout.
- Keep the flip reversible and acknowledge each project selection at its own stamp. Use the paper plane in the seal to connect the cover and address without intercepting navigation.
- Navigation, scroll, focus and the selected face must never wait for an animation. Fast repeat input, interruption and reduced motion leave one stable state. No animation should run continuously.
- Use the existing Motion mini entry point, CSS and SVG. Avoid new rendering engines, per-frame component state and continuously measured scroll handlers.

## Verification

Run the checks in the README from a clean install. At phone and desktop sizes check that the header floats clear of the viewport edge, that the plane follows scrolling down and back up across both locales, and that the browser can still scroll and focus normally. Verify identical content in both languages with scripting disabled, normal and reduced motion, phone and desktop layouts, both themes, keyboard focus, anchors, the code viewer and printing. Test the motion sequence at normal speed and interrupt it. Check for unwanted requests and verify the removal of previously exposed routes. Run mobile Lighthouse against a local production build and report measurements separately from field data. Target LCP under 2.5 seconds and CLS below 0.1.

Before a behavior change, record the observable outcome, constraints and acceptance check here or in a test. Keep test evidence separate from production files. After an authorized release check both languages, the public alias, metadata and static assets.
