---
name: automation-skills
description: Create local vertical 3D fact Shorts with Three.js and FFmpeg, using reusable story environments, characters, camera, caption, transition, sound, and impact-edit presets.
---

# Automation Skills

Use this skill to turn a short idea into a polished 9:16 vertical video. Work locally, keep every generated version, and make edits through a readable timeline instead of one-off guesses.

## Core stack

- Node.js 22+
- JavaScript or TypeScript
- Three.js for 3D scenes, camera motion, lighting, and animation
- HTML/CSS or Canvas for overlays and captions
- FFmpeg and ffprobe for composition, audio, subtitles, and export
- Chrome or Edge for previewing browser-rendered scenes

## Operating rules

1. Read `README.md`, `FIRST_PROMPT.md`, and `MY_STYLE.md` before building.
2. Check Node.js, FFmpeg, ffprobe, and Chrome/Edge before rendering.
3. If a dependency is missing, stop and report the official installation source.
4. Use verified facts and provide a short source note in project metadata.
5. Build the scene first, then add camera choreography, captions, sound, and final export.
6. Keep output at 1080x1920 unless another vertical size is requested.
7. Save each revision as `renders/short-v001.mp4`, `v002.mp4`, and so on.
8. Never overwrite a liked version. When the user says “save this”, update `MY_STYLE.md`.
9. Treat reference clips as style references, not material to reproduce verbatim.
10. Do not imitate a living creator’s identity or copy a video shot-for-shot; reproduce general editing techniques.
11. When the brief requests a thumbnail, cover, poster, or title card, read `skills/cartoon-reel-thumbnail-style/SKILL.md` and use it as an optional visual branch. Keep its characters, wording, props, and staging original.
12. When the brief needs a story setting, character, prop, or environment, read `skills/3d-story-rendering/SKILL.md` before building the scene.

## Standard workflow

### 1. Interpret the brief

Capture the idea or fact, audience, character and memorable detail, tone, duration, caption language, 3D setting, character and prop requirements, thumbnail/cover requirement, references, and desired edit intensity.

### 2. Create a fact card

Use this shape:

```json
{
  "claim": "Short verified claim",
  "support": "One-sentence explanation",
  "source": "Source title or URL",
  "durationSeconds": 20
}
```

### 3. Write a timing plan

Use explicit timestamps:

```json
[
  {"at":0.0,"type":"hook","text":"Wait—this animal has three hearts?"},
  {"at":1.8,"type":"scene","camera":"push-in","text":"Meet the octopus."},
  {"at":7.0,"type":"impact","effect":"scale-punch"},
  {"at":12.0,"type":"fact","text":"Two hearts send blood to the gills."},
  {"at":18.0,"type":"payoff","text":"The third heart sends it to the body."}
]
```

### 4. Build the scene

Create reusable modules for subject geometry, background depth layers, lights, camera target, animation loop, particles, glow, and depth haze. Use readable names such as `subject`, `cameraRig`, `captionLayer`, and `impactLight`.

If a thumbnail or cover is requested, use the optional cartoon thumbnail skill for the poster concept or image. It is a separate 2D cover-art direction unless the user explicitly asks for the 3D scene to share the same visual language.

If the story needs a setting, character, or prop, use the 3D story-rendering skill to create a scene brief and asset manifest first. Build reusable `THREE.Group` assets with stable names, clear silhouettes, simple materials, and explicit pose or prop-state hooks.

### 5. Apply editing presets

Convert plain-language feedback into controls:

- `camera.pushIn`: start scale, end scale, easing
- `camera.shake`: amplitude, frequency, duration
- `camera.roll`: degrees and duration
- `caption.reveal`: word, line, or character mode
- `caption.pop`: overshoot and settle time
- `overlay.flash`: color and opacity
- `subject.glow`: color, radius, and pulse
- `transition.swipe`: direction and duration
- `audio.hit`: sound file and gain
- `audio.duck`: lower music under narration

Recommended energetic defaults:

```json
{
  "hook": {"pushIn": [1.0, 1.08, 0.8], "captionPop": 0.18},
  "impact": {"shakePx": 16, "flashMs": 90, "scalePunch": 1.07},
  "caption": {"font": "Arial Black", "stroke": 8, "safeMargin": 72},
  "transition": {"durationMs": 260, "easing": "cubic-out"}
}
```

### 6. Render and inspect

Render a 5-second test before the full Short. Check text legibility, safe margins, audio sync, clipping, and frame pacing. Use ffprobe to verify duration, resolution, frame rate, and audio streams. Show the first version before refinements.

### 7. Handle feedback

Translate feedback into exact changes. For example, “push in slowly at the start” becomes a camera push from 1.00 to 1.06 over 2 seconds; “make the fact hit harder” adds a scale punch, 80–100 ms flash, impact sound, and caption pop.

For thumbnail feedback, translate “make it pop” into concrete changes such as a shorter headline, stronger warm/cool contrast, a larger focal silhouette, or a clearer action. Do not solve it by adding clutter.

For 3D feedback, map the change to a scene layer—setting, character, prop, camera, lighting, or animation—so revisions do not unintentionally rewrite the rest of the Short.

## Deliverables

For each Short, save the scene source, timing plan JSON, audio inputs, render command, final MP4, and `VERSION_NOTES.md`.

When requested, also save the thumbnail/cover prompt or source asset, the exact headline text, and a short composition note.

For 3D story builds, also save the scene brief, asset manifest, camera plan, and render notes.

