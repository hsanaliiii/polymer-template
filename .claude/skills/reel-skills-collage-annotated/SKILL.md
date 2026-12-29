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
- `kit/optics.js`: optional optics layer (bloom, lens flare, specular, motion blur, glass, parallax, contrast/saturation, tint/tone, depth haze, grain, chromatic aberration, clarity, refraction). See "Optics layer" and the glossary below.
- `kit/shade.js`: optional shading layer (directional light, shadow side, rim light, cast shadow, AO). See "Shading layer" below.
- `kit/camera.js`: optional camera layer (push-in, depth stack, dolly zoom, camera shake, 3D card, orbit, light leak, focus rack). See "Camera layer" below.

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
| `hi`, `hiCol` options of `shadeDraw` / `shadeFig` | soft **highlight** on the side facing the light (the opposite of shade), 0 to 0.6 | a sunlit or fire-lit hero, a polished prop |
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

## Optics layer: bloom, flare, specular, motion, glass, colour, grain, lens faults, refraction (use only where it helps)
`kit/optics.js` holds camera and post effects that polish, lens and shade do not cover. Paste it after them. It needs `W`, `H`, `RS.mk`, `RS.rng`. All of it is deterministic: grain changes per frame from the frame index, not from `Math.random`.

Hook the post effects in through `optFx(g, k, mood)` right after `polish` in the same `after` hook, with extra keys in the same `MOOD` object:

```js
after: (g, k) => { if (COVER) return; const m = MOOD[k.beat.id]; polish(g, k, m); optFx(g, k, m); },
const MOOD = { s4: { grade: 'night', bloom: 0.4, flare: [980, 120] }, s9: { grade: 'warm', grain: 0.07, post: { contrast: 1.1, saturate: 0.9 } } };
```

| `optFx` key | Effect | Typical value |
|---|---|---|
| `bloom` | glow/bloom over the whole frame: bright areas bleed softly | `0.3` to `0.5`, or `{ a, px, thr }` |
| `flare` | `[x, y, a, 'r,g,b']` lens flare from a light source: ghosts toward the centre, ring, anamorphic streak | on the sun, a portal, a stage light |
| `spec` | `[[x, y, r]]` specular glints that twinkle | eyes, metal, wet surfaces, gems |
| `post` | `{ contrast, saturate, bright, hue, sepia }` colour post | `contrast: 1.1`, `saturate: 0.8` |
| `tint` | `['r,g,b', a]`: colour mixed with white (pastel, soft) | dreams, memories, cute scenes |
| `tone` | `a`: colour mixed with grey (muted, quiet) | sad or serious moments |
| `clarity` | high-pass sharpening, 0 to 1 | a reveal, a detail shot |
| `ca` | chromatic aberration in px (red/blue fringes, stronger at the frame edge) | shocks, glitches, `2` to `4` |
| `vigL` | light vignette (white edges) | dreamy or heavenly scenes |
| `grain` | film grain | `0.05` to `0.1`, vintage or night |

Functions to call inside a scene:

| Function | Effect |
|---|---|
| `glowDot(g, x, y, r, col, a)` | glow at one point (neon, eyes, magic) |
| `lensFlare(g, x, y, { a, col, t })` | lens flare, called directly |
| `specular(g, x, y, r, { t, seed })` | one specular glint |
| `motionBlur(g, (c) => fig(c, ...), { dx, dy, n })` + `speedLines(g, x, y, w, h, { t })` | motion blur smear behind a fast figure, plus speed lines |
| `glassCard(g, x, y, w, h, { px, tint })` | Gaussian blur glass panel (glassmorphism) that blurs what is behind it |
| `blurAll(g, px, a)` | Gaussian blur over the whole frame |
| `layerP(g, k, d, (c) => layer(c))` / `plx(k, d)` | parallax: depth `d` 0 = far (barely moves), 1 = near (moves most) |
| `hazeLayer(g, (c) => far(c), { d, col })` / `hazeBand(g, y)` | haze/fog by depth: far layers fade toward the fog colour; mist on the horizon |
| `vignette(g, a, { light })` | dark or light vignette |
| `refractWave(g, x, y, w, h, { amp, t })` | refraction as waves: water, heat haze, rippled glass |
| `refractLens(g, x, y, r, { z, flip })` | refraction through a crystal ball or droplet: magnified, rim shine |
| `post`, `tintWash`, `toneWash`, `grain`, `chroma`, `clarity`, `bloom` | the same post effects as the `optFx` keys, called directly |

