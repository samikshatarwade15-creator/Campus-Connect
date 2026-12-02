---
name: "CampusConnect Design System"
description: "A clean, modern, high-clarity design system for CampusConnect, a campus event discovery and registration platform."
---

## Overview

CampusConnect is built for university students discovering workshops, hackathons, and club meetups across campus. The aesthetic is **Modern Academic Minimalist** — crisp white surfaces over a cool light-slate canvas (`#F8FAFC`), anchored by energetic **Violet** (`#6D5EF8`) primary actions, **Dark Navy** (`#111827`) headings, and **Slate** (`#475569`) supporting copy. Semantic **Emerald Green** (`#10B981`) and **Coral** (`#F97360`) are reserved strictly for registration status and capacity alerts.

## Colors

The palette pairs the CampusConnect brand colors with tonal companions for accessible text, subtle tinted containers, and crisp 1px borders.

- **Violet (`#6D5EF8`)**: Primary brand color for primary buttons, active navigation indicators, and key interactive highlights. Use `violet-hover` (`#5543DF`) for hover states and high-contrast small text.
- **Background (`#F8FAFC`) & Surface (`#FFFFFF`)**: Light Slate/White page canvas with pure white elevated cards for effortless scanning.
- **Navy (`#111827`) & Slate (`#475569`)**: Primary and secondary text hierarchy.
- **Emerald (`#10B981`)**: Success and confirmed registration states, paired with `emerald-dark` (`#006C49`) for accessible text on `emerald-tint` (`#F4FFF6`) badges.
- **Coral (`#F97360`)**: Capacity warnings and full-event alerts, paired with `coral-dark` (`#A8382A`) for accessible text on `coral-tint` (`#FFEDEA`) badges.

```yaml
colors:
  violet: "#6D5EF8"
  violet-hover: "#5543DF"
  violet-tint: "#F3EEFF"
  violet-border: "#E4DFFF"
  emerald: "#10B981"
  emerald-dark: "#006C49"
  emerald-tint: "#F4FFF6"
  emerald-border: "#6FFBBE"
  coral: "#F97360"
  coral-dark: "#A8382A"
  coral-tint: "#FFEDEA"
  coral-border: "#FFB4A8"
  navy: "#111827"
  slate: "#475569"
  slate-muted: "#6A788D"
  border-subtle: "#E2E8F0"
  border-strong: "#CBD5E1"
  light:
    background: "#F8FAFC"
    on-background: "#111827"
    surface: "#FFFFFF"
    on-surface: "#111827"
    surface-muted: "#F1F5F9"
    on-surface-muted: "#475569"
    primary: "#5543DF"
    on-primary: "#FFFFFF"
```

## Typography

CampusConnect uses **Mulish** for geometric, friendly, and authoritative headlines paired with **Radio Canada Big** for clean, legible body copy and UI controls, and **Source Code Pro** for tabular dates, seat counts, and student identifiers.

```yaml
typography:
  display-lg:
    fontFamily: "Mulish"
    fontSize: 36px
    fontWeight: 800
    lineHeight: 44px
    letterSpacing: -0.75px
  display-lg-mobile:
    fontFamily: "Mulish"
    fontSize: 28px
    fontWeight: 800
    lineHeight: 36px
    letterSpacing: -0.5px
  headline-lg:
    fontFamily: "Mulish"
    fontSize: 28px
    fontWeight: 700
    lineHeight: 36px
    letterSpacing: -0.5px
  headline-md:
    fontFamily: "Mulish"
    fontSize: 22px
    fontWeight: 700
    lineHeight: 28px
    letterSpacing: -0.25px
  title-lg:
    fontFamily: "Radio Canada Big"
    fontSize: 18px
    fontWeight: 600
    lineHeight: 24px
    letterSpacing: 0px
  title-md:
    fontFamily: "Radio Canada Big"
    fontSize: 16px
    fontWeight: 600
    lineHeight: 22px
    letterSpacing: 0px
  body-lg:
    fontFamily: "Radio Canada Big"
    fontSize: 16px
    fontWeight: 400
    lineHeight: 24px
    letterSpacing: 0px
  body-md:
    fontFamily: "Radio Canada Big"
    fontSize: 14px
    fontWeight: 400
    lineHeight: 20px
    letterSpacing: 0px
  label-lg:
    fontFamily: "Radio Canada Big"
    fontSize: 14px
    fontWeight: 600
    lineHeight: 20px
    letterSpacing: 0px
  label-sm:
    fontFamily: "Radio Canada Big"
    fontSize: 12px
    fontWeight: 600
    lineHeight: 16px
    letterSpacing: 0.25px
  mono-sm:
    fontFamily: "Source Code Pro"
    fontSize: 13px
    fontWeight: 500
    lineHeight: 18px
    letterSpacing: 0px
```

## Layout & Spacing

The layout uses a **Centered Max-Width Container** (`max-w-6xl`, 1152px) on desktop with a 12-column responsive grid, collapsing cleanly to 2 columns on tablet and 1 column on mobile. Every spacing unit adheres strictly to an **8px grid** (`8px`, `16px`, `24px`, `32px`).

```yaml
spacing:
  space-1: 8px
  space-2: 16px
  space-3: 24px
  space-4: 32px
  space-6: 48px
  space-8: 64px
```

## Elevation & Depth

Hierarchy relies on **tonal contrast and crisp 1px hairline borders** (`border-subtle`) over the `#F8FAFC` background, paired with a whisper-light ambient shadow on interactive cards (`shadow-sm`) that lifts subtly on hover. Heavy drop shadows are avoided.

## Shapes

Rounded corners establish a friendly, approachable campus aesthetic: **12px** (`card`) for all cards and confirmation containers, **8px** (`button`) for buttons and form inputs, and **9999px** (`pill`) for category chips, status pills, and user email badges.

```yaml
rounded:
  button: 8px
  card: 12px
  lg: 16px
  pill: 9999px
```

## Motion & Micro-interaction

Interactions are crisp and immediate. Button hovers, filter chip selections, and card border transitions complete in `150ms` using `ease-out`. Modals and confirmation banners enter with a smooth `240ms` deceleration curve.

```yaml
motion:
  state-change:
    duration: 150ms
    delay: 0ms
    timingFunction: ease-out
  surface-enter:
    duration: 240ms
    delay: 0ms
    timingFunction: cubic-bezier(0.2, 0, 0, 1)
```

## Voice & Content Strategy

- **Tone**: Helpful, clear, and student-friendly — direct without bureaucratic jargon.
- **Capitalisation**: Title Case for event titles, navigation links, and buttons; Sentence case for descriptions and alerts.
- **Action Labels**: Specific verb-first labels (`View Details →`, `Register Now`, `Go to My Registrations`).
- **Dates & Counts**: Consistent short month format (`Apr 12, 2025` or `12 Nov`) with `tabular-nums` for seat counts (`8 seats left`).

## Components

Component implementations live as individual HTML sticker sheet files in
`components/`. Each file contains the canonical, styled HTML components with
`<!-- COMPONENT: name -->` comment markers. Read each file before use.

- **Badge** → `@components/badge.html` — `badge-numeric`, `badge-dot`
- **Button** → `@components/button.html` — `button-primary`, `button-icon`, `button-with-icon`
- **Card** → `@components/card.html` — `card-elevated`, `card-action`, `card-interactive`, `card-interactive-2`
- **Chip** → `@components/chip.html` — `chip-action`, `chip-input`, `chip-with-icon`
- **Searchbar** → `@components/searchbar.html` — `searchbar-standard`, `searchbar-with-suggestions`
