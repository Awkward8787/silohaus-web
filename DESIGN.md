# Silohaus Web Design System (DESIGN.md)

Grounded in the Sanity nocturnal command-center design system (`/workspace/design-library/02-developer-tools-and-infrastructure/sanity/DESIGN.md`), adapted for Silohaus — a local-first, isolated multi-profile browser for Mac and Windows.

## 1. Visual Theme & Atmosphere
- **Nocturnal Command Center (Dark Default):** Near-black canvas (`#0b0b0b`) with pure achromatic neutral steps (`#141414` -> `#1c1c1c` -> `#212121` -> `#262626` -> `#3a3a3a`). No warm/cool muddying and zero generic purple/cyan AI gradients.
- **Light Mode Parity:** Crisp architectural light theme (`#fafafa` canvas, `#ffffff` surfaces, `#0b0b0b` ink) toggled via `html[data-theme="light"]`.
- **Restrained Accent Discipline:** Warm coral-red (`#f36458` dark / `#d93f32` light) reserved for primary conversion CTAs, shifting to Electric Blue (`#0052ef`) on hover as a clear activation signal. Signal green, amber, and red are reserved strictly for real proxy/launch-gate states (`Proxy Live`, `Checking`, `Halted`).

## 2. Typography
- **Display & UI:** `IBM Plex Sans` (`@fontsource/ibm-plex-sans`). Tight negative tracking (`-0.035em` display, `-0.02em` section headings), tight heading line-height (`1.05`–`1.18`), relaxed body (`1.55`–`1.6`). Never use font weights below `400` on body/small text.
- **Technical / Code / Data:** `JetBrains Mono` (`@fontsource/jetbrains-mono`) with `font-variant-numeric: tabular-nums slashed-zero` (`"zero" 1`).

## 3. Shape, Elevation & Texture
- **Radii:** Full pill (`9999px`) for primary CTAs only; `6px` for secondary buttons, inputs, and segmented controls; `8px` for cards, tables, and the desktop workspace preview.
- **Elevation:** Flat 1px hairline borders (`--sh-line`) for structure. Reserve subtle tinted shadows for elevated interactive surfaces (desktop preview frame, active dropdown menus).
- **Glass Dose Cap:** `backdrop-filter` used only on the sticky top navigation bar, with an opaque fallback under `prefers-reduced-transparency: reduce`.
- **Texture:** Subtle speckled graphite SVG noise (`aria-hidden="true"`, `pointer-events: none`, low opacity) behind the hero only.

## 4. Motion & Micro-Interactions
- **Tokens:** `--ease-out: cubic-bezier(0.23, 1, 0.32, 1)`, `--ease-in-out: cubic-bezier(0.65, 0, 0.35, 1)`.
- **Patterns:** Press feedback (`scale(0.97)`), Arrow Relay on primary CTA, Selection Hop on segmented controls/tabs, Pen Underline on nav links, Plus-to-Cross on FAQ accordions.
- **Accessibility:** GPU-composited properties only (`transform`, `opacity`), fine-pointer hover gating, visible `:focus-visible` rings, and full `prefers-reduced-motion: reduce` support.

## 5. Gradient Color Schemes
Anthony asked for a premium gradient scheme. Three switchable token sets live in `src/styles.css`, keyed by `html[data-scheme]`:

| Scheme | `data-scheme` | Base | Gradient stops |
| --- | --- | --- | --- |
| Midnight Aurora (default) | `aurora` | `#060814` | teal `#3fe0c5` → indigo `#6c7bff` → violet `#a779ff` |
| Ember Gold | `ember` | `#0b0908` | copper `#c87a45` → amber `#e8b46e` → rose gold `#e9b3a4` |
| Glacier | `glacier` | `#080a0d` | ice `#7cc4ea` → cyan `#bfe6f5` → silver `#e3e9ef` |

Switch by changing `data-scheme` on `<html>` in `index.html`, or preview with `?scheme=ember` / `?scheme=glacier`. Each scheme has a light-theme variant under `html[data-theme="light"]`.

Applied as: hero aurora mesh (layered eased radial gradients + existing grain), gradient headline text, gradient primary CTA, scheme-tinted Border Beam on the preview frame and logo, gradient-stroke featured pricing card, gradient section rules, and the logo centre silo gradient. Status colours (Proxy Live, Checking, Halted) stay semantic and are not scheme-tinted.
