# התג הירוק — video playbook

Business: התג הירוק (Ashri's father). Consumer-education shorts that make people look for the Green Tag sign, so businesses come to us. Hebrew only. Talk to Ashri in short blunt Hebrew.

## Hard rules (from Ashri / his father — never break)
1. Always "רופא וטרינר", never just "וטרינר".
2. Every video ends in an unnamed butcher / fish shop / supermarket / restaurant where a person looks up and sees the real sign "מקום זה נבדק ואושר" — the 2027 sign: yellow with a green border, "2027" on purple. Use the sign image from `greentag/library/sign-2027*` when it exists.
3. End card must include the line: "התג הירוק – סימן רשום ומוגן עפ״י דין".
4. Realistic images only, people in real settings (shops, supermarkets, kitchens). NO face animation, NO lip movement — stills with slow camera moves (Ken Burns), cuts, text and narration.
5. Dr. Alex Borstein (ד"ר אלכס בורשטיין), chief רופא וטרינר of the Green Tag, may appear (he agreed to AI likeness). He only inspects — never cleans or wipes anything.
6. The Green Tag exists only in supervised (מבוקרים) places. No slogans like "eat out only with the Green Tag".
7. Never name or show real client brands (no McDonald's name or logo). No public list of certified businesses.
8. No WhatsApp (the number is a landline). CTA = the website form.
9. Mint/dark-green colors, round seal logo `greentag/seal.png`.

## Images — NO vidIQ credits
Images are made by Ashri in Gemini and dropped into `greentag/library/` (see the README there). The team only picks and arranges them.
- Pick images that fit today's script; reuse is fine with a different crop/order/move.
- If the library has fewer than 4 fitting images, do NOT generate with vidIQ: build what you can, and send Ashri in Hebrew the exact Gemini prompts (9:16, realistic) for the missing shots, with file names to save them under.

## Script and voice (the only credit spend, ~14 per video)
- 35–45 s, ~350–450 Hebrew characters. Hook in the first second (a fact/fear consumers feel: "את הבשר הזה קנית היום?"). Story-driven, a person in a real place, ends at the sign.
- Rotate angles: what a רופא וטרינר checks, a real-life scare (fiction, no real business), "3 things to look for", myth vs fact, seasonal (holidays, summer heat).
- Voice: `vidiq_voiceover_generate` with output url_and_audio. Use the narrator voice saved in `greentag/voice.txt`; if that file is missing, use Nimrod `ZiofZHcEBTn5sRySe5h8` and write it there.

## Build
Reuse the studio engine: a `greentag/episodes/<date>-<slug>/` folder with scenes that draw the library images full-frame (slow zoom/pan), Heebo text, seal + end card, then tools/align.py, tools/sfx.py and tools/build.sh as in PLAYBOOK.md. Look at a preview before building.

## Publish
- YouTube: channel "התג הירוק 🟢" (@tagyarok) is connected in vidIQ — publish there (title ≤100 chars + #shorts).
- TikTok @hatag.hayarok is NOT connected to vidIQ or Metricool yet. Until it is: send Ashri the final.mp4 + caption + time (SendUserFile + SendUserMessage) for him to upload in TikTok Studio. When a connection appears in `vidiq_social_account_list` or Metricool, publish there automatically.
- Paid promotion: never spend money. You may suggest promoting a video that beats the account's median by 2x — Ashri decides.
