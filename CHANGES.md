# Changes

## 2026-12-20 · Night Market redesign (Figma "Paper Walkthrough")
**By:** claude-code · **Status:** uncommitted
- Replaced the dark-blue site with the Paper Walkthrough design: landing map, then a pinned "walk the street" scroll (About, Sponsors, Organizer, FAQ, Register) on desktop (lg+); plain stacked shops below lg.
- Removed the MLH badge (design notes: no MLH branding) and the Schedule section (schedule/tracks are TBD in reqs.md). Sponsors now show only Boyd Innovation Center (the only confirmed 2027 sponsor); old 2026 logos remain in `public/logos` unused.
- **Why:** owner chose the Paper Walkthrough as the final design.
- Decided without asking: countdown targets 2027-03-20 09:00 ET (time unconfirmed, carried from 2026); venue shown as USC per the design; FAQ answers stripped of 24-hour/overnight claims and the date answer written minimally; BIC description copy omitted because none was supplied.
- Verified: `tsc`, `eslint`, `next build` pass; desktop 1440x900 landing, FAQ and final stops and a narrow-width stack checked in Chrome. Not verified: Safari/Firefox, real phone, keyboard walk-through, reduced-motion, 1024-1280px widths, screen reader. Street background (stalls, skyline) is a simplified approximation of the Figma art.

## 2026-12-20 · Scroll = walking (3D street camera)
**By:** claude-code · **Status:** uncommitted
- Desktop (lg+): the landing map now zooms into a real CSS-3D street (Figma step 02 "Welcome in."), then scroll drives a camera along the street. For each stop the camera walks up, turns toward the stall, the shop panel dissolves in (enter), holds, then turns back out. Timeline in `lib/walk-timeline.ts`, driven by `components/street/walk-engine.tsx` (eased scroll, transform/opacity only). Reduced motion: no camera travel, panels cross-fade.
- Replaced `walk-tracker` with the engine; the old fade-only `Stop` behaviour is gone. Mobile is unchanged (stacked).
- Not verified: smoothness/FPS on real hardware, Safari/Firefox 3D rendering, 1024-1280px widths, keyboard flow through the opened shops. Stall art is approximate vs Figma step 02/03 (no curved banners, no hanging lanterns).

