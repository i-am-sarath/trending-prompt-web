---
# ─── PROPOSAL, NOT PUBLISHED. draft: true keeps it off the site, sitemap and feeds. ───
# IMAGE PLACEHOLDER: /uploads/new-year-2027-rooftop-celebration-portrait.jpg does not exist yet.
# IMAGE BRIEF: 4:5 portrait. Adult on a city rooftop at night, fireworks over skyline behind, large
#   glowing "2027" numerals as light-up marquee or string lights, confetti, warm key from string lights, cool sky.
#   Check "2027" is spelled correctly in the output; if the model garbles it, re-run (do not retouch).
#   Consented adult reference only. Time-sensitive: aim to publish by 14 Dec to be indexed before 31 Dec.
# TOOL PLACEHOLDER: "MODEL-TBD" must be replaced before publishing.
title: "New Year 2027 Rooftop Celebration Portrait"
description: "Turn an uploaded photo into a New Year's Eve rooftop portrait with fireworks, confetti and a big glowing 2027 sign behind you."
prompt: |-
  NEW YEAR'S EVE 2027 ROOFTOP PORTRAIT — USE THE UPLOADED PHOTO AS THE SUBJECT REFERENCE

  Transform the uploaded photo into a cinematic New Year's Eve rooftop celebration portrait. Preserve the subject's recognizable facial features, hairstyle, skin tone, and identity while changing the clothing, setting, and lighting.

  SUBJECT: The subject stands at a rooftop railing in a three-quarter pose, glancing back over one shoulder toward the camera with a bright, excited smile. One hand holds a glass or a sparkler, the other rests on the railing. Hands are relaxed and clearly drawn.

  STYLING: Smart evening wear in dark tones, such as a black overcoat over a sparkling top or a deep navy blazer. A few specks of gold confetti in the hair and on the shoulders.

  BACKGROUND: A night city skyline with lit windows and large fireworks bursting in gold, silver and a little red across the sky. On the roof behind the subject, a marquee-style light-up sign reads exactly "2027" in warm white bulbs. The numerals are large, evenly spaced and spelled correctly. No other words.

  LIGHTING: Warm string lights on the roof light the face from the front and side. Cool blue night sky behind. Firework light adds soft colored highlights on the edge of the hair and the coat. Skin stays natural.

  CAMERA & COMPOSITION: Portrait orientation, 4:5, 35mm lens look at f/2, chest-up to waist-up framing. The subject is sharp, the skyline and fireworks soften into glowing bokeh, the "2027" sign stays readable.

  VISUAL STYLE: Cinematic night photograph, rich contrast, teal-and-gold color grade, fine grain, light bloom around the bulbs and fireworks.

  FINAL RESULT: It should look like a real photo from a New Year's Eve party. Avoid distorted numbers, extra digits, extra fingers, plastic skin, real brand logos, watermarks, and any text other than "2027".
image: /uploads/new-year-2027-rooftop-celebration-portrait.jpg
category: image-editing
subject: portrait
tool: MODEL-TBD
tags:
  - "new year"
  - "2027"
  - "rooftop"
  - "fireworks"
  - "celebration"
  - "portrait"
trending: true
date: 2026-12-10
draft: true
---

<!-- BEFORE PUBLISHING: run at least twice in the named model, check "2027" renders correctly, set tool, upload image, generate derivatives, flip draft to false. Time-sensitive: publish by about 14 Dec. After 1 Jan, retitle to "New Year Rooftop Celebration Portrait" and change the sign to a variable year. -->

New Year's Eve photos have one problem that normal portraits do not: there is a lot going on behind you. Fireworks, a skyline, a sign with numbers, confetti. If you ask for all of that in one loose sentence, the model blurs it into a mess or draws the number wrong. This prompt keeps every piece separate and gives each one a job, so you get a celebration photo where your face is still the main thing.

## How to use it

1. Use a front-facing photo with good light on the face. Smiling photos give smiling results; a serious photo gives a more serious portrait.
2. Upload the photo to an editor that accepts an image and an instruction, and paste the whole prompt.
3. Check the sign first. Look at each digit of "2027". If a digit is wrong, run the prompt again before changing anything else. Fixing the sign by hand-editing the prompt rarely helps; a new run usually does.
4. Then check the hands and the glass. If a hand looks odd, change "a glass or a sparkler" to just "a glass".
5. Keep the version where the face still looks like you, even if the fireworks are plainer.

## Why the prompt is built this way

The opening paragraph does two things. It tells the model to keep the identity, and it lists what is allowed to change. Without that second part, models sometimes keep the old background and just paste fireworks into the sky.

SUBJECT uses a glance over the shoulder. It is a natural party pose and it shows the face at an angle that is easy for the model to rotate. The railing gives the free hand something to do.

BACKGROUND is the long clause, and the number is the risky part. Writing `reads exactly "2027"` in quotes, and then saying the numerals are large, evenly spaced and spelled correctly, is the best way to get four clean digits. Asking for "no other words" stops the model from adding a made-up greeting.

LIGHTING separates the face from the fireworks. Fireworks are bright but small and far away; they cannot light a face. So the face is lit by string lights on the roof, and fireworks only add colored edges. That is how real photographs of such scenes look, and it keeps skin from turning purple or green.

CAMERA uses f/2 so the skyline turns into soft light, with the sign sharp enough to read. If the sign turns blurry, the aperture clause is the first thing to loosen.

## Variations to try

- **Balcony with the sea behind.** Replace the skyline with a harbour and boats, fireworks reflected in the water. Slower and calmer, good for a profile photo.
- **Cozy countdown, no fireworks.** Move indoors: a window with distant fireworks, a clock showing five minutes to midnight, party lights. Use this if your first run makes the face too small.
- **Black-and-white party film.** Remove colors and add "black and white flash photograph, direct on-camera flash, grainy", and change the sign to white bulbs. A noisy, real-looking party picture.
- **Group of friends.** Upload a group photo and say "four friends close together". Expect more runs. Add "keep every face exactly as uploaded" and avoid asking for text on a second object.

## Notes for different kinds of tools

Chat-style editors accept the photo and the prompt in one go. Follow up with one change per message ("make the sign a little smaller"), not a rewritten prompt.

Tools that run on flags usually need a different route for the face: use the image-reference feature if it has one, and keep SUBJECT, BACKGROUND, LIGHTING and CAMERA. Add the ratio as a parameter like `--ar 4:5`. Text in the picture is a weak point for many generators, so expect to run it more than once. Newer models are better at short text like four digits; older ones are not.

## Tips and common problems

- **Digits wrong.** Re-run. If it keeps failing, remove the sign and add the year in your caption instead.
- **Too much orange.** Change "warm string lights" to "warm white string lights".
- **Fireworks look like glitter.** Replace "large fireworks bursting" with "three large fireworks with trailing sparks".
- **Face too small.** Change the framing to "chest-up".
- **Date drift.** This prompt names 2027 on purpose. After the new year starts, change the digits; the rest works for any year.

## Before you share it

Use your own photo or one from an adult who agreed. Mark the post as AI-generated. A sign that says 2027 will look dated in January, so post it during the week it fits.
