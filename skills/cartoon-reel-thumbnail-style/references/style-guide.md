# Visual Style Guide: Cartoon Reel Thumbnail Posters

This is the reusable design grammar observed in the supplied reference grid. It is not a tracing guide.

## Core formula

`short headline + one exaggerated action + one readable setting + saturated color blocks + bold contour + expressive face`

The frame should behave like a tiny poster. A viewer should understand the topic, emotion, and joke without needing a caption.

## Composition

| Layer | Direction |
| --- | --- |
| Canvas | Use 9:16 portrait. Keep comfortable margins around the headline, face, and hands. |
| Headline zone | Use the upper roughly 15–25% for two or three lines. Make one keyword largest. |
| Focal zone | Put the main character or object in the middle-to-lower center, often oversized. |
| Support zone | Add one or two secondary figures or props at the sides or lower corners. |
| Background | Use two to four large planes or recognizable shapes, not a detailed realistic environment. |
| Depth | Separate foreground, midground, and background through scale, overlap, and value contrast. |
| Motion | Use arrows, speed marks, rays, bubbles, or impact bursts only to direct attention. |
| Footer | Optional small badge, label, price, or product name; never let it compete with the headline. |

Preferred staging is a triangle: headline at the top, focal face/action in the center, and supporting prop or consequence below.

## Character grammar

- Rounded, simplified bodies with slightly oversized heads or hands.
- Faces built from a few strong shapes: large eyes, bold brows, small nose, open mouth, cheeks, and a dark hair or hat mass.
- Emotion pushed through eyelid angle, eyebrow height, mouth shape, body lean, and hand position.
- Distinct silhouettes created through headwear, hair shape, body width, clothing color, and pose.
- Thick dark outlines around important contours; selective interior detail.
- Small asymmetries or costume details to make new characters memorable.

Useful pose verbs: point, clutch, sprint, peek, wobble, present, recoil, celebrate, hide, chase, spill, and freeze.

## Color and lighting

Use a compact, high-saturation palette:

- electric cyan or sky blue for open space and cool clothing;
- lime or leaf green for vegetation and accents;
- warm yellow and orange for headline emphasis, sun, dust, and energy;
- red or magenta for danger, surprise, or key props;
- deep navy, charcoal, or near-black for contours, shadows, and text outlines;
- cream or white for headline fill and eye highlights.

Use strong upper-left or top-front light. Give characters a bright key plane, a colored shadow plane, and a few small highlights. Background glow or sunburst is allowed, but faces and headline remain the sharpest elements.

## Typography

The headline is part of the illustration, not a caption:

- uppercase chunky display sans lettering;
- two or three lines with intentional breaks;
- one or two words emphasized by scale or color;
- thick near-black outline, warm yellow/orange fill or highlight, and subtle shadow or extrusion;
- optional red, blue, or cream label only when it helps organize the message.

Avoid thin fonts, long sentences, low-contrast text, or text over a busy face. If the image model renders words poorly, generate a clean reserved headline area and typeset the exact text afterward.

## Environment shorthand

Choose only the shapes that identify the place:

- farm or field: crop rows, hut, path, sun, basket, or tool;
- market or street: awning, sign, stall, cart, product stack, or pavement;
- school or office: desks, board, uniform colors, papers, or doorway;
- coast or village: palms, water, bamboo, roofline, boat, or dirt path;
- kitchen or food scene: oversized dish, pot, counter, ingredient, steam, or utensil.

Prefer graphic simplification over photorealistic texture. The setting supports the gag; it should not become the subject unless explicitly requested.

## Batch consistency

Lock these across a series:

```text
canvas: vertical 9:16
line: bold dark contour, simplified interior lines
headline: uppercase block lettering, heavy outline, warm highlight
palette: saturated cyan + lime + yellow/orange + red/magenta + deep navy
light: strong upper-left key light
read: one focal character, one action, one punchline
```

Change the subject, setting, pose, props, and headline wording between episodes. Reuse a badge, mascot, or framing device only when it is the user's own series asset.

## Negative prompt

```text
photorealistic rendering, realistic human anatomy, dull muted palette, thin outlines, tiny unreadable
headline, long paragraph text, cluttered background, multiple competing focal points, generic stock
characters, copied logo, social-media interface, watermark, exact recreation of a reference image,
recognizable existing character, copied headline, cropped face, cropped hands, illegible letters,
random extra limbs, duplicate characters, muddy shadows
```

## Originality check

Broad traits such as poster layout, saturated cartoon color, bold lettering, and expressive anatomy are reusable. Change the actual headline, character identities, clothing, props, environment, action, camera staging, and punchline. Do not use the reference page's name, profile elements, or exact wording as if they were the user's assets.
