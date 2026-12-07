---
# ─── PROPOSAL, NOT PUBLISHED. draft: true keeps it off the site, sitemap and feeds. ───
# IMAGE PLACEHOLDER: /uploads/old-photo-restoration-repair-sharpen-colorize.jpg does not exist yet.
# IMAGE BRIEF: Side-by-side is NOT allowed by the page template (one image). Use ONE image: the restored
#   result, 4:5 portrait. Source: a scan of a family or public-domain/licensed vintage portrait with cracks,
#   creases and fading. Must be a photo Sarath owns or one that is public domain; record the source in the
#   `credit` field. Optionally add the damaged original as a second image inside the notes body later.
# TOOL PLACEHOLDER: "MODEL-TBD" must be replaced before publishing.
# GSC NOTE: targets "how to write prompts for ai image enhancement and pixel restoration" (15 impr, pos ~27) and generic "enhance photo" intent.
title: "Old Photo Restoration Prompt: Repair, Sharpen and Colorize"
description: "A careful AI prompt to repair cracks and fading in an old scanned photo, sharpen it, and add natural colour without changing the faces."
prompt: |-
  FAITHFUL OLD PHOTO RESTORATION — USE THE UPLOADED SCAN AS THE ONLY REFERENCE

  Restore the uploaded old photograph. The people, poses, clothing, and background must stay exactly as they are in the scan. Do not redesign, beautify, or add anything. This is a restoration, not a new image.

  DAMAGE REPAIR: Remove scratches, dust, creases, fold lines, tears, stains, and water marks. Fill missing corners and torn areas with plain continuation of the surrounding background and clothing. Do not invent new objects.

  FACES: Keep every face exactly as it appears in the original. Sharpen existing detail in the eyes, eyebrows, and mouth, but never replace a face with a new one, never change age, and never smooth skin into a plastic finish. If a face is too blurry to restore, leave it softly blurred.

  SHARPNESS & TONE: Recover natural contrast and clean highlights. Rebuild the lost detail in fabric, hair, and walls with realistic fine texture. Keep a slight film grain so the image still looks like a photograph from its era.

  COLOR: Colorize in natural, period-appropriate colours. Skin tones stay realistic and varied, not pink. Clothing in muted dyed-fabric colours, not bright modern ones. Keep the colour a little soft and slightly faded so it does not look painted.

  FORMAT: Keep the original composition and crop. Keep the white border only if the scan has one.

  FINAL RESULT: It should look like the same photograph on the day it was taken, kept in perfect condition. Avoid new people, extra objects, modern clothing, changed expressions, text, captions, logos, and watermarks.
image: /uploads/old-photo-restoration-repair-sharpen-colorize.jpg
category: image-editing
subject: portrait
tool: MODEL-TBD
tags:
  - "photo restoration"
  - "old photo"
  - "colorize"
  - "enhance"
  - "vintage"
  - "family photo"
trending: false
date: 2026-12-14
draft: true
---

<!-- BEFORE PUBLISHING: run at least twice in the named model on a scan we have the right to publish, record the source in `credit`, set tool, upload image, generate derivatives, flip draft to false. -->

Restoring an old photo sounds easy: remove the cracks, sharpen the face, add colour. The hard part is the word "sharpen". Most image tools, asked to improve a blurry old face, do not recover it. They invent a new one. The result looks clean and wrong, and for a photo of someone you love, wrong is worse than blurry. This prompt is written to stop that. Everything in it is about what must not change.

## How to use it

1. Scan the photo flat at 600 dpi or take a straight-on phone picture in daylight, with no glare. A better scan gives the model more real detail to work with.
2. Crop to the photo, not the table around it.
3. Upload and paste the whole prompt. Do not reword FACES. It is the clause that protects the likeness.
4. Compare the result to the original with the two side by side. Check the eyes, the mouth, and any distinctive feature like a scar or a gap between teeth. If anything changed, run again and add "keep the faces untouched" at the start of your message.
5. If you only want the repair and not the colour, delete the COLOR paragraph and add "keep it black and white".

## Why the prompt is built this way

The prompt starts with a rule: this is a restoration, not a new image. That sentence sets the model's job. Without it, many tools treat "enhance" as permission to redraw.

DAMAGE REPAIR lists the kinds of damage by name (scratches, creases, tears, water marks). Naming them helps because each looks different, and the model decides what to fix based on words it can match. It also says to fill missing corners with plain continuation, which stops invented objects from appearing in torn areas.

FACES is the most important block. It says three "never" things: never replace a face, never change age, never smooth into plastic. The last line gives the model a safe option: if a face is too blurry, leave it blurry. That one line prevents a lot of made-up faces, because it removes the pressure to produce a sharp one.

SHARPNESS & TONE asks for realistic fine texture and a little grain. Perfectly clean images look digital, and digital looks wrong on a photo from 1950.

COLOR lists colours that fit the period: muted dyes, soft tones, varied skin. "Not pink" matters. Many colorising models give every face the same rosy tint.

## Variations to try

- **Repair only.** Remove COLOR and add "stay in black and white or sepia, matching the original tone". Best for formal portraits where colour feels wrong.
- **Colour only.** Say "do not repair damage, only add colour". Useful if you want to keep the cracks as part of the photo's history.
- **Group photo.** Add "there are five people; keep each person in their exact position and keep all five faces untouched". More runs may be needed, because several small faces mean more chances to drift.
- **Print to digital.** For a photo of a printed photo, add "remove the reflection and the table edge, straighten the perspective". Good for phone captures of framed pictures.

## Notes for different kinds of tools

Chat-style editors usually do the restoration in one step but may over-smooth. Follow up with "less smoothing, keep the film grain" instead of rewriting the prompt.

Flag-based generators and tools that rebuild images from a prompt are a poor fit for this task, because they generate a new picture instead of editing yours. If you use one, choose its edit or image-reference mode and expect to spend more time checking faces.

Dedicated photo-restoration tools may do the repair step well, and you can use this prompt only for the colour step. Whatever you use, compare against the original before you share.

## Tips and common problems

- **New face.** Add "use the original pixels for the face and do not regenerate it".
- **Pink skin.** Add "natural varied skin tones, slightly tanned and uneven".
- **Plastic look.** Add "keep visible pores and film grain".
- **Strange background.** Add "keep the original background exactly, only remove damage".
- **Hands look odd.** Say "leave the hands as in the original, only clean them".

## Before you share it

Use photos you own or that are in the public domain. Do not restore and publish a photo of someone without the family's agreement. If the photo is for a family, show them both versions, so they know what the tool changed. Say the colour is AI-added; it is a guess, not a fact about the day.
