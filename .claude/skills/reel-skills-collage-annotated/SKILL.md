---
name: reel-skills-collage-annotated
description: Annotated collage look for vertical (9:16) video. Vintage paper cut-outs, each moving part boxed like an object detector with its animation parameter. Good for: Showing how an animation or system is built. Meta, nerdy, shareable. Not for: Non-technical audiences.
---

# Annotated collage

Vintage paper cut-outs, each moving part boxed like an object detector with its animation parameter.

- **Use it when:** Showing how an animation or system is built. Meta, nerdy, shareable.
- **Skip it when:** Non-technical audiences.

## Files in this folder
- `storyboard.jpg` and `preview.png`: the finished look, six scenes of one example story. Look at both before you plan.
- `story.js`: the code of that example. It is the recipe: palette, textures, drawing functions, staging, caption style, sound.
- `pack.json`: the same facts as this file, as data.
- `kit/polish.js`: optional polish layer (gradient grade, ambience, glare). See "Polish layer" below.
- `kit/lens.js`: optional lens layer (background blur, auto focus, macro, bokeh). See "Lens layer" below.
- `kit/shade.js`: optional shading layer (directional light, shadow side, rim light, cast shadow, AO). See "Shading layer" below.

## Art direction
| Colour | Use |
|---|---|
| `#efdcb4` | chart paper |
| `#33261c` | engraving ink |
| `#b8432c` | hull red |
| `#3f6f6c` | tank teal |
| `#c98f35` | ochre |
| `#ef2b2d` | detector boxes only |

- **Type:** Georgia italic captions on card. Chips in Consolas bold 17 px, written like code: rocket.rotate 75.7.
- **Light:** Soft top-left light, shadows of 5 px under each cut-out.
- **Material:** Parallel engraving lines across every cut-out, denser on the right side for shade. The chart shows compass arcs and small eight-point stars.
- **Camera:** Locked. The page is the frame; only the paper pieces and the labels move.
- **Transition:** Page turn, 0.5 s.
- **Sound:** Lo-fi bed at 92 bpm, a digital blip each time a box locks, against paper snaps.

## The look (keep these in every scene, not only the first)
- Warm vintage palette.
- Red detector boxes with corner handles and black label chips.
- Serif caption, one phrase at a time.

## How it moves
Pieces wobble or rotate; boxes follow them and the label reads the live value (for example fin[0].rotate 4.5°).

## How the example tells a story in this look
Idea: A nineteenth-century star atlas watched by a computer-vision system. Two centuries look at the same rocket and both are right.

| # | Beat | Shot | Action | Camera |
|---|---|---|---|---|
| 1 | **On the pad**<br>"How does a rocket reach orbit?" | Rocket before layered hills, engraved sun with a face | Boxes lock on the rocket and the sun, their values tremble with the motion | Locked |
| 2 | **Inside the tanks**<br>"About 90% of its weight is fuel and oxygen." | Open rocket, 90% in red serif | oxygen.fill and fuel.fill climb from 0.00 to 1.00 exactly as the liquid does | Locked |
| 3 | **Lift-off**<br>"Gas blasts down, so the rocket goes up." | Engraved clouds roll out of the ground line | rocket.y falls while gas.y rises: the two chips show the opposite signs | Locked |
| 4 | **The gravity turn**<br>"Then it tips over, to race sideways." | Star field, two small clouds | rocket.rotate runs to 76 degrees, a red arrow grows with speed.x | Locked |
| 5 | **Staging**<br>"Tank empty? Drop it. Lighter is faster." | Two halves with a box each | stage[0].rotate and stage[1].scale separate into two detections | Locked |
| 6 | **Orbit**<br>"At 7.8 km/s, it falls around the Earth." | Engraved Earth with a dotted ring | orbit.angle counts round, earth.lon drifts, speed above | Locked |

Take the method from it, not the subject: one idea per scene, one thing that changes on screen while the line is read, and a picture that could only exist in this look. Do not put a rocket in a video that is not about rockets.

