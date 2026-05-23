---
name: ORIVA Brand Identity
colors:
  surface: '#fff8f7'
  surface-dim: '#f7d1cf'
  surface-bright: '#fff8f7'
  surface-container-lowest: '#ffffff'
  surface-container-low: '#fff0ef'
  surface-container: '#ffe9e7'
  surface-container-high: '#ffe1e0'
  surface-container-highest: '#ffdad8'
  on-surface: '#2a1615'
  on-surface-variant: '#3f4946'
  inverse-surface: '#412a2a'
  inverse-on-surface: '#ffedeb'
  outline: '#707976'
  outline-variant: '#bfc9c5'
  surface-tint: '#2a685e'
  primary: '#00453c'
  on-primary: '#ffffff'
  primary-container: '#1d5d53'
  on-primary-container: '#96d4c7'
  inverse-primary: '#95d2c5'
  secondary: '#46645a'
  on-secondary: '#ffffff'
  secondary-container: '#c8eadc'
  on-secondary-container: '#4c6b60'
  tertiary: '#413c2f'
  on-tertiary: '#ffffff'
  tertiary-container: '#585345'
  on-tertiary-container: '#cfc7b6'
  error: '#ba1a1a'
  on-error: '#ffffff'
  error-container: '#ffdad6'
  on-error-container: '#93000a'
  primary-fixed: '#b0efe1'
  primary-fixed-dim: '#95d2c5'
  on-primary-fixed: '#00201b'
  on-primary-fixed-variant: '#095046'
  secondary-fixed: '#c8eadc'
  secondary-fixed-dim: '#adcec1'
  on-secondary-fixed: '#012018'
  on-secondary-fixed-variant: '#2f4c43'
  tertiary-fixed: '#eae2d0'
  tertiary-fixed-dim: '#cec6b5'
  on-tertiary-fixed: '#1f1b10'
  on-tertiary-fixed-variant: '#4b4639'
  background: '#fff8f7'
  on-background: '#2a1615'
  surface-variant: '#ffdad8'
typography:
  headline-xl:
    fontFamily: Literata
    fontSize: 64px
    fontWeight: '600'
    lineHeight: 72px
    letterSpacing: -0.02em
  headline-lg:
    fontFamily: Literata
    fontSize: 40px
    fontWeight: '600'
    lineHeight: 48px
  headline-lg-mobile:
    fontFamily: Literata
    fontSize: 32px
    fontWeight: '600'
    lineHeight: 40px
  headline-md:
    fontFamily: Literata
    fontSize: 24px
    fontWeight: '500'
    lineHeight: 32px
  body-lg:
    fontFamily: Plus Jakarta Sans
    fontSize: 18px
    fontWeight: '400'
    lineHeight: 28px
  body-md:
    fontFamily: Plus Jakarta Sans
    fontSize: 16px
    fontWeight: '400'
    lineHeight: 24px
  label-md:
    fontFamily: Plus Jakarta Sans
    fontSize: 14px
    fontWeight: '600'
    lineHeight: 20px
    letterSpacing: 0.05em
rounded:
  sm: 0.5rem
  DEFAULT: 1rem
  md: 1.5rem
  lg: 2rem
  xl: 3rem
  full: 9999px
spacing:
  margin-mobile: 20px
  margin-desktop: 80px
  gutter: 24px
  section-gap: 120px
  element-gap: 16px
---

## Brand & Style
The design system for this premium organic baby skincare brand is rooted in **Modern Tactile Minimalism**. It centers on the concept of "The Softest Touch," evoking feelings of safety, purity, and maternal warmth. The UI avoids sharp edges and clinical rigidness, instead opting for fluid, organic forms that mirror the curves of a baby and the natural world.

The target audience is discerning parents looking for clean, eco-conscious, and high-end skincare solutions. The visual language uses generous whitespace to communicate a "breathable" and calm shopping experience, ensuring that the premium nature of the products is felt through every interaction.

## Colors
The palette is derived from nature's soothing tones:
- **Primary (Deep Forest):** Used for primary CTAs and critical information. It provides a grounded, authoritative contrast to the softer tones.
- **Secondary (Sage Mist):** A soft, breathable green used for background washes, secondary buttons, and decorative elements.
- **Tertiary (Cream/Off-White):** The foundational canvas color. It is warmer and more inviting than pure white, reinforcing the "organic" brand promise.
- **Neutral (Earth Brown):** Used for typography to maintain a softer, more natural look than pure black.
- **Accents:** Soft peach or blush tones may be used sparingly for icons or secondary highlights.

## Typography
The typography strategy creates a high-contrast editorial feel. **Literata** provides a literary, authoritative, and warm serif for headlines, echoing the premium nature of luxury publishing. **Plus Jakarta Sans** serves as the body face, offering a modern, geometric, and friendly sans-serif that ensures high legibility on mobile devices.

Maintain generous line heights to ensure the "airy" feel of the design. Headlines should use slightly tighter letter spacing for a more sophisticated, custom-designed look.

## Layout & Spacing
The layout follows a **Fixed-Width Centered Grid** for desktop (12 columns) and a **Fluid Grid** for mobile (4 columns). The rhythm is intentional and sparse; vertical spacing between sections is intentionally large to prevent visual clutter and emphasize the beauty of the product photography.

- **Desktop:** 1200px max-width container.
- **Margins:** Wide side margins create a "stage" effect for the content.
- **Organic Blobs:** Use absolute-positioned SVG "blobs" in the background that break the grid to create a sense of movement and natural irregularity.

## Elevation & Depth
Depth is conveyed through **Soft Layering** rather than traditional elevation.
- **Ambient Shadows:** Use extremely diffused shadows (Blur: 40px, Opacity: 5%) with a slight tint of the Primary color to make elements feel like they are resting softly on the surface.
- **Glassmorphism:** Secondary cards and navigation bars use a subtle backdrop blur (10px) and 80% opacity to maintain connection with the organic background elements.
- **Tonal Stacking:** Light cream surfaces sit atop sage green background "blobs" to create hierarchy without harsh borders.

## Shapes
The shape language is defined by the **Pill** and the **Blob**. 
- Buttons and input fields use full pill-shaped rounding.
- Product cards and containers use a minimum of 2rem (32px) corner radius.
- Decorative background elements should be asymmetrical, hand-drawn organic shapes to avoid a "manufactured" feel.

## Components
- **Buttons:** Primary buttons are pill-shaped, filled with Deep Forest green, and use white text. Secondary buttons are outlined with Sage Mist or appear as text links with a small organic arrow icon.
- **Cards:** Cards should have a soft background (Sage Mist or a lighter tint of Tertiary). They must have generous internal padding (min 32px) and use the `rounded-xl` token.
- **Inputs:** Minimalist pill-shaped fields with a very light Sage Mist border. On focus, the border thickens slightly and the background tint intensifies.
- **Chips/Labels:** Small, pill-shaped tags used for "Organic," "Vegan," or "Dermatologist Tested" status, using the Secondary color with Primary color text.
- **Iconography:** Thin-line, humanist icons with slightly rounded terminals to match the typography.
- **Navigation:** A floating, pill-shaped header that shrinks or blurs on scroll to maintain focus on the content.