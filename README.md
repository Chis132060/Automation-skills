# Automation Skills

A Tideframe-style local skill for generating vertical 3D fact Shorts, building reusable story settings and characters, applying configurable short-form video edits, and optionally creating original cartoon reel thumbnails or cover art.

## Requirements

- ChatGPT desktop with Codex
- Node.js 22+
- FFmpeg and ffprobe on PATH
- Chrome or Edge
- Optional: a local voice tool or recorded narration
- No paid API is required for the base workflow

## Setup

1. Open this repository as a Codex project.
2. Select the strongest available model.
3. Run `node scripts/doctor.mjs`.
4. Install scene dependencies with `npm install`.
5. Use `FIRST_PROMPT.md` to create a Short.

## Editing presets

- `hook`: fast opening push-in and title reveal
- `impact`: camera shake, scale punch, flash, and sound hit
- `float`: slow parallax and gentle motion
- `caption-pop`: word-group caption entrance with bounce
- `glow-reveal`: animated outline or object glow
- `swipe`: directional transition between scenes
- `beat-cut`: cut or punch on supplied beat timestamps

Describe the desired edit in plain language. The skill converts it into a timeline and Three.js/FFmpeg implementation.

## Output

Default output is a 1080x1920 MP4 with H.264 video, AAC audio, burned-in captions, narration and sound effects when supplied, and safe margins for TikTok, Reels, and Shorts.

See `SKILL.md` for the full workflow.

## 3D story-rendering skill

Use `skills/3d-story-rendering/SKILL.md` when a Short needs a 3D setting, character, prop, environment, camera sequence, lighting setup, or render-ready scene plan. It extends the existing Three.js workflow with reusable scene briefs, asset manifests, character and prop hooks, story-driven animation, and 5-second render validation.

## Optional thumbnail skill

Use `skills/cartoon-reel-thumbnail-style/SKILL.md` when a Short needs a thumbnail, cover, poster frame, or title card with bold cartoon storytelling. It captures the reference grammar—vertical poster layout, expressive rounded characters, saturated color, thick dark contours, and oversized outlined headlines—without copying the source page, characters, wording, or exact compositions.

For thumbnail-only requests, use the optional skill without forcing the full fact-card and video-render workflow.

