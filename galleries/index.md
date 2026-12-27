# Asset gallery history

Each file is a self-contained snapshot of every drawable in the game as of
that commit -- backgrounds, heroes, props, world sprites, obstacles, pickups,
the style matrix, and HUD bits. From 2026-09 a snapshot is two files: the
gallery itself and a Lab page holding that commit's open bake-offs, linked
to each other at the top. Open one directly in a browser -- no server
needed. Zoom, filter by name, and click any tile to save it as a PNG.

These render by calling the real draw functions, so a snapshot cannot drift
from the source it was built at.

Written by `tools/archive-gallery.js`, on pushes to `main` that touch art.
It keeps the last snapshot of each week plus every snapshot from the last
seven days, so an iteration in flight keeps all of its steps while older
history thins to one a week. Do not edit by hand.

For the actual running game instead of isolated drawables, see
[screens.html](screens.html) -- every UI screen and cabinet, portrait and
landscape side by side. It is a live snapshot, regenerated on demand with
`npm run gallery:screens`, not one entry per commit.

| Date | Commit | Gallery | Lab | Change |
| --- | --- | --- | --- | --- |
| 2026-07-26 | `716e8e8` | [2026-07-26-716e8e8.html](2026-07-26-716e8e8.html) | -- | Add offline MIDI export and rendering tools |
| 2026-08-02 | `136ef1c` | [2026-08-02-136ef1c.html](2026-08-02-136ef1c.html) | -- | Archive published build 48bef85 |
| 2026-08-05 | `fd28b2e` | [2026-08-05-fd28b2e.html](2026-08-05-fd28b2e.html) | -- | Add mixer voice editor enhancements and tutorial script |
| 2026-08-16 | `c680f60` | [2026-08-16-c680f60.html](2026-08-16-c680f60.html) | -- | Archive published build 414ae37 |
| 2026-08-20 | `4db943a` | [2026-08-20-4db943a.html](2026-08-20-4db943a.html) | -- | Refactor TNGR-2 Chorus Handling and Improve Note FX Logic |
| 2026-08-30 | `f3ebb18` | [2026-08-30-f3ebb18.html](2026-08-30-f3ebb18.html) | -- | Layout parity: fingerprint generation, not the hero's frame |
| 2026-09-06 | `71a8e7d` | [2026-09-06-71a8e7d.html](2026-09-06-71a8e7d.html) | [bake-offs](2026-09-06-71a8e7d-lab.html) | Archive published build f7d5dae |
| 2026-09-10 | `58262f8` | [2026-09-10-58262f8.html](2026-09-10-58262f8.html) | [bake-offs](2026-09-10-58262f8-lab.html) | Refactor character editor and gallery to remove Rusty as a guest hero |
| 2026-09-20 | `6e67727` | [2026-09-20-6e67727.html](2026-09-20-6e67727.html) | [bake-offs](2026-09-20-6e67727-lab.html) | Archive published build 0862cd5 |
| 2026-09-27 | `833af42` | [2026-09-27-833af42.html](2026-09-27-833af42.html) | [bake-offs](2026-09-27-833af42-lab.html) | feat: add audio reports functionality and UI updates |
| 2026-10-04 | `c25625e` | [2026-10-04-c25625e.html](2026-10-04-c25625e.html) | [bake-offs](2026-10-04-c25625e-lab.html) | feat: add new Banger report and section effects functionality |
| 2026-10-11 | `906ea68` | [2026-10-11-906ea68.html](2026-10-11-906ea68.html) | [bake-offs](2026-10-11-906ea68-lab.html) | Add WASM audio engine kernel implementations in JS and C, along with a probe for browser compatibility |
| 2026-10-18 | `9cee3fd` | [2026-10-18-9cee3fd.html](2026-10-18-9cee3fd.html) | [bake-offs](2026-10-18-9cee3fd-lab.html) | Add vacuum robot bakeoff feature with candidate designs and animations |
| 2026-10-25 | `1420a5a` | [2026-10-25-1420a5a.html](2026-10-25-1420a5a.html) | [bake-offs](2026-10-25-1420a5a-lab.html) | Update strum directions in gravity and hub remixes for consistency |
| 2026-11-01 | `7948a3f` | [2026-11-01-7948a3f.html](2026-11-01-7948a3f.html) | [bake-offs](2026-11-01-7948a3f-lab.html) | Refactor flight state sound handling and pellet rendering; add relic candidates for archive bake-off |
| 2026-11-08 | `1d3f9cf` | [2026-11-08-1d3f9cf.html](2026-11-08-1d3f9cf.html) | [bake-offs](2026-11-08-1d3f9cf-lab.html) | Archive published build 02dc3cf |
| 2026-11-15 | `44e0db0` | [2026-11-15-44e0db0.html](2026-11-15-44e0db0.html) | [bake-offs](2026-11-15-44e0db0-lab.html) | Archive published build 5e02394 |
| 2026-11-22 | `26fc73b` | [2026-11-22-26fc73b.html](2026-11-22-26fc73b.html) | [bake-offs](2026-11-22-26fc73b-lab.html) | Archive published build 75b1fb2 |
| 2026-11-29 | `0553d44` | [2026-11-29-0553d44.html](2026-11-29-0553d44.html) | [bake-offs](2026-11-29-0553d44-lab.html) | Archive published build 1c3f474 |
| 2026-12-06 | `fad5fe9` | [2026-12-06-fad5fe9.html](2026-12-06-fad5fe9.html) | [bake-offs](2026-12-06-fad5fe9-lab.html) | Archive published build 118f773 |
| 2026-12-13 | `c465bae` | [2026-12-13-c465bae.html](2026-12-13-c465bae.html) | [bake-offs](2026-12-13-c465bae-lab.html) | Archive published build cf1fc33 |
| 2026-12-20 | `a47a905` | [2026-12-20-a47a905.html](2026-12-20-a47a905.html) | [bake-offs](2026-12-20-a47a905-lab.html) | Archive published build e512212 |
| 2026-12-27 | `f20b870` | [2026-12-27-f20b870.html](2026-12-27-f20b870.html) | [bake-offs](2026-12-27-f20b870-lab.html) | Archive published build c3ed5d1 |
