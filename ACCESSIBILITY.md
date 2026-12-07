# Accessibility notes

Target: WCAG 2.2 AA for the phone app prototype (`index.html`, `reader.html`, `glasses.html`) and the Chrome extension
(menu, word and phrase cards, Ask Linger, setup page, reading test).

## Colour rules

The brand indigo `#6D79FF` is 3.6:1 on white. That passes for borders, bars and icons (3:1), but **not for text**
or for white text on top of it. Use these instead:

| Use | Colour | Contrast |
|---|---|---|
| Indigo **text** on white or light tints (`--indigo-600`) | `#4451E0` | 6.0:1 on white · 5.2:1 on `#EAEFFF` · 5.6:1 on `#F6F7FF` |
| Fill behind **white text**, and the light end of button gradients (`--indigo-fill`) | `#5362FF` | 4.6:1 |
| Dark end of button gradients | `#2B39B2` | 9.0:1 |
| Borders, sliders, focus-adjacent shapes (non-text, 3:1) | `#6D79FF` | 3.6:1 |
| Edges of text fields, and the switch track when **off** | `#868B99` | 3.4:1 |
| Focus ring on white | `#4451E0` | 6.0:1 |
| Focus ring on the blue / teal headers | `#FFFFFF` | 5:1 or more on every header colour |
| Local page header, light end | `#0E7C86` (was `#14A3B0`) | white text 4.9:1 |
| "Small talk" (local) badge text on `#DDF4F5` | `#0A6E79` (was `#0B7A86`, 4.4:1) | 5.2:1 |
| "Local slang" badge (white text) | `#167B92` | 4.9:1 |
| Hard-word dotted underline (`--dotted`; app, reading test, glasses demo, extension) | `#B86E00` (was `#F2A33A`, 2.1:1) | 4.0:1 on white, 3.7:1 on `#F6F6F6` |
| Extension: underline of a switched (easier) word | `#1F8A57` (was `#2BA36B`, 3.0:1 on light grey) | 4.4:1 on white |
| Header subtitles, counters and the setup kicker on the blue headers | `#FFFFFF` (was `#E0E6FF` / `#CFD6FF`, 4.0:1 at the light end) | 5.0:1 or more |
| Header overline ("over" labels, reader eyebrow) | `#E6FBFF` (was `#BFF3FF`, 4.2:1) | 4.8:1 |
| Teal game screens (City quiz, Word scramble), light end | `#0E7C86` (was `#14A3B0`) | white text 4.9:1 |
| Dark mode: Paste button on the paste card | white on `#2A3166` (was `#A5AEFF` on `#EAEFFF`, 1.8:1) | 12:1 |
| Pills on the blue headers (Language, Skip) | `rgba(31, 42, 168, 0.6)` fill (was see-through white) | white text 6.7:1 or more, even over the cyan rings |

The cyan rings on the blue headers bring pale text under 3:1 where they cross it. They start 245px from the
left on every phone width, so the header subtitles wrap at 214px (`.hero.wh .hsub`) to stay clear of them.
Keep new header text inside that width, or put it on a dark pill.

Don't use these for text, field edges or the "off" switch: `#B1B7FF` (1.9:1), `#C9CDD8` (1.6:1) or `#E8E8E8` (1.2:1).
They're fine for decorative lines and for borders on buttons that already have text.

Disabled controls (shown at 45–50% opacity) are exempt from contrast rules under WCAG.

English shown while its translation loads (`.tr-wait`) is italic, not faded: fading took it under 4.5:1.

## Motion

Every stylesheet (and the extension's shadow-DOM styles) ends with a `prefers-reduced-motion: reduce` block that
switches off animations and transitions. With Reduce motion on, panels, toasts and cards appear in place, and the
setup dot jumps instead of gliding. The reading test's "next task" scroll is instant instead of smooth.

## Zoom and text size

Pinch-to-zoom works everywhere (WCAG 1.4.4): the viewport tag no longer sets `maximum-scale=1`, and the iPhone app
lets the web view zoom to 300%. The app's own Text size only goes to 130%, and at 200% the headers overlap, so pinch
zoom is what gets people to 200%. Double-tap zoom stays off (`touch-action: manipulation`).

## Language of the page

The phone screen (`.screen`) carries `lang` for the language the app is shown in, so screen readers switch voice
(WCAG 3.1.1). Parts kept in English (the scan, the word, examples; the `UI_KEEP` list in app.js) get `lang="en"` and
`data-ui-en` (WCAG 3.1.2). The notes beside the phone stay English.

## Keyboard and screen readers (app)

- The app redraws the screen on every tap. After a redraw, focus goes back to the same control (found by its id or
  its `data-*` values), so keyboard users don't land at the top of the page (WCAG 2.4.3).
- A sheet (`.panel[role="dialog"]`) takes focus when it opens. When it closes, focus goes back to what opened it.
- Full-screen games and first-time setup make the tabs underneath `inert`, so Tab and screen readers stay inside.
- Section labels in Profile, Settings and Review are headings (`role="heading" aria-level="2"`), and each menu
  `<nav>` has its own name.
- Names start with what's on screen (WCAG 2.5.3): the Save button is "Save to Words" plus the word; the weekday letter
  and the saved-words count on calendar days are drawn with CSS (`content: attr(…) / ""`), so they're not read twice.
- Dragging always has a one-tap way (WCAG 2.5.7): tap in the camera view to pull the nearest frame corner there.
  Flashcards have buttons, the week strip has arrows, and the sheet handle toggles on tap.
- Hard words in scanned text are under 24px tall, which is allowed: targets inside a sentence are exempt (WCAG 2.5.8).

## Keyboard and screen readers (extension)

Underlined words on web pages work as buttons:
- **Tab** reaches them.
- **Enter** or **Space** opens the card and moves focus into it.
- **Escape** closes the card and returns focus to the word.

When underlines are off, the words aren't tab stops. The card's grip moves it by drag, by arrow keys, or by a click
(sends it to the bottom corner; click again to put it back), so moving it never needs dragging (WCAG 2.5.7). The
tour's step dots are an image named "Step 1 of 4". The AI consent choice starts on **Not now**, and its explanation
is the group's label, so it's read first.

## How this was checked

- **axe-core 4 (December 2026):** WCAG 2.0–2.2 A/AA rules on every tab, Settings (each section), the language sheet,
  Profile, past scans, the paste card, scan results, word card, Ask Linger, Explain, calendar, city picker, each Local
  section, each game, first-time setup, the reading test, privacy and beta pages, and the extension's menu (each screen,
  consent panel), tour and on-page cards, in light and dark. Focus was also checked after each tap and after Escape.
- **Contrast:** a script measured every visible text element in a real Chrome, including the extension's shadow DOM,
  placeholders and form-field edges. It covered every app tab, settings, the account sheet, onboarding, the extension
  guide, the laptop pause test, the glasses demo, and the extension's menu, consent panel, word and slang cards,
  highlight card, Ask Linger, setup page and reading test. For gradients it used the colour actually behind the text.
- **Screen reader:** Chrome's accessibility tree, which is what NVDA, JAWS and VoiceOver read, plus a Tab-order walk
  of each screen (names, roles, states and visible focus).
- **Reduce motion:** checked by emulating the setting, and comparing each element's animation and transition
  durations with it on and off.
- **Still needed:** a pass with a real screen reader by a person, such as NVDA on Windows or VoiceOver on Mac.