Rules:
- **Only where needed, one or two per scene.** A frame with bloom, grain, aberration and flare at once looks broken. Pick the effect that tells the moment.
- **Never on text the viewer must read.** Post effects run in the scene buffer, so the caption is safe. Fact cards drawn in the scene are not, so leave those scenes without them.
- **Keep the user's characters readable.** `ca` above 4, `tone` above 0.35 and `post.saturate` below 0.6 start to hide the sprite.
- **Cost.** `bloom`, `chroma`, `clarity`, `glassCard`, `refract*`, `post` and `hazeLayer` each copy the whole frame (chroma does it four times). Render at `scale=1.5` as usual and expect slower renders when they are used a lot.

## Camera layer: 2.5D/3D camera moves, 3D cards, light leak (use only where it helps)
`kit/camera.js` gives the flat collage a sense of depth and a moving camera. The ideas come from HyperFrames registry blocks (camera-rig-depth-stack, camera-dolly-zoom, camera-shake, organic-light-leak-overlay, orbit-card), rewritten for canvas 2D. Every function depends only on `t`, so seeking and rendering always give the same frame.

| Function | What it does | Good for |
|---|---|---|
| `camPush(g, k, fn, { to, cx, cy, t0, dur })` | slow eased zoom towards a point over the beat | introducing a character, a reveal |
| `depthStack(g, k, [[d, fn], ...], { push, pan, tilt })` | camera moves forward and sideways; near layers (d 0) move more than far ones (d 1) | openers, entering a place |
| `dollyZoom(g, k, bgFn, fgFn, { amt, t0, dur, blur })` | background grows while the subject stays the same size (vertigo) | "realising", memory returning, shock |
| `camShake(g, t, fn, { amp, rot, t0, dur })` / `shakeOff` | shake made from summed cosines, decays after `t0` | earthquakes, impacts, collapses |
| `card3D(g, x, y, w, h, draw, { ry, rx, z, gloss, shadow })` | anything drawn in `draw(c)` (centred on 0,0) turned in real perspective, with a gloss sweep and a soft floor shadow | chapter cards, name tags, photos |
| `orbitY(t, amp, speed)` | gently swinging angle for `card3D` | floating cards |
| `lightLeak(g, t, { a, side, col })` | warm light leaking in from the frame edge (screen blend) | warm, nostalgic, family moments |
| `focusRack(t, t0, dur, px)` | returns [front blur, back blur] while focus moves | pass to `bgBlur` / `dof` |

Default for every new project (user request, Dec 2026), on top of the camera layer below. Recipes (paper texture, grain hold, letter drop, elastic sticker pin, breathing, stop-motion jitter, hand-drawn circles and highlighter, sticker edge, tape) are in `references/texture-motion-notes.md`:
- Texture: per-frame film grain (`optFx` `grain`), paper or card texture, light halftone, torn edges on cut-outs.
- Motion inside the picture (not the camera): idle "breathing" on character sprites (scale about 1%, slight sway), stop-motion jitter on collage pieces (1 to 2 px every few frames, from t, not random), wave or displacement only on water, fire, cloth or heat in the background. Never warp the user's character art.
- Sound: real CC0 SFX (Freesound) for paper, tape, scissors, page flips and per-scene ambience; Creative Commons music (Openverse) instead of procedural BGM when a track's licence fits, with credit in the description if required; BGM ducking under the voice, light reverb/EQ on the voice, SFX panned to the object's position. No ElevenLabs unless the user asks (quota).

