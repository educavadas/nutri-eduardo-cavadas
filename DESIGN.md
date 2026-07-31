---
name: ASCENSO — Nutrição esportiva e comportamental
description: Dark-only landing surface where continuous nutrition coaching reads as a staged climb, measured rather than promised.
colors:
  ink-black: "#121110"
  ink-raised: "#1A1817"
  ink-line: "rgba(255, 255, 255, 0.09)"
  ink-line-strong: "rgba(255, 255, 255, 0.16)"
  summit-amber: "#F4A24C"
  on-amber: "#1A1207"
  wa-green: "#25D366"
  wa-green-lit: "#3EE07C"
  on-wa: "#121110"
  text-primary: "#EDEAE5"
  text-secondary: "#A3A099"
typography:
  display:
    fontFamily: "Figtree, -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif"
    fontSize: "clamp(2rem, 5vw, 3.25rem)"
    fontWeight: 700
    lineHeight: 1.08
    letterSpacing: "-0.03em"
  headline:
    fontFamily: "Figtree, -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif"
    fontSize: "clamp(1.5rem, 3vw, 2rem)"
    fontWeight: 700
    lineHeight: 1.16
    letterSpacing: "-0.02em"
  title:
    fontFamily: "Figtree, -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif"
    fontSize: "1.0625rem"
    fontWeight: 600
    lineHeight: 1.4
    letterSpacing: "-0.01em"
  body:
    fontFamily: "Figtree, -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif"
    fontSize: "1rem"
    fontWeight: 400
    lineHeight: 1.6
    letterSpacing: "normal"
  label:
    fontFamily: "Figtree, -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif"
    fontSize: "0.8125rem"
    fontWeight: 500
    lineHeight: 1.45
    letterSpacing: "normal"
  meta:
    fontFamily: "'JetBrains Mono', ui-monospace, 'SF Mono', Menlo, monospace"
    fontSize: "0.6875rem"
    fontWeight: 500
    lineHeight: 1.5
    letterSpacing: "0.08em"
  metric:
    fontFamily: "'JetBrains Mono', ui-monospace, 'SF Mono', Menlo, monospace"
    fontSize: "1.25rem"
    fontWeight: 500
    lineHeight: 1.2
    letterSpacing: "-0.01em"
rounded:
  inner: "6px"
  element: "10px"
  container: "12px"
  page: "28px"
  full: "9999px"
spacing:
  "1": "4px"
  "2": "8px"
  "3": "12px"
  "4": "16px"
  "5": "20px"
  "6": "24px"
  "8": "32px"
  "10": "40px"
  "12": "48px"
components:
  button-primary:
    backgroundColor: "{colors.wa-green}"
    textColor: "{colors.on-wa}"
    typography: "{typography.label}"
    rounded: "{rounded.full}"
    padding: "14px 28px"
  button-primary-hover:
    backgroundColor: "{colors.wa-green-lit}"
    textColor: "{colors.on-wa}"
  button-secondary:
    backgroundColor: "transparent"
    textColor: "{colors.text-primary}"
    typography: "{typography.label}"
    rounded: "{rounded.full}"
    padding: "14px 28px"
  button-secondary-hover:
    backgroundColor: "{colors.ink-raised}"
    textColor: "{colors.text-primary}"
  metric-cell:
    backgroundColor: "{colors.ink-raised}"
    textColor: "{colors.text-primary}"
    typography: "{typography.metric}"
    padding: "14px 16px"
  surface-raised:
    backgroundColor: "{colors.ink-raised}"
    textColor: "{colors.text-secondary}"
    rounded: "{rounded.container}"
    padding: "24px"
---

# Design System: Nutricionista Eduardo Cavadas — Método ASCENSO

## Overview

**Creative North Star: "A Subida"**

The product is a staged climb, so the page is built as one. The surface is near-black because that is the real viewing scene: a phone checked late at night or early before a run, by someone who has just decided they are tired of restarting. Authority comes from visible method, never from motivational volume — every claim should feel measured rather than promised.

