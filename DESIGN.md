---
name: Keihan Jafari’s CV
description: A bilingual CV with a signed portrait stamp and a ruled index of work.
colors:
  press: "#2448e1"
  blue-deep: "#1932b3"
  on-press: "#fffef9"
  accent: "#173ed0"
  accent-dark: "#a9bcff"
  cancellation: "#d33c23"
  cancellation-dark: "#ff816c"
  paper: "#f9f7f0"
  ink: "#191a1c"
  muted: "#494945"
  line: "#d5d3c9"
  paper-dark: "#17191f"
  ink-dark: "#faf7ed"
  muted-dark: "#cccac5"
  line-dark: "#42444c"
  stamp-paper: "#fffefa"
  stamp-blue: "#2848dc"
  editor: "#191e31"
  code: "#edf0ff"
  editor-focus: "#c6d3ff"
typography:
  display:
    fontFamily: "Newsreader, Georgia, serif"
    fontSize: "11.6cqw"
    fontWeight: 610
    lineHeight: 1
    letterSpacing: "-0.04em"
  display-fa:
    fontFamily: "Lalezar, Vazirmatn, Manrope, sans-serif"
    fontSize: "14.3cqw"
    fontWeight: 400
    lineHeight: 1.26
    letterSpacing: "-0.04em"
  headline:
    fontFamily: "Newsreader, Georgia, serif"
    fontSize: "clamp(2.45rem, 3.8vw, 3.6rem)"
    fontWeight: 570
    lineHeight: 1.07
    letterSpacing: "-0.04em"
  headline-fa:
    fontFamily: "Lalezar, Vazirmatn, Manrope, sans-serif"
    fontSize: "clamp(2.35rem, 3.55vw, 3.4rem)"
    fontWeight: 400
    lineHeight: 1.33
    letterSpacing: "0em"
  title:
    fontFamily: "Manrope, Arial, sans-serif"
    fontSize: "clamp(1.24rem, 1.66vw, 1.5rem)"
    fontWeight: 760
    lineHeight: 1.45
    letterSpacing: "-0.028em"
  title-fa:
    fontFamily: "Vazirmatn, Manrope, sans-serif"
    fontSize: "clamp(1.24rem, 1.66vw, 1.5rem)"
    fontWeight: 760
    lineHeight: 1.45
    letterSpacing: "0em"
  body:
    fontFamily: "Manrope, Arial, sans-serif"
    fontSize: "1rem"
    fontWeight: 500
    lineHeight: 1.7
  body-fa:
    fontFamily: "Vazirmatn, Manrope, sans-serif"
    fontSize: "1rem"
    fontWeight: 400
    lineHeight: 1.95
  label:
    fontFamily: "Manrope, Arial, sans-serif"
    fontSize: "0.915rem"
    fontWeight: 690
  label-fa:
    fontFamily: "Vazirmatn, Manrope, sans-serif"
    fontSize: "1rem"
    fontWeight: 690
  action:
    fontFamily: "Manrope, Arial, sans-serif"
    fontSize: "1rem"
    fontWeight: 750
  code:
    fontFamily: "SFMono-Regular, Consolas, monospace"
    fontSize: "0.85rem"
    lineHeight: 1.82
rounded:
  contact: "999px"
  circle: "50%"
  editor: "0.5rem"
spacing:
  gutter: "clamp(2rem, 4.6vw, 5rem)"
  section: "clamp(3.2rem, 5.25vw, 5.5rem)"
  section-phone: "2.85rem"
  edge-phone: "clamp(1.2rem, 5.6vw, 2.1rem)"
  project-row: "1.45rem"
  plate-gap: "1.55rem"
  plate-gap-phone: "0.95rem"
components:
  signature:
    textColor: "{colors.ink}"
    width: "61px"
    height: "46px"
  navigation:
    backgroundColor: "{colors.paper}"
    textColor: "{colors.ink}"
    typography: "{typography.label}"
  contact:
    backgroundColor: "{colors.press}"
    textColor: "{colors.on-press}"
    typography: "{typography.action}"
    rounded: "{rounded.contact}"
    padding: "6px 1.23rem 6px 1.6rem"
  contact-hover:
    backgroundColor: "{colors.blue-deep}"
    textColor: "#ffffff"
  turn-control:
    textColor: "{colors.ink}"
    backgroundColor: "{colors.paper}"
    rounded: "{rounded.circle}"
    size: "42px"
  postmark:
    textColor: "{colors.cancellation}"
    width: "93%"
  biography-toggle:
    textColor: "{colors.accent}"
  project-summary:
    textColor: "{colors.ink}"
    typography: "{typography.title}"
  project-summary-open:
    textColor: "{colors.accent}"
  external-link:
    textColor: "{colors.accent}"
  editor:
    backgroundColor: "{colors.editor}"
    textColor: "{colors.code}"
    typography: "{typography.code}"
    rounded: "{rounded.editor}"
    padding: "1.25rem"
---

# Design System: Keihan Jafari’s CV

## Overview

**Creative North Star: "Signed by Keihan"**

The KJ signature appears three times. It opens the document, signs the portrait in white and closes the contact section in blue. The photograph, the hand-drawn circle around the current section and the small project illustrations give this CV the character of personal correspondence.

The cover gives the name room. Below it, aligned dates, short lines of text and fine rules let an employer compare jobs and projects. This system covers the public English and Persian pages.

**Key Characteristics:**

- One continuous sheet with a pronounced change of scale after the introduction.
- A perforated portrait with a second face and a vermilion postmark.
- A shared reading order with typesetting specific to each script.

## Colors

### Primary

Ultramarine (`press`) fills the contact link and alternates with red above the address. Deep blue marks hover and keyboard focus on that link. The darker blue `accent` carries links, focus rings, open project titles and the current job. In dark mode it becomes pale periwinkle.

**The Contrast Rule.** Switch the text accent with the theme. Keep the solid contact fill and the blue portrait print constant.

### Secondary

Vermilion (`cancellation`) marks the seal, its five waves and the airmail stripe. Use coral on dark paper. Individual project illustrations have their own inks, keyed by project ID in `ProjectStamp.tsx`.

### Neutral

Cream paper, charcoal ink, muted gray copy and fine warm gray lines become slate, ivory, light gray and graphite in dark mode. The stamp keeps a white edge. The code viewer keeps a navy ground. Public values in `app/[locale]/cv.css` override the shared theme defaults.

## Typography

Newsreader sets the English name and section headings. Lalezar gives their Persian counterparts wider strokes and more vertical room. Manrope and Vazirmatn carry the body, titles and navigation. All four faces load locally through `app/fonts.ts`.

The name scales with the introduction’s width. Phone sizes use `clamp(3rem, 15.8cqw, 5.5rem)` in English and `clamp(3.35rem, 18.75cqw, 6rem)` in Persian. On Persian phones each half of the name has its own column so the letter spacing can change when Lalezar loads without shifting the name. Limit the biography to 66ch and entry descriptions to 72ch. Use tabular figures for durations and contact values.

**The Direction Rule.** Mirror the page grid for Persian. Preserve the orientation of the signature and portrait, and isolate phone numbers, handles, technology lists and code as LTR.

## Layout

- **Wide screens.** Center the sheet at `min(1220px, 88%)`. The two name spans flank a 28% opening within one heading. Below, the role, biography and contact link occupy columns in a 1∶1.93∶0.72 ratio. Section headings occupy 27% and stick 2.4rem below the masthead.
- **Intermediate widths.** At 1130px the sheet becomes 91% wide. At 1050px contact moves under the role. At 1000px the masthead shrinks from 6rem to 5.15rem, navigation becomes a menu and section headings return to normal flow above the entries.
- **Phones.** At 720px stack the portrait, full name, role, contact actions and biography. Center the first four and align the biography to the reading edge. Reduce project art to 3rem, then 2.6rem at 375px. Tighten the contact row again at 365px.
- **Print.** Use black text on white, static headings, the front of the stamp and expanded descriptions. Hide navigation, decorative project art, postmark and interactive controls. Wrap code and remove the viewer’s height limit.

## Elevation & Depth

Two soft shadows under the portrait give the perforated edge depth. The floating paper header casts a short shadow and lifts slightly off the page when reading. The open mobile menu shares its paper, edge and shadow. A dashed timeline, hairline rules and white space separate the remaining entries.

## Shapes

The portrait occupies 22.5% of the cover width, with a 4∶5 aspect ratio and 16 by 20 perforations. On phones its width is `clamp(9.4rem, 49cqw, 13rem)`. Project stamps use an 8∶9 shape with 8 by 9 perforations. Keep the contact link fully rounded, the turn control circular and the code viewer gently rounded. Leave job and project rows open at the sides.

## Components

### Signature and portrait

Reuse `lib/presentation/components/atoms/Signature.tsx` in the masthead, portrait and sign-off. Keep both paths and the dot intact. Both faces use `public/profile.jpg`. The front clips the photograph over engraved lines. The reverse shows the original in color. The English name and role follow separate arcs around the paper plane in both locales.

The whole stamp is a button with a persistent pressed state. It rests at −8°, lifts 4px on pointer hover and turns 180° in 720ms on activation, settling at +4°. The seal fades as the stamp turns. On entry the paper settles, the two KJ strokes trace in sequence and the dot lands. The seal presses down and its five lines follow. The ink sequence replays when the portrait returns to the front. With reduced motion, show the selected face immediately and disable smooth scrolling. Without scripting, keep the front visible and hide the turn button.

### Navigation and contact

Float the paper masthead above the page with room for its edge and shadow. The header includes the KJ mark and a small set of airmail stripes. The navigation tracks the current section. Draw an oval around the active desktop label in 360ms. The compact menu uses blue text and 48px rows. Escape closes it and returns focus to the trigger. Changing languages follows the section or entry currently in view. Switching at the top keeps the cover in view.

As the page scrolls, a small plane moves along the lower edge of the masthead from the reading start to the reading end. It turns around on upward scroll. The wake follows behind it, clear of the links. Hide this indicator on the cover at the top, while the menu or the larger plane is active, in print and with reduced motion.

The contact link jumps to the address. Its arrow drops 3px on hover. The plane from the seal traces a short loop toward the sign-off, where the KJ mark writes itself. On the way back the plane retraces the curve. Use the airmail stripe as a landing point if the signature is below the fold. Leave scrolling, keyboard focus and the links to the browser. Hide the plane in print and with reduced motion. Keep GitHub and LinkedIn labels accessible when only icons fit. Use a 3px accent focus ring with a 4px offset, increasing the offset to 8px around the portrait.

### Entries and disclosures

Fill the current job’s timeline marker and leave earlier markers hollow. Use native disclosures for the rest of the biography and each main project. The first main project starts open. The plus becomes a minus, and the stamp straightens and grows by 6% on hover or keyboard focus. On opening, press the small stamp once and animate its engraved lines, rosette or watch hands. Keep the external destination separate from the summary. Mini projects and job descriptions remain visible.

Place the organization or project type in a small outlined label above the title. Keep confidential links out of the page and explain their absence beside the label in both languages. Reserve the external arrow and its space for real destinations. Split longer case studies into short paragraphs and keep technology names in left-to-right reading order.

### Code viewer

Keep the file selector, path, copy control and focusable code pane LTR. Hide the path on phones. Show plain text while syntax highlighting loads. Place the pale focus outline inside the viewer and announce copy success or failure for 2.6 seconds.

## Do's and Don'ts

### Do

- **Do** check that the name, role and contact action remain together on a typical phone in both languages.
- **Do** test the portrait, menu, disclosures and project links with a keyboard and reduced motion.
- **Do** preserve the original photograph, signature geometry and CV content.

### Don't

- **Don't** mirror the postmark or redraw the KJ mark for Persian.
- **Don't** hide contact details or project destinations behind a hover effect.
- **Don't** add shadows and rounded boxes to individual résumé entries.
