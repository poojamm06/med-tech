---
name: Serene Pulse
colors:
  surface: '#f9f9ff'
  surface-dim: '#cfdaf1'
  surface-bright: '#f9f9ff'
  surface-container-lowest: '#ffffff'
  surface-container-low: '#f0f3ff'
  surface-container: '#e7eeff'
  surface-container-high: '#dee8ff'
  surface-container-highest: '#d8e3fa'
  on-surface: '#111c2c'
  on-surface-variant: '#434651'
  inverse-surface: '#263142'
  inverse-on-surface: '#ebf1ff'
  outline: '#747782'
  outline-variant: '#c4c6d3'
  surface-tint: '#395ca6'
  primary: '#001f51'
  on-primary: '#ffffff'
  primary-container: '#00337c'
  on-primary-container: '#7d9fee'
  inverse-primary: '#b0c6ff'
  secondary: '#006b5f'
  on-secondary: '#ffffff'
  secondary-container: '#76f4e0'
  on-secondary-container: '#006f63'
  tertiary: '#1e2326'
  on-tertiary: '#ffffff'
  tertiary-container: '#33383b'
  on-tertiary-container: '#9ca1a5'
  error: '#ba1a1a'
  on-error: '#ffffff'
  error-container: '#ffdad6'
  on-error-container: '#93000a'
  primary-fixed: '#d9e2ff'
  primary-fixed-dim: '#b0c6ff'
  on-primary-fixed: '#001945'
  on-primary-fixed-variant: '#1c448c'
  secondary-fixed: '#79f7e3'
  secondary-fixed-dim: '#59dbc7'
  on-secondary-fixed: '#00201c'
  on-secondary-fixed-variant: '#005047'
  tertiary-fixed: '#dfe3e7'
  tertiary-fixed-dim: '#c3c7cb'
  on-tertiary-fixed: '#171c1f'
  on-tertiary-fixed-variant: '#43474b'
  background: '#f9f9ff'
  on-background: '#111c2c'
  surface-variant: '#d8e3fa'
typography:
  headline-lg:
    fontFamily: Manrope
    fontSize: 30px
    fontWeight: '700'
    lineHeight: 38px
    letterSpacing: -0.02em
  headline-lg-mobile:
    fontFamily: Manrope
    fontSize: 24px
    fontWeight: '700'
    lineHeight: 32px
  headline-md:
    fontFamily: Manrope
    fontSize: 20px
    fontWeight: '600'
    lineHeight: 28px
  body-lg:
    fontFamily: Hanken Grotesk
    fontSize: 18px
    fontWeight: '400'
    lineHeight: 26px
  body-md:
    fontFamily: Hanken Grotesk
    fontSize: 16px
    fontWeight: '400'
    lineHeight: 24px
  label-sm:
    fontFamily: Hanken Grotesk
    fontSize: 13px
    fontWeight: '600'
    lineHeight: 18px
    letterSpacing: 0.05em
rounded:
  sm: 0.25rem
  DEFAULT: 0.5rem
  md: 0.75rem
  lg: 1rem
  xl: 1.5rem
  full: 9999px
spacing:
  base: 8px
  container-padding-mobile: 16px
  container-padding-desktop: 32px
  gutter: 20px
  section-gap: 40px
---

## Brand & Style

The design system for this pregnancy tracking platform is built on the pillars of **trust, empathy, and clarity**. Given the sensitive nature of prenatal care, the UI prioritizes a "calm-tech" approach—reducing cognitive load through significant whitespace and a refined, medical-grade aesthetic that feels premium rather than clinical.

The chosen style is **Modern Corporate with Tactile nuances**. It utilizes a systematic approach to hierarchy found in professional healthcare software but softens the edges with generous corner radii and a sophisticated "Air" layering technique. This ensures the interface feels approachable and supportive for expectant parents while maintaining the authoritative precision required for medical data.

## Colors

The palette is anchored by a deep **Midnight Navy** (Primary) to evoke stability and professionalism. This is balanced by a **Vibrant Teal** (Secondary) used for health-positive indicators and primary actions, ensuring a high-contrast, accessible experience.

