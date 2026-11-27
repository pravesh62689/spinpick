---
name: Kinetic Whim
colors:
  surface: '#f4fafd'
  surface-dim: '#d4dbdd'
  surface-bright: '#f4fafd'
  surface-container-lowest: '#ffffff'
  surface-container-low: '#eef5f7'
  surface-container: '#e8eff1'
  surface-container-high: '#e2e9ec'
  surface-container-highest: '#dde4e6'
  on-surface: '#161d1f'
  on-surface-variant: '#474554'
  inverse-surface: '#2b3234'
  inverse-on-surface: '#ebf2f4'
  outline: '#787586'
  outline-variant: '#c8c4d7'
  surface-tint: '#5847d2'
  primary: '#5341cd'
  on-primary: '#ffffff'
  primary-container: '#6c5ce7'
  on-primary-container: '#faf6ff'
  inverse-primary: '#c6bfff'
  secondary: '#006b55'
  on-secondary: '#ffffff'
  secondary-container: '#6dfad2'
  on-secondary-container: '#00725b'
  tertiary: '#755300'
  on-tertiary: '#ffffff'
  tertiary-container: '#926b15'
  on-tertiary-container: '#fff6ee'
  error: '#ba1a1a'
  on-error: '#ffffff'
  error-container: '#ffdad6'
  on-error-container: '#93000a'
  primary-fixed: '#e4dfff'
  primary-fixed-dim: '#c6bfff'
  on-primary-fixed: '#160066'
  on-primary-fixed-variant: '#4029ba'
  secondary-fixed: '#6dfad2'
  secondary-fixed-dim: '#4bddb7'
  on-secondary-fixed: '#002018'
  on-secondary-fixed-variant: '#005140'
  tertiary-fixed: '#ffdea7'
  tertiary-fixed-dim: '#f0bf63'
  on-tertiary-fixed: '#271900'
  on-tertiary-fixed-variant: '#5e4200'
  background: '#f4fafd'
  on-background: '#161d1f'
  surface-variant: '#dde4e6'
typography:
  display-hero:
    fontFamily: Inter
    fontSize: 56px
    fontWeight: '800'
    lineHeight: 64px
    letterSpacing: -0.03em
  display-hero-mobile:
    fontFamily: Inter
    fontSize: 36px
    fontWeight: '800'
    lineHeight: 44px
    letterSpacing: -0.02em
  headline-lg:
    fontFamily: Inter
    fontSize: 32px
    fontWeight: '700'
    lineHeight: 40px
    letterSpacing: -0.02em
  headline-lg-mobile:
    fontFamily: Inter
    fontSize: 26px
    fontWeight: '700'
    lineHeight: 34px
    letterSpacing: -0.015em
  headline-md:
    fontFamily: Inter
    fontSize: 24px
    fontWeight: '700'
    lineHeight: 32px
    letterSpacing: -0.015em
  headline-sm:
    fontFamily: Inter
    fontSize: 18px
    fontWeight: '600'
    lineHeight: 26px
    letterSpacing: -0.01em
  body-lg:
    fontFamily: Inter
    fontSize: 16px
    fontWeight: '400'
    lineHeight: 24px
  body-md:
    fontFamily: Inter
    fontSize: 14px
    fontWeight: '400'
    lineHeight: 20px
  label-lg:
    fontFamily: Inter
    fontSize: 14px
    fontWeight: '600'
    lineHeight: 18px
    letterSpacing: 0.01em
  label-md:
    fontFamily: Inter
    fontSize: 12px
    fontWeight: '600'
    lineHeight: 16px
    letterSpacing: 0.02em
  numeric-display:
    fontFamily: Inter
    fontSize: 48px
    fontWeight: '800'
    lineHeight: 52px
    letterSpacing: -0.03em
rounded:
  sm: 0.5rem
  DEFAULT: 1rem
  md: 1.5rem
  lg: 2rem
  xl: 3rem
  full: 9999px
