# Design: approved clear glass panel

Reusable visual reference from RC-P2-006A homepage hero (`cursor/rc-p2-006a-homepage-design`).

## When to use

Use `.glass-panel` for a **single continuous clear glass surface** floating over photography or atmosphere — typically a content container with navy/teal type and teal CTAs.

Do **not** use it yet outside the homepage hero until a section is intentionally adapted. This doc is the reference; the hero is the proof.

## Approved surface (CSS)

Defined in `app/globals.css` as custom properties + `.glass-panel`:

| Token | Role | Approved value |
| --- | --- | --- |
| `--glass-radius` | Corner radius | `1.5rem` (24px) |
| `--glass-fill` | Directional translucent fill | white ~10% → ~4.5% → slight navy ~4.5% |
| `--glass-backdrop` | Blur + saturate | `blur(7px) saturate(1.06)` |
| `--glass-border-*` | 1px directional white edge | stronger top/left |
| `--glass-inset-highlight` | Inner top/left edge light | inset 1px highlights |
| `--glass-shadow-outer` | Soft separation | soft navy outer shadow |
| `--glass-fill-fallback` | No `backdrop-filter` | warm ~72% mix with white |
| `--glass-accent-text` | Emphasized phrase on glass | teal-deep mixed with navy-deep |

Hero layout (padding / fit-content) lives on `.hero-glass-panel` and must not redefine the surface.

## Background-lighting principle

Clear glass only works when the **background behind the content column is naturally lighter**:

1. Prefer a **feathered left light lift** on the photo layer (radial + linear that dies mid-frame).
2. Keep the **rest of the photograph sharp and unwashed** (e.g. right-side mountain).
3. Optionally bias `object-position` so lighter landscape sits under the panel.
4. Never solve readability with per-line white patches, heavy full-panel frost, or opaque cards.

If contrast fails, the smallest continuous fix is usually a slightly stronger **background** lift under the content column — not frosting the glass.

## Contrast requirements

- Target **WCAG AA**: normal text ≥ 4.5:1, large text ≥ 3:1.
- Measure **worst-case** across each text element’s full bounding box (not glyph averages), at multiple widths (include 320–1920).
- Primary CTA should stay **opaque teal**; ghost/secondary links stay **navy ink**.
- Emphasized teal phrases may use `--glass-accent-text` (deeper than brand teal) when sitting over midtones.

## Do / don’t

**Do**

- One continuous glass sheet
- Thin reflective border + inset highlights
- Subtle blur (~7px)
- Lighten the photo behind the panel when needed
- Keep CTAs crisp and destinations truthful

**Don’t**

- Per-element readability scrims / white blobs behind lines
- Heavy warm-white frosting that reads as a card
- Wash or blur the hero photography outside the content column
- Invent metrics or imply features that are not available
