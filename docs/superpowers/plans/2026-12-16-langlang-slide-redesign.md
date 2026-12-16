# Langlang Mountain Slide Redesign Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Rebuild the 88POLI 50-slide deck's pilgrimage cast, props, and narrative scene slides to faithfully match the *Tiểu Yêu Quái Núi Lãng Lãng* (`672×670`) poster characters and daylight gouache aesthetic while preserving F88 dark-green framing on data/screenshot slides.

**Architecture:** Keep the zero-dependency `960×540` `<px-art>` custom-element engine (`pixel/px.js` + CSS skeletal rig classes in `styles.css`), replacing the off-model character SVGs in `pixel/cast.js`, adding `bach-ma` and the `co-anh-hung` (「盖世英雄」) banner in `pixel/props.js`, re-authoring daylight cyan-sky/cumulus-cloud/meadow SVG scenes in `pixel/scenes.js`, and restaging Slides 1, 2/7/16/Act4/Act5, 4, 5, 8, 12, 15 in `index.html` and `slides.css`.

**Tech Stack:** Vanilla HTML5, CSS3 keyframe skeletal rigs, inline SVG, Web Components (`<px-art>`), Node.js built-in test runner (`node --test`), headless Chrome screenshot verification.

**Spec:** `docs/superpowers/specs/2026-12-16-langlang-concept-design.md`

## Global Constraints

- Fixed `960×540` stage (`#stage`), direct children of `.slide` use `position: absolute`.
- 100% self-contained offline HTML/CSS/inline SVG (no external libraries or CDNs; `.nojekyll` GitHub Pages compatible).
- Reference poster source of truth: `C:/Users/giangnt18/.gemini/antigravity/brain/2b5598fe-0f79-4a39-8894-a93fa142c705/.user_uploaded/media_1797404874929_60e24af4.jpg` (`672×670`; do not commit this JPEG into the repo).
- Preserve every existing `PX.def` key referenced by `index.html`, plus add `bach-ma` (`pixel/cast.js`) and `co-anh-hung` (`pixel/props.js`).
- All SVG `<defs>` IDs (`linearGradient`, `radialGradient`, `filter`, `clipPath`) must use globally unique prefixes (`ll2-pig-`, `ll2-frog-`, `ll2-gor-`, `ll2-wea-`, `ll2-pony-`, `ll2-pr-`, `ll2-sc-`, `ll2-cv-`) across the entire DOM.
- Do not modify Slide 3 (`assets/img/s05-photo.jpeg?v=2`), product screenshots (`assets/screens/s20..s40`), total slide count (`50`), slide text copy, or `deck.js` navigation/scroll-roller mechanics.
- Text over daylight sky/cloud slides must maintain contrast ≥ 4.5:1 (`#153B28` / `#182920` dark forest-ink typography).
- Shell rule on this Windows machine: never invoke PowerShell; execute all shell/git/node commands in Git Bash (`cwd: c:/Users/giangnt18/Desktop/Slide/Poli88_html`).

## Review Focus

1. **Duplicate SVG `<defs>` IDs across mounted `<px-art>` instances:** Duplicate gradient/filter IDs in the same HTML document cause wrong fills or invisible shapes → pinned in Tasks 1, 2 & 3 by scanning every `PX.lib` SVG and inline `index.html` SVG for global `id="..."` uniqueness.
2. **`pixel/catalog.html` crashing on vector SVG specs:** Unconditional `Object.keys(spec.palette)` throws `TypeError` on SVG entries → pinned in Task 1 test & `catalog.html` update.
3. **Slide 8 parallax `canh-len-duong.scrollSvg(r0, r1, w, h)` malformed XML or band mismatch:** Must return valid `<svg xmlns="http://www.w3.org/2000/svg" ...>` for all 3 bands (`106-119`, `119-127`, `127-144`) compatible with `encodeURIComponent` data URLs in `px.js` → pinned in Task 2 test.
4. **Daylight text contrast washout on Slides 1, 5, 8, 12 and Slide 15 `.char-alias`:** Pale text (`#f4f6f3` / `#f6e7c5`) washes out over `#7FBFBE` sky, `#F3F8F3` cumulus clouds, or `#95B34F` grass → pinned in Task 3 CSS/HTML contrast assertions and verified visually in Task 4.
5. **Slide count drift, broken `<px-art name="...">` references, or accidental edit to Slide 3:** Must stay exactly 50 `<section class="slide">`, 100% of `<px-art name="...">` keys resolved, and Slide 3 keeping `assets/img/s05-photo.jpeg?v=2` → pinned in Task 3 DOM integrity test.

