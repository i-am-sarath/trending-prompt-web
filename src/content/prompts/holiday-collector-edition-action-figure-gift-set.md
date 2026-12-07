---
# ─── PROPOSAL, NOT PUBLISHED. draft: true keeps it off the site, sitemap and feeds. ───
# IMAGE PLACEHOLDER: /uploads/holiday-collector-edition-action-figure-gift-set.jpg does not exist yet.
# IMAGE BRIEF: 1:1 flat-lay. Open window gift box, articulated 6-inch figure of the uploaded person in a
#   winter outfit, 6 accessories in clear trays (mug, scarf, boots, tiny tree, sled, gift), "HOLIDAY
#   COLLECTOR EDITION" printed box with the person's first name placeholder, pine branches and lights around.
#   Check text on the box is spelled correctly. Consented adult reference only. No brand characters/logos.
# TOOL PLACEHOLDER: "MODEL-TBD" must be replaced before publishing.
# GSC NOTE: targets "ai action figure prompt" (54 impr, pos ~43, 0 clicks) and "ai action figure trend" (29 impr, pos ~38). Differs from the two existing pages (blister pack, desk figurine 1/7).
title: "AI Action Figure Prompt: Holiday Collector Edition Gift Set"
description: "An AI action figure prompt that turns your photo into a boxed holiday collector figure with six winter accessories in a gift set."
prompt: |-
  HOLIDAY COLLECTOR EDITION ACTION FIGURE GIFT SET — USE THE UPLOADED PHOTO AS THE SUBJECT REFERENCE

  Transform the uploaded photo into a premium product photograph of a boxed 6-inch articulated action figure of the subject, sold as a limited holiday collector gift set. Preserve the subject's recognizable facial features, hairstyle, skin tone, and identity in the figure's face and hair.

  FIGURE: A realistic collectible figure with visible joints at shoulders, elbows, wrists, hips, knees, and ankles. Dressed in a winter outfit based on the subject's clothing in the photo: a padded jacket, jeans, boots, and a knitted hat. Soft molded plastic texture, tiny painted details, slight sheen. The figure stands in a natural pose with a friendly expression.

  BOX: An open-front gift box in deep red and cream with a clear window. Print on the front exactly "HOLIDAY COLLECTOR EDITION" in clean bold capital letters, and below it a small line "LIMITED RUN". No other words, no barcodes with readable numbers, no brand logos. Decorative snowflakes and pine-branch graphics on the sides.

  ACCESSORIES: Six accessories in separate clear molded trays beside the figure, each correctly shaped and in a different place: a miniature mug, a striped scarf, a pair of spare winter boots, a tiny decorated tree, a small wooden sled, and a wrapped gift with a bow.

  SCENE: Flat-lay photographed on a pale wooden table with a few real pine sprigs, a strand of warm fairy lights, and a sprinkle of fake snow around the box.

  LIGHTING: Soft studio light from above and a little from the left, gentle shadows, warm highlights from the fairy lights, crisp reflections on the box window.

  CAMERA & COMPOSITION: Square 1:1, straight down, 50mm lens look at f/8, everything sharp from the figure to the edge of the box.

  FINAL RESULT: It should look like a real e-commerce photo of a boxed toy. Avoid extra limbs, melted faces, duplicate accessories, misspelled text, real toy brands, movie characters, watermarks, and any text other than the two lines on the box.
image: /uploads/holiday-collector-edition-action-figure-gift-set.jpg
category: image-editing
subject: product
tool: MODEL-TBD
tags:
  - "action figure"
  - "ai action figure"
  - "christmas"
  - "gift set"
  - "collectible"
  - "toy"
  - "trend"
trending: true
date: 2026-12-13
draft: true
---

<!-- BEFORE PUBLISHING: run at least twice in the named model, check the box text, set tool, upload image, generate derivatives, flip draft to false. Cross-link to /prompts/collectible-action-figure--blister-pack-edition/, /prompts/desk-collectible-figurine-with-box/ and /blog/ai-action-figure-and-figurine-prompts/ (build already links via related prompts; add an explicit sentence if needed). -->

