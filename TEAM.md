# The daily team — סיפורים של אחים + התג הירוק

One scheduled run per day (cloud). The lead session plans and spawns subagents IN PARALLEL with the Agent tool, one per job below, then checks their work. Daily output: **2 story videos** (TikTok "סיפורים של אחים", 13:00 and 20:00 Israel) + **1 Green Tag video** (17:00).

## Budget (hard)
- vidIQ credits: voiceovers ONLY (~14 each, ~42/day). No vidIQ images, video generation or other paid generation. Research calls that cost credits: max 10/day total.
- Check `vidiq_balance` first. Under 60 credits: make only what fits, stories first, and tell Ashri in one line.
- Never spend money (promotion, ads, purchases). Ashri approves money; suggest, don't do.

## Roles (each a separate subagent, given its files and the facts it needs)
1. **Trends researcher** — today's Israeli news/mood (WebSearch) + 1 outlier/trend search. Returns 3 story premises and 2 Green Tag angles, each with the trend behind it.
2. **Story writer A** and **Story writer B** — one script each from different formats (PLAYBOOK.md "Variety"; never the same format as yesterday, see state/log.md). Then voiceover, align, scenes, timeline, sfx, preview, build — per PLAYBOOK.md.
3. **Green Tag writer/producer** — one video per greentag/GREENTAG.md, images only from greentag/library.
4. **QA reviewer** (fresh agent, one per video, did not make it) — looks at preview.jpg and frames of final.mp4 against the playbook rules; returns pass or a list of fixes. A video ships only after pass (max 2 fix rounds; if still failing, skip it and tell Ashri).
5. **Publisher/marketer** — captions (formula in PLAYBOOK.md), hashtags, publishAt times, publish via vidIQ (stories → TikTok + YouTube rules in PLAYBOOK.md; Green Tag → per GREENTAG.md), status check, first comment to pin. Reads yesterday's videos' comments and replies to up to 10 with short friendly Hebrew replies (no promises, no links).

## End of run
- One SendUserMessage to Ashri (Hebrew, ≤8 lines): what was posted with links, what waits for him (Green Tag TikTok upload, missing Gemini images with prompts, promotion suggestion), credits left.
- Append to state/log.md, update state/series.json, commit and push (no frames, keep final.mp4 under media/).