---

## File Map

| File | Responsibility |
|---|---|
| `tests/langlang-deck.test.mjs` | Node `node:test` suite loading `pixel/*.js` in a `vm` sandbox and asserting `PX.lib` specs, SVG ID uniqueness, `catalog.html`, `slides.css`, and `index.html` invariants. |
| `pixel/cast.js` | Rebuilt 2D articulated SVG rigs for Tiểu Trư Yêu, Cóc Tinh, Khỉ Đột Tinh, Chồn Vàng Tinh (standing + walking) and standalone `bach-ma`, preserving the 4 deities and `chuyengia-ban`. |
| `pixel/catalog.html` | Safe vector-SVG catalog preview (`wPx × hPx` display, includes `bach-ma` & `co-anh-hung`, light/dark backdrop toggle). |
| `pixel/props.js` | New `co-anh-hung` (「盖世英雄」) waving orange banner prop + daylight gouache updates to `may-1..3`, `nui`, `pheu`, `mui-ten-phai`, and down-arrow contrast. |
| `pixel/scenes.js` | Rebuilt daylight gouache `canh-kinh-thu`, `canh-tay-tien`, and 3-band parallax `canh-len-duong` SVGs. |
| `slides.css` | Daylight styles for `.s-cover`, `.cover-flow`, `.troi-xanh`, `.s-kinh` accents, and Slide 15 `.char-hero` daylight window + per-character `.char-stage-art` / `.roster-ava` scales. |
| `index.html` | Restaged Slides 1, 4, 5, 8, 12, 15, subtle Act-opener accents, calibrated corner `.char-badge` offsets, and updated `?v=` query strings. |

---

### Task 1: Rebuild Langlang Cast & Pony 2D SVG Rigs + Catalog Preview

**Files:**
- Create: `tests/langlang-deck.test.mjs`
- Modify: `pixel/cast.js`
- Modify: `pixel/catalog.html`

**Interfaces:**
- Consumes: `window.PX.def(name, { wPx, hPx, svg })` from `pixel/px.js`; CSS animation classes (`.rig-idle-body`, `.rig-walk-body`, `.rig-head`, `.rig-blink`, `.rig-leg-a`, `.rig-leg-b`, `.rig-trot-a`, `.rig-trot-b`, `.rig-arm-a`, `.rig-arm-b`, `.rig-idle-arm`, `.rig-sway`, `.rig-shadow`, `.rig-walk-shd`) from `styles.css`.
- Produces:
  - `PX.lib['ngokhong-dung']` & `PX.lib['ngokhong-chibi']`: `{ wPx: 116, hPx: 132, svg }`
  - `PX.lib['ngokhong-di']`: `{ wPx: 128, hPx: 132, svg }`
  - `PX.lib['tang-dung']` & `PX.lib['tang-chibi']`: `{ wPx: 78, hPx: 84, svg }` (standing praying frog, no horse)
  - `PX.lib['tang-di']`: `{ wPx: 130, hPx: 126, svg }` (praying frog riding trotting white pony)
  - `PX.lib['batgioi-dung']`: `{ wPx: 94, hPx: 94, svg }`
  - `PX.lib['batgioi-di']`: `{ wPx: 108, hPx: 94, svg }`
  - `PX.lib['satang-dung']`: `{ wPx: 102, hPx: 98, svg }`
  - `PX.lib['satang-di']`: `{ wPx: 122, hPx: 106, svg }`
  - `PX.lib['bach-ma']`: `{ wPx: 96, hPx: 78, svg }` (standalone left-facing white pony)
  - Preserved keys: `bo-de`, `quan-am`, `thai-thuong`, `nguyen-thuy`, `thai-bach`, `thien-than`, `chuyengia-ban`, `chuyengia-dau`.

- [ ] **Step 1: Write failing cast, SVG-ID uniqueness, and catalog tests in `tests/langlang-deck.test.mjs`**

