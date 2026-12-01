# Learnings: read this before writing every episode

Updated from `data/insights.json` after each reel. Every new episode runs ONE experiment against the last reel
(`experiment` in episode.json) so we learn something from each post.

## What the numbers say (26 Nov 2026)
- Eps 1-3 all stopped at 119-135 views, ~96-98% non-followers, 0 shares, 0-1 saves, 0 follows. That is Instagram's
  first test batch (~110 accounts): the test audience didn't engage, so it stopped pushing. Episode 1's average watch
  time was 6.2 s of 68 s: people left in the first seconds.
- The one breakout on this account (June, "Day 0 of mastering DSA" + a DSA sheet): 5,240 views, **188 saves and 134
  shares** (3.6% and 2.6% of views). It was personal (Asit's own journey) and gave people something to keep.
- So the metric to chase is **saves + shares per view**, then skip rate. Likes don't matter.

## Rules from this (rewritten 26 Nov 2026 after the hit-vs-flop study in data/swipe.md)
1. **Frame 0 is the hook, fully built.** It is the autoplay frame and the grid thumbnail. The code pre-rolls scene 1
   (HOOK_PREROLL in src/Reel.tsx) so it is never a fade from black. Never open on a number or a definition.
2. **Moment or belief, then the question within ~5 s.** "1 tick = block?", "Manali, ₹180 ki Maggi". The question
   ("kaise?", "kyun?", "?") is on screen in the first 3 scenes.
3. **One house look: `stage`** (src/stage.tsx: bright room, both characters always on screen, the scene on a monitor,
   the wall colour changes with every scene's mood). Big accounts never change their look; change the hook, the topic
   and the format instead. Another style only as a deliberate, logged experiment.
4. **Open loops keep people watching.** A `tease` sticker ("Group wala twist end mein", "Quiz aa raha hai") every
   12-15 s; the validator requires 1 above 110 words and 2 above 150. Pay every tease off.
5. **Length follows the story**: 120-175 words (≈40-60 s with Sarvam at ~2.9 words/s). Not shorter by force.
6. **Make it keepable**: a `board` with layout "checks" (cheat sheet) near the end. It now goes into the PDF freebie.
7. **Make it commentable**: caption opens with the hook, then "👇 Comment KEYWORD for <promise>" (Asit chose this on
   28 Nov over asking in line 1), pin the same text
   as a comment, and end on a `quiz` whose answer is NOT in the reel (it goes in a pinned reply ~2 h later).
8. **Make it sendable**: topics everyone uses (WhatsApp, UPI, Uber, trains, ChatGPT) + "us dost ko bhejo jo …".
9. **First-person and dialogue beat lecture.** The Intern voices the viewer's belief; Debug Bro answers.
10. **Original audio.** Don't add a trending song under the voice-over when posting (ep04 had one).

## Experiment log
| ep | style | format | experiment (one change) | result |
| --- | --- | --- | --- | --- |
| 1-3 | cinema | legacy | baseline | 119-135 views, ~0 saves/shares |
| 4 | cinema | desi-story | news topic + dialogue + comment keyword | 69 views ~35 min after posting (26 Nov); grid thumbnail was a blank frame; posted with a trending song. Re-check after 48 h |
| 5 | stage | whiteboard | new house style (full frame, both characters, hook at frame 0) + tease stickers + quiz ending + keyword ask in caption line 1 | 1421 views at 31 h, skip rate 33.5% (best so far; eps 1-4 were 37-69%), avg watch 13.4 s of 45 s, saves+shares 0.35% of views, 0 comments, 0 follows. Style/hook worked for reach; not for saving or following |
| 6 (dsa101-01) | dsa | whiteboard | first DSA-101 reel: solo Debug Bro, one question, no length cap (111 s) | 313 views at 10 h (early, API read 27 Nov 23:53, unchanged from the 23:46 read), skip rate 62%, avg watch 20 s of 111 s, saves+shares 0.64%, 0 comments, 2 follows from 257 viewers. Longer watch time but a worse skip rate than ep05; hypothesis: dark opening with word stamps over the title (one reel, not proven). Fix check: ep05's "reason to follow" was missing (0 follows from 1297); the numbered series gave 2 follows, so keep naming the next question. Re-read after 24 h before judging views. Next: clean-first-frame, early-comment-ask, original audio. **28 Nov 12:44, 23 h:** 1255 views, 30 likes, 0 comments, 18 saves, 7 shares (2.0% of views), 12 follows from 1066 viewers (1.1%). The 10 h read was far too early to judge views, and this reel did well despite the song and word stamps, so those are not shown to hurt views |
| 7 (dsa101-02) | dsa | whiteboard | clean first frame, no word stamps (target: skip rate); also posted with original audio | 12 h (early): 180 views, 2 saves, 0 shares, 0 comments, 1 follow from 161 viewers, 117 s. Fix check: skip rate is not shown on the web, so clean-first-frame is NOT yet judged; check it in the next API read. Views are behind dsa101-01 at a similar age (313 at 10 h). early-comment-ask has not been tried yet**API read 28 Nov 12:46, 12 h:** 181 views, reach 154, skip rate 65.6%, avg watch 12.1 s of 117 s, 0 likes, 0 comments, 2 saves, 0 shares, 1 follow. Fix check: clean-first-frame did NOT move skip rate (dsa101-01: 62% at 10 h, 64.9% at 23 h), so word stamps were not the main cause; one reel, hypothesis only. Still early (under 24 h): re-read before judging views. Next: puzzle-on-first-frame (symbols on frame 0), early-comment-ask, one-end-ask |
| 8 (dsa101-03) | dsa | whiteboard | puzzle-on-first-frame (stack and "smallest = ?" on frame 0) plus a full-lesson game format, 153 s (target: skip rate, watch time) | API read 29 Nov 03:11, 13 h (early): 514 views, reach 429, 8 likes, 0 comments, 3 saves, 1 share, skip rate 51.9% (01: 62%, 02: 65.6% at similar age), avg watch 18.7 s of 153 s. Fix check: skip rate moved the right way, but the format also changed, so it is a hypothesis, not proven. Comments still 0. Re-read after 24 h. Next: early-comment-ask, one-end-ask |
| 9 (dsa101-04) | dsa | whiteboard | company name plus a puzzle that looks all different on frame 0, shorter lesson (130.5 s vs 153 s); also early-comment-ask (guess screen before the solution) (target: skip rate, watch time, comments) | API read 29 Nov 05:54, 2 h (very early): 132 views, reach 112, 1 like, 1 comment, 0 saves, 1 share, skip rate 65%, avg watch 12.2 s of 130.5 s. Fix check: skip rate did NOT drop (dsa101-03: 51.9% at 13 h; 01/02: 62-65.6%), though 2 h is a tiny first batch; first comment seen on a DSA-101 reel (hypothesis for early-comment-ask, 1 comment only). Ending still stacks four asks. Re-read after 24 h. Next: one-end-ask, shorter lesson. **API read 29 Nov 20:32, 17 h (still early):** 186 views, reach 160, 1 like, 1 comment, 0 saves, 2 shares (1.08% of views), skip rate 65.3% (unchanged from 65% at 2 h), avg watch 14.3 s of 130.5 s. Fix check: the company-name + puzzle opening did NOT lower skip rate (dsa101-03 was 58.8% at 15 h and had 1167 views; this reel has 186); the shorter lesson kept watch time level with dsa101-02, but 0 saves. Still 1 comment only, so early-comment-ask is unproven. One reel, hypotheses only. Re-read after 24 h. Next: one-end-ask, shorter-lesson **API read 30 Nov 07:53, 28 h (past 24 h):** 203 views, reach 173, 1 like, 1 comment, 0 saves, 2 shares (0.99% of views), skip rate 65.9%, avg watch 15.4 s of 130.5 s. Verdict: the opening did NOT lower skip rate (dsa101-03: 58.9% at 30 h; 01/02: 64.9-66%) and views stayed in the first batch (dsa101-02: 229 at 26 h; 01: 1255 at 23 h; 03: 1211 at 30 h), with 0 saves. The shorter lesson kept watch time level or slightly higher; the single comment hints at early-comment-ask but is one comment. One reel, hypotheses only. Next: one-end-ask, shorter-lesson |
| 10 (dsa101-05) | dsa | whiteboard | creator-style opening: a dare over a moving puzzle, badge on the same picture, question at once, captions; also shorter-lesson (125.3 s vs 130.5 s) (target: skip rate, watch time) | API read 1 Dec 02:06, 18 h (under 24 h, early): 360 views, reach 302, 3 likes, 0 comments, 3 saves, 0 shares (0.83% of views), skip rate 56%, avg watch 11.9 s of 125.3 s. Fix check: skip rate is lower than dsa101-01/02/04 (62-65.6%) but not than dsa101-03 (51.9% at 13 h): the opening may have helped, one reel, hypothesis. shorter-lesson barely applied (5 s shorter) and avg watch fell (14.3 s on dsa101-04 at 17 h). Ending still stacks four asks. Re-read after 24 h. Next: one-end-ask, shorter-lesson, recheck-after-24h **API read 1 Dec 11:52, 28 h (past 24 h):** 387 views, reach 329, 4 likes, 0 comments, 3 saves, 0 shares (0.78% of views), skip rate 55.8%, avg watch 12.6 s of 125.3 s (10.1%). Verdict: skip rate is the lowest of any DSA-101 reel at 24 h or older (01: 64.9%, 02: 66%, 03: 58.9%, 04: 65.9%), so the opening may help (one reel, hypothesis), but views stayed in the first batch (01: 1255 at 23 h, 03: 1211 at 30 h) and avg watch fell below dsa101-04 (15.4 s). shorter-lesson barely applied (5 s shorter), ending still stacks four asks. Next: one-end-ask, shorter-lesson (under about 120 s), keep the opening |

## Still unknown (need screenshots from the Instagram app: Insights → the reel)
- Skip rate (share of viewers who left in the first 3 s) and the retention curve for eps 3-4.