The type works in two registers that never blur. A geometric sans carries argument and voice; a monospace carries measurement — plan lengths, instalments, totals, the things that are literally countable. Prose persuades, digits report. Two colors sit on that near-black, and their jobs never overlap: **amber is the ascent** (the method mark, the rung names, the recommended rung, affirmations), and **WhatsApp green is the next action**, used on nothing else. Because they encode different axes, two similar-luminance hues can coexist without competing.

Depth is real and used deliberately. Surfaces lift off the page when they genuinely float above something else, and the shadow carries an offset with a soft blur so the lift reads as physical rather than as a glow. Corners are softened rather than sharp, and interactive elements answer the pointer — the interface should feel like equipment that responds, not a document that sits still.

**Key Characteristics:**
- Dark-only surface, tuned for late-night and pre-dawn phone reading
- Two-register type: sans for argument, monospace for measurement
- Two accents with disjoint jobs: amber for the ascent, WhatsApp green for the action
- The plan ladder is a named climb (Avaliação → Base → Rota → Cume), not a price table
- Deliberate lift: shadows with offset and blur where something truly floats

## Colors

A warm near-black world with two accents that never do the same job.

### Primary
- **Summit Amber** (`#F4A24C`): The ascent. It marks the method mark's tail, the rung names, the recommended-rung badge, the affirmative checkmark, and the single headline figure in the stat badge (9.1:1 on the page). It never fills a button.
- **On Amber** (`#1A1207`): Text sitting on an amber fill (8.9:1). Never a page background.

### Secondary
- **WhatsApp Green** (`#25D366`): The next action, and nothing else in the entire system. The funnel is WhatsApp-only, so the brand's own green is the strongest recognition asset available and it is spent exclusively on the primary CTA fill (9.6:1 on the page).
- **WhatsApp Green Lit** (`#3EE07C`): The hover state of that fill, so the action brightens rather than dims.
- **On WA** (`#121110`): The label on a green fill (9.5:1). White would sit near 2:1 and fail outright — this is the one place where brand convention loses to the contrast floor.

### Neutral
- **Ink Black** (`#121110`): The page. A warm-shifted black rather than a neutral one, so amber reads as belonging to the same world instead of sitting on top of it.
- **Ink Raised** (`#1A1817`): The one step up from the page. The recommended rung, quoted testimony, metric cells, and any surface needing separation without a border.
- **Ink Line** (`rgba(255, 255, 255, 0.09)`): Hairline dividers and grid seams. This is how most separation happens — a full border is heavier than the system usually needs.
- **Ink Line Strong** (`rgba(255, 255, 255, 0.16)`): The outline on secondary buttons and any hairline that must survive next to a lit surface.
- **Text Primary** (`#EDEAE5`): Headings, body copy, and instalment figures (15.7:1 on the page).
- **Text Secondary** (`#A3A099`): Everything quieter — supporting prose, monospace keys and kickers, totals, testimony attribution, footer (7.2:1 on the page, 7.0:1 on a raised surface). This palette has one quiet step, not two.

### Named Rules

**The Two Jobs Rule.** Amber is the climb; green is the click. An amber button and a green heading are both system failures. Because the two hues sit at nearly the same luminance, keeping their jobs disjoint is the only thing preventing them from reading as interchangeable decoration.

**The One Signal Rule.** Each accent carries at most **two roles** per viewport. A repeated element inside one set counts as a single role — a column of five checkmarks is one signal, not five — but two different sets of the same colour competing in one viewport is one too many.

**The Warm-Shifted Black Rule.** Neutrals carry a faint warm cast (`#121110`, `#1A1817`, `#A3A099`), never a pure or blue-shifted gray. The accents have to look native to the surface they sit on.

**The Never-Gray-On-Accent Rule.** Text on amber is always On Amber; text on WhatsApp green is always On WA. Gray on either fill is the contrast failure this palette makes easiest, so it is banned outright.

