# 3D Story Scene Planning

Use this reference when a Short needs a new story world, character, prop set, or camera sequence.

## Scene brief schema

```json
{
  "storyBeat": "What changes during this shot",
  "setting": {
    "place": "market street",
    "time": "late afternoon",
    "mood": "busy but playful",
    "heroElements": ["stall", "hanging sign", "open walkway"],
    "backgroundElements": ["soft buildings", "distant trees"]
  },
  "characters": [
    {
      "id": "main-character",
      "role": "explains the fact",
      "silhouette": "round body, oversized head, bright cap",
      "pose": "points at the prop",
      "expression": "surprised",
      "animation": ["idle-breathe", "point", "recoil"]
    }
  ],
  "props": [
    {
      "id": "hero-prop",
      "purpose": "visualizes the claim",
      "type": "procedural",
      "states": ["hidden", "revealed", "glowing"]
    }
  ],
  "camera": {
    "format": "1080x1920",
    "shot": "medium vertical",
    "target": "main-character face and hero-prop",
    "movement": "slow push-in, then short impact pull-back"
  },
  "lighting": {
    "key": "warm upper-left",
    "fill": "soft cyan world light",
    "accent": "yellow reveal glow"
  }
}
```

## Asset tiers

### Hero assets

The main character, the fact object, or the prop that receives the reveal. Give these the highest silhouette clarity, material contrast, animation detail, and render priority.

### Support assets

Secondary characters and props that clarify the story. Keep their materials and motion simpler than the hero assets.

### Set dressing

Signs, furniture, plants, tools, shelves, street objects, and small environmental details. Use repeated or instanced geometry where possible.

### Background assets

Large low-detail shapes, sky, distant buildings, terrain, and atmosphere. They establish location and depth but should not compete with the action.

### Overlays

Captions, arrows, glows, impact bursts, labels, and other screen-space elements. Keep them outside the 3D world unless the story specifically needs them embedded in the scene.

## Character build checklist

1. Define a silhouette that survives at small size.
2. Choose a stable root at the feet or pelvis.
3. Name major parts: `head`, `torso`, `leftArm`, `rightArm`, `leftHand`, `rightHand`, and any distinctive accessory.
4. Expose only the poses the story needs: idle, explain, point, react, celebrate, recoil, or similar.
5. Make eyes, mouth, brows, and hands readable from the chosen camera distance.
6. Keep materials simple and consistent with the series palette.

If a custom character model is unavailable, create a deliberate stand-in with primitives and clearly record it in the asset manifest. Do not let a temporary stand-in silently become the final asset.

## Environment build checklist

1. Identify the one or two shapes that prove where the story happens.
2. Reserve a clean hero area for the character and prop.
3. Use foreground framing to create depth, but leave a clear caption zone.
4. Separate layers with scale, overlap, haze, and value rather than excessive detail.
5. Add only props that establish place or support an action.
6. Keep the camera path and safe crop in mind while placing geometry.

## Camera and render defaults

```json
{
  "resolution": [1080, 1920],
  "aspect": "9:16",
  "safeMarginPx": 72,
  "camera": "PerspectiveCamera on cameraRig",
  "framing": "face and story prop remain in the center safe area",
  "testRenderSeconds": 5,
  "export": "H.264 MP4 with AAC audio"
}
```

Prefer a small number of intentional shots. A slow push-in, a clear reveal, and a short reaction usually communicate better than continuous camera movement.

## Revision notes

When a user asks for a change, record it against the relevant layer:

```text
setting: add a brighter market sign behind the hero
character: enlarge the eyes and move the pointing hand into frame
prop: add a reveal glow and a visible open state
camera: move target from torso to face + prop midpoint
lighting: reduce background brightness by 15% during the reveal
```

This keeps feedback actionable and prevents unrelated scene parts from changing between revisions.