Create `tests/langlang-deck.test.mjs` with a `loadPxLib()` helper (loads `pixel/px.js`, `pixel/cast.js`, `pixel/props.js`, `pixel/scenes.js` inside `vm.createContext` with minimal `window`, `HTMLElement`, `customElements` shims) and the following tests:
```js
test('cast exports all required keys with Spec §5.2 relative heights', () => {
  // ngokhong-dung (132) > satang-dung (98) > batgioi-dung (94) > tang-dung (84)
  // bach-ma exists (96x78); all preserved deity & chuyengia keys exist
});
test('each cast SVG matches exact Spec §5.2 poster palette and omits old off-model parts', () => {
  // batgioi-dung: includes #9C6C48, #E8DF52, #328273, #448764, #D8BC55; excludes #C24334 (old red vest)
  // tang-dung: includes #839E59, #DCE4CE, #C84B35, #C84328, #D1A04E; excludes #F7F2E6 (old horse inside standing)
  // tang-di: includes #839E59 and #D5D7CC (pony coat)
  // ngokhong-dung: includes #362F29, #DC682F, #E4DFD3, #9D9C70, #D8C374, #D5A438, #5B7A80; excludes ll-gor-vest
  // satang-dung: includes #C4B051, #A6A497, #362E23, #7C5230, #54657D, #ACAE99, #686135
  // bach-ma: includes #D5D7CC, #78766A, #8A6A42
});
test('SVG <defs> IDs in cast.js are globally unique across distinct specs', () => {
  // Collect all id="..." inside <defs> per distinct svg string; assert zero cross-spec collisions
});
test('pixel/catalog.html handles SVG specs without reading spec.palette and includes bach-ma', () => {
  // Assert catalog.html does not call Object.keys(spec.palette) unconditionally and matches bach-ma in cast regex
});
```

- [ ] **Step 2: Run test to verify it fails**

Run (Git Bash): `node --test tests/langlang-deck.test.mjs`
Expected: FAIL (`bach-ma` missing, wrong heights/colors, `catalog.html` reads `spec.palette`).

- [ ] **Step 3: Implement rebuilt 2D SVG rigs in `pixel/cast.js` and fix `pixel/catalog.html`**

Inspect the reference image `C:/Users/giangnt18/.gemini/antigravity/brain/2b5598fe-0f79-4a39-8894-a93fa142c705/.user_uploaded/media_1797404874929_60e24af4.jpg` directly via `read_file` before authoring SVG paths.
- In `pixel/cast.js`:
  - Use `#261F1B` ink strokes (`2.2–2.5px` outer, `1.2–1.6px` inner, round caps/joins) and unique `<defs>` IDs per builder (`ll2-pig-s-*`/`ll2-pig-w-*`, `ll2-frog-s-*`/`ll2-frog-w-*`, `ll2-gor-s-*`/`ll2-gor-w-*`, `ll2-wea-s-*`/`ll2-wea-w-*`, `ll2-pony-*`).
  - Author `buildBoarStand()`, `buildBoarWalk()`, `buildFrogMonkStand()`, `buildFrogOnPonyWalk()`, `buildGorillaStand()`, `buildGorillaWalk()`, `buildWeaselStand()`, `buildWeaselWalk()`, and `buildWhitePonyStand()` matching every Spec §5.2 silhouette, facial expression, costume, prop, and rig animation class.
  - Keep `buildBoDe()`, `buildQuanAm()`, `buildThaiThuong()`, `buildNguyenThuy()`, `buildChuyenGia()` intact.
  - Register all `PX.def(...)` entries matching the `Produces` block above.
- In `pixel/catalog.html`:
  - Replace `spec.w + '×' + spec.h + ' ô · ' + Object.keys(spec.palette).length + ' màu'` with SVG-safe metadata (`spec.svg ? spec.wPx + '×' + spec.hPx + 'px · SVG' : ...`).
  - Update `isCast` regex to `/^(tang|ngokhong|batgioi|satang|bach-ma|chuyengia|bo-de|quan-am|thai-|nguyen-|thien-)/`, ensure `<px-art>` scales cleanly for scenes (`width: 240px`), and add a light/dark background toggle button (`#7FBFBE` vs `#14291d`).

- [ ] **Step 4: Run test to verify Task 1 passes**