## Polish layer: gradient, ambience, glare (use only where it helps)
`kit/polish.js` adds one function, `polish(g, k, mood)`. Paste it into the story's IIFE after the helpers, which it needs: `W`, `H`, `RS.rng`. Hook it in with `after`, so it runs inside the scene buffer. That way it follows the creep and the crossfade, and it stays under the caption:

```js
const MOOD = { s3: { grade: 'gold', embers: 30, glare: [[980, 110, 46]] }, s9: { grade: 'night', vig: 0.45, fog: 0.6 } };
RS.define({ ..., after: (g, k) => { if (!COVER) polish(g, k, MOOD[k.beat.id]); } });
```

| Key | What it adds | Typical value |
|---|---|---|
| `grade` | soft-light diagonal gradient: `warm`, `dusk`, `gold`, `night`, `crimson`, `void`, `cool`, `day`; `gs` scales it | `'dusk'`, `gs: 0.6` |
| `vig` | vignette (default 0.35 whenever a mood is set; `0` turns it off) | 0.3 to 0.6 |
| `dust` | slow floating motes (screen blend) | 12 to 24 |
| `embers` | rising glowing sparks, colour `emberCol` | 20 to 40 |
| `fog` | drifting mist band near the ground | 0.4 to 0.8 |
| `rays` | god rays from `[x, y]` (or top-right when `1`) | `1` |
| `glare` | `[[x, y, r, 'r,g,b', streak]]`: bloom, lens streak, star cross and ghost rings, gently pulsing | on a light source |

Rules:
- **Only where needed.** Give polish to light sources (portals, sunsets, lamps, magic), night scenes and climaxes. Leave fact cards, chapter cards and text-heavy scenes without a mood, so they stay clean and readable. A scene with no mood draws nothing.
- **One idea per scene.** Use at most one ambience type (dust, embers or fog) and one or two glares per scene.
- **Put glare on a real light source** that is in the picture. Never put it over a face or a caption.
- **Keep the cover clean.** Skip polish in cover mode, or call `polish` once inside `drawCover` with a fixed `{ t: 1 }`.
- **It is deterministic.** Motion depends only on `k.t` and a seeded RNG, so a re-render gives the same frames.

## Lens layer: blur, auto focus, macro (use only where it helps)
`kit/lens.js` fakes a camera lens on a flat collage. Paste it after the helpers. It needs `W`, `RS.mk`, `RS.rng`. Every function draws into the scene buffer, so its output stays under the caption and moves with the creep and the crossfade.

| Function | What it does | Use it for |
|---|---|---|
| `bgBlur(g, px, (c) => background(c, ...))` | draws only the background, blurred (the background function gets an offscreen context with the same transform) | close-ups and busts, chapter cards: the subject pops |
| `afocus(k.t, t0, from, to, dur)` | auto-focus curve: at absolute time `t0` it hunts (overshoots, wobbles) and locks at `to` | `bgBlur(g, afocus(k.t, wAbs(i, 'word'), 0, 5), ...)`: the focus pulls onto the subject on a spoken word |
| `dof(g, { px, cx, cy, r })` / `dof(g, { px, cy, band })` | post depth of field: everything outside a circle (radial) or a horizontal band (tilt) is blurred | one sharp subject in a busy frame |
| `macroShot(g, k, (c) => detail(c), { z, x, y, band, t0 })` | draws a detail drawn around (0, 0) at zoom `z`, then a tilt-shift; with `t0` the focus hunts first | macro on a prop: a weapon, a mark, an emblem, small objects |
| `bokeh(g, k, { n, seed, col })` | soft out-of-focus light discs drifting in the foreground | stages, city lights, magic scenes |

Rules:
- **Only where needed.** Lens effects work best on close-ups, macro details of one prop, and one focus pull per chapter at most. Never blur a fact card, a label the viewer must read, or the caption area.
- **Times are absolute.** `afocus` and `t0` take song time (`k.t`, `wAbs(...)`, `k.beat.t + 0.2`), not the time inside the beat.
- **Cost.** Each call adds one or two full-frame blurs. Keep it to a few scenes, and render at `scale=1.5` as usual.
- **Combine with polish** in one `after` hook: `polish(g, k, m); if (m?.bk) bokeh(g, k, { n: m.bk })`.

