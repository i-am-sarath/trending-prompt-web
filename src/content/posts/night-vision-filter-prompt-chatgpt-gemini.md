---
title: "Night vision filter prompt for ChatGPT and Gemini (plus the CCD camera look)"
description: "How to turn a normal photo into a night vision or CCD camera photo with ChatGPT or Gemini: what to upload, the prompt structure that works, and fixes for the usual mistakes."
date: 2026-12-09
category: "guides"
tags: ["night vision", "ccd camera", "digicam", "infrared", "chatgpt", "gemini", "trend"]
author: "The trendingprompt desk"
relatedPrompts: ["night-vision-filter-photo-prompt", "found-footage-night-vision-camcorder-photo-prompt", "trail-camera-night-photo-prompt", "ccd-camera-filter-photo-prompt", "y2k-direct-flash-night-selfie-prompt", "ccd-camera-night-market-street-prompt"]
draft: false
---

Two photo looks are everywhere right now. One is the green glow of a night vision camera. The other is the harsh, over-saturated flash of an early-2000s compact digital camera, usually called a CCD camera look. They seem unrelated, but they have the same trick: both look like a small, imperfect camera that was pointed at someone in bad light. If you tell an AI image tool exactly what that camera did, it can copy the look from your own photo in a few seconds.

This guide shows how to do it in ChatGPT or Gemini, why most first attempts look wrong, and how to fix them. Everything here is also collected in the [Night Vision and CCD Camera Filter Prompts](/packs/night-vision-ccd-camera-filter-prompts/) pack, with a before and after photo for each prompt.

![A night vision style photo of an invented adult standing in a yard, all in green with bright skin](/uploads/night-vision-filter-photo-prompt.jpg)

*Made with an AI image generator from a plain photo of an invented adult. ChatGPT and Gemini will differ in detail.*

## What you need

- One clear photo of an adult, ideally yourself or someone who has agreed. The face should be large, in focus and evenly lit. Heavy beauty filters carry through to the result.
- ChatGPT or Gemini, with image upload turned on and image creation available on your plan.
- A prompt that describes the camera, not just the colour.

## Step by step in ChatGPT

1. Open a new chat and attach your photo with the plus button.
2. Paste a prompt in the same message. For a green camera look, [Night Vision Filter Photo Prompt](/prompts/night-vision-filter-photo-prompt/) is the best starting point.
3. Send it and wait for the image. If the tool answers with text instead of a picture, say "Please create the image now".
4. Look at four things: the face, the eyes, any text and the colour. Fix one at a time in follow-up messages, such as "keep the face exactly as in my photo" or "remove the timestamp".
5. Save the version you like. If you regenerate from scratch, you will get a different face drift, so keep the chat going instead.

## Step by step in Gemini

1. Open Gemini and add your photo to the prompt box.
2. Paste the same prompt. Make sure the photo is attached before you send, because the prompts start with "use the uploaded photo as the subject".
3. If the result changes your face too much, add "keep the person's face, hair and clothing exactly as in the uploaded photo" at the end.
4. Ask for small edits in sequence. Gemini tends to respond well to short, concrete corrections like "make the green slightly darker and add more grain".
5. If one tool drifts, try the other. They fail in different ways, and the same prompt often works in one when it struggles in the other.

## Why a good night vision prompt is not "make it green"

A green tint on top of a photo looks like a Photoshop filter. A real night vision image has rules, and the best prompts state them.

**One colour, many values.** Night vision is monochrome green, so the picture is built only from brightness. Skin and pale walls glow near-white green, dark clothes sink to near-black, and the sky is empty. The [night vision prompt](/prompts/night-vision-filter-photo-prompt/) says this outright, which is why the faces stay readable.

**Reflective eyes.** The infrared light bounces back from eyes as bright points. A prompt that mentions it gets a more convincing portrait. A prompt that asks for glowing eyes gets a monster. Say "small bright discs", not "glowing".