Sound defaults for every new project (user approved, Dec 2026):
- **CURRENT DEFAULT (user, Dec 2026, approved on videos/chisaki-wni v4; overrides every music, ambience and SFX-count line below):**
  - **BGM: one soft, cozy track matching the topic** (e.g. warm no-drum piano for lore/emotional, light acoustic for slice-of-life, quiet jazzy/noir piano or calm mysterious ambient for thriller/satire, never epic or busy), looped for the whole video, HEADPHONE-SAFE (user: the old 0.16 level was too loud on a headset, fine on speakers): `MUSICG=0.10; DUCK=3; AMBDUCK=0; DIPS=[]`, `MUSICAF='loudnorm=I=-18:TP=-2,highpass=f=140,lowpass=f=5000,stereotools=slev=0.55'` (cuts the harsh top and boomy bass, narrows the stereo to about half), `def MUSIC(ST,D): return [(0,D,'mu_xx',idx,-2)]`. Bus about 25 dB under the voice, a gentle 3 dB duck under speech only (no dips). Skip AI-music titles; credit it. Reference spec: `scripts/sound-spec-headphone-safe.py` (from videos/chisaki-wni). `scripts/sound-mixer.py` reads `MUSICAF` (falls back to plain loudnorm).
  - **No ambience bed** (`AMB={}`): a constant crickets/room tone reads as "constant SFX" to the user.
  - **SFX on every visual event, nowhere else**: lightning appears, explosion/impact, scissors, an object appearing (mirror, phone), birds/rats moving, a strike-through line. Short and synced to the word that shows it.
  - **Soft accents on the twist, key words and the punchline** (low boom for twists/punchlines, sparkle for uplifting lines, pencil for a strike-through), 2 to 4 dB quieter than event SFX. None on the closing comment line.
  - Typical count: about 10 to 14 in a 4-minute video, about 4 to 6 in a Short. No paper/tape foley, no chapter-start hits, no whoosh. Master -14 LUFS (linear gain + limiter). Check every ambience-like file for horns, sirens or bass before use. Reference spec: `scripts/sound-spec-headphone-safe.py` (ACC list of events + accents, MUSIC one track, MUSICAF filter).
- Music changes per chapter by mood (calm prolog, tense conflict, warm family, big skills); search Openverse per mood (ambient, tension, epic orchestral, piano sad) and crossfade 1 to 2 s on the chapter card. Cut tracks on a phrase end, not mid-phrase.
- Music follows the story by choice of track per chapter, not by volume moves; keep the level steady.
- Three layers: ambience bed per location (waves, wind and insects, cave drips and echo, crowd), music in the middle, accents on top.
- SFX variety: 3 to 5 different Freesound files per sound type, rotated, each with a small pitch shift; collage foley in sync with the picture (paper slide for cards, tape tear for labels, paper crumple on scene change, pencil scratch for drawn lines), soft, accents only; character sounds (low hum and metal clank for mechs, crackle for lightning, rumble for quakes), short with clean tails.
- Space: far objects get more reverb and less level; pan SFX to the object's position on screen.
- Mix (older rule, superseded for BGM level by the CURRENT DEFAULT above): BGM steady and quiet, no music dips; strong ducking pumped up and down, so keep it at the gentle 3 dB of the default, master reached by one linear gain to -14 LUFS plus a limiter, never a dynamic loudnorm on the whole mix. Low hit at each chapter start.
- Licences: Freesound CC0 (CC-BY allowed with credit); Openverse only tracks that allow commercial use, skip NC. Write every credit and source link into youtube-upload.txt. If Openverse rate-limits (429), retry with pauses and cache results; fall back to Freesound music or procedural BGM.
- Default pipeline for every new project (user approved after videos/kisame-wni): real Freesound music, ambience and foley via the two scripts below instead of procedural BGM and `stems.mjs`; procedural BGM only if freesound.org cannot be reached. Credits go into `audio-credits.txt` and a KREDIT AUDIO block at the end of youtube-upload.txt; skip tracks titled as AI music.
- Tools (first used on videos/kisame-wni): `scripts/freesound-fetch.py OUTDIR queries.json` pulls CC0 previews from the freesound.org search page (no API key; Openverse anonymous search is only 10 a day) and writes `manifest.json` for credits. `scripts/sound-mixer.py PROJ cues.json spec.py mix.wav` (with `AUD=OUTDIR`) builds music per chapter, ambience per beat, rotated and pitch-shifted SFX accents panned by `(line, word, kind, pan, dB)`, music dips before key lines, ducking and the -14 LUFS master, and writes `mix.wav.credits.json`. `scripts/sound-spec-example.py` is the Kisame spec to copy. A clip that is quiet throughout can come back empty after `silenceremove`; the mixer then decodes it without trimming.