Run (Git Bash): `node --test tests/langlang-deck.test.mjs`
Expected: PASS (all Task 1 tests green).

- [ ] **Step 5: Commit Task 1**

Run (Git Bash): `git add tests/langlang-deck.test.mjs pixel/cast.js pixel/catalog.html && git commit -m "feat: rebuild Langlang Mountain cast and pony SVG rigs"`

---

### Task 2: Build 「盖世英雄」 Banner Prop & Daylight Gouache Landscapes

**Files:**
- Modify: `tests/langlang-deck.test.mjs`
- Modify: `pixel/props.js`
- Modify: `pixel/scenes.js`

**Interfaces:**
- Consumes: `window.PX.def`, `PX.arrowDown` from `pixel/px.js`; `.rig-sway` and `.anim.drift` from `styles.css`.
- Produces:
  - `PX.lib['co-anh-hung']`: `{ wPx: 96, hPx: 196, svg }` (pole `#7A5C3E`, crossbar, waving `#DC5E32`/`#C65C34` notched banner, `#C4B082` trim, vertical calligraphy `盖`, `世`, `英`, `雄` in `#1A1613`).
  - Updated `PX.lib['may-1']`, `may-2`, `may-3` (gouache clouds `#F3F8F3` / `#D2E3DB` / `#ACC8C2`), `nui` (`#88A5A1` / `#739391`), `pheu` (warm amber-terracotta glow visible on light sky), `mui-ten-phai` (`#C65C34`), `mui-ten-xuong-19/20/24` (high-contrast terracotta/gold strokes).
  - Updated `PX.lib['canh-kinh-thu']` (`960×540`), `PX.lib['canh-tay-tien']` (`960×540`), and `PX.lib['canh-len-duong']` (`scrollSvg(r0, r1, w, h)` for bands `106-119`, `119-127`, `127-144`).

- [ ] **Step 1: Add failing props, scenes, and `scrollSvg` band tests to `tests/langlang-deck.test.mjs`**

Add tests asserting:
- `co-anh-hung` exists (`96×196`), contains `#7A5C3E`, `#DC5E32` or `#C65C34`, `#C4B082`, and all 4 characters `盖`, `世`, `英`, `雄`.
- `may-1`, `may-2`, `may-3` use gouache cloud colors `#F3F8F3` / `#D2E3DB`; `nui` uses misty `#88A5A1`; `mui-ten-phai` and `mui-ten-xuong-19` use high-contrast `#C65C34` stroke for daylight Slide 12 legibility.
- `canh-kinh-thu` and `canh-tay-tien` include daylight sky `#7FBFBE`, cloud `#F3F8F3`/`#D2E3DB`, meadow `#BACD7C`/`#95B34F`/`#567935`, and ink grass `#365420`; `canh-tay-tien` retains the distant temple silhouette.
- `canh-len-duong.scrollSvg` for `(106,119,960,48.75)`, `(119,127,960,30)`, and `(127,144,960,63.75)` each starts with `<svg xmlns="http://www.w3.org/2000/svg"`, ends with `</svg>`, contains balanced tags, and uses `#88A5A1`, `#95B34F`, and `#608639` respectively.
- Global `<defs>` ID uniqueness check covers `cast.js` + `props.js` + `scenes.js` combined.

- [ ] **Step 2: Run test to verify the new Task 2 assertions fail**

Run (Git Bash): `node --test tests/langlang-deck.test.mjs`
Expected: FAIL (`co-anh-hung` undefined, scenes still use old ink-wash dark/parchment colors).

- [ ] **Step 3: Implement `pixel/props.js` and `pixel/scenes.js`**

