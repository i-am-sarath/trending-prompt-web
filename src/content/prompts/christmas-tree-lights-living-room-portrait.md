---
# ─── PROPOSAL, NOT PUBLISHED. draft: true keeps it off the site, sitemap and feeds. ───
# IMAGE PLACEHOLDER: /uploads/christmas-tree-lights-living-room-portrait.jpg does not exist yet.
# IMAGE BRIEF: 4:5 portrait. One adult sitting on a living-room floor beside a lit tree, side-lit by warm
#   string lights with soft blue window light behind, bokeh lights, cream knit sweater, mug in hand.
#   Reference photo must be of a consenting adult (Sarath's own photo or a model release). Run the prompt
#   at least twice in the model named below and publish the real output, unedited except resize.
# TOOL PLACEHOLDER: "MODEL-TBD" must be replaced by the real product name once Sarath decides which
#   model may name itself on the site. A published page must never keep MODEL-TBD.
title: "Christmas Tree Lights Living Room Portrait"
description: "Turn an uploaded photo into a candid Christmas-evening portrait beside a lit tree, with warm string-light glow and soft bokeh."
prompt: |-
  CHRISTMAS EVENING PORTRAIT BY THE TREE — USE THE UPLOADED PHOTO AS THE SUBJECT REFERENCE

  Transform the uploaded photo into a warm, candid Christmas-evening portrait taken in a cozy living room. Preserve the subject's recognizable facial features, hairstyle, skin tone, and identity while changing the setting, clothing, and light.

  SUBJECT: The subject sits on the floor beside a decorated tree, one knee raised, turned slightly toward the camera with a relaxed, genuine smile, as if someone just said something funny. Both hands are visible and doing something simple, such as holding a mug or a wrapped gift.

  STYLING: A chunky cream knit sweater or a red flannel shirt, soft wool socks, hair worn naturally. No costume and no Santa hat.

  ENVIRONMENT: A lived-in living room in the evening. A real-looking tree with mixed ornaments and warm string lights, a few gifts in plain paper, a knitted stocking on a shelf, and a window showing dark blue dusk with light snow. Add a little everyday clutter so it feels real, not staged.

  LIGHTING: The tree lights are the main source, warm and golden, hitting the face from the side. A soft cool blue fill comes from the window. The lights in the background melt into round bokeh. Skin tones stay natural, never orange.

  CAMERA & COMPOSITION: Portrait orientation, 4:5, eye level, 35mm lens look at f/1.8 with shallow depth of field. The subject is sharp, the tree lights soften behind.

  VISUAL STYLE: Candid lifestyle photograph, fine film grain, warm shadows, true-to-life colors, a faint glow around the brightest bulbs.

  FINAL RESULT: It should look like a real photo from a family album. Avoid plastic skin, extra fingers, text, logos, watermarks, snow globes, cartoon elements, and an oversaturated orange cast.
image: /uploads/christmas-tree-lights-living-room-portrait.jpg
category: image-editing
subject: portrait
tool: MODEL-TBD
tags:
  - "christmas"
  - "holiday"
  - "winter"
  - "portrait"
  - "lifestyle"
  - "bokeh"
trending: true
date: 2026-12-09
draft: true
---

<!-- BEFORE PUBLISHING: (1) run in the named model at least twice with a consented reference photo, (2) replace "Variations" notes below with what actually happened if it differs, (3) set tool, upload image, run scripts/generate-images.mjs, flip draft to false. -->

Every December the same photo gets taken: someone sits next to the tree, the flash goes off, and the face comes out orange while the tree turns into a white blob. This prompt does the opposite. It asks for a photo the way a good phone camera would take it at night: the tree is the light, the window adds a little blue, and the background lights turn into soft circles. You upload one clear photo of yourself (or of an adult who agreed), paste the text, and get a holiday portrait that still looks like you.

## How to use it

1. Pick a reference photo with the face clearly visible, in even light, facing roughly forward. A cropped selfie works. Heavy filters and sunglasses make the face harder to keep.
2. Upload it to an image editor that accepts a photo and a text instruction, then paste the whole prompt. Do not shorten it on the first run.
3. Look at the face first, the hands second, the light third. If the face drifts, add one line: "Keep the face exactly as in the uploaded photo, change nothing about the features." Do not rewrite the prompt.
4. If the colors look too orange, add "neutral white balance on the skin, warm light only on the surroundings" and run it again.
5. Save the version you like and note which edit fixed what. The notes are worth more than the image next time.

## Why the prompt is built this way

The first paragraph says what must not change (identity) and what can change (setting, clothes, light). Models follow that split better than a long list of "keep" rules.

SUBJECT gives the person a reason to be there. "As if someone just said something funny" is a small instruction that works better than "smiling", because it pushes toward a real expression instead of a posed one. The hands get a job (a mug or a gift) because empty hands are where most image models fail.

ENVIRONMENT asks for clutter on purpose. A perfectly arranged room reads as an advert. A stocking, mixed ornaments and plain wrapping paper read as somebody's house.

LIGHTING is the clause that carries the picture. Warm light from one side and a cool fill from the other gives the face shape and stops it going flat. "Never orange" matters because tree lights are strongly yellow and models like to over-warm everything.

CAMERA names a wide aperture on purpose. f/1.8 is what makes the background lights turn into soft circles, and that circle effect is what most people mean by a "cozy" photo.

## Variations to try

- **Window seat at night.** Replace the floor with a window seat, drop the tree to a small one on a side table, and ask for rain on the glass instead of snow. Calmer and quieter, good for a profile photo.
- **Matching pajamas, two people.** Upload one photo with two adults and change SUBJECT to "sitting shoulder to shoulder". Expect to spend a few runs here: two faces is harder than one. Add "keep both faces exactly as uploaded".
- **Black and white film.** Delete the color clauses and add "black and white 400 speed film, strong grain, bright highlights on the lights". It becomes a timeless family-album photo and hides small color mistakes.
- **Tiny apartment.** Swap the living room for "a small apartment with a one-metre tree on a bookshelf and fairy lights along the wall". Works for readers who do not have a big tree and want a result that feels like their own place.

## Notes for different kinds of tools

Chat-style editors that take an uploaded photo can use the prompt as written. Send corrections as short follow-ups rather than pasting a new long prompt, because the tool keeps the picture it already made.

Generators that run on flags and a single text box usually cannot "preserve the uploaded face" in the same way. If your tool has an image-reference feature, upload the photo there and keep the SUBJECT, LIGHTING and CAMERA clauses. Add the ratio as a parameter such as `--ar 4:5` if the tool uses flags, and drop the first paragraph.

Some tools refuse edits to photos of people they cannot verify as adults. If one refuses, try a clearer photo of yourself in neutral light.

## Tips and common problems

- **Orange face.** See step 4 above. Also lower "golden" to "warm white" in LIGHTING.
- **Tree looks fake or too perfect.** Add "slightly uneven branches, a few bare gaps, one crooked ornament".
- **Extra fingers on the mug.** Change the object to something with a simple shape, such as a gift box held against the chest.
- **Snow outside looks like glitter.** Replace "light snow" with "a few soft flakes, barely visible".
- **Unwanted text.** If a banner or lettering appears, repeat the last sentence of the prompt at the end of your follow-up.

## Before you share it

Only use photos of yourself or of adults who have said yes. If you post the result, say it is AI-generated, so nobody mistakes it for a real family photo. <!-- OPTIONAL, GATED ON PINTEREST MANAGER: add a "same look without AI" link to a matching Filter Camera filter page. -->
