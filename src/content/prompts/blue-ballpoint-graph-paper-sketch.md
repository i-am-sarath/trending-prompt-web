---
# ─── PROPOSAL, NOT PUBLISHED. draft: true keeps it off the site, sitemap and feeds. ───
# IMAGE PLACEHOLDER: /uploads/blue-ballpoint-graph-paper-sketch.jpg does not exist yet.
# IMAGE BRIEF: 4:5 portrait of a flat-lay or slightly angled photo of graph paper with a blue ballpoint
#   pen portrait (hatched, no fill), pen resting on the page, edge of a notebook spiral, desk surface.
#   Reference: consenting adult. Output must look like a drawing photographed on a desk, not a digital filter.
# TOOL PLACEHOLDER: "MODEL-TBD" must be replaced before publishing.
# TREND NOTE: X, 30 Nov 2026: "blue ballpoint pen on graph paper" style still circulating. Durable style prompt.
title: "Blue Ballpoint Pen Sketch on Graph Paper"
description: "Turn an uploaded portrait into a blue ballpoint pen sketch drawn on graph paper, photographed flat on a desk with the pen beside it."
prompt: |-
  BLUE BALLPOINT PEN PORTRAIT ON GRAPH PAPER — USE THE UPLOADED PHOTO AS THE SUBJECT REFERENCE

  Transform the uploaded photo into a hand-drawn portrait made only with a blue ballpoint pen on a sheet of graph paper, photographed on a desk. Preserve the subject's recognizable facial features, hairstyle, expression, and identity. Only the medium changes.

  DRAWING: A single blue ballpoint pen, nothing else. Build the face with fine hatching and cross-hatching: light, thin lines for the lit areas, dense overlapping lines for the shadows under the nose, chin, and hair. Visible pen pressure, a few slightly wobbly lines, small overlaps where the pen was lifted and put back. No solid fills, no shading blends, no digital smoothness. The hair is drawn as groups of flowing strokes, not single strands.

  PAPER: A sheet of white graph paper with thin pale-blue grid lines, slightly wrinkled, a faint fold crease across the middle, a torn edge on one side from a spiral notebook. The drawing sits off-center with plenty of paper around it.

  SCENE: The paper lies on a plain wooden desk. A blue ballpoint pen rests on the paper near the bottom corner, its cap beside it. A soft shadow from the pen and a bit of the notebook spiral at the edge.

  LIGHTING: Soft natural window light from the left, even exposure, gentle shadows. No harsh flash.

  CAMERA & COMPOSITION: Portrait orientation, 4:5, shot almost straight down from above with a slight tilt, 50mm lens look. The drawing is sharp and the paper texture is visible.

  FINAL RESULT: It should look like a photo of a real pen drawing made by a patient person with a school pen. Avoid colors other than blue ink and white-and-pale-blue paper, no pencil, no color fills, no digital brush look, no text, no signature, no watermark.
image: /uploads/blue-ballpoint-graph-paper-sketch.jpg
category: image-editing
subject: portrait
tool: MODEL-TBD
tags:
  - "sketch"
  - "ballpoint pen"
  - "graph paper"
  - "drawing"
  - "portrait"
  - "art style"
trending: false
date: 2026-12-12
draft: true
---

<!-- BEFORE PUBLISHING: run at least twice in the named model, set tool, upload image, generate derivatives, flip draft to false. Evergreen: not tied to a date. -->

A pen drawing on graph paper has a very particular look. The lines are thin and slightly shaky, the shadows are built from crossing strokes, and the grid shows through everything. When an AI image tool gets it wrong, the result looks like a digital filter with a grid pasted on top. This prompt forces the right behaviour by describing how a real pen drawing is made: line by line, with no fills, on actual paper that sits on an actual desk.

## How to use it

1. Use a clear front or three-quarter photo with good contrast between the light and dark sides of the face. Flat, evenly lit photos turn into flat drawings.
2. Upload it and paste the whole prompt. The DRAWING section is the most important one; do not trim it on the first run.
3. Look at the shadows. They should be made of crossing lines. If you see smooth grey shading, the model ignored the pen rule; re-run and add "hatching only, no smooth tones".
4. Look at the paper. If the grid lines are the same strength as the pen lines, say "pale, thin grid lines" again in a follow-up.
5. Keep the version with the most believable mistakes. A few wobbles are the point.

## Why the prompt is built this way

The first line says the only thing that changes is the medium. That keeps the face recognisable. Drawings look different from photos, so models often drift to a "similar person" unless you tell them the identity is fixed.

DRAWING is long because most failures come from here. "Nothing else" removes pencil and colour. "Hatching and cross-hatching" gives the model a clear technique, and "no solid fills" stops it from painting the dark areas in. Naming small imperfections (pen lifted, slightly wobbly lines) gives the picture the look of human work. A drawing with no mistakes looks printed.

PAPER describes graph paper as an object: thin pale-blue lines, wrinkles, a torn spiral edge. Real paper has a history, and that is what lets the viewer believe it.

SCENE adds the pen and the desk. The pen on the page is the proof that someone drew this. It also gives the picture a natural place to put colour: the only other blue is the pen itself.

LIGHTING and CAMERA say "photograph of a drawing", which is different from "a drawing". The overhead angle is how people photograph their own sketches.

## Variations to try

- **Two people, one page.** Upload a photo of two adults close together and change DRAWING to "two faces drawn side by side, sharing the page". More runs are needed; ask for each face to stay exactly as uploaded.
- **Black ink on lined paper.** Replace "blue ballpoint" with "black fineliner" and "graph paper" with "lined school notebook paper". The look changes from technical to diary-like.
- **Full-body walking sketch.** Upload a full-body photo and ask for "a standing figure drawn with loose gesture lines and hatching on clothes". Works best when the clothing is simple.
- **Blueprint look.** Swap the pen for "white gel pen on dark blue paper" and ask for "technical-drawing style, thin lines". It no longer looks like a school page, but the hatching rule still applies.

## Notes for different kinds of tools

Chat-style image editors tend to follow the "only a pen" rule better when you repeat it in a follow-up message: "Redo this using only blue ballpoint lines." Send one correction at a time.

Flag-based generators generally need an image-reference feature for the face. Keep DRAWING, PAPER and SCENE and add the ratio as a parameter such as `--ar 4:5`. Because these tools love detail, you may need to add words like "sparse" and "unfinished" to stop it from overworking the face.

Image editors that smooth skin by default may still produce soft shading. Use "hatching only" twice, once in DRAWING and once at the end.

## Tips and common problems

- **Smooth, airbrushed shading.** Add "no tonal gradients, only line work".
- **Grid too dark.** Add "the grid lines are barely visible, much lighter than the pen".
- **Wrong blue.** Say "standard royal-blue ballpoint ink" if you want that classic school-pen colour.
- **Face does not look like you.** Reduce the amount of hair detail and make the eyes the most detailed part. Likeness lives in the eyes and the mouth.
- **Pen looks fake.** Replace the pen with "a plain translucent blue ballpoint pen with a chewed cap".

## Before you share it

Use your own photo or one from an adult who agreed. If you post it, say it is AI-generated and not a drawing you made by hand. People who draw by hand work for hours on pieces like this, and it is fair to credit them as the inspiration for the style.