If you searched for an AI action figure prompt, you probably found the same thing everywhere: a figure in a blister pack, the photo's face on a toy body, a box with a name. This page is a different idea. It is a gift set, the kind of boxed figure with a window, a tray of accessories and a holiday theme that people actually buy for each other in December. Because the idea is a gift, the prompt asks for more objects, and the objects are where it usually breaks. So most of this page is about keeping six small things in order.

If you want the single-figure blister-pack look, use the [blister pack prompt](/prompts/collectible-action-figure--blister-pack-edition/). For a 1/7 scale desk display, use the [desk figurine prompt](/prompts/desk-collectible-figurine-with-box/). The [action figure guide](/blog/ai-action-figure-and-figurine-prompts/) explains what stays the same in all three.

## How to use it

1. Use a photo that shows the clothes you want turned into the toy's outfit. A waist-up photo is enough.
2. Upload and paste the whole prompt. The first paragraph keeps the face on the figure.
3. Check the box text before anything else. "HOLIDAY COLLECTOR EDITION" should be spelled exactly. If a letter is wrong, re-run.
4. Count the accessories. There should be six, each different. If two are the same, name them again in a follow-up: "make the sled and the mug different shapes".
5. Check the figure's face against your photo. If it looks like a generic toy, add "the same face as the uploaded photo, as a realistic collectible portrait sculpt".

## Why the prompt is built this way

The prompt opens by naming the product: a boxed 6-inch articulated figure sold as a limited gift set. That sentence tells the model the whole style, which is a product photo, not a cartoon.

FIGURE mentions joints by name on purpose. Models draw a toy as a small person unless you say it has shoulders, elbows and knees that can bend. Joints make it a toy.

BOX is where most failures show. Quoting the exact words and saying "no other words" stops the model from inventing slogans. The line about barcodes avoids unreadable number strings that look like text errors.

ACCESSORIES lists six different objects and says each has its own tray. The list works because every item is a different shape, so the model has a reason not to repeat one. If you give six similar objects, they will merge.

SCENE and LIGHTING keep it believable. Pine sprigs and fairy lights say Christmas without a single extra word on the box. Straight-down, f/8 lighting is how product photographers shoot flat-lays so everything is sharp.

## Variations to try

- **Birthday edition.** Replace the winter outfit with a favourite hobby outfit, the box with "BIRTHDAY EDITION", and the accessories with hobby items. Same structure, different gift.
- **Pet edition.** Upload a photo of a pet and ask for a "plush-style collectible with a gift box". Fewer joints, more soft texture. Remove the joints line.
- **Retro 80s box.** Change the box to "bold retro toy packaging with a starburst, flat colours, thick outline illustration on the sides". Keep the text rule.
- **Mini set.** Cut the accessories from six to three and ask for a smaller square box. Easier for models, higher chance of a clean result on the first run.

## Notes for different kinds of tools

Chat-style editors follow multi-object prompts best when you fix problems one at a time: "the scarf is missing, add it in the top tray" works better than a new long prompt.

Flag-based generators usually need the face to come from an image-reference feature and tend to be weaker at readable text. Keep the FIGURE, ACCESSORIES and SCENE clauses, add `--ar 1:1`, and plan to add the box text in an image editor if the tool cannot spell it. Say so on the page if you do.

Some tools refuse prompts that look like they copy a toy brand. This prompt says "no brands" and uses generic words, which helps.

## Tips and common problems

- **Figure looks like a doll.** Add "hard plastic action figure with visible hinged joints, not a fashion doll".
- **Accessories float in the air.** Add "each accessory rests flat inside its own tray".
- **Wrong text.** Shorten the box text to one line and run again.
- **Face too glossy.** Replace "slight sheen" with "matte molded plastic".
- **Cluttered scene.** Remove the fairy lights and fake snow; keep one pine sprig.

## Before you share it

Use your own photo or one from an adult who agreed. A figure of a real person is a joke gift, not a product; do not sell it or use a public figure's photo. Mark the image as AI-generated.
