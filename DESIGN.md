# Design Brief

## Direction

Annapatram "Ghar ka Khana, Elevated" — a warm editorial Indian kitchen brand: cream paper, deep forest green, muted golden-yellow accents, white content sections, and Dabbu, a smiling Thermosteel tiffin-box mascot who now chats.

## Tone

Warm editorial maximalism with restraint — handcrafted, trustworthy, food-first; reads like a well-designed cookbook, never a food-delivery app.

## Differentiation

The genuine Devanagari lockup अन्नपात्रम् paired with a smiling Thermosteel tiffin-box mascot, a recurring saffron steam-swirl motif, and a chat thread that feels like talking to the kitchen itself.

## Color Palette

| Token      | OKLCH          | Role                                          |
| ---------- | -------------- | --------------------------------------------- |
| background | 0.965 0.014 82 | Warm cream paper base                         |
| foreground | 0.24 0.032 150 | Deep green-black ink for text                 |
| card       | 0.99 0.008 85  | White/cream cards lifted off the page         |
| primary    | 0.34 0.062 158 | Deep forest green — headers, visitor bubbles  |
| accent     | 0.72 0.155 62  | Muted golden-yellow — CTAs, highlights, badges|
| muted      | 0.93 0.022 82  | Secondary cream panels, dividers              |

## Typography

- Display: Bricolage Grotesque — chunky editorial English headings, hero, page titles
- Body: Figtree — paragraphs, labels, UI text, chat messages
- Devanagari: system Devanagari face via `--font-devanagari` (Noto Sans Devanagari → Nirmala UI → Kohinoor → Mangal); Bricolage/Figtree lack Devanagari glyphs, so never force the lockup into them
- Mono: JetBrains Mono — prices, small metadata, WhatsApp poll tags
- Scale: page hero `text-4xl md:text-6xl font-bold tracking-tight`, section h2 `text-3xl md:text-4xl font-bold tracking-tight`, label `text-xs font-semibold tracking-[0.2em] uppercase`, body `text-base md:text-lg`, chat `text-sm md:text-base`

## Elevation & Depth

Flat cream page with layered white/cream cards; depth via `shadow-subtle` on cards and `shadow-elevated` on hover/focal elements, plus a faint 5% grain overlay for paper texture.

## Structural Zones

| Zone    | Background                          | Border   | Notes                                          |
| ------- | ----------------------------------- | -------- | ---------------------------------------------- |
| Header  | `bg-card/95` backdrop-blur sticky   | border-b | logo left, page nav center, golden CTA right   |
| Content | `bg-background` alt `bg-card`/white | —        | alternating cream + white bands per section    |
| Footer  | `bg-primary` deep green             | border-t | light cream text, steam motif, golden accents  |
| Chat    | `bg-gradient-chat` thread panel     | border   | cream assistant bubbles, green visitor bubbles |

## Spacing & Rhythm

Generous section gaps (`py-20 md:py-28`), content max width `max-w-6xl`, card interiors `p-6 md:p-8`, chat thread `gap-3` with `p-4 md:p-6`, micro-spacing multiples of 4.

## Component Patterns

- Buttons: pill-shaped (full radius), forest-green filled primary with cream text, golden-yellow outline/ghost secondary, hover lift + `shadow-elevated`
- Cards: 16px radius, white `bg-card`, thin `border-border`, `shadow-subtle`, hover `shadow-elevated` + slight translate
- Badges: full pills, golden-tinted `bg-accent/15 text-accent-foreground`, uppercase mono micro-labels; "Sample content" labels use muted styling
- Chat bubbles: `.chat-bubble-assistant` (cream, notched bottom-left) and `.chat-bubble-visitor` (forest green, notched bottom-right); typing indicator uses three `animate-typing-bounce` dots offset by delay
- Floating "Ask Dabbu" launcher: fixed bottom-right pill, forest green with golden mascot avatar, opens the assistant

## Motion

- Entrance: `animate-fade-up` staggered on hero + cards, `animate-slide-up` on new chat bubbles, 0.6s / 0.35s cubic-bezier
- Hover: `transition-smooth` lift and shadow on cards/buttons
- Decorative: `animate-steam-rise` on steam swirls, `animate-float-soft` on mascot, `animate-typing-bounce` on the reply indicator

## Constraints

- Light theme primary; dark tokens tuned for optional mode, not inverted greys
- Only semantic tokens — no raw hex or arbitrary color classes in components
- Devanagari name always paired with Latin "Annapatram" and the tagline
- No bright/cartoonish colour; golden-yellow used sparingly for accents only
- Sample menus/prices clearly labelled "Sample content"; no invented testimonials or claims
- Dabbu answers only — never places orders, takes payment, reads live kitchen/delivery status, or suggests weekly meal plans
- Mascot Dabbu uses the generated asset in `public/assets/generated`, never a placeholder photo

## Signature Detail

The steam-swirl motif — three curling golden lines rising from the mascot and section dividers — ties every section to the "warm food" promise, and re-appears as the typing indicator while Dabbu replies.
