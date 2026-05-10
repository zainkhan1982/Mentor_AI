# Zentorai Design System

**Project:** Zentorai — an AI-powered study platform for university students (Notion + Anki + ChatGPT + Quizlet unified).
**Aesthetic & Mood:** Futuristic dark premium SaaS feel, not gaming. Linear.app meets command-center precision. Floating glass surfaces suspended over a void-black negative space. Neon accent traces on interactive components. Data-dense but breathable. Sci-fi HUD undertones with ultra-clean typography and generous whitespace. No clutter. No rounded-cute. Sharp, sophisticated, engineered.

---

## 1. Color Palette

### Background Layers
- **Void (App Background):** `#0a0a0a` (The absolute background, the abyss)
- **Surface (Cards/Panels):** `#111111`
- **Elevated (Modals/Popovers):** `#1a1a1a`
- **Hover State (Surfaces):** `#222222`
- **Borders (Cards/Dividers):** `#2a2a2a`
- **Subtle Borders:** `#333333`

### Text Hierarchy
- **Primary:** `#ffffff` (Headings, key data, values)
- **Secondary:** `#888888` (Descriptions, base body text, labels)
- **Muted:** `#555555` (Disabled states, placeholders)
- **Tertiary:** `#666666` (Timestamps, micro-metadata)

### Accent Colors
- **Primary (Blue):** `#4a9eff` — Use for CTAs, active states, links, focus rings.
  - *Dark:* `#1a4d99` | *Medium:* `#2e6bb8` | *Light:* `#7ab8ff`
  - *Glow:* `0 0 20px rgba(74, 158, 255, 0.5)`
- **Secondary (Purple):** `#a78bfa` — Use for AI features, intelligence indicators.
  - *Glow:* `0 0 20px rgba(167, 139, 250, 0.5)`

### Semantic Colors
- **Success:** `#00ff88` (with glow: `0 0 20px rgba(0, 255, 136, 0.5)`)
- **Warning:** `#ff8c42` (with glow: `0 0 20px rgba(255, 140, 66, 0.5)`)
- **Error:** `#ff4757` (with glow: `0 0 20px rgba(255, 71, 87, 0.5)`)
- **Info:** `#00d4ff` (with glow: `0 0 20px rgba(0, 212, 255, 0.5)`)

### Neon Specials (Use Sparingly for Emphasis)
- **Neon Blue:** `#00f0ff`
- **Neon Pink:** `#ff006e`
- **Neon Green:** `#39ff14`
- **Neon Purple:** `#bc13fe`
- **Electric Violet:** `#8b00ff`

### Gradients
- **Primary CTA:** `linear-gradient(135deg, #4a9eff 0%, #2e6bb8 100%)`
- **Neon Accent:** `linear-gradient(135deg, #00f0ff 0%, #bc13fe 100%)`
- **Success Fill:** `linear-gradient(135deg, #00ff88 0%, #00cc66 100%)`
- **Dark Surface:** `linear-gradient(135deg, #1a1a1a 0%, #0a0a0a 100%)`
- **Shimmer (Skeletons):** `linear-gradient(90deg, transparent, rgba(255,255,255,0.1), transparent)`

---

## 2. Typography

- **UI Body:** `Inter` (fallback: sans-serif)
- **Display/Headings:** `Orbitron` or `Rajdhani` (futuristic page titles, hero numbers)
- **Monospace:** `JetBrains Mono` (code blocks, stats, data points)
- **Numbers/Stats:** `Space Grotesk` (dashboard metrics, scores, percentages)

### Scale & Hierarchy
- **Page Titles:** `30px`, Orbitron, Semibold, Uppercase, Tracking `0.05em`
- **Section Headers:** `20px`, Inter, Semibold
- **Card Titles:** `16px`, Inter, Semibold
- **Body:** `14px`, Inter, Regular (Line-height `1.5`)
- **Small/Labels:** `12px`, Inter, Medium, Uppercase, Tracking `0.025em`
- **Micro (Badges/Metadata):** `10px`

---

## 3. Spacing & Layout

- **Base Unit:** `4px`
- **Scale:** `4, 8, 12, 16, 20, 24, 32, 40, 48, 64, 80, 96, 128`
- **App Shell:** Fixed left sidebar + scrollable main content area. Main content max-width `1280px` centered.
- **Sidebar Width:** `240px` expanded, `56px` collapsed (bottom tab bar or hamburger on mobile).
- **Page Padding:** `32px` (main content padding)
- **Card Padding:** `24px`
- **Section Gaps:** `24px` (CSS grid gaps)
- **Component Gaps:** `16px`
- **Tight Gaps:** `8px`
- **Breakpoints:** `640px` / `768px` / `1024px` / `1280px` / `1536px`

---

## 4. Borders, Shadows & Elevation

### Border Radius
- **Cards/Modals:** `12px`
- **Buttons/Inputs:** `8px`
- **Tags/Chips/Avatars/Progress Bars:** `9999px` (Full round)
- **Small Elements:** `6px`

### Shadows & Glows
- **Cards:** `0 4px 12px rgba(0,0,0,0.4)`
- **Elevated:** `0 8px 24px rgba(0,0,0,0.5)`
- **Modals:** `0 24px 48px rgba(0,0,0,0.7)`
- **Primary Glow:** `0 0 20px rgba(74, 158, 255, 0.5)`
- **Neon Glow:** `0 0 30px rgba(0, 240, 255, 0.6)`
- **Text Glow:** `0 0 10px currentColor` (on hero numbers)

