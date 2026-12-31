# Debug Bro reels

An automated studio for [@debug_bro](https://www.instagram.com/debug_bro/). It is scheduled to make one Hinglish coding-interview reel a day, check it, and send it to my phone. Nothing reaches Instagram until I tap **Post it**.

![Three frames from a finished reel about Valid Sudoku](docs/reel-frames.jpg)

## How a reel gets made

```mermaid
flowchart LR
  A[Plan] --> B[Learn] --> C[Write] --> D[Test] --> E[Render] --> F[Approve] --> G[Post]
  G -. results .-> B
```

| Step | What happens |
| --- | --- |
| **Plan** | Checks whether today's reel is done, then takes the next question from a fixed list of 150 |
| **Learn** | Pulls the last reel's Instagram numbers and saves what the next script should fix |
| **Write** | Claude writes the script and notes as JSON, which must pass a validator |
| **Test** | Compiles and runs the solution in Python, Java, C++ and JavaScript, in a job with no secrets |
| **Render** | Makes the voice and word timings, reviews key frames, then draws the video with Remotion |
| **Approve** | The reel arrives on Telegram with two buttons: Post it or Skip |
| **Post** | Uploads to Instagram and logs it, so the same reel is never posted twice |

## When something goes wrong

- **A scheduled run starts late:** two backup runs follow, and only one reel gets through each day.
- **A reel was written but never sent:** the next run delivers it instead of writing another.
- **The solution has a bug:** it fails the test step and nothing is sent.
- **The question can't be drawn accurately:** the run stops and alerts me. Valid Sudoku was blocked this way until I added a 9 by 9 grid.

## Two series

- **DSA-101** (`dsa-schedule.yml`) is the current one, described above.
- **System design** (`daily-reel.yml`) came first. Its schedule is paused and it runs only by hand. The setup below was written for it, and most of it applies to both.

## 1. Run it on your laptop first (10 minutes)

Needs Node 22+, Python 3.10+ and ffmpeg.

```bash
npm ci
pip install -r requirements.txt
npm run studio                                   # live preview of the sample episode in the browser
npm run reel -- --slug=ep01-tatkal-crash --no-publish
# → out/ep01-tatkal-crash/reel.mp4, cover.jpg, slide-*.jpg
```

Make a new episode with Claude Code in this folder:

```bash
claude "/make-episode"
npm run reel -- --no-publish
```

## 2. One-time setup for auto-posting

**Instagram** (Instagram API with Instagram Login)
1. Switch @debug_bro to a **Creator** account.
2. developers.facebook.com → Create app → add the **Instagram** product → "API setup with Instagram login".
3. Add @debug_bro as a tester, grant `instagram_business_basic` + `instagram_business_content_publish`.
4. Generate a token there; copy the **Instagram user ID** and the **long-lived token** (valid 60 days).
   Refresh it every ~50 days with `npm run refresh-token` and update the secret.

**Cloudflare R2: optional.** With Facebook Login (`IG_GRAPH_HOST=graph.facebook.com`) reels are uploaded straight
to Instagram and carousel slides are served from this repo's `media` branch, so you can skip this. Use R2 only if you
use Instagram Login instead.
1. Create a bucket, enable its public `r2.dev` URL → `PUBLIC_MEDIA_BASE`.
2. Create an R2 API token (Object Read & Write) → `S3_ACCESS_KEY_ID`, `S3_SECRET_ACCESS_KEY`, endpoint.

**Telegram approval** (optional, recommended)
1. Message @BotFather → `/newbot` → token. Send your bot "hi".
2. Open `https://api.telegram.org/bot<TOKEN>/getUpdates` and copy `chat.id`.
3. Every evening the reel arrives on your phone with **Post it / Skip**. No answer in 30 min → it posts
   (set repo variable `APPROVAL_DEFAULT=skip` to change that).

**Claude in GitHub Actions**: run `claude setup-token` locally (uses your Pro subscription) → secret
`CLAUDE_CODE_OAUTH_TOKEN`. Install the Claude GitHub App on the repo (or run `/install-github-app`).

**GitHub**: push this folder to a repo, then add these repository secrets:
`CLAUDE_CODE_OAUTH_TOKEN, IG_USER_ID, IG_ACCESS_TOKEN, S3_ENDPOINT, S3_BUCKET, S3_ACCESS_KEY_ID,
S3_SECRET_ACCESS_KEY, PUBLIC_MEDIA_BASE, TELEGRAM_BOT_TOKEN, TELEGRAM_CHAT_ID` (+ `SARVAM_API_KEY` if used).
Test with Actions → Daily reel → Run workflow (untick "Publish" for a dry run; the MP4 is in the run's artifacts).

## Schedules (IST)
| When | Workflow | What |
| --- | --- | --- |
| Daily 00:17, with backups at 02:17 and 05:17 | `dsa-schedule.yml` | the DSA-101 pipeline above |
| By hand | `daily-reel.yml` | system-design reel |
| By hand | `carousel-and-metrics.yml` | Insights and carousel cheat-sheet |

## Changing things
- **Voice**: `EDGE_VOICE=hi-IN-SwaraNeural` (female) or `TTS_ENGINE=sarvam` (better Hinglish, free trial credits).
  The voice is AI-generated, so turn on Instagram's AI label if the app asks; your own voice later builds more trust.
- **Topics**: edit `data/topics.md`. Trending news gets priority automatically.
- **Look**: `src/theme.ts` (colours/fonts), `src/scenes/scenes.tsx` (the 12 scene types). `npm run studio` to preview.
- **Background music**: drop a royalty-free MP3 in `public/music/` and set `"music": "music/<file>.mp3"` in an episode.
- **Trending audio**: Instagram's Audio API can attach licensed trending music under the voice-over. It only works
  with the *Facebook Login* flavour of the API: link @debug_bro to a Facebook Page, use permissions
  `instagram_basic` + `instagram_content_publish` + `pages_read_engagement`, a Page/User token, and set
  `IG_GRAPH_HOST=graph.facebook.com` and `TRENDING_AUDIO=music`. The track plays at `TRENDING_AUDIO_VOLUME` (default 12/100)
  under the voice. Only tracks licensed for third-party apps are offered, so the list is smaller than in the app.
- **Trial Reels** (after 200 followers): `npm run reel -- --trial`.

## Files
| Path | What |
| --- | --- |
| `.claude/skills/make-episode/SKILL.md` | how Claude picks, researches and writes an episode |
| `src/schema.js` | episode format (validated before every render) |
| `episodes/<slug>/episode.json` | one reel: scenes, voice-over, caption, sources |
| `pipeline/run.mjs` | the orchestrator (`npm run reel`) |
| `pipeline/tts.py` | voice + word timings |
| `pipeline/render.mjs` | MP4, cover, carousel slides |
| `pipeline/instagram.mjs` | R2 upload, Graph API publish, Insights |
| `pipeline/telegram.mjs` | approval on your phone |
| `data/published.json`, `data/metrics.json` | what was posted and how it did |