- **Primary (#00337C):** Used for navigation, primary buttons, and critical headings.
- **Secondary (#00A896):** Used for success states, "Healthy" status badges, and interactive accents.
- **Tertiary (#F0F4F8):** A soft "Cloud Blue" used for background sectioning and surface layering to reduce eye strain.
- **Neutrals:** A scale of cool-greys provides legibility for body text and subtle borders. 

The color mode is strictly **Light**, as it provides the cleanest canvas for medical information and promotes a feeling of "freshness" and optimism.

## Typography

This design system uses a dual-font strategy to balance character with utility. 

**Manrope** is used for headlines. Its geometric yet slightly softened terminals provide a modern, high-end feel that remains highly legible at various weights. 

**Hanken Grotesk** is the workhorse for body text and labels. It offers exceptional clarity for data-heavy screens (like medical reports and appointment lists) and a contemporary "tech-forward" personality.

For mobile layouts, headline sizes scale down to prevent excessive line-breaking, while body text remains at a minimum of 16px to ensure accessibility for users who may be viewing the screen in varied lighting conditions or while on the move.

## Layout & Spacing

The layout philosophy follows a **Fluid Grid with Fixed Constraints**. On desktop, content is contained within a 1280px max-width to maintain readability, while mobile layouts utilize a single-column fluid flow with 16px side margins.

A strict **8px base unit** governs all spacing. 
- **Cards and Containers:** Use 24px internal padding to create an airy, premium feel.
- **Vertical Rhythm:** Grouped elements (like an input label and its field) use 8px spacing; distinct sections within a page use 40px to 48px to clearly delineate content blocks.
- **Touch Targets:** All interactive elements maintain a minimum height of 48px to ensure ease of use on mobile devices.

## Elevation & Depth

To maintain a clean healthcare aesthetic, the design system avoids heavy shadows. Depth is instead communicated through **Tonal Layering** and **Soft Ambient Occlusion**.

- **Level 0 (Background):** The base canvas uses the Tertiary color (#F0F4F8) or pure White.
- **Level 1 (Cards):** White surfaces with a very subtle 1px border (#E2E8F0) and a high-blur, low-opacity (4%) neutral shadow.
- **Level 2 (Modals/Popovers):** These use a slightly more pronounced shadow (12% opacity) to pull the element forward.

Semi-transparent backdrops (Backdrop Blur) are used for sticky navigation bars to maintain a sense of context while scrolling through long medical timelines.

## Shapes

The shape language is defined by **Softened Geometry**. We avoid the clinical coldness of sharp corners and the "toy-like" feel of extreme pill shapes.

- **Standard Elements:** Buttons, input fields, and small cards use a 0.5rem (8px) radius.
- **Large Containers:** Main dashboard widgets and section containers use 1rem (16px) to 1.5rem (24px) for a more welcoming, organic appearance.
- **Status Badges:** Use a full pill-radius to distinguish them clearly from interactive buttons.

## Components

### Buttons
- **Primary:** Solid Midnight Navy with white text. High contrast for critical actions like "Book Appointment".
- **Secondary:** Outlined Teal with a 1.5px border. Used for "View All" or "Download".
- **Tertiary/Ghost:** No background, navy text. Used for less frequent actions like "Cancel".

### Input Fields
Inputs use a white background with a subtle grey border. On focus, the border transitions to Teal with a soft 3px outer glow in the same color. Labels are positioned above the field in `label-sm` for maximum clarity.

### Cards
Cards are the primary organizational unit. They must have a white background and a 16px or 24px internal padding. Dashboard cards should feature a consistent icon placement (top right or top left) to allow users to scan for data types (e.g., heart icon for health, calendar for appointments).

### Chips & Badges
Used for status indicators (e.g., "Healthy", "Upcoming"). These use a low-opacity version of the status color as a background (e.g., 10% Teal) with full-opacity text to ensure they are visible but don't compete with primary buttons.

### Timeline
The "Maternity Care Timeline" uses a vertical 2px line in Light Grey, with Primary Navy or Secondary Teal circles for markers, creating a clear "pulse" of progress throughout the pregnancy.