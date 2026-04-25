# Design Brief: Pak Tournaments

## Intent & Tone
Brutalist gaming esports platform. Aggressive, high-contrast, electrifying. Pure black background with neon cyan accents commanding immediate attention and energy.

## Visual Direction
Maximalist dark mode. Neon cyan (#00FFFF) glows on black create competitive intensity. Every interactive element responds with electric feedback. Typography is sharp and technical. No grey compromises—pure blacks elevate surfaces; cyan pops for action.

## Palette

| Token | Value | Use |
|-------|-------|-----|
| Background | L:0 C:0 H:0 (pure black) | Canvas, page background |
| Foreground | L:1.0 C:0 H:0 (bright white) | Text hierarchy, primary content |
| Card | L:0.08 C:0 H:0 (charcoal) | Elevated surfaces, match cards |
| Primary | L:0.7 C:0.23 H:195 (neon cyan) | CTAs, glowing accents, interactive states |
| Secondary | L:0.15 C:0 H:0 (near-black) | Secondary UI, toggles |
| Accent | L:0.7 C:0.23 H:195 (neon cyan) | Highlights, alerts, badges |
| Muted | L:0.2 C:0 H:0 (dark grey) | Disabled, placeholder, subtle backgrounds |
| Destructive | L:0.55 C:0.22 H:25 (red) | Warnings, close, cancel actions |
| Border | L:0.15 C:0 H:0 | Dividers, card edges |

## Typography

| Tier | Font | Weight | Size | Use |
|------|------|--------|------|-----|
| Display | Space Grotesk | 700 | 28–48px | Headlines, match titles, CTAs |
| Body | Plus Jakarta Sans | 400 | 14–16px | Content, descriptions, match info |
| Label | Plus Jakarta Sans | 600 | 12–14px | Button text, badges, tags |
| Mono | JetBrains Mono | 400 | 12–14px | Timers, room IDs, scores, wallet balance |

## Structural Zones

| Zone | Background | Border | Elevation | Use |
|------|------------|--------|-----------|-----|
| Header | Black | Bottom: 1px cyan glow | Flat | Navigation, app title |
| Content | Black | None | Flat | Main gameplay areas, match list |
| Match Card | Charcoal (L:0.08) | 2px cyan with inset glow | Elevated | Tournament listings, results |
| CTA Button | Neon cyan | None | Shadow: neon-md glow | Entries, confirmations, "Join Match" |
| Modal | Charcoal overlay | Cyan border glow | Elevated | Payment, room details, alerts |
| Footer | Black | Top: 1px cyan glow | Flat | Wallet, profile, settings links |

## Spacing & Rhythm
Mobile-first: 16px base grid. Tight internal padding on cards (12px), generous external margins (16–24px). Buttons 48px height minimum (touch target). Match cards full-width on mobile, 2-column on tablet, 3-column on desktop.

## Components & Patterns

**Buttons**: Neon cyan background, black text, 2px border, neon-md shadow on hover, slide-up animation on click. Destructive variants use red background with cyan border glow.

**Match Cards**: Charcoal background, cyan border glow (border-glow utility), subtle inset shadow. Title in Space Grotesk 18px white. Meta (entry fee, prize) in JetBrains Mono 12px cyan. Hover: glow-lg shadow intensifies, slight scale up (1.02).

**Countdown Timer**: Display in JetBrains Mono 24–32px neon cyan, text-glow effect, pulse-glow animation. Format: MM:SS or HH:MM:SS.

**Badges** (BR/CS): Neon cyan background, black text, full pill-rounded (border-radius: 9999px), Space Grotesk 600 12px.

**Input Fields**: Black background, cyan border (1px), focus: cyan glow and neon-md shadow. Placeholder text muted.

**Modals**: Charcoal card with cyan border-glow, centered on viewport, fade-in + slide-up animation on entry, 300ms ease-out. Close button is "×" in cyan, hover: glow-lg.

## Motion

- **Entrance**: fade-in 0.4s, slide-up on modals/notifications
- **Interaction**: transition-smooth (0.3s cubic-bezier) on all interactive states
- **Feedback**: pulse-glow on active timers, neon shadow intensify on button hover
- **Exit**: fade-out 0.3s on modal dismiss

## Constraints
- No rounded corners on primary buttons (sharp aesthetic)
- Minimum shadow distance 15px for neon glow (no harsh proximity)
- All text on neon cyan must use black foreground for AA+ contrast
- No opacity-based colors for primary interactive elements (solid OKLCH only)
- Dark mode only—no light theme variant

## Signature Detail
**Neon glow choreography**: Every interactive element (button, card, input) generates a cyan halo on engagement. Cards in list have static border-glow (always visible); buttons inherit glow on hover. Timers pulse continuously. This layered glow creates an unmistakable visual identity and immediate tactile feedback.