Default for every new project: use the camera layer (depth stack or push-in on openers, a 3D chapter card, a light leak on warm moments, shake only on impacts), and vary the scene changes quietly: silent fade, focus-blur resolve or a slow camera push across the cut. No whoosh on transitions.

Rules:
- One camera move per scene at most, and never on a fact card. Keep `card3D` angles small for text (under about 0.5 rad) so it stays readable; flip a card by drawing the back face when `ry` passes π/2 (see `flipName` in videos/edith-lore/story.js).
- Wrap the whole scene in the camera function, not the caption: captions stay still.
- `camShake` only for 1 to 2.5 seconds after a named word (`t0: wAbs(i, 'gempa')`), then it settles.
- `dollyZoom` pulls the background beyond the frame, so draw backgrounds that overfill (the usual -400 to 2400 fills).
- Light leak works best through the after hook: `if (m?.leak) lightLeak(g, k.t, { a: 0.4 })`.

## Visual vocabulary: which tool makes which effect
Use this table to turn a request in plain words into code.

| Term | Meaning | Tool |
|---|---|---|
| Highlight | brightest part, hit straight by the light | `shadeFig(..., { hi })`, `shadeProp` (`hi`) |
| Shadow | dark shape cast onto another surface | `castFig`, `castShadow`, `contactShadow` |
| Shade | dark side of the object itself, away from the light | `shadeFig` / `shadeDraw` (`dark`, `light`) |
| Glare | light so strong it washes out detail | polish `glare`, `glowDot` |
| Lens flare | ghosts and streaks from light entering the lens | `optFx` `flare`, `lensFlare` |
| Glow / Bloom | soft light bleeding out of bright areas | `optFx` `bloom`, `glowDot`, `glowAt` |
| Specular | small sharp reflection point on shiny or wet surfaces | `optFx` `spec`, `specular` |
| Push-in / dolly | camera moves closer to the subject | `camPush`, `depthStack` (`push`) |
| Dolly zoom (vertigo) | background stretches while the subject stays still | `dollyZoom` |
| Camera shake | handheld or impact wobble | `camShake`, `shakeOff` |
| 3D card / orbit | flat card turned in perspective space | `card3D`, `orbitY` |
| Light leak | warm light spilling in from the edge of the frame | `lightLeak` |
| Focus rack | focus moves from front to back | `focusRack` + `bgBlur` / `dof` |
| Ambient occlusion | soft dark where surfaces meet | `aoBand`, `shadeProp` (`ao`) |
| Depth of field | how much of the image is sharp | lens `dof`, `bgBlur`, `afocus` |
| Bokeh | soft discs of out-of-focus light | lens `bokeh` |
| Motion blur | smear from fast movement | `motionBlur`, `speedLines` |
| Gaussian blur | even soft blur, glassmorphism | `blurAll`, `glassCard`, `bgBlur` |
| Tilt-shift | selective focus that makes a scene look like a miniature | lens `macroShot`, `dof({ band })` |
| Parallax | near layers move faster than far ones | `layerP`, `plx` |
| Contrast | difference between lightest and darkest | `optFx` `post.contrast` |
| Saturation | purity of colour | `optFx` `post.saturate` |
| Tint | colour mixed with white (pastel) | `optFx` `tint`, `tintWash` |
| Tone | colour mixed with grey (muted) | `optFx` `tone`, `toneWash` |
| Haze / Fog | far objects fade and lose contrast | `hazeLayer`, `hazeBand`, polish `fog` |
| Vignette | darker (or lighter) edges pull the eye to the centre | polish `vig`, `vignette`, `optFx` `vigL` |
| Grain / Noise | fine film specks | `optFx` `grain`, `grain` |
| Chromatic aberration | red/blue fringes at edges | `optFx` `ca`, `chroma` |
| Sharpness / Clarity | crispness of edges and texture | `optFx` `clarity`, `clarity` |
| Refraction | light bending through water, glass or crystal | `refractWave`, `refractLens` |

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
