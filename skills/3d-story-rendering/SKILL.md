---
name: 3d-story-rendering
description: Plan and build reusable 3D story scenes in Three.js, including settings, characters, props, cameras, lighting, animation, and render validation for vertical videos.
---

# 3D Story Rendering

Use this skill when a story needs a 3D setting, character, prop, environment, camera sequence, or render-ready scene plan. It is the repository's native Three.js workflow for building the world behind a Short; it complements the editing and cartoon-thumbnail skills.

## Renderer boundary

The current repository renders browser-based Three.js scenes and exports through FFmpeg. Do not claim Blender support unless Blender files, scripts, and a Blender command-line render path are actually added to the project. If Blender is requested but unavailable, provide a renderer-neutral asset plan and report the missing dependency.

## Workflow

1. Convert the story into a scene brief: story beat, setting, time of day, mood, focal subject, characters, props, camera intent, and required text.
2. Create an asset manifest before coding. Mark each asset as `hero`, `support`, `set-dressing`, `background`, or `overlay`, and record whether it is custom, imported, procedural, or a temporary stand-in.
3. Build the environment in depth layers: background atmosphere, midground architecture or landscape, foreground framing, and a clear hero area for the action.
4. Build each character as a reusable `THREE.Group` with a stable origin, readable silhouette, named parts, simple materials, and a small pose or expression API. Use primitives or low-poly stand-ins when a custom model is not available.
5. Build props as independent reusable groups. Give interactive or story-critical props stable names, dimensions, materials, and animation hooks.
6. Create a camera rig with a target point, safe framing for 9:16, and explicit shot changes. Keep faces, hands, captions, and the main action inside the crop-safe area.
7. Add lighting by purpose: key light for the subject, fill or world light for readability, rim or accent light for separation, and optional impact light for a reveal. Do not use lighting to hide unclear geometry.
8. Animate story beats rather than random motion. Tie camera moves, character poses, prop actions, caption reveals, and impact effects to the timestamp plan.
9. Render a 5-second test first. Inspect composition, silhouette, material readability, clipping, frame pacing, caption safety, and audio sync before rendering the full Short.
10. Keep the scene modular so the setting, character, or prop can be replaced without rewriting the timeline.

## Three.js structure

Prefer clear modules and names such as:

```text
scene/
  createEnvironment.ts
  createCharacters.ts
  createProps.ts
  createCameraRig.ts
  createLights.ts
  animateStory.ts
  renderPlan.json
```

Use `THREE.Group` for asset roots, `userData.assetId` for stable identity, and explicit functions such as `setPose`, `setExpression`, `setPropState`, and `focusCamera`. Reuse materials and geometries when practical, and dispose of temporary resources when a revision replaces them.

## Output contract

For a 3D story request, produce:

- a scene brief;
- an asset manifest for settings, characters, props, and overlays;
- a timestamped camera and action plan;
- a render-ready Three.js scene or implementation plan;
- the 5-second test render before the long render;
- a short note of unavailable assets, stand-ins, or missing dependencies.

Read [references/scene-planning.md](references/scene-planning.md) for the scene-brief schema, asset tiers, and a worked example.

## Quality checks

- The story action is understandable from the camera framing alone.
- The setting establishes place and mood without stealing focus from the subject.
- Characters have distinct silhouettes, readable faces, and intentional poses.
- Props have a story purpose or support the setting; remove decorative clutter.
- Camera, lighting, and materials remain legible in a vertical 1080x1920 crop.
- Asset names and module boundaries make revisions safe and reusable.
- The 5-second test has been inspected before any final long render.