**Sensor behaviour.** Heavy grain, a slightly soft focus, bloom around bright surfaces and a bit of tilt are what make it feel like a recording, not a still. The [found-footage camcorder prompt](/prompts/found-footage-night-vision-camcorder-photo-prompt/) adds the handheld tilt and an explicit instruction that nothing else is in the frame.

**A hard limit on extras.** Models love to add things when they hear "found footage" or "night vision": creatures, HUD icons, battery meters, ghosts. Telling the prompt what not to include is half of the work.

If you want black and white rather than green, try the [trail camera prompt](/prompts/trail-camera-night-photo-prompt/). It describes the high mounting angle, mild fisheye and the flat hot zone near the lens that make trail camera pictures look the way they do.

## The CCD camera look in plain terms

CCD cameras were the small compact digital cameras of roughly 2000 to 2008. People now search "CCD camera filter" or "digicam look" for pictures with these traits:

- **Direct flash.** A bright, flat light on the face, strong shadows on the wall behind and a slightly shiny forehead.
- **Saturated colour.** Intense blues and reds, and warm tones that lean a little pink.
- **Clipped highlights.** Skies and white clothing go to pure white without detail.
- **Soft detail and noise.** Fine sensor noise and a compressed, smudged look in dark areas.
- **A date stamp.** Small orange digits in a bottom corner.

The [CCD camera filter prompt](/prompts/ccd-camera-filter-photo-prompt/) bundles all of these. For a more specific scene, the [Y2K direct flash night selfie](/prompts/y2k-direct-flash-night-selfie-prompt/) is the one for indoor and night shots, and the [night market prompt](/prompts/ccd-camera-night-market-street-prompt/) swaps your background for a glowing street scene.

![A CCD digicam style photo of an invented adult with flash and an orange date stamp](/uploads/ccd-camera-filter-photo-prompt.jpg)

## A prompt skeleton you can reuse

If you want to write your own, use this order. Each line does one job.

1. **Start with the instruction and the reference.** "Turn the uploaded photo into ... Keep the person's face, hair and clothing exactly as they are."
2. **Describe the camera.** Type, mounting, lens and what it records.
3. **Describe the light.** Where it comes from and what it does to skin, walls and shadows.
4. **Describe the flaws.** Grain, softness, tilt, noise, halos.
5. **Say what the final picture should feel like, then list what to avoid.**

Most weak results skip step 4 or step 5.

## Fixes for the most common problems

| Problem | What to say |
| --- | --- |
| The picture is just green, with no night feel | "Darker overall, deep black shadows, bright skin and walls" |
| The face looks different | "Keep the face exactly as in the uploaded photo" |
| Eyes look like a horror movie | "Small, subtle infrared eye reflections, no glow" |
| A date or text appears in the wrong style | "Orange seven-segment date, small, bottom right" or "remove all text" |
| Skin looks too orange in a CCD photo | "Slightly pink skin, not orange" |
| The photo looks too clean | "More chroma noise and compression, softer detail" |
| The sky looks modern | "Clip the sky highlights, reduce dynamic range" |

## Safety and honesty

Night vision and trail camera images can pass for real recordings, and that is the point of the joke. Use your own photo or one from an adult who agreed. Do not use them to make someone appear somewhere they were not, and say your picture is AI-generated when you post it. The examples on this site are made from invented adults for the same reason.

## Which prompt should you try first?

- For the green look with the least fuss, start with the [night vision filter prompt](/prompts/night-vision-filter-photo-prompt/).
- For a spooky Halloween frame, use the [found-footage camcorder prompt](/prompts/found-footage-night-vision-camcorder-photo-prompt/).
- For a funny outdoor picture, try the [trail camera prompt](/prompts/trail-camera-night-photo-prompt/).
- For a nostalgic flash photo, try the [CCD camera filter prompt](/prompts/ccd-camera-filter-photo-prompt/).

New to writing prompts in general? Read [how to write AI image prompts](/blog/how-to-write-ai-image-prompts/) first, and the [lighting terms guide](/blog/lighting-terms-for-ai-prompts/) if you want to describe light in your own words. Then come back to the [full pack](/packs/night-vision-ccd-camera-filter-prompts/) and work through the rest.