## Typography

**Display / Body Font:** Figtree (with `-apple-system`, `BlinkMacSystemFont`, `Segoe UI`, `Roboto`, sans-serif)
**Measurement Font:** JetBrains Mono (with `ui-monospace`, `SF Mono`, `Menlo`, monospace)

**Character:** Figtree at 700 is compact and slightly geometric — it holds a long Portuguese headline without going soft, and negative tracking at display size keeps it from feeling airy. JetBrains Mono is not here as a technical costume; it appears only where the content is genuinely countable, which is what makes it legible as a signal rather than a style.

### Hierarchy
- **Display** (700, `clamp(2rem, 5vw, 3.25rem)`, line-height 1.08, tracking -0.03em): The hero headline. One per page. Balanced wrapping, never more than about 24 characters per line.
- **Headline** (700, `clamp(1.5rem, 3vw, 2rem)`, line-height 1.16, tracking -0.02em): Section openers.
- **Title** (600, 17px, line-height 1.4): FAQ questions, archetype names, testimony attribution.
- **Body** (400, 16px, line-height 1.6): All prose. Measure held to 65–75ch.
- **Label** (500, 13px, line-height 1.45): Button labels, nav.
- **Meta** (JetBrains Mono, 500, 11px, tracking 0.08em, uppercase): Metric keys, the single hero kicker, friction removers. Uppercase is part of this role and belongs to no other.
- **Metric** (JetBrains Mono, 500, 20px, tracking -0.01em): Countable values — plan lengths, counts, formats.

### Named Rules

**The Two-Register Rule.** Sans argues, mono measures. A monospace string that is not a number, a duration, a count, or a format label is in the wrong typeface. Prose never enters mono, and a metric value never leaves it.

**The One Kicker Rule.** Exactly one uppercase mono *kicker* exists on the page, above the hero headline. Sections are opened by their headline alone — an eyebrow over every section is grammar nobody chose. This governs section eyebrows only: uppercase mono is also the correct register for **keys inside a measurement structure** (metric keys, plan-tier durations, table headers, the recommended badge), because there the label names a value rather than introducing a section. A friction remover is prose and belongs in sans supporting text, never in mono.

## Layout

A single centered column with two container widths: a 1080px outer bound for full-width composition (hero, metric grids, testimony, the ladder) and a 720px inner bound for anything meant to be read. Every section heading and every run of prose sits on that same 720px measure, which gives the page one constant left edge from top to bottom.

**Vertical rhythm is three intervals, not one.** Eleven identically-spaced sections read as eleven equal claims and give the reader no map of the page:

| Interval | Desktop | Mobile | Use |
|---|---|---|---|
| Tight | 88px | ~68px | Couples a section to the one above it — same claim, second breath |
| Section | 128px | 96px | Separates sections inside one act |
| Act | 168px | ~124px | Opens a new act; the largest interval on the page |

The page runs in five acts: **Promise** (hero + lead), **Method** (pillars + testimony), **Case** (benefits, differentiators, comparison, steps), **Offer** (the ladder alone), **Reassurance** (about, archetypes, FAQ) then the close. An act is marked by its *opening* only — padding both sides of a section would push the next one away and flatten the rhythm back to a single interval.

The hero is the one two-column composition. **Argument leads in the DOM and media follows**, which is the order a phone should read and a screen reader should hear; above 900px the media is placed back on the left with `order`. Stacked, the media is capped (`16/11`, `max-height: 42svh`) — the two-column `4/5` portrait ratio becomes a full-width slab that owns the entire fold otherwise.

Grids use explicit column counts, never `auto-fit`: a three-cell `auto-fit` grid resolves to two tracks at intermediate widths and paints a lit empty bay.

### Named Rules

**The Prose Bound Rule.** Any run of continuous prose *and every section heading* is capped at the 720px measure. Note that `.prose-bound > *` caps children only — applied to a leaf element it silently matches nothing, which is how three headings ended up rendering at the full 1032px.