## Scroll walk rebuild (desktop)
- Removed the "Welcome in" sign. Hero now fades out, street fades in, camera starts centred in a street of two continuous stall rows (no end walls in frame).
- Camera pivots around the CSS eye (`transform-origin: 0 0 1500px`), sways toward each stall, then turns ~26 degrees to "enter"; street dims before the shop panel fades in.
- Stall art is still an approximation of Figma 02/03 (flat boxes, flat signs); not pixel-identical.
- Stalls now have curved SVG banners (text on a curve), hanging lanterns, balloons, warm light pools, varied awnings and shelves.
- Entered pose: camera stands beside the stall (x=60, yaw ~61 degrees) looking at its window; the street dims then the panel fades in.
- Stalls restaged like Figma 02: staggered with gaps (About nearest, Sponsors/Organizer/FAQ each a little further back), then decor stalls. Stop depths in `lib/walk-timeline.ts` `STOP_Z`, stall list in `street-scene.tsx` `ROWS`.
- Stalls/balloons are only mounted while the camera can see them (`Stands`, keyed off the current stop via `eyeZ`).
- Stall depths bunched toward the start (About 1000, Sponsors 900, Organizer 0, FAQ -250) and street narrowed (x offset 360) to match Figma 02 framing.
- Stalls are rotated 28 degrees toward the camera (`TILT` in street-scene.tsx); street widened to x=520 and start view pulled back so signs read like Figma 02. Entered pose: camera ~1000 units out along the stall's facing, yaw 62, looking at it head-on.
- Walk engine re-finds its DOM nodes if they were replaced (hot reload), instead of writing to detached elements.
- Camera finishes turning to the stall (first 60% of the enter phase) before the shop panel opens; banners lowered with ropes and their text centred on the curve.
- Stalls packed into near-continuous rows (about 100 unit gaps, x offset 460); stop depths now About 1000, Sponsors 900, Organizer -240, FAQ -340.
- Stall depths now from Figma 02 layer sizes (frame 30:291): About/Sponsors near pair, Organizer/FAQ ~2.7-2.9x further, six smaller stalls then the gate at z=-3400; start camera pulled back (cz 1100); ground plane shrunk to 2600x9000.
- Stalls now run in a continuous staggered row (About/Sponsors, two fillers, Organizer/FAQ at z -460/-620, then fillers to the gate); no big gap. Firefox fix: shelf SVGs wrapped in a 3D-transformed div (Firefox flattens bare SVG inside preserve-3d); ground split into 3 planes, gate glow layer shrunk. Entry detail: goods on counters. Pacing: walk .8, enter .8, hold .7, exit .4. Mobile: smaller logo, 44px menu button and footer links. Scroll cue raised.
- Stalls now use the Figma stall art (30:678 About, 30:713 Sponsors): parts downloaded, merged into one SVG each (filters stripped), rasterized to public/market/stalls/{about,sponsors}.png. Each stall is a flat plane tilted 30deg toward the street with the label as SVG textPath over the banner; entry camera retargeted (yaw 30). Old CSS stall (shelves, counter, awning) removed.
- Street walk now starts at 768px wide (was 1024): half-screen windows keep the 3D street. The 3D view scales to min(1, width/1440); shop panels shrink to fit short windows (min 0.5). Entry camera pulled back (80px/461) so the whole stall frames under the header.
- Firefox fix: perspective moved from the CSS `perspective` property into the camera transform (perspective(1500px) translateZ(1500px) rotateY translateZ(-1500px) translate3d). Firefox resolved the property at the sticky stage unscrolled position, so the vanishing point was off by the scroll distance in the live window (not visible in Firefox screenshot API). Verified with real-screen captures of a windowed Firefox 153.
- Stalls are billboards facing the camera (--yaw var set by the engine) instead of tilted planes; STALL_X=360; start camera pulled in (cz 600) so About/Sponsors match Figma size; filler stalls scaled 0.62; banner label path extended so long labels (Organizer) fit.
- Paper Walkthrough repair (CLAUDE-PAPER-WALKTHROUGH.md): camera poses now derive from one STOP_WORLD table and only move forward (no approach-then-retreat; About/Sponsors turn in place); start cz 800, approach/open depth 1150/950. Stalls are plain art planes (no yaw counter-rotation), distinct Organizer/FAQ art (public/market/stalls/{organizer,faq}), lantern pool lies on the floor (y 220), culling uses the stops either side so nothing pops. Landing: two columns from lg, map capped by window height below lg, hero scales to fit between md and xl. Engine: per-shop fit, ResizeObserver/fonts re-measure, jumps snap (no easing, no CSS smooth scroll), queued frames cancelled below md, same stop kept across the 768 breakpoint, reduced motion keeps a still scene, trail is inert when hidden, map/street cross-fade on one window. ShopFront scrolls inside from md. New: `npm run check:walk` (timeline regression: panel open at each hold, continuity, entry never shrinks).
- Street now drawn from Figma frame 32:1188: stalls, light strings and backdrop exported to public/market/street/, placed in 3D at their drawn depth (lib/street-art.ts) so the start view matches the frame; floor redrawn with the frame's colours and lines; balloons, glowing gate and hand-built SVG stalls removed; open-shop veil lightened 0.88 -> 0.15 as in the design. Walk logic unchanged; STALLS coordinates and camera distances rescaled for the new stall size.
- Stalls are now 3D boxes (walls, counter, awning, roof) generated from the Figma frame by `python3 -I scripts/street-stalls.py` (source: design/street-frame.svg, output: lib/street-stalls.ts + public/market/street/*.svg).
- Walk: go up beside the stall, turn 72 degrees while stepping back, then the panel opens. Turn phase lengthened (SEG.enter 1 -> 1.4). The row across the aisle is hidden past 40 degrees of turn.
- Memory: the first 3D version coincided with an out-of-memory desktop crash during a Firefox test. Plain walls are now solid boxes, stall art is rasterized at 1.5x, floor and sky layers are smaller.
- Replaces the generated-SVG stalls above: booths are now rectangular CSS boxes with full side walls (components/street/booth.tsx, layout and colours in lib/booths.ts). The generator, its source SVG and stall art were removed.
- Order down the street: About, Sponsors, filler booths, Organizer, FAQ, so the camera only moves forward.
- Walk: one continuous move that turns 63.4 degrees, leaving the booth square to the camera, with a shorter focal length at the stop so the whole front fits.
- Second market row behind the booths (tents, food trucks, palmettos under light strings; components/street/market-back.tsx, placement in lib/booths.ts) and a lit entrance gate at the end of the street.
- Lag fix: the whole street is mounted once (no adding booths per stop, which froze frames for 170-265 ms at 4x CPU throttle) and has fewer filler booths and back-row items.
- The small palmettos are drawn after the palmetto on the South Carolina flag.