spacing:
  gutter: 1rem
  gutter-md: 1.5rem
  gutter-lg: 2rem
  margin: 1rem
  margin-md: 2rem
  margin-lg: 3rem
  space-2xs: 0.25rem
  space-xs: 0.5rem
  space-sm: 0.75rem
  space-md: 1rem
  space-lg: 1.5rem
  space-xl: 2rem
  space-2xl: 3rem
---

## Brand & Style

This design system blends **playful tactile utility** with **hyper-focused minimalism**. Built for micro-moments of casual suspense—classroom picks, streaming raffles, team standups, and everyday debates—the interface balances lightning-fast functional clarity with tactile delight.

### Personality & Emotional Response
- **Decisive & Ultra-Fast:** Zero friction, zero bloat. Decisions happen in milliseconds with instant feedback.
- **Cheerfully Tactile:** Elements feel clicky, springy, and physical without skeuomorphic clutter.
- **Unobtrusive & Clean:** Utility-first hierarchy ensures randomizer controls remain front and center, while secondary utilities and clean sponsor modules never compromise legibility.

### Visual Principles
- **No Stock Imagery:** All visual interest comes from punchy typographic scales, geometric shapes, vibrant token accents, and physics-driven particle celebrations (confetti bursts).
- **Physical Bounciness:** Interactions use snappy mechanical transitions and micro-transformations (scale, subtle drop-shadow offsets) that invite clicking.

## Colors

The palette relies on high-energy, candy-saturated primaries grounded by deep charcoal neutrals and soft canvas backdrops.

### Light Mode Foundations
- **Primary (`#6C5CE7`):** Electric Indigo for key actions, spin triggers, and highlighted outcomes.
- **Secondary / Accent (`#00B894`):** Mint Green for success confirmations, additions, and winning states.
- **Highlight (`#FDCB6E`):** Warm Sunny Yellow for celebratory triggers, badges, and warning states.
- **Neutral Dark (`#2D3436`):** High-contrast typography and icon glyphs.
- **Canvas Base (`#F8F9FA`):** Crisp off-white workspace.
- **Surface Elevation (`#FFFFFF`):** High-clarity elevated containers and inputs.

### Dark Mode Tokens
- **Canvas Base (`#18191A`):** Deep carbon backdrop.
- **Surface Elevation (`#242526`):** Muted charcoal cards and utility surfaces.
- **Surface Accent / Border (`#3A3B3C`):** Subdued boundaries for cards and interactive inputs.
- **Text Primary (`#DFE6E9`):** Soft luminous gray preventing eye fatigue under dark environments.
- **Text Secondary (`#B0B3B8`):** Muted metadata, hotkey badges, and subtle helper strings.

### Ad & Sponsor Slot Tokens
Ad units use deliberate, neutral container framing (`#E2E8F0` in light, `#2D3436` in dark) with explicit mini-labels (`#94A3B8`) to isolate external media seamlessly from core utility tools.

## Typography

This design system uses **Inter** across all typographic touchpoints. The type scale leverages tight negative tracking on display sizes to deliver punchy, confident titles, while retaining tabular numeral features (`tnum`) for timers, counters, and winner reveals.

### Rules & Formatting
- **Display Weights (700/800):** Reserved for outcome announcements, hero calls-to-action, and big state transitions.
- **Numbers:** Always enable tabular numerals (`font-variant-numeric: tabular-nums`) for wheel odds, timers, and list positions to prevent layout jitter during fast randomizing.
- **Micro Labels:** Render badge chips, keyboard shortcuts (`Space to spin`), and sponsor labels in `label-md` with semi-bold weights for rapid scanning.

## Layout & Spacing

The layout is built on a responsive 12-column fluid grid designed around a centralized utility canvas.

### Form Factors & Breakpoints
- **Mobile (< 640px):** Single column stack. Margin `1rem`, gutter `1rem`. Controls drop into sticky bottom-docked surfaces for one-handed thumb interaction.
- **Tablet (641px - 1024px):** 8-column layout. Margin `2rem`, gutter `1.5rem`. Side-by-side workspace: items list on the left (3 cols), wheel/picker on the right (5 cols).
- **Desktop (> 1025px):** 12-column layout maxed at `1280px` centered. Margin `3rem`, gutter `2rem`. Picker engine occupies central 7 columns; side drawer and settings occupy 5 columns.