**The Sold Fold Rule.** On a Persuade surface the first screen must contain the promise and the action. Decorative media never precedes the headline on a phone, and the primary CTA is measured, not assumed, to sit inside the first viewport at 375×812.

**The Shared Baseline Rule.** In a grid built to be compared, equivalent bands must share baselines. The plan ladder uses `grid-template-rows: subgrid` so price, inclusions and CTA align across all four rungs; bottom-anchoring with `margin-top: auto` spread the price band across 151px and left a 162px hole in the first rung.

**The No-Hidden-Value Rule.** No table may hide its values behind a horizontal scroll on the primary device. Below 640px the comparison reflows to stacked rows with each value labelled inline — at 375 the 480px minimum had pushed the entire winning column off-screen.

## Elevation & Depth

This system lifts things on purpose. Depth is not ambient atmosphere — a shadow means the element genuinely floats above what is behind it, and there are only three places that is true: the stat badge overlapping the hero media, the sticky header once the page has scrolled, and the pressed state of the primary CTA.

Every shadow carries a vertical offset, a soft blur, and a 1px inset hairline of white at low opacity. The inset is what keeps a lifted surface from dissolving into the near-black page; without it, a dark card on a dark background reads as a hole rather than a raised plane.

Separation that is not lift is handled with tone (`#1A1817` against `#121110`) or a hairline (`ink-line`), never with a shadow.

### Shadow Vocabulary
- **Lift Low** (`box-shadow: 0 2px 4px rgba(0,0,0,0.25), 0 4px 8px rgba(0,0,0,0.4), inset 0 0 0 1px rgba(255,255,255,0.08)`): Sticky header once scrolled.
- **Lift Med** (`box-shadow: 0 2px 4px rgba(0,0,0,0.35), 0 4px 12px rgba(0,0,0,0.5), inset 0 0 0 1px rgba(255,255,255,0.12)`): Default for a genuinely floating surface.
- **Lift High** (`box-shadow: 0 4px 6px rgba(0,0,0,0.5), 0 12px 24px rgba(0,0,0,0.7), inset 0 0 0 1px rgba(255,255,255,0.15)`): The stat badge overlapping the hero media — the single most-lifted element on the page.
- **Signal Ring** (`box-shadow: 0 0 0 3px rgba(126, 224, 129, 0.4)`): Keyboard focus only. Never a hover decoration.

### Named Rules

**The Earned Lift Rule.** A shadow requires something behind it to float above. Three elements qualify; a fourth candidate is answered with tone or a hairline instead.

### Motion

One gesture, performed at the page's two decisive moments: **things climb into place.** In the hero, "No seu ritmo, / até o topo." arrives a line at a time, the second rising from further down and landing 160ms later — the ascent performed by the sentence that names it. At the plan ladder, the four rungs repeat that gesture as they scroll into view, each starting deeper and landing later than the one below it, so the reveal traces the climb rather than cascading generically.

Everything else is quiet: the hero's supporting column follows at 260ms, controls and rungs answer the pointer in 125ms, and no other section announces itself.

**The Two Easings Rule.** `--ntl-ease` (expo-out, `0.16 1 0.3 1`) is for controls answering a click: nearly all the distance in the first third. `--ease-arrival` (quart-out, `0.22 1 0.36 1`) is for entrances, where the long tail is what makes movement read as weighted rather than quick. Using the control easing on an entrance is the single most common way to make a page feel cheap.

**The Composed Stagger Rule.** In a sequence, hold travel distance nearly constant (24→42px across four rungs) and let the *delays* space the arrivals. Escalating distance sharply reads as a gimmick; near-constant travel with widening arrivals reads as composition.

**The Readable Failure Rule.** No element may depend on script to become visible, **and no entrance may strand its content when the animation does not run.** Both halves are load-bearing, and the second was learned the hard way: `animation-fill-mode: both` pins an element at its `from` keyframe whenever animations are suspended, which was observed stranding the plan ladder's prices at `opacity: 0`. An earlier version of this rule assumed a fired IntersectionObserver proved the document was visible and animating — it does not.

