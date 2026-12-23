---
name: cartoon-reel-thumbnail-style
description: Create original vertical cartoon reel thumbnails, covers, and poster frames with bold headlines, expressive rounded characters, saturated color, and one clear visual joke.
---

# Cartoon Reel Thumbnail Style

Use this optional skill when a Short needs a thumbnail, cover, poster frame, title card, or a 2D visual concept inspired by the supplied cartoon-reel reference. It complements the repository's 3D video workflow; it does not replace the Three.js scene pipeline.

## Reference boundary

Treat the Facebook Reels screenshot as visual reference only. Extract its reusable grammar—portrait poster layout, thick dark contours, expressive rounded characters, saturated tropical color, oversized outlined headline, simple setting, and one readable comedic action. Do not reproduce the page, profile identity, logos, exact characters, exact wording, or any thumbnail shot-for-shot.

## Workflow

1. Parse the brief into subject, punchline, language, headline, setting, characters, mood, and required series elements.
2. Write the joke in one sentence. Simplify it if the action cannot be understood immediately.
3. Compose back to front: background planes, props, characters, headline, labels or motion marks, then lighting and texture.
4. Use a vertical 9:16 canvas and keep the headline, faces, and hands inside safe margins.
5. Give the focal character one exaggerated pose and one unmistakable emotion. Use no more than two supporting characters unless the joke requires a crowd.
6. Keep series tokens fixed across a batch: headline treatment, contour language, palette family, character proportions, and lighting direction. Vary the actual characters, props, setting, action, and wording.
7. If an image tool is available, generate or edit the asset. Otherwise, return a ready-to-use prompt, exact headline text, layout summary, and negative prompt.
8. Review at thumbnail size. The headline, focal silhouette, contrast, and joke must remain readable when reduced.

## Prompt blueprint

```text
Vertical 9:16 social-video thumbnail, original comedic cartoon poster about [SUBJECT/JOKE].
Headline at the top: “[HEADLINE]”, uppercase, short, highly legible, chunky block sans lettering,
cream or white fill, thick near-black outline, warm yellow/orange highlight and subtle offset shadow.
Center the focal character [CHARACTER] performing [EXAGGERATED ACTION] with [CLEAR EMOTION].
Add [0–2 SUPPORTING CHARACTERS] only if they strengthen the punchline. Set the scene in
[SETTING] with [2–4 SIMPLE BACKGROUND ELEMENTS]. Use saturated cyan/sky blue, lime green,
yellow, orange, red, and deep navy; bold dark contours; simplified rounded anatomy; expressive
eyes and mouths; clean shapes with lightly painted texture; strong upper-left light and small
comic rays or spark shapes where helpful. Keep the headline, faces, and action readable at
thumbnail size, with a clear foreground/midground/background hierarchy. Invent original
characters, wording, props, and staging; do not copy any named page, logo, character, or
existing thumbnail.
```

Read [references/style-guide.md](references/style-guide.md) when a detailed art-direction matrix, negative prompt, or batch consistency guide is needed.

## Output contract

For a thumbnail request, return:

- the generated image or one complete generation prompt;
- the exact headline text separately;
- a one-line composition summary;
- a negative prompt when supported;
- any output path or filename used by the repository workflow.

If the user asks only for a thumbnail or cover, do not force the full fact-card, scene-render, or long-video workflow. If the thumbnail is part of a Short, keep the existing 5-second test and approval gate for the video render.

## Quality checks

- One dominant focal point and one clear joke.
- Short, high-contrast headline with intentional line breaks.
- Expressive faces and hands with uncluttered silhouettes.
- Saturated warm/cool palette and readable dark contour.
- Simple environment that supports the joke rather than competing with it.
- Critical text and faces protected from crop-safe edges.
- Original characters, wording, props, staging, and composition.