- In `pixel/props.js`:
  - Add `PX.def('co-anh-hung', { wPx: 96, hPx: 196, svg: ... })` with unique `ll2-pr-flag-*` gradient IDs, pole `#7A5C3E`, horizontal top spar + tie cords, `<g class="rig-sway" style="--ox:24%;--oy:6%;animation-duration:2.6s">` waving notched banner (`#DC5E32`→`#C65C34`), `#C4B082` serrated edge border, and bold `#1A1613` vertical calligraphy `盖` / `世` / `英` / `雄` (use stylized serif/Kai SVG text with thick brush stroke fallback so it renders crisply on Windows).
  - Update `may-1`, `may-2`, `may-3` to billowing cel-shaded white cumulus clouds (`#F3F8F3`, `#D2E3DB`, `#ACC8C2`) with unique `ll2-pr-mc*` IDs; update `nui` to misty `#88A5A1`/`#739391`; update `pheu` (warm amber-terracotta glow with `#C65C34` stroke), `mui-ten-phai` (`#C65C34` stroke), and define a local `daylightArrowDown(h)` helper inside `pixel/props.js` (leaving `pixel/px.js` untouched) for `mui-ten-xuong-19`, `mui-ten-xuong-20`, `mui-ten-xuong-24` using `#C65C34` stroke for crisp contrast on Slide 12's daylight sky.
- In `pixel/scenes.js`:
  - Rebuild `canh-kinh-thu` (`960×540`): `#7FBFBE`→`#96CBC5`→`#BCE0D9` sky, sweeping diagonal cumulus clouds (`#F3F8F3`/`#D2E3DB`/`#ACC8C2`), misty peaks (`#88A5A1`), sunlit meadow slope (`#BACD7C`→`#95B34F`→`#567935`) + foreground ink grass (`#365420`), IDs prefixed `ll2-sc-ck-`.
  - Rebuild `canh-tay-tien` (`960×540`): daylight cyan sky + monumental diagonal billowing cumulus clouds rising from left to upper-right + distant misty peaks & subtle Western Heaven temple at upper-right + rolling sunlit meadow hillside with foreground brush grass strokes, IDs prefixed `ll2-sc-tt-`.
  - Rebuild `canh-len-duong.scrollSvg`: band 1 (`r0 <= 110`) misty `#88A5A1`/`#739391` peaks with soft cloud mist; band 2 (`r0 <= 122`) sunlit `#BACD7C`/`#95B34F` grassy hillside; band 3 (`r0 > 122`) `#759A3E`/`#608639` meadow path with `#365420` grass tufts and dirt trail accents; unique `ll2-sc-ld-*` IDs.

- [ ] **Step 4: Run test to verify Task 2 passes**

Run (Git Bash): `node --test tests/langlang-deck.test.mjs`
Expected: PASS.

- [ ] **Step 5: Commit Task 2**

Run (Git Bash): `git add tests/langlang-deck.test.mjs pixel/props.js pixel/scenes.js && git commit -m "feat: add hero banner prop and daylight gouache Langlang scenes"`

---

### Task 3: Restage & Style Slides 1, 4, 5, 8, 12, 15, Act Openers & Badges

**Files:**
- Modify: `tests/langlang-deck.test.mjs`
- Modify: `slides.css`
- Modify: `index.html`

**Interfaces:**
- Consumes: All `PX.lib` entries produced in Tasks 1 & 2 (`co-anh-hung`, `bach-ma`, `batgioi-dung/di`, `tang-dung/chibi/di`, `ngokhong-dung/chibi/di`, `satang-dung/di`, `canh-kinh-thu`, `canh-tay-tien`, `canh-len-duong`, `may-1..3`, `nui`).
- Produces: Restaged 50-slide `index.html` and updated `slides.css` obeying Spec §5.3 & §6, preserving `.s-kinh` roller classes for `deck.js`, Slide 3 untouched, and F88 dark-green styling on Slides 6, 9–11, 13–14, 17–50.

- [ ] **Step 1: Add failing HTML/CSS staging, contrast, and 50-slide integrity tests to `tests/langlang-deck.test.mjs`**

Add tests parsing `index.html` and `slides.css` asserting:
- Exactly 50 `<section class="slide...` elements exist; Slide 3 still contains `assets/img/s05-photo.jpeg?v=2`.
- 100% of `<px-art name="...">` attributes in `index.html` exist in `PX.lib`.
- Slide 1 (`s-cover`) and Slide 5 both include `co-anh-hung`, `bach-ma`, `batgioi-dung`, `tang-dung`, `ngokhong-dung`, `satang-dung` in exact poster z-order (`co-anh-hung` & `bach-ma` before `ngokhong-dung`, which precedes foreground `batgioi-dung`/`tang-dung`/`satang-dung`).
- Slide 8 includes `co-anh-hung` alongside the 4 walking `*-di` rigs.
- Contrast & theme checks: Slide 1 title uses `#153B28` (no `#f6e7c5` washout on light sky); Slide 12 no longer has inline `background:#0a3929` and uses dark `#153B28` title; `slides.css` sets `.s-cover` & `.troi-xanh` to `#7FBFBE` daylight sky and `.char-hero` to `#7FBFBE` sky + `#95B34F` grass window with `#153B28` `.char-alias` backdrop; `.kinh-roller` and `data-fx="cuon"` remain intact.
- Global SVG `<defs>` ID uniqueness check includes inline `<svg>` definitions in `index.html` alongside `PX.lib`.

- [ ] **Step 2: Run test to verify Task 3 assertions fail**

Run (Git Bash): `node --test tests/langlang-deck.test.mjs`
Expected: FAIL (Slide 1 still dark green & walking sprites, Slide 5 missing `co-anh-hung`/`bach-ma`, Slide 12 `#0a3929`, Slide 15 `.char-hero` dark).

- [ ] **Step 3: Implement `slides.css` and `index.html`**

- In `slides.css`:
  - Update `.s-cover`: daylight gradient `linear-gradient(180deg, #7FBFBE 0%, #96CBC5 56%, #BCE0D9 100%)`, border-top `#C65C34`, dark-ink `.cover-eyebrow` (`#A63D1E`), frosted glass `.cover-flow` card (`background: rgba(247,251,247,.84); border: 1.5px solid rgba(21,59,40,.22); border-radius: 14px; padding: 14px 16px`), `.cover-flow span` in `#153B28`, `.cover-flow li.on i` accented `#C65C34`/`#1F5C3F`.
  - Update `.troi-xanh`: `linear-gradient(180deg, #7FBFBE 0%, #96CBC5 50%, #B8DDD6 100%)`.
  - Update `.quote-bar.kinh`: `#C65C34` with `#E6B325` shadow.
  - Accent `.s-kinh`: keep `.kinh-roller` / `.kinh-brocade` intact for `deck.js`, refine `.kinh-seal` & `.kinh-rule` to harmonize with `#C65C34` banner-terracotta and add subtle `.kinh-cloud` tint.
  - Update Slide 12 (`.s-scale` class): daylight sky `#7FBFBE`→`#BCE0D9` + soft meadow footer, crisp `.px-label` shadow.
  - Update Slide 15 `.char-hero`: daylight movie-frame window (`background: linear-gradient(180deg, #7FBFBE 0%, #A6D4CE 56%, #E6F2EB 70%, #95B34F 71%, #5E8637 100%)`, subtle CSS cloud glow via `::before`, gold border `#E6B325`); style `.char-alias` as a dark pill (`background: rgba(21,59,40,.9); padding: 2px 10px; border-radius: 99px; color: #F6E29C`) so it never washes out over grass; keep `.char-hero.is-advisors` harmonized with golden-cloud sky; recalibrate `.char-stage-art px-art[name=...]` and `.roster-ava px-art[name=...]` scales for `ngokhong-dung` (`116×132`), `tang-dung` (`78×84`), `satang-dung` (`102×98`), `batgioi-dung` (`94×94`).
- In `index.html`:
  - **Slide 1 (`s-cover`)**: Replace dark ink-wash background `<svg>` with daylight gouache sky + diagonal billowing cumulus clouds + distant misty peaks `#88A5A1` + sunlit green hillside `#BACD7C`→`#95B34F`→`#567935` + ink grass strokes (`ll2-cv-*` IDs). Update `DỰ ÁN NỀN TẢNG` and `88POLI` text color to `#153B28` (with subtle crisp light highlight). Restage the hero lineup in poster z-order inside safe zone `x ≈ 36–670px`: `co-anh-hung` → `bach-ma` → `ngokhong-dung` → `batgioi-dung` → `tang-dung` → `satang-dung`. Keep 4 floating deities cleanly positioned in the upper cloud zone and `cover-flow` on the right (`left:724px`).
  - **Slide 4**: Adjust `tang-chibi` (`78×84`) and `ngokhong-chibi` (`116×132`) `left`/`top` so their feet rest cleanly on the new `canh-kinh-thu` grassy hill without overlapping the scroll.
  - **Slide 5**: Restage poster z-order (`co-anh-hung`, `bach-ma`, `ngokhong-dung`, `batgioi-dung`, `tang-dung`, `satang-dung`) in safe zone `x ≈ 28–560px` on the `canh-tay-tien` meadow; set quote color to `#182920`.
  - **Slide 8**: Place a scaled `co-anh-hung` alongside the 4 walking `*-di` rigs on the `canh-len-duong` meadow path; set quote color to `#152920`.
  - **Slide 12**: Replace `style="background:#0a3929"` with class `s-scale` + daylight sky/cloud/meadow SVG layer behind `nui`/`pheu`/`chuyengia-ban`; change `h1.title-d` color to `#153B28`.
  - **Slide 15 & corner badges (Slides 6, 9, 11, 13, 17, 19, 28, 33, 39, 44, 45)**: Verify `title` attributes (Slide 15 step 2 `title="Cóc Tinh · vai Đường Tăng"`) and calibrate `.char-badge` `top`/`left`/`scale` so no character clips or overlaps titles.
  - **Cache busting**: Bump `?v=` query parameters on `slides.css`, `cast.js`, `props.js`, `scenes.js` in `<head>`.

- [ ] **Step 4: Run full automated test suite to verify Task 3 passes**

Run (Git Bash): `node --test tests/langlang-deck.test.mjs`
Expected: PASS (all automated tests across Tasks 1–3 green).

- [ ] **Step 5: Commit Task 3**

Run (Git Bash): `git add tests/langlang-deck.test.mjs slides.css index.html && git commit -m "feat: restage cover, narrative scenes, and role cards to Langlang concept"`

---

### Task 4: Headless Chrome Visual QA & Side-by-Side Poster Polish

**Files:**
- Modify (as needed from visual inspection): `pixel/cast.js`, `pixel/props.js`, `pixel/scenes.js`, `slides.css`, `index.html`

**Interfaces:**
- Consumes: All modified deck files and reference poster `C:/Users/giangnt18/.gemini/antigravity/brain/2b5598fe-0f79-4a39-8894-a93fa142c705/.user_uploaded/media_1797404874929_60e24af4.jpg`.
- Produces: Visually verified deck across all key slides with zero overlap, zero console errors, and verified likeness to the movie poster.

- [ ] **Step 1: Capture headless Chrome screenshots of `catalog.html` and key slides**

Serve `Poli88_html` briefly on a local port in Git Bash (or open `file:///` directly via Chrome headless) and capture `1280×720` PNG screenshots into scratch folder `C:/Users/giangnt18/.gemini/antigravity/brain/2b5598fe-0f79-4a39-8894-a93fa142c705/scratch/shots/` (outside the git repo so working tree stays clean) for:
- `pixel/catalog.html`
- `index.html#1`, `#2`, `#3`, `#4`, `#5`, `#6`, `#8`, `#9`, `#12`, `#15`, `?step=2#15`, `?step=3#15`, `?step=4#15`, `?step=5#15`, `#17`, `#20`, `#44`, `#45`.

- [ ] **Step 2: Visually inspect every screenshot via `read_file` against the reference poster**

Check against Spec §2, §5 & §6:
- 4 characters + `bach-ma` + `co-anh-hung` silhouette, colors, facial expressions ("ngố đáng yêu"), and height hierarchy match the `672×670` poster.
- Feet sit cleanly on the grass hills; zero overlap with `88POLI` cover title, `cover-flow`, quotes, scroll text, or corner badges.
- Daylight contrast on Slides 1, 4, 5, 8, 12 and Slide 15 `.char-alias` is crisp and readable.
- Slide 3 (`s05-photo.jpeg`) and Slide 20 (F88 dark green + product screenshot) remain intact.
- Check browser console output (via headless `--enable-logging=stderr` or `browser` subagent) for 0 JS errors.

- [ ] **Step 3: Polish any visual issues, re-verify screenshots & tests, and commit**

If any alignment, proportion, or curve defect is found, fix it, re-capture affected slides to confirm by eye, re-run `node --test tests/langlang-deck.test.mjs`, verify `git status` is clean of untracked temporary files, and commit:
```bash
git add -A && git commit -m "polish: refine Langlang character alignment and daylight contrast"
```
(Skip commit if zero defects required edits.)
