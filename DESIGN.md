# Design System — Thiệp Cưới Phùng Quang Công & Nguyễn Thị Huyền

## Visual World
**Đông Xuân Giao Duyên (Winter Crimson & Woodland Porcelain)** — derived directly from the couple's three pre-wedding photography chapters (sunlit backlit woodland veil, crimson Áo Dài against parted velvet curtains, and alabaster studio florals) combined with their New Year's Day wedding date (`01/01/2027`) in Northern Vietnam (Bắc Ninh & Lạng Sơn).

## Color Tokens (`assets/css/main.css`)
- **Surfaces:**
  - `--bg-porcelain: #FBF8F3` — warm ivory stationery ground
  - `--bg-linen: #F2EBE0` — alternating pressed-paper editorial sections
  - `--bg-crimson: #6E111E` / `--bg-crimson-deep: #4A0912` — theatrical velvet crimson countdown band & brand seal
  - `--bg-pine: #16221C` — twilight woodland pine footer & photo frame plinth
- **Typography Ink:**
  - `--ink-primary: #1E1916` (light surfaces, >14:1 contrast)
  - `--ink-secondary: #554A44` (light surfaces, >7.5:1 contrast)
  - `--ink-on-dark: #FAF5ED` & `--ink-on-dark-muted: #E2D5C5` (crimson/pine surfaces)
- **Accents & Atmosphere:**
  - `--accent-crimson: #8A1525` (primary buttons & active states)
  - `--accent-gold: #B38945` / `--accent-gold-light: #DEC18A` (hairline rules, borders, dark-surface highlights)
  - `--frost-tint: #D7E3EC` (mist curtain & snowfall frost halo)

## Typography
- **Display Serif:** `Brygada 1918` (full Vietnamese diacritics, balanced headings, `tabular-nums` for dates/countdown/account numbers)
- **Body & UI Sans:** `Be Vietnam Pro` (native Vietnamese legibility)
- **Calligraphic Flourish:** `Mea Culpa` (sparingly reserved for ampersand and closing gratitude signature)

## Signature Motion & Atmospheric Layers
- **Couple Theater Intro (`components/MistIntro.vue`):** Animated 3D chibi Bride & Groom (`public/intro-bride.png` & `public/intro-groom.png`) on a deep crimson velvet theater stage with twinkling golden stardust. Both characters enter with staggered speech bubbles, glide together with a heart burst, and sweep the velvet curtains apart to reveal the sunlit wedding site; bypasses automatically on section deep-links or `prefers-reduced-motion: reduce`, and is replayable from nav and footer.
- **Falling Hearts (`components/FallingHeartsCanvas.vue`):** 60fps 3-layer `<canvas>` particle animation rendering delicate small falling hearts (`crimson`, `rose blush`, `champagne gold`, `porcelain pink`) with gentle flutter and crisp highlight strokes for legibility on both light porcelain and dark crimson/pine surfaces; pauses on hidden tabs, respects `prefers-reduced-motion`, toggleable in header.
- **Background Music Player (`components/WeddingMusicPlayer.vue`):** Looping background audio playback using `/de_danh_cho_em.mp3` with synchronous user-gesture unlock (via intro click or first window interaction when browser autoplay is blocked) and a floating bottom-right vinyl disc toggle button.
- **Scroll Choreography (`plugins/reveal.ts`):** SSR-visible by default; applies GPU-only `transform`, `opacity`, and `clip-path` transitions (`up`, `left`, `right`, `scale`, `curtain`) via `IntersectionObserver` + scroll safety fallback.
