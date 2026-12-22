---
title: "Night Vision Filter Photo Prompt (Green Infrared Camera Look)"
description: "Turn any photo into a green night vision camera shot: bright phosphor-green skin, glowing eyes and grainy infrared noise, with your face kept recognisable."
prompt: |-
  NIGHT VISION FILTER: USE THE UPLOADED PHOTO AS THE SUBJECT AND THE SCENE

  Rebuild the uploaded photo as one frame seen through a night vision device in a nearly dark room. Keep the person's face, hair, pose, clothing shapes and the room layout exactly as in the photo. Change only how the picture is rendered.

  COLOR: One hue only, phosphor green. Shadows are very dark green, midtones are mid green, and the brightest highlights are a pale lime that almost burns to white. No natural skin tone and no second color anywhere.

  BRIGHTNESS LOGIC: Skin, light fabric and pale walls glow the brightest. Dark clothing, deep corners and the floor sink into murky green. The eyes show small bright glints.

  NOISE AND SOFTNESS: Coarse bright speckle across the darker areas, slightly soft detail, a gentle bloom around the brightest spots and a soft dark vignette in the corners.

  KEEP IT CLEAN: No binocular mask, no crosshair, no HUD, no timecode, no REC dot, no text and no thermal colors. Do not crop, zoom or move anything.

  FINAL RESULT: A believable night vision still of the same person in the same room, as if a camera caught them in the dark.
image: /uploads/night-vision-filter-photo-prompt.jpg
pinImage: /uploads/night-vision-filter-photo-prompt-pin.jpg
beforeImage: /uploads/night-vision-filter-photo-prompt-before.jpg
category: image-editing
subject: portrait
tool: "AI image generator"
credit: "AI-generated example image"
tags:
  - "night vision"
  - "infrared"
  - "green"
  - "camera filter"
  - "portrait"
  - "grain"
trending: true
date: 2026-12-09
draft: false
---

*The example photos on this page were made with an AI image generator from a plain photo of an invented adult. Results in ChatGPT, Gemini and other tools will differ in detail. Part of the [Night Vision and CCD Camera Filter Prompts](/packs/night-vision-ccd-camera-filter-prompts/) pack.*

Most "night vision" edits are just a dark photo with a green tint. Real night vision does not work that way. The device amplifies faint light and infrared, then shows the result on a single-color green screen, so every surface is a different brightness of the same green. This prompt describes that logic instead of just asking for "green", which is why the result looks like a frame from an actual device rather than a color overlay.

## How to use it

1. Pick a clear, well-lit photo of yourself or another adult who agreed. A standing shot or a head-and-shoulders shot both work. A plain room with a few objects, like the sofa and window in the example, gives the effect something to light up.
2. Upload the photo to a chat-based image editor such as ChatGPT or Gemini, and paste the whole prompt in the same message.
3. Check the face first. It should look like you, only glowing. If the face has changed, send a short follow-up: "Keep the face exactly as in the uploaded photo, only change the rendering."
4. Check the color. If you see any yellow, blue or natural skin tone, send: "Remove every color except phosphor green and keep the same brightness pattern."
5. Save the version that keeps the room layout. If objects moved, run it again rather than editing around the mistake.

## Why the prompt is built this way

The COLOR paragraph names three values of the same green. Models tend to reach for a second color, usually cyan or yellow, unless you tell them the palette has one hue and a range from dark to pale.

BRIGHTNESS LOGIC is the part most prompts skip. Infrared reflects strongly from skin, light fabric and pale walls, so those areas glow, while dark fabric sinks. Writing this down makes the face the brightest thing in the photo, which is exactly what you see in real footage.

NOISE AND SOFTNESS asks for speckle and a slightly soft image. Clean, sharp night vision looks fake, because real devices amplify the signal and the noise together.

KEEP IT CLEAN is a blocklist for the things models love to add: a circular binocular mask, a crosshair, a timecode, a red REC dot. If you want those for a video-game or found-footage look, delete that paragraph and ask for one of them by name.

## Variations to try

- **Soldier-goggle look.** Add "seen through a round binocular mask with black corners" to get the classic circle. Keep the rest unchanged.
- **Black-and-white infrared.** Replace "phosphor green" with "neutral grey" and the same brightness rules. You get a security-camera feel that suits garden, hallway and car photos.
- **Outdoor night.** Upload a photo taken outside. Trees and grass often glow pale in infrared, which makes a striking, slightly ghostly landscape. Add "foliage glowing pale lime".

## Tips and common problems

- **Face looks flat and plastic.** Add "keep visible skin texture and eyebrow detail". Over-bright faces lose detail first.
- **Everything is the same green.** Ask for "stronger contrast between the pale surfaces and the dark corners".
- **Too much noise to see the person.** Reduce it with "fine speckle only in the dark areas, none on the face".
- **A text or timestamp appears anyway.** Repeat "no text" at the end of a follow-up. It almost always clears on the second pass.
- **Eyes glow too strongly.** Say "small eye glints, not glowing discs", unless you want that creepy effect.

## Who it's for

This is a quick, funny and slightly eerie edit for profile pictures, gaming channel art, Halloween posts and "caught in the dark" memes. It also works well as a test of how closely a model follows lighting instructions: a model that understands brightness logic usually does well with other lighting prompts too.

The example images here use an invented adult, not a real person. Always say your result is AI-generated if you post it, so it is not mistaken for real surveillance footage.
