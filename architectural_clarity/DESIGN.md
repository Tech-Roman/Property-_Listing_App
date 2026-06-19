---
name: Architectural Clarity
colors:
  surface: '#f8f9ff'
  surface-dim: '#cbdbf5'
  surface-bright: '#f8f9ff'
  surface-container-lowest: '#ffffff'
  surface-container-low: '#eff4ff'
  surface-container: '#e5eeff'
  surface-container-high: '#dce9ff'
  surface-container-highest: '#d3e4fe'
  on-surface: '#0b1c30'
  on-surface-variant: '#45464d'
  inverse-surface: '#213145'
  inverse-on-surface: '#eaf1ff'
  outline: '#76777d'
  outline-variant: '#c6c6cd'
  surface-tint: '#565e74'
  primary: '#000000'
  on-primary: '#ffffff'
  primary-container: '#131b2e'
  on-primary-container: '#7c839b'
  inverse-primary: '#bec6e0'
  secondary: '#006a61'
  on-secondary: '#ffffff'
  secondary-container: '#86f2e4'
  on-secondary-container: '#006f66'
  tertiary: '#000000'
  on-tertiary: '#ffffff'
  tertiary-container: '#191c1e'
  on-tertiary-container: '#818486'
  error: '#ba1a1a'
  on-error: '#ffffff'
  error-container: '#ffdad6'
  on-error-container: '#93000a'
  primary-fixed: '#dae2fd'
  primary-fixed-dim: '#bec6e0'
  on-primary-fixed: '#131b2e'
  on-primary-fixed-variant: '#3f465c'
  secondary-fixed: '#89f5e7'
  secondary-fixed-dim: '#6bd8cb'
  on-secondary-fixed: '#00201d'
  on-secondary-fixed-variant: '#005049'
  tertiary-fixed: '#e0e3e5'
  tertiary-fixed-dim: '#c4c7c9'
  on-tertiary-fixed: '#191c1e'
  on-tertiary-fixed-variant: '#444749'
  background: '#f8f9ff'
  on-background: '#0b1c30'
  surface-variant: '#d3e4fe'
typography:
  display-lg:
    fontFamily: Montserrat
    fontSize: 48px
    fontWeight: '700'
    lineHeight: '1.1'
    letterSpacing: -0.02em
  display-lg-mobile:
    fontFamily: Montserrat
    fontSize: 32px
    fontWeight: '700'
    lineHeight: '1.2'
  headline-lg:
    fontFamily: Montserrat
    fontSize: 32px
    fontWeight: '600'
    lineHeight: '1.25'
  headline-md:
    fontFamily: Montserrat
    fontSize: 24px
    fontWeight: '600'
    lineHeight: '1.3'
  headline-sm:
    fontFamily: Montserrat
    fontSize: 20px
    fontWeight: '600'
    lineHeight: '1.4'
  body-lg:
    fontFamily: Inter
    fontSize: 18px
    fontWeight: '400'
    lineHeight: '1.6'
  body-md:
    fontFamily: Inter
    fontSize: 16px
    fontWeight: '400'
    lineHeight: '1.5'
  body-sm:
    fontFamily: Inter
    fontSize: 14px
    fontWeight: '400'
    lineHeight: '1.5'
  label-lg:
    fontFamily: Inter
    fontSize: 14px
    fontWeight: '600'
    lineHeight: '1'
    letterSpacing: 0.05em
  label-md:
    fontFamily: Inter
    fontSize: 12px
    fontWeight: '500'
    lineHeight: '1'
  price-display:
    fontFamily: Montserrat
    fontSize: 24px
    fontWeight: '700'
    lineHeight: '1'
    letterSpacing: -0.01em
rounded:
  sm: 0.25rem
  DEFAULT: 0.5rem
  md: 0.75rem
  lg: 1rem
  xl: 1.5rem
  full: 9999px
spacing:
  base: 8px
  xs: 4px
  sm: 8px
  md: 16px
  lg: 24px
  xl: 32px
  xxl: 48px
  gutter: 24px
  margin-desktop: 64px
  margin-mobile: 20px
  max-width: 1280px
---

## Brand & Style
The brand personality is rooted in **trust, precision, and aspiration**. As a high-end property marketplace, the UI must balance the clinical efficiency of a data-driven platform with the emotional allure of finding a home. 

The design style follows a **Corporate Modern** aesthetic with **Minimalist** influences. It prioritizes clarity through generous whitespace and a rigorous layout grid. The visual language is intentionally restrained to allow high-quality property photography to serve as the focal point, while UI elements provide a sophisticated framework that suggests reliability and premium service.