So every fading entrance carries a settle timer (see `RungReveal`): once the sequence has had time to finish, the animation declaration is dropped and the element falls back to its natural, visible styles. Load-time entrances settle relative to load; the ladder settles relative to its trigger, because it is usually reached long after load. Timers still fire in a hidden document, so this resolves exactly the case that strands the animation. `@media print` neutralises every entrance for the same reason.

**The Verified Motion Rule.** Motion ships only when its playback has been confirmed. `animation-timeline` (`view()` / `scroll(root)`) was tried twice and never drove reliably, so scroll-linked motion is off the table here: the ladder climb runs on an `IntersectionObserver` class toggle instead, and the header's scrolled state named in Components is **not implemented** — the hairline carries that separation. Prefer a technique that is confirmed over one that is elegant.

**The Additive Trigger Rule.** A scroll-triggered animation is declared only by a class the script adds, never by a default state the script must undo. With JavaScript off the rungs simply sit where they belong; there is no arrangement in which the prices fail to render.

**The Declarative Motion Rule.** Keyframes and timing live in CSS, guarded by `prefers-reduced-motion`. Script may add a class; it may not animate.

| Duration | Easing | Use |
|---|---|---|
| 125ms | `--ntl-ease` | Pointer feedback on buttons and rungs |
| 1100ms | `--ease-arrival` | The headline's two climbing lines (second delayed 180ms) |
| 1000ms | `--ease-arrival` | Each ladder rung, staggered 120ms apart, lifting 24→42px |
| 900ms | `--ease-arrival` | The hero's supporting column, delayed 320ms so it enters under the headline's tail |

**The Inset Hairline Rule.** Every lifted surface carries `inset 0 0 0 1px rgba(255,255,255,0.08–0.15)`. A dark raised plane without it reads as a cut-out.

## Shapes

Corners are softened, not sharp: 10px on interactive elements, 12px on raised containers, and full pill (9999px) on both button variants. The pill is what keeps the CTA reading as equipment rather than as a document link, and it is the one shape that never varies.

Borders are hairlines or nothing. A 1px `ink-line` divider between list rows is the system's default separator; the only heavier outline is the 1px `ink-line-strong` on secondary buttons, where the shape has to survive without a fill. The metric grid is built from 1px gaps showing the divider color through, which reads as an instrument panel rather than as a set of separate cards.

### Named Rules

**The Hairline-Or-Nothing Rule.** Borders are 1px or absent. A colored left border above 1px on any card, row, or callout is not part of this system.

## Components

### Buttons
- **Shape:** Full pill (`9999px`), both variants, at every size.
- **Primary:** WhatsApp Green fill (`#25D366`) with On WA label (`#121110`), 14px/28px padding, label typography at 600. The only green fill in the system.
- **Secondary:** Transparent fill with a 1px `ink-line-strong` outline and Text Primary label, matched padding so the two sit level side by side.
- **Hover:** Primary lightens to `#3EE07C`; secondary fills to `ink-raised`. Both lift 1px on the y-axis over 125ms.
- **Focus:** Signal Ring, offset from the shape. Never suppressed.
- **Pressed:** Returns to y-0 and drops to Lift Low.

### Metric Cell
- **Character:** An instrument readout, not a stat card.
- **Structure:** Mono uppercase key in Text Secondary above a Metric-scale value in Text Primary. No accent — the face and the seams do the work.
- **Surface:** `ink-raised` fill, 14px/16px padding, no radius of its own — the enclosing grid clips the corners at 12px.
- **Grid:** 1px gaps over an `ink-line` background, so seams read as panel divisions rather than card gutters.

### Raised Surface (testimony, archetype blocks)
- **Corner Style:** 12px.
- **Background:** `ink-raised`.
- **Border:** None — tone alone carries the separation.
- **Shadow:** None. These sit in the page, they do not float above it.
- **Internal Padding:** 24px.

