# Design Brief: Flight Departure Board

## Tone & Purpose
Utilitarian, premium operations interface for real-time flight monitoring. Dark theme supports efficient information scanning in high-stakes airport environments.

## Color Palette (OKLCH)
| Semantic | OKLCH Value | Hex Equiv | Purpose |
|----------|-------------|----------|---------|
| Background | 0.13 0 0 | #0b0f1a | Deep dark base |
| Card | 0.15 0 0 | #111827 | Table surface |
| Header | 0.22 0 0 | #1f2937 | Row headers, elevation |
| Foreground | 0.96 0 0 | #ffffff | Text, high contrast |
| Status: Boarding | 0.66 0.15 127 | #22c55e | Success green |
| Status: Delayed | 0.63 0.24 22 | #ef4444 | Alert red |
| Status: On Time | 0.55 0.24 255 | #3b82f6 | Info blue |
| Border | 0.22 0 0 | #2d3748 | Subtle dividers |

## Typography
- **Display**: General Sans (geometric, modern, optimized for distance reading)
- **Body**: DM Sans (clean, professional, high legibility)
- **Mono**: Geist Mono (time/numbers, precise appearance)
- **Type Scale**: h1=2.5rem, h2=1.875rem, body=1rem, small=0.875rem

## Shape Language
- Border radius: 8px (inputs, cards), 12px (table), 0px (data cells)
- No gradients, no shadows beyond subtle elevation
- Flat surfaces with semantic color separation

## Structural Zones
| Zone | Background | Border | Purpose |
|------|-----------|--------|---------|
| Header/Search | `card` | `border` | Input area, elevated |
| Table Container | `card` | `border-b` | Data display |
| Row Stripe | `card` / `card/10%` | `border-b` | Rhythm, scannability |
| Status Badge | Inherit | None | Color coding |

## Component Patterns
- **Search Input**: Full-width, rounded-lg, dark input background, subtle focus ring
- **Table Header**: Bold weight, header background, uppercase labels
- **Status Labels**: Color-coded text, no background pill needed
- **Row Hover**: Slight foreground opacity change, no full-row highlight

## Motion & Interaction
- Smooth transitions on all interactive elements (0.3s cubic-bezier)
- Search input focus: ring-ring glow (blue primary)
- Table rows: no animation, instant state

## Accessibility
- WCAG AA+ contrast on all text (dark bg + light text ensures 9+:1 ratio)
- Status colors supported by position + text label, not color alone
- Form labels for search input
- Semantic HTML for table structure

## Signature Detail
Status color system as primary scanning mechanism — users identify flight status in <500ms via color recognition before reading details.

## Production Constraints
- No decorative gradients or animations
- Minimal elevation through background layers only
- Mobile-first responsive (expand table on md+ screens, stack on sm)
- Token-only styling; no inline colors