---

## 5. Component Patterns

- **Cards:** Background `#111111`, border `1px solid #2a2a2a`, radius `12px`, shadow `0 4px 12px rgba(0,0,0,0.4)`. 
  - *Hover:* `translateY(-4px)`, shadow grows, border lightens to `#333333`.
  - *Glass Variant:* `rgba(26,26,26,0.6)`, `backdrop-filter: blur(20px)`, border `rgba(255,255,255,0.05)`.
- **Primary Button:** Gradient background `#4a9eff` to `#2e6bb8`, white text, `8px` radius. 
  - *Hover:* `translateY(-2px)`, glow appears. *Active:* `translateY(0)`.
- **Secondary Button:** Transparent background, `2px` border `#4a9eff`, blue text. 
  - *Hover:* Fills with blue, text turns white, glow.
- **Ghost Button:** Transparent, gray-100 text. 
  - *Hover:* Background `#222222`.
- **Icon Button:** `40x40`, background `#1a1a1a`, `8px` radius. 
  - *Hover:* Background `#222222`, scale `1.05`.
- **Inputs:** Background `#1a1a1a`, border `1px solid #333333`, `8px` radius, padding `12px 16px`. 
  - *Focus:* Border `#4a9eff`, ring `0 0 0 3px rgba(74,158,255,0.1)`. 
  - *Error:* Border `#ff4757`, ring `rgba(255,71,87,0.1)`.
- **Navigation Sidebar:** Background `#0a0a0a`, right border `1px solid #2a2a2a`. 
  - *Item:* padding `12px 16px`, `8px` radius, text `#888888`. 
  - *Hover:* Background `#1a1a1a`, text `#ffffff`. 
  - *Active:* Background `#1a1a1a`, text `#4a9eff`, `3px` left border `#4a9eff`.
- **Tables:** Header background `#222222`, uppercase `12px` text `#888888` (wide tracking). Rows border-bottom `1px solid #222222`. Row hover `#222222`.
- **Alerts:** 
  - *Success:* Box background `rgba(0,255,136,0.1)`, border `#00ff88`, text `#00ff88`
  - *Warning:* Box background `rgba(255,140,66,0.1)`, border `#ff8c42`, text `#ff8c42`
  - *Error:* Box background `rgba(255,71,87,0.1)`, border `#ff4757`, text `#ff4757`
- **Toasts:** Bottom-right tracking. Background `#1a1a1a`, border `#333333`, `12px` radius, slide-in-right animation.
- **Skeletons:** Background `#1a1a1a`, shimmer animation sweeping left to right, `8px` radius.
- **Progress Bars:** Track `#2a2a2a`, fill gradient `#4a9eff` to `#2e6bb8`, `6px` height, full-round.
- **Tags/Chips:** Background `#2a2a2a`, `12px` text, full-round radius. Colored variants use `rgba` tint.
- **Scrollbars:** Thin, track `#111111`, thumb `#333333`, rounded edges.

---

## 6. Motion & Animation

- **Page Mount:** `opacity: 0 -> 1`, `translateY(20px -> 0)`, 200ms ease-out.
- **Card Hover:** `translateY(-4px)`, 200ms.
- **Card Mount Stagger:** 50ms delay between siblings.
- **Stat Count-up:** Numbers animate from 0 to value on mount.
- **Progress Fill:** Width animates natively on mount, 600ms ease-out.
- **Sidebar Collapse:** Width animates 200ms, text fades out smoothly.
- **Active Nav Indicator:** Left border slides in from left (`translateX(-8px -> 0)`).
- **Modal Open/Close:** Backdrop fadeIn 300ms, Modal scale(0.97 -> 1) + fadeInUp 300ms. Reverse on close.
- **Shimmer (Loading):** `translateX(-100% -> 100%)`, 2s infinite.
- **Glow Pulse:** Brightness `1 -> 1.3 -> 1`, 2s infinite.
- **Spinner:** Rotate 360deg, 1s linear infinite.
- **Flashcard Flip:** `perspective(1000px)`, `rotateY(0 -> 180deg)`, 400ms.
- **Mic Active:** Ring `scale(1 -> 1.3)` + `opacity(1 -> 0)`, pulsing repeat.
- **Correct Answer:** Green flash + checkmark pop `scale(0 -> 1)`.
- **Wrong Answer:** Shake `translateX(-4, 4, -4, 0)`.
- **Score Reveal:** Count-up + trophy drop-in from top.

---

## 7. App Routes & Screens

1.  **`/login`** - Login
2.  **`/signup`** - Signup
3.  **`/`** - Dashboard (Stats hub)
4.  **`/tutor`** - AI Tutor (Chat interface)
5.  **`/voice-recall`** - Voice Recall (Mic + feedback flow)
6.  **`/flashcards`** - Flashcards (Deck grid + study mode)
7.  **`/quiz`** - Quiz (Setup -> quiz -> results)
8.  **`/knowledge-graph`** - Knowledge Graph (D3 force graph)
9.  **`/workspace`** - Workspace (Notes editor, TipTap integration)
10. **`/settings`** - Settings
11. **`Overlay`** - Nexus (Cmd+K command palette)