# Il Localetto Rossi — Agent Handoff

## Task
Build future software using the established website brand, not a new aesthetic. Read the accompanying design-system JSON before implementation. The Framer design page “Rossi — Design System” contains visual specimens and reusable components.

## Scope
This handoff documents the existing website. It does **not** define ERP workflows, backend architecture, dashboard layouts, tables, permissions or status semantics. Establish those requirements separately; never present them as already designed.

## Brand
Warm, affordable, family-style Italian. Unpretentious rather than fine dining. Primary surfaces: Ivory #F7F1E6 and Parchment #EBE0CC; primary text / contrast surface: Espresso #2A1F18. Existing coded accents and supporting tokens are recorded in JSON and the CSS reference; retain their existing roles, not invented ERP meanings.

## Typography
Gilda Display 400 for editorial headings; Figtree 400 for body, 600 for labels/actions. Current Heading: 68px desktop, 54px tablet, 40px phone at 1.05. Body: 17px / 1.55. Small: 14px / 1.5. Label: 13px / 1.35, uppercase, 0.1em tracking. For operational software, prioritize Figtree and compact readable hierarchy; giant editorial headings are marketing treatments, not default application headings.

## Layout and components
Content cap 1104px. Website section padding 80/48 desktop, 64/32 tablet, 48/24 phone (vertical/horizontal). Reuse 12px photo-caption gaps, 24px text gaps, 40px section-content gaps, 64px column gaps. Image corners 4px; avoid gratuitous shadows. New editable library components: Rossi Photo & Caption and Rossi Editorial Block. Existing Book Button, Hours, Contact Details and Site Layout remain the authoritative shared sources. No production page instances were replaced.

Book Button styles: primary, ghost, ivory; minimum height 46px, padding 10px 22px, corners 4px. Existing code provides hover/focus states. For ERP actions, implement appropriate button semantics and application callbacks rather than reusing restaurant-order navigation behavior.

## Accessibility
Minimum 44px touch targets. Visible focus ring. Reduced motion. Real labels and error relationships. Status cannot rely on color alone. Test any newly introduced semantic palette. Existing restaurant colors are not a validated ERP success/warning/error system.

## Assets and content
Use the authentic food, exterior and logo assets already in the project. JSON lists current homepage photos and source references. Never fabricate restaurant photography, stock imagery, dish names, pricing, inventory or allergen assurances. Shared logo treatment is in the existing website header.

## Business constraints
Direct orders go to Toast. Reservations are by phone only at 505-355-5953. Catering form is hidden pending a destination inbox; use the existing phone route. Privacy/Terms still need real copy. No live booking availability, liquor-license assertion or backend integration is implied by this design system.

## Implementation checklist
- Read tokens, component controls and live sources.
- Keep brand tokens separate from future semantic app tokens.
- Agree ERP modules and workflows before inventing interface patterns.
- Define loading, empty, error, disabled and permission states for each new operational control.
- Keep data, permissions and validation separate from visual components.
- Verify desktop, tablet, phone, keyboard, contrast and reduced motion.
- Do not modify the restaurant website as a side effect of ERP work.

## Files
rossi-design-system.json: structured tokens, typography, component inventory/controls, source references and boundaries.
rossi-website-css-reference.txt: snapshot of current coded website styling, reference only—not a standalone app stylesheet.

## Library specimen sizing
Photo specimen: 363 × 405px with 16px padding, image height 340px; use the Photo control’s alternative-text field. Editorial specimen: 640 × 400px with 16px padding. These are specimen bounds, not mandatory ERP control dimensions.
