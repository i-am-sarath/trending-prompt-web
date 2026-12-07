---
# ─── PROPOSAL (improved version of the existing hidden draft). Not published. ───
# WHY IT IS HIDDEN TODAY: `draft: true` in the repo (added 12 Nov in the commit "Add 8 new prompts as drafts,
#   pending showcase images"). public/uploads/enchanted-forest-knight.png does NOT exist, and there is no
#   public/media/ derivative or src/generated/media.json entry. Flipping draft to false without an image
#   fails the build ("Published prompt ... has no generated image").
# TO PUBLISH: set a real tool name, run the prompt in that model (twice), upload the real output, run
#   scripts/generate-images.mjs, commit media + pins + media.json, then set draft: false.
# IMAGE BRIEF: 4:5 portrait. Consented adult reference, three-quarter pose, helmet off, sword point-down in
#   moss, dark engraved steel armour, green cloak, misty old-growth forest, golden god rays, faint ivy arch.
# TOOL PLACEHOLDER: "MODEL-TBD". The old file says "ChatGPT" but no image has ever been run for it.
title: "Enchanted Forest Knight"
description: "Turn an uploaded portrait into a cinematic knight in an ancient enchanted forest, with weathered armour and your face kept recognisable."
prompt: |-
  EPIC FANTASY KNIGHT PORTRAIT — USE THE UPLOADED PHOTO AS THE SUBJECT REFERENCE

  Transform the uploaded photo into a cinematic high-fantasy portrait of the subject as a knight standing in an ancient enchanted forest. Preserve the subject's recognizable facial features, hairstyle, skin tone, and identity while transforming the costume and environment.

  SUBJECT: The subject stands in a calm, heroic three-quarter pose, one gloved hand resting on the pommel of a sword planted point-down in the moss. Helmet off, face fully visible, with a quiet, determined expression. Both hands are clearly drawn with five fingers each.

  ARMOR: Weathered, hand-forged plate armor in dark steel with engraved silver vine patterns, a deep green wool cloak fastened at the shoulder with a simple bronze clasp, and worn leather straps. Realistic scratches, dents, and dirt, so it looks used rather than ceremonial.

  ENVIRONMENT: A misty old-growth forest with enormous moss-covered trees, twisting roots, ferns, and scattered tiny glowing blue-white spores drifting in the air. Faint ruins of a stone archway covered in ivy in the background.

  LIGHTING: Shafts of soft golden morning light cutting through the canopy, creating god rays through the mist. Gentle rim light on the armor and hair, with deep, cool green shadows in the surrounding forest.

  CAMERA & COMPOSITION: Portrait orientation, 4:5, medium-full shot at eye level, 50mm lens look with moderate depth of field. The subject is sharply in focus, the archway and distant trees soften into the mist.

  VISUAL STYLE: Photorealistic fantasy film still, rich natural textures, cinematic color grading in greens and golds, subtle atmospheric haze, and fine film grain.

  FINAL RESULT: It should look like a production still from a live-action fantasy epic, believable and grounded. Avoid glowing eyes, cartoonish proportions, extra limbs, distorted hands, plastic-looking armor, text, logos, or watermarks.
image: /uploads/enchanted-forest-knight.jpg
category: image-editing
subject: fantasy
tool: MODEL-TBD
tags:
  - "fantasy"
  - "knight"
  - "armor"
  - "forest"
  - "portrait"
  - "cinematic"
trending: false
date: 2026-12-15
draft: true
---

<!-- BEFORE PUBLISHING: see the header comment. Original draft body (165 words) is expanded here; nothing from it is lost. -->

Fantasy portraits fail in two common ways. Either the armor looks like shiny cosplay plastic, or the helmet covers the face and the identity is gone. This prompt addresses both directly. You upload one clear photo of yourself (or of an adult who agreed), and you get a knight portrait where you are still recognisable, the metal looks worn and heavy, and the forest feels old rather than painted.

## How to use it

1. Choose a front-facing or slightly angled photo with your whole face visible. Hair covering the eyes or sunglasses will make the identity harder to keep.
2. Upload the photo and paste the whole prompt. Keep the first paragraph, because it is the instruction that keeps your face.
3. Look at the face, then the hands, then the metal. If the face drifted, add a single line: "Keep the face exactly as uploaded." If the hands are wrong, see the tips below.
4. If the armor looks shiny, add "dull scratched metal, no mirror shine" and run again.
5. Save the best version and write down which clause fixed which problem. That is how you build your own variant.

## Why the prompt is built this way

"Helmet off, face fully visible" in SUBJECT is non-negotiable if the picture is meant to be you. A helmet is one of the most common ways an image model quietly drops the identity.

The sword planted point-down gives the hands a clear, simple job. Hands resting on a pommel are the easiest pose for a model to draw correctly. The new line asking for five fingers on each hand is cheap insurance.

ARMOR does the heavy lifting on realism: weathered dark steel, engraved vines, real dents and dirt. Every word pushes away from polished costume metal and toward something that has been worn on a long journey. If you want a cleaner, royal look, swap that clause for gilded ceremonial plate, but expect a less grounded result.

The glowing spores are the only magical element, and that restraint is deliberate. One small fantasy detail in an otherwise physically believable forest reads as cinematic. Stack three or four (glowing runes, floating crystals, magic aura) and the image slides into a game poster.

LIGHTING gives you the "film still" look. Soft golden light from above with mist creates visible beams, and a cool green shadow side gives the face shape. CAMERA keeps the lens close to a normal portrait lens, so the subject does not stretch.

## Variations to try

- **Winter knight.** Replace the forest with a snowy pine forest and the cloak with a fur-trimmed grey cloak. Change the spores to "a few falling snowflakes". Cold light, same pose.
- **Ranger instead of knight.** Swap the armor for a hooded green leather jacket, a longbow slung on the back, and no sword. Gives you a lighter, more natural look and avoids metal reflections entirely.
- **Royal portrait.** Use "gilded ceremonial plate armor, a white tabard with no emblem, polished" and move the setting to a stone hall with tall windows. The mood moves from grounded to formal.
- **Battle-worn.** Add "mud on the boots, a cut on the cloak, a bandaged hand". Do this only if you like the result to look more serious, because some tools make the face dirtier too.

## Notes for different kinds of tools

Chat-style editors that take an uploaded photo can use the prompt as written. Send one correction per message, because they keep the picture they already made.

Flag-based generators generally need the face to come from an image-reference feature, not the first paragraph. Keep SUBJECT, ARMOR, ENVIRONMENT, LIGHTING and CAMERA, and add the ratio as a parameter, for example `--ar 4:5`.

Some tools refuse to edit photos of people they cannot confirm are adults, or tend to make faces "more heroic" and change the jaw. The phrase "calm, determined expression" is there to prevent over-acting.

## Tips and common problems

- **Plastic armor.** Add "no plastic, no costume look, forged metal with uneven finish".
- **Face looks different.** Reduce styling clauses and repeat "keep the exact face as uploaded".
- **Too many magic effects.** Delete the spores and rerun; add them back if the picture feels empty.
- **Odd sword.** Replace "a sword planted point-down" with "a plain long sword with a simple crossguard".
- **Helmet appears anyway.** Add "no helmet anywhere in the picture".

## Before you share it

Use your own photo or one from an adult who agreed. If you post the result, say it is AI-generated. Fantasy images look realistic enough to confuse some viewers, and it takes one line to be clear.