## Shading layer: light, shadow side, rim light, cast shadow (use only where it helps)
`kit/shade.js` gives flat cut-outs and the user's sprites volume and makes them sit in the scene's light. Paste it after the helpers, next to polish and lens. It needs `W`, `RS.mk` and `fig`. Every function is deterministic and draws into the scene buffer, under the caption.

| Function | What it does | Use it for |
|---|---|---|
| `shadeFig(g, 'pose3', x, y, h, { t: k.t }, 'abyss')` | draws the sprite, then darkens the side away from the light, tints it with the room colour and adds a thin rim light on the lit edge; the last argument is a preset name or an options object | a character standing in a strongly lit place: a fire, a portal, a sunset, a dark room |
| `shadeDraw(g, (c) => prop(c, ...), { cx, cy, r, preset })` | the same shading for anything drawn by a function | large props: a throne, a gate, a weapon close-up |
| `SHADE` presets | `day`, `warm`, `night`, `fire`, `abyss`, `holy`; `light` is the direction toward the light source, for example `[-1, -1]` is top left | keep one preset per place so the light stays consistent |
| `contactShadow(g, x, y, w)` | soft oval under the feet | every standing figure in a shaded scene, so it does not float |
| `castFig(g, 'pose3', x, y, h, { t }, { sk, sy, a })` / `castShadow(g, draw, x, y, ...)` | the sprite's own silhouette lying on the floor, skewed away from the light | low sun, torches, portals behind the character |
| `shadeProp(g, path2d, { cx, cy, r, light })` | highlight on the lit side, shade on the other, soft AO along the edge, clipped to a Path2D | drawn props: rocks, pillars, crates |
| `aoBand(g, x0, y, x1, h)` | soft dark band | where floor meets wall, under furniture |
| `lightPool(g, x, y, w, col)` | a pool of light on the floor | under a lamp, a window, a magic circle |

Rules:
- **Only where needed.** Use it where the light tells something: a hero lit red by the Abyss, a figure against a sunset, a dark room with one lamp. Leave calm daylight scenes, fact cards and busts on a blurred background flat.
- **One light per scene.** Match the preset's `light` to where the glow, sun or fire actually is in the background, and put the cast shadow on the opposite side.
- **Do not repaint the user's art.** Keep `dark` at or below 0.5 and `tintA` at or below 0.15, so the character still reads as the image the user sent.
- **Order.** Cast shadow, then contact shadow, then `shadeFig`, then the foreground. Polish (grade, glare) goes on top in the `after` hook.
- **Cost.** `shadeFig` uses two full-frame buffers per call. Shade one or two figures per scene, not crowds.

## Build it
1. Write the script and time it on a real voice or a word list. One sentence per scene.
2. Write a storyboard with shot, action and camera for each scene, like the table above. Show it to the user.
3. Copy `reel-skills-kit/` into the project (it holds the runtime, the renderer and a working template) and follow `reel-skills-kit/template/README.md`. Reuse the drawing functions from `story.js`. The example runs on: Canvas 2D (kit/story-kit.js); FFmpeg. Other ways that work: HyperFrames; cut paper pieces as 2D rig, labels read from the animation values.
4. Render one still per scene and look at each one at full size. Compare with `storyboard.jpg`. Fix before you render the video.
5. Run the QA gate (skill `reel-skills-qa-gate`) and the house rules (skill `reel-skills-house-rules`) before you call it done.

## Pitfalls
- The labels must match the real values, or the joke dies.
- Do not box more than 5 things.
- A macro band that is too narrow blurs the prop it is meant to show: make `band` at least as tall as the sharp part of the detail.
- Polish on every scene flattens the film: if everything glows, nothing does. Check stills with and without it.
- An animated radius that starts from 0 (portals, rings) can go negative with a wobble term, and `ellipse()` then throws IndexSizeError mid-render. Clamp it with `Math.max(0.5, …)`.

- A rim light on the wrong side gives it away at once: `light` points toward the light source, not along the light rays.

## Status
showcase: The rocket story is rendered in this repo, with sound. Nobody has reported a published video in this look yet.