### Ad Placement Constraints
- **Leaderboard (728x90):** Centered above or below the main tool canvas with `space-xl` margin; never breaks the operational flow.
- **Rectangle (300x250):** Docked neatly inside sidebar utilities below list configurations.
- **Mobile Anchor (320x50):** Sticky or static above the bottom interactive thumb region with crisp border distinction.

## Elevation & Depth

Visual hierarchy uses a **tactile flat-depth** technique: crisp 1px to 2px structural borders paired with short, high-saturation ambient drop shadows. Surfaces feel spring-loaded and tangible.

### Elevation Levels
- **Level 0 (Flat Ground):** Base canvas background. No shadow.
- **Level 1 (Resting Cards & Lists):** 1px solid border (`#E2E8F0` light, `#3A3B3C` dark) with ambient shadow: `0 2px 4px rgba(45, 52, 54, 0.04)`.
- **Level 2 (Interactive Elements & Floating Panels):** 1.5px solid border, subtle colored drop offset: `0 4px 12px rgba(108, 92, 231, 0.08)`.
- **Level 3 (Modals & Celebration Overlays):** Deep layered elevation: `0 20px 32px -4px rgba(45, 52, 54, 0.16)`.
- **Tactile Pressed State (Active):** Buttons and action tiles drop by `2px` via transform, collapsing the bottom shadow offset to give an instant physical "click" feeling.

## Shapes

The design system embraces an ultra-friendly, bouncy profile:
- **Base Components (Inputs, Buttons, Chips):** Pill-shaped curves (`rounded-full` or `1rem`) for playful accessibility.
- **Card Containers & Wheels:** Sculpted corners (`rounded-2xl` at 1.5rem to `rounded-3xl` at 2rem).
- **Sponsor & Ad Enclosures:** Restrained to `rounded-xl` (1rem) with a clean 1px border to clearly delineate external partner zones from the primary interactive canvas.

## Components

### Buttons
- **Primary ("Spin" / Action):** Electric Purple (`#6C5CE7`), white text, `label-lg`, pill-shaped, with a subtle bottom bevel or `0 4px 0 #5644d6` tactile offset. Hover scales `1.02` with spring ease; active presses down `translate-y-[2px]`.
- **Secondary ("Shuffle" / "Reset"):** Transparent surface, 1.5px border (`#DFE6E9` in light, `#3A3B3C` in dark), primary text. Hover tints surface with 8% primary tone.
- **Celebration Trigger:** Accent Mint (`#00B894`) with bold white type and instant particle burst animation.

### Chips & Choice Badges
- Pill-shaped (`rounded-full`), padded `space-xs` vertically and `space-sm` horizontally.
- Include interactive trailing close icon for instant item deletion from choice pools.
- Alternating subtle pastel fills derived from secondary and highlight tints with dark text.

### Input Fields
- Generous internal padding (`space-md`), pill or `rounded-xl` contour, background matching canvas elevation.
- Focus ring: 2px solid `#6C5CE7` with zero offset blur.
- Quick multi-line entry area supports bulk pasting with instant chip parsing.

### Selection Lists
- Clean rows with drag handles, item count badge, weight adjustment toggles, and instant delete micro-actions.
- Alternating hover highlight (`#F8F9FA` to `#EDF2F7` light, `#242526` to `#2C2D2F` dark).

### Ad & Sponsor Bounding Boxes
- Fixed dimension strict viewports (`728x90`, `300x250`, `320x50`).
- Background: Flat `#F1F3F5` (light) / `#1F2021` (dark).
- Framing: 1px dashed or solid border (`#DFE6E9` / `#3A3B3C`) with an uppercase `SPONSOR` tag (`fontSize: 10px`, letter-spacing: `0.05em`) pinned at top-left.