# Behance frame-timing analysis (B10, B11)

Measured on 2026-12-08. This closes the earlier gap "Behance gave no timing data" in part. The numbers below were measured from GIF exports on the projects' Behance pages. The hero films (Vimeo/YouTube embeds) were not analysed.

## Method

1. **Collecting the GIFs.** I scraped the two project pages for their GIF modules (`mir-s3-cdn-cf.behance.net/project_modules/disp/*.gif`). I opened a browser tab on that CDN origin, so `fetch` was same-origin.
2. **Decoding.** Each GIF was decoded with WebCodecs `ImageDecoder` (`type: "image/gif"`). This gives the exact frame count and the per-frame duration stored in the file.
3. **Motion metric (pass 2, the one used below).** Each frame was scaled to 160 px wide and converted to luma. For each frame I counted the pixels whose luma changed by more than 40 since the previous frame. This count is the frame's "motion".
   - Motion segments are runs with at least 4 changed pixels; a run ends after 2 still frames.
   - For each segment I report its length, `peak` (when the count peaks, as a fraction of the segment) and `half` (when half of the segment's total change has happened, as a fraction).
   - **How to read `half`:** below about 0.4 means front-loaded (shaped like ease-out). Around 0.5 means symmetric (ease-in-out). Above about 0.6 means back-loaded (accelerating, like ease-in).
4. **Why pass 1 was discarded.** Pass 1 used *mean* luma difference. That metric was dominated by a full-frame texture flicker (see "Texture boil" below). The flicker created fake "events" about every 330 ms and made the B10 shape figures wrong. The threshold above ignores that flicker.
5. **Checking by eye.** Contact sheets of selected frames were made for **all 24 GIFs** and checked by eye, to say *what* moves.

**Limits. Read these before using any number:**

- **GIF time resolution is 10 ms.** 30 fps appears as alternating 30/40 ms frames; 12 fps as 80/90 ms frames.
- **These are re-encoded exports.** B11's 12 fps loops are decimated, so the easing detail between frames is gone.
- **The metric counts changed area, not position.** It rises with how much of the frame changes, as well as with speed, and a cut produces one huge spike. Shapes (front-loaded, symmetric, back-loaded) are usable. Absolute values cannot be compared between GIFs. No bezier control points can be derived from it.
- **The sample is small:** 2 projects, 24 GIFs (12 each). This is evidence about these two studios' work, not a survey of motion design.

## B10: "Introducing Index by Parallel" (Please Call Me Champ Studio)

Source: https://www.behance.net/gallery/251986353/INTRODUCING-INDEX-BY-PARALLEL

All 12 GIFs are 600×338 at 30 fps (30/40 ms frames). Loops run 1.46–4.30 s.

| GIF | Length | What happens (contact sheet) | Measured shape |
|---|---|---|---|
| b8c28e | 3.63 s | 1. A row of small dots with one orange marker.<br>2. A dot grid builds out radially from the centre.<br>3. Orange highlights jump between grid dots. | 1. Marker change: frames 2–16, 490 ms, peak 0.53, half 0.53. Symmetric.<br>2. Radial build: frames 39–63, about 800 ms, peaking near the middle (frame 50–51). Symmetric.<br>3. Highlight jumps: **single-frame changes** (about 10 px each, no tween) at irregular 2–6-frame intervals (≈70–200 ms). |
| 9441e2 | 2.86 s | Small text changes, then a **hard cut** to a scattered-dot field that drifts and settles. | 1. Text: frames 3–9, small continuous changes.<br>2. Cut at frame 10.<br>3. After the cut, motion still *rises* for about 6 frames (≈200 ms, peaking at frame 16), then decays smoothly to near zero by frame ≈39 (≈0.8 s). Short acceleration, long deceleration. |
| a8c9a7 | 4.03 s | A slow zoom-out that **accelerates into a hard match cut** to a wider framing, then holds. Happens twice. | 1. First cut: motion grows steadily over frames 1–15 (≈500 ms), cut at frame 16, settles in about 9 frames (≈300 ms).<br>2. Second cut: grows over frames 46–56 (≈350 ms), cut at frame 57, settles in about 7 frames.<br>3. The cuts are 1.37 s apart.<br>4. A later small move lasts 530 ms, peak 0.49 (symmetric). |
| 5a3738 | 3.20 s | Large transition, then residual motion | Grows over frames 1–16 (≈530 ms) to a spike at frame 17, then decays over about 15 frames (≈500 ms). Accelerate in, decelerate out. |
| 75b5d6 | 4.30 s | Lists of "INDEX …" text typed line by line, then column by column | After the build, segments of **440 ms motion + 60 ms hold repeat every 500 ms**: a regular beat. Within motion, frames change in a strict 3-of-5 pattern (moving, moving, still, moving, still), so there are about 18 visual updates per second. **Inferred:** this could be a deliberate stepped (typing) cadence or an artefact of exporting 18 fps material at 30 fps. The data cannot tell them apart. |
| fb7a60 | 2.80 s | A dot grid collapses: dots fall and pile at the bottom | Frames 8–48, 1.36 s, peak 0.34, half 0.34. Front-loaded. |
| c23408 | 2.40 s | A circle with flanking lines shrinks and disappears (an exit) | Frames 5–27, 760 ms, peak 0.74, half 0.70. **Back-loaded: the exit accelerates.** |
| 96b0ae | 3.00 s | 1. A small orange dot pulses (a ring expands).<br>2. Later, an orange shape grows from the bottom until it fills the frame. | 1. Pulse: 590 ms, half 0.39 (front-loaded).<br>2. Growth to full-bleed: 1.53 s, peak 0.87, half 0.87. **Strongly back-loaded: accelerates into the fill.** |
| f66b64 | 3.63 s | Text appears, a line draws, then a logo object forms and settles | Frames 3–66, 2.13 s, peak 0.19, half 0.33. Front-loaded. |
| ed72b1 | 2.70 s | Continuous drift that speeds up across the loop | Frames 18–80, 2.10 s, peak 0.95, half 0.71. Back-loaded (accelerating). |
| f9ea74 | 2.10 s | Small typographic changes | Two small segments: 210 ms (half 0.38) and 580 ms (half 0.53) |
| 40d898 | 1.46 s | Ambient bokeh-like particle field, continuous loop | One loop-length segment, half 0.42. No clear arrival or exit. |

**Texture boil.** In b8c28e there is a spike in *mean* luma difference exactly every 10 frames (frames 6, 16, 26 … 106, so about every 330 ms). The same 10-frame spacing shows in 9441e2, fb7a60 and a8c9a7.

- In b8c28e those frames show almost no strongly changed pixels: 0–2 pixels above a luma change of 60, and 0–0.4% of pixels above 12. The mean difference is still 1.8–3.3.
- So the change is faint and spread over the whole frame, which is the signature of a texture or grain layer being swapped, not an object moving.
- The project description mentions "tactile paper textures". **Inferred:** a paper-texture layer swapping at about 3 fps.

## B11: "Everpure × Bloomberg TV, motion series" (ILLO Studio)

Source: https://www.behance.net/gallery/257363323/Everpure-Bloomberg-TV-Motion-series

All 12 GIFs are **12 fps** (80/90 ms frames). Loops run 2.75–5.75 s. In 10 of the 12, motion fills the whole loop (one segment, no holds).

| GIF | Length | What happens (contact sheet) | half |
|---|---|---|---|
| 8bdeb0 | 3.58 s | Overlapping bars slide fast, then resolve into a centred data panel ("chaos → order") | 0.19 (peak 0.10) |
| 078f0b | 3.33 s | Monitor mock-up: black blocks become a bar-chart dashboard | 0.18 |
| 8f3b0a | 3.08 s | Gradient columns; a black panel drops in and a stat counts from 48% to 54% | 0.23 |
| 55a4b8 | 3.00 s | A dark column builds orange highlight bands | 0.29 (peak 0.03) |
| a880a4 | 3.42 s | Monitor mock-up with small UI changes only | 0.30 / 0.33 (tiny magnitudes) |
| 960dd4 | 2.75 s | A mint panel folds; transition to an orange panel | 0.35 |
| 1b751b | 3.42 s | Pixel-stepped gradient shapes, ending on a logo end card | 0.47 |
| 9d005b | 5.75 s | Floating panels rearrange into a tilted cluster | 0.51 |
| 7a4935 | 3.00 s | Wireframe slabs stack into a tower; the background is revealed in pixel blocks | 0.52 |
| 3681fd | 3.42 s | Fragmented tiles assemble and disassemble, with cursor arrows | 0.60 |
| 70254a | 3.58 s | A white text panel is eroded by a pixel-stepped gradient wipe | 0.64 |
| 7f199f | 3.33 s | A thin gradient bar grows on black | 0.68 (peak 1.0) |

Tally: 6 front-loaded (half < 0.4), 4 symmetric, 2 back-loaded. Every front-loaded loop is a *build or resolve* (content arriving and settling). Both back-loaded loops are *wipes or growth* (something taking over the frame).

## What this supports, and what it doesn't

Patterns used in `animation-guidelines.md`, labelled `[B10]` / `[B11]`:

1. **Arrivals and resolves are front-loaded.**
   - Evidence: B10 fb7a60 and f66b64, the 9441e2 settle; B11 8bdeb0, 078f0b, 8f3b0a, 55a4b8, 960dd4.
   - Supports ease-out as the default for content entering or settling.
2. **Exits, wipes and growth-to-fill are back-loaded (they accelerate).**
   - Evidence: B10 c23408 (exit), 96b0ae (fill), ed72b1; B11 70254a and 7f199f.
   - Supports ease-in for exits and covers.
3. **Cuts are timed on motion: accelerate in, swap, decelerate out.**
   - Evidence: in B10 a8c9a7 and 5a3738, motion speeds up for about 350–530 ms, the cut lands at peak, and the new state settles over about 300–500 ms. 9441e2 shows the "decelerate out" half.
   - The closest UI equivalent is a route or view swap: the exit uses ease-in, the swap is instant, the entrance uses ease-out.
   - The UI durations still come from the timing tokens; the film durations are not used directly.
4. **Discrete state changes are stepped, not tweened.**
   - Evidence: B10 b8c28e highlight jumps are single-frame changes.
   - Supports the idea that selection markers in dense grids and counters can step instead of glide.
5. **Regular beats make motion read as "system-driven".**
   - Evidence: B10 75b5d6 repeats on a 500 ms beat; a8c9a7's cuts are 1.37 s apart.
   - This matches the project's own stated intent.
6. **Ambient brand loops are continuous and last 2.75–5.75 s** (all of B11; B10 40d898).
   - These are *brand-film* loops. They are not evidence for product-UI durations.
7. **Hand-made texture runs at a lower cadence than the motion** (B10: texture at about 3 fps, *inferred*). This is brand-film craft and does not belong in product UI.

**Not supported by this data:**

- Bezier control points or any specific curve. Only shape classes are supported.
- UI durations. Film settles (0.3–1 s) and loops (3–6 s) are not converted into tokens.
- Stagger intervals in milliseconds. B10 b8c28e's radial build is a stagger, but individual dot onsets were not tracked.
- Anything about the hero films.
