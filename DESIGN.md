# DESIGN.md — ŞAM (Taş, Işık ve Avlu)

## Phase 0: Brief & Assumptions

- **Subject:** **ŞAM** (`Şam — Taş, Avlu ve Yedi Kapı`), an architectural and living heritage digital monograph of Damascus.
- **Language:** Turkish (`lang="tr"`).
- **Audience:** Architecture and design practitioners, cultural visitors, and the workspace owner (who may keep this Damascus architectural showcase or swap entries in `src/data/site.ts`).
- **Explicit Assumptions & Placeholders (`placeholder: true` in `src/data/site.ts`):**
  - Historical architectural anchor facts (coordinates `33°30′39″K 36°18′24″D`, altitude `692 m`, *ablak* basalt/limestone masonry, the Seven Gates / *Yedi Kapı*, Umayyad Courtyard, Azm Palace, *Bahra* & *Eyvan* typology, *Sedef* inlay) are real cultural/architectural heritage references.
  - Editorial house attribution (`Şam Arşiv Atölyesi`), contact email (`iletisim@sam-arsiv.example`), and curatorial essay framing are clearly marked `placeholder: true` in `src/data/site.ts` so the owner can replace them with their own studio, brand, or real editorial contact details.
- **Stack:** Next.js (App Router, TypeScript) + GSAP (`ScrollTrigger`, `SplitText`) + Lenis + OGL (single shared WebGL canvas). Chosen as the `/awwwards` default stack so the owner can extend it into a full web app or CMS seamlessly.

---

## Phase 1: Concept Card

```
Idea:        The page behaves like an inward-facing Damascus courtyard house in ablak stone: alternating courses of volcanic basalt and sun-bleached limestone, driven by one overhead solar aperture that shifts light, water caustics, and architectural polarity as you pass through the Seven Gates.
Metaphor:    Ablak masonry (dark basalt / pale limestone alternation) + central bahra courtyard solar aperture.
Signature:   Solar Courtyard Aperture Driver (`src/motion/ablak.ts`): one normalized sun-angle value (scroll + pointer + slow idle solar drift on GSAP's ticker) steering a custom WebGL limestone/caustic/basalt shader, architectural polarity shifts, chisel-clip image planes, and a 3-stage sticky courtyard anatomy.
Motion verb: Cut and settle like dressed stone ("kesilmiş taş gibi oturur").
Emotion:     First 3 seconds feel like stepping out of midday stone glare through a cool basalt archway into a quiet sunlit courtyard.
Screenshot:  Monumental "ŞAM" display typography aligned optically over a luminous limestone-and-caustic WebGL plane paired with the courtyard ablak elevation plate and real Damascus coordinates.
```

---

## Phase 2: Art Direction System

### Palette (Mineral Limestone, Hauran Basalt, Ceramic Verdigris)
- `--c-bg`: `#EDECE8` (Cool sun-washed Damascus limestone — ground)
- `--c-fg`: `#121210` (Hauran volcanic basalt — primary ink)
- `--c-muted`: `#57554F` (Weathered lime mortar — ≥ 6.4:1 AA on `#EDECE8`)
- `--c-line`: `rgb(18 18 16 / 0.16)` (Dressed stone mortar joint)
- `--c-accent`: `#1A5C56` (Damascus ceramic & *bahra* verdigris — ≥ 7.3:1 AA on `#EDECE8`)
- `--c-accent-light`: `#7AD1C6` (Verdigris specular highlight on dark basalt chapters — ≥ 9.5:1 AA on `#121210`)
- `--c-brass`: `#B58938` / `#D9B266` (Brass lantern & sun specular highlight for dark basalt bands)
- `--c-curtain`: `#121210` (Basalt gate threshold)

### Typography (`latin-ext` verified for full Turkish `ş, ğ, ü, ö, ç, İ, ı` support)
- **Display:** `Archivo` (variable width `wdth` 62–125, weight 700–800) — bold architectural elevation caps and mega wordmark `"ŞAM"` with negative tracking `-0.045em` and optical alignment.
- **Body / UI:** `Instrument Sans` (400, 500, 600) — crisp humanist-grotesk reading voice (`16px–18px`, line-height `1.55`, `45ch–62ch` measure).
- **Mono / Elevation Metadata:** `IBM Plex Mono` (400, 500) — tabular numerals for coordinates, altitudes, gate numbering, and loader telemetry.

### Grid & Vertical Rhythm
- 12-column CSS grid (`--cols: 12`, `--gutter: clamp(1rem, 0.6rem + 1.6vw, 2.5rem)`), hanging vertical alignment anchors on columns 1, 5, and 8.
- 4 vertical rhythm moods: full-viewport sticky hero (`145svh` desktop / explicit auto stack on mobile), statement manifesto (`14u`), basalt pinned courtyard anatomy (`230svh` desktop / stacked chapters on mobile), tight index rows (`6u`), airy asymmetric facts & detail (`18u`), finale footer.

### Section Layout Families (each once on `/`)
1. **Poster + Split Elevation Hero** (`#EDECE8` limestone): Giant `"ŞAM"` display type + courtyard *ablak* plate + 4-corner frame + Damascus coordinates.
2. **Statement / Manifesto**: Large architectural thesis across cols 5–11.
3. **Sticky Narrative Anatomy** (Basalt dark stratum `#121210`): 3-chapter sticky courtyard anatomy (*01 Dehiz*, *02 Bahra*, *03 Eyvan*).
4. **Index List with Cursor Preview** (`Yedi Kapı & Yapı Atlası`): Full-width architectural ledger rows with velocity-tilted floating preview on desktop and crisp inline plates on mobile.
5. **Asymmetric Pair + Data Facts**: Real heritage metrics in tabular numerals alongside the *Sedef* inlay architectural study.
6. **Footer as Finale**: Giant `"ŞAM"` closure + navigation + colophon + Seven Gates coordinate strip.

### Micro-interactions (one per role, dressed-stone verb)
- **Primary CTAs:** Stone shutter fill (`data-fill`, wipes from pointer entry side + `:focus-visible`).
- **Nav links:** Architectural 1px baseline draw (`draw`), current route marked (`aria-current="page"`).
- **Work / Index links & Plates:** Velocity-tilted floating preview + chisel-clip WebGL hover sheen + `data-cursor="İncele"` (native cursor always visible).
- **Utility / Colophon links:** Subtle ink opacity/color shift.

### Genericness Test
- Replaced generic "cream + terracotta" with cool mineral limestone (`#EDECE8`), volcanic Hauran basalt (`#121210`), and ceramic verdigris (`#1A5C56`).
- Replaced centered hero over gradient blob with an architectural elevation grid, monumental `"ŞAM"` type, and real courtyard photography inside a custom WebGL shader plane.
- Zero em dashes, zero fake credentials, zero SaaS feature cards, zero eyebrow-above-every-heading chrome.