## Colors
This design system utilizes a palette engineered for professional authority and user conversion.

- **Primary (Deep Navy):** Used for core branding, primary navigation, and high-level headings. It establishes a foundation of security and institutional trust.
- **Secondary (Teal):** The action color. Used for primary CTAs, price highlights, and growth indicators. This shade provides a vibrant contrast to the navy without sacrificing professionalism.
- **Neutral / Surface:** A sophisticated range of cool grays. The background uses a slightly off-white tint to reduce eye strain and provide a "gallery" feel for listing images.
- **Semantic Colors:** Error and Success states use refined, high-chroma variants to ensure immediate recognition during transactional flows like application submissions or form validation.

## Typography
The typography system uses a dual-font strategy to differentiate between **Information (Inter)** and **Destination (Montserrat)**.

**Montserrat** is reserved for headlines and price displays. Its geometric construction mirrors architectural forms, lending a sense of structure and high-end positioning. Use it sparingly to maintain its impact.

**Inter** is the workhorse for all body copy, inputs, and system labels. Its high x-height and neutral character ensure maximum legibility when browsing complex property details and financial data. 

All price-related information should use the `price-display` role to ensure financial figures are the most prominent data point in any listing card or detail page.

## Layout & Spacing
The design system employs a **Fixed Grid** model for desktop, centered within the viewport, transitioning to a **Fluid Grid** for mobile devices.

- **Desktop:** A 12-column grid with 24px gutters. Content is contained within a 1280px max-width to maintain readability on ultra-wide monitors.
- **Mobile:** A 4-column fluid grid with 16px gutters and 20px side margins.
- **Rhythm:** All spacing is derived from an 8px base unit. Component internal padding should prioritize `md` (16px) for standard elements and `lg` (24px) for featured containers like cards or search bars.

Whitespace should be used aggressively to separate property clusters and ensure the user's eye is not overwhelmed by the density of real estate data.

## Elevation & Depth
This design system uses **Ambient Shadows** and **Tonal Layers** to create a clear visual hierarchy without the visual clutter of heavy borders.

1.  **Level 0 (Base):** The `tertiary_color_hex` (#F8FAFC) surface.
2.  **Level 1 (Cards/Inputs):** White (#FFFFFF) surfaces with a subtle 1px border (#E2E8F0) and a soft, low-opacity shadow (0px 4px 12px rgba(15, 23, 42, 0.05)).
3.  **Level 2 (Hover/Active States):** Elevated cards increase shadow spread and decrease opacity (0px 12px 24px rgba(15, 23, 42, 0.1)) to simulate a "lift" toward the user.
4.  **Level 3 (Modals/Overlays):** Deep, diffused shadows with a slight navy tint to ground the element over the background.

Use backdrop blurs (12px-16px) behind fixed headers or modal overlays to maintain context while focusing user attention.

## Shapes
The shape language is defined by **Soft Rounding**. A setting of `2` (0.5rem / 8px) provides a professional yet approachable feel that aligns with modern high-end architectural software.

- **Standard Elements (Buttons, Inputs):** 8px corner radius.
- **Large Elements (Cards, Search Containers):** 12px to 16px (`rounded-lg` or `rounded-xl`) to soften the large rectangular blocks of content.
- **Small Elements (Chips, Tags):** 4px to 6px to maintain sharpness at small scales.

Interactive components should feel solid and intentional; avoid full-pill rounding except for specific notification badges or avatars to keep the professional "architectural" tone.

## Components

### Property Cards
The cornerstone of the marketplace. Cards should have a fixed aspect ratio for images (usually 4:3 or 16:9). The "Heart/Favorite" icon sits in the top-right over the image using a semi-transparent glassmorphism background. Price and Location are the primary text elements, using `price-display` and `body-md` respectively.

### Search & Filter Inputs
The search bar should be a "Floating Surface" (Level 2 elevation). Use the Primary Navy for icons and Teal for the "Search" action button. Inputs should have a clear 1px border that thickens and changes to Teal on focus.

### Action Buttons
- **Primary:** Solid Teal background with White text. Bold and high-contrast.
- **Secondary:** Transparent background with Navy border and text. 
- **Tertiary:** Ghost style; no border or background, Navy text, turns Teal on hover.

### User Avatars
Always circular. When no image is present, use a Navy background with Montserrat initials in White.

### Status Chips
Use Success Green (with 10% opacity background) for "Available" and a Neutral gray for "Sold" or "Off Market." These should use `label-md` for maximum clarity at small sizes.