# Portland Brand Guidelines Pack (Web)

Source reference: `/Users/alex.humphries/Downloads/Portland Landscape PowerPoint Template_Test.pdf` (26-page template)

This pack translates the template's visual language into practical web rules for an interactive single-page experience (including the gamified Trust Matrix concept).

## 1) Brand Character

- Confident, editorial, institutional.
- Information-first, with strong contrast and disciplined spacing.
- Formal typography with modern sans support.
- Controlled motion: crisp and purposeful, not decorative.

## 2) Typography (Requested Replacements Applied)

### Primary Sans
- Family: `General Sans`
- Source: https://www.fontshare.com/?q=General%20Sans
- Role: primary brand typeface for almost all applications (titles, UI, data labels, body copy, buttons, navigation).

### Display Serif
- Family: `Farnham Display`
- Source: https://fonts.adobe.com/fonts/farnham-display
- Role: italic emphasis only, used sparingly for leader text, pullouts, and occasional emphasis words.

### Required Adobe Fonts Link
```html
<link rel="stylesheet" href="https://use.typekit.net/ird6yem.css">
```

### Web Font Stack
```css
:root {
  --font-sans: "General Sans", "Avenir Next", "Segoe UI", sans-serif;
  --font-emphasis: "farnham-display", "Times New Roman", serif;
}
```

### Type Scale Guidance
- H1: `64/64`, sans, semibold (600), tight tracking.
- H2: `48/52`, sans, semibold (600), slightly tight tracking.
- H3: `36/42`, sans, semibold.
- H4: `28/34`, sans, medium or semibold.
- H5: `22/30`, sans, medium or semibold.
- Body: `18/28`, sans, regular.
- UI / labels: `14/18`, sans, medium.
- Data micro-labels: `12/14`, sans, medium.
- Emphasis style: Farnham Display italic only, used as an accent (not for paragraph body).

## 3) Color System

Primary palette (updated):

- `Portland Blue` `#00205B` (primary background)
- `Catalyst Blue` `#0045C4` (interactive accent)
- `Clarity Blue` `#003493` (secondary background)
- `Balance Blue` `#DEE9FE` (light secondary tone)
- `Cloud` `#F0F0F0` (light text/blocks)
- `Mist` `#D0D0E0` (secondary neutral)

### Semantic Tokens
```css
:root {
  --color-bg: #00205b;
  --color-bg-alt: #003493;
  --color-surface: #002a79;
  --color-accent: #0045c4;
  --color-accent-soft: #dee9fe;
  --color-text: #f0f0f0;
  --color-text-muted: #dee9fe;
  --color-line: #2f57ae;
  --color-success: #6fcf97;
  --color-warning: #f2c94c;
}
```

## 4) Layout Language

Template patterns to preserve:

- Large navy fields with high-contrast white text.
- Rounded-corner "panel cut" motif (large-radius corner carve-in).
- Split layouts: one editorial text block plus one data or image block.
- Generous left alignment and wide margins.
- Repeated small brand lockup in corners.

### Web Grid Rules
- Desktop: 12 columns, `max-width: 1440px`, horizontal gutter `24px`.
- Tablet: 8 columns.
- Mobile: 4 columns.
- Section vertical rhythm: `96px` desktop, `64px` tablet, `40px` mobile.

## 5) Component Guidelines (for Interactive Experience)

### Trust Matrix Board
- Use a dark navy board with luminous axis lines.
- Draggable chips use `Cloud` fill and navy text.
- Correct-placement animation: chip pulse + subtle glow (`Cobalt`).
- Wrong-placement animation: quick shake + muted red border only.

### Data Cards
- Background: `--color-surface`.
- Border: `1px solid var(--color-line)`.
- Radius: `20px` (matches rounded motif language).
- Headline and metrics in sans. Use italic emphasis token only for short highlight text.

### Buttons and CTA
- Primary CTA (`Download report`): filled `--color-accent`.
- Secondary CTA (`Contact`): transparent with `--color-text` border.
- Use pill shape (fully rounded), sans `16px` with slight letter spacing, and trailing arrow glyph.
- Min height `48px`; horizontal padding `32px`.

## 6) Iconography and Imagery

- Use monochrome or blue-tinted imagery.
- Keep photography documentary/editorial, not stock-lifestyle.
- Prefer rectangular media blocks with slight corner treatment.
- Avoid heavy gradients or multicolor brand intrusions.

## 7) Motion and Interaction

- Durations:
  - Micro interactions: `120-180ms`
  - Panel transitions: `240-320ms`
  - Chapter transitions: `400-600ms`
- Easing: `cubic-bezier(0.22, 1, 0.36, 1)` for entrances.
- Limit simultaneous moving elements to preserve seriousness.
- Respect `prefers-reduced-motion`: disable parallax and 3D tilt.

## 8) Accessibility Rules

- Minimum contrast:
  - Body text: WCAG AA (4.5:1)
  - Large text: 3:1
- Focus states must be visible on dark backgrounds.
- Keyboard drag/drop fallback for chip placement (select + place buttons).
- Timer challenge must include non-visual countdown text.

## 9) Implementation Starter (HTML Head + CSS Tokens)

```html
<!-- Adobe Fonts for Farnham Display -->
<link rel="stylesheet" href="https://use.typekit.net/ird6yem.css" />

<!-- General Sans (self-host or Fontshare import strategy) -->
<!-- Example: include local @font-face files in your CSS build -->
```

```css
:root {
  --font-sans: "General Sans", "Avenir Next", "Segoe UI", sans-serif;
  --font-emphasis: "farnham-display", "Times New Roman", serif;

  --color-bg: #00205b;
  --color-bg-alt: #003493;
  --color-surface: #002a79;
  --color-accent: #0045c4;
  --color-accent-soft: #dee9fe;
  --color-text: #f0f0f0;
  --color-text-muted: #dee9fe;
  --color-line: #2f57ae;
}
```

## 10) Do / Don't

Do:
- Keep composition bold and sparse.
- Use italic Farnham sparingly for emphasis only.
- Keep interactions fast and data-led.

Don't:
- Introduce unrelated bright palettes.
- Use generic card-heavy SaaS UI patterns.
- Over-animate; avoid playful/bouncy motion.

## 11) QA Checklist

- Fonts swapped successfully:
  - Aptos -> General Sans
  - Aptos Serif -> Farnham Display
- Core palette implemented as tokens.
- Trust Matrix board readable at all breakpoints.
- CTA pair visible at end of experience (`Download`, `Contact`).
- Reduced-motion and keyboard navigation verified.