### Divided List (benefits, differentiators, FAQ)
- **Structure:** Rows separated by a 1px `ink-line` divider, no divider after the last row.
- **Benefit rows:** A Summit Amber checkmark at the row start, Body copy in Text Primary.
- **FAQ rows:** Title-scale question in Text Primary above Body-scale answer in Text Secondary.

### Navigation
- **Style:** Sticky header on `ink-black`, separated by a 1px `ink-line`. A scrolled lift was specified and withdrawn — see The Verified Motion Rule.
- **Contents:** Wordmark at Label scale on the left, primary CTA on the right. No nav links — the page has one action.
- **Mobile:** Identical, with the CTA label shortening rather than collapsing into a menu.

### Plan Ladder (signature component)
- **Character:** A price list that argues. The anchor is stated first and struck through; the tiers below read as relief rather than as cost.
- **Anchor row:** Sits on the section tone, not a raised surface, so the tiers are the lit option. Price in Metric-scale mono, Text Secondary, `line-through` at 1px — it is the number the plans argue against. Closed by a 1px `ink-line-strong` divider.
- **Tier grid:** Three cells per modality, 1px seams over `ink-line`, corners clipped at 12px by the grid — the same instrument grammar as the metric grid. Collapses to one column below 640px.
- **Tier cell:** Duration key in uppercase mono above the instalment (`6× R$ 250`) at Metric scale in Text Primary, with the total below in mono at Label size, Text Secondary. The instalment is the number the visitor reads; the total is there so nothing is hidden.
- **Recommended rung:** Fills with `ink-raised` against the page-tone siblings, plus a Summit Amber pill badge, and it is the only rung whose CTA takes the green fill. The other rungs offer outline CTAs, so the recommendation is legible without reading a word.
- **Modality head:** Title-scale name beside a supporting-scale note carrying the geographic fact (`Botafogo e Tijuca · Rio de Janeiro` / `De qualquer lugar do mundo`).

### Stat Badge (signature component)
- **Character:** The one element that genuinely floats, overlapping the hero media's lower-left corner.
- **Surface:** `ink-raised` at 12px radius, 16px/20px padding, Lift High.
- **Content:** Body copy in Text Secondary with the count itself in Summit Amber at Metric scale.

## Do's and Don'ts

### Do:
- **Do** keep amber on the climb and green on the click; never swap them (The Two Jobs Rule).
- **Do** limit each accent to two roles per viewport, counting a repeated set as one role (The One Signal Rule).
- **Do** keep monospace to numbers, durations, counts, and format labels; prose stays in Figtree (The Two-Register Rule).
- **Do** cap continuous prose at the 720px inner container even when the viewport is wider (The Prose Bound Rule).
- **Do** give every lifted surface an inset white hairline at 8–15% so it does not read as a cut-out (The Inset Hairline Rule).
- **Do** separate with tone (`#1A1817` on `#121110`) or a 1px hairline before reaching for a shadow.
- **Do** tint quiet text from the surface hue — `#A3A099` is warm-shifted, not neutral gray.

### Don't:
- **Don't** put gray or white text on either accent fill; amber takes `#1A1207` and green takes `#121110` (The Never-Gray-On-Accent Rule).
- **Don't** fill a button with amber or colour a heading with WhatsApp green (The Two Jobs Rule).
- **Don't** add an uppercase kicker above sections. Exactly one exists, above the hero headline (The One Kicker Rule).
- **Don't** build a page section as a row of same-size cards each holding an icon, a heading, and a sentence. Vary the composition or use a divided list.
- **Don't** nest a raised surface inside another raised surface.
- **Don't** use a border heavier than 1px, and never a colored left border on a card or callout (The Hairline-Or-Nothing Rule).
- **Don't** use a zero-offset colored glow as depth; shadows carry offset and blur, and the only ring is keyboard focus.
- **Don't** introduce a second accent hue. This world has one color and its budget is already spent.
