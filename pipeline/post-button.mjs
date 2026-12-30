// Waits for the "Post it" tap on the Telegram message of a delivered reel, then posts it to Instagram.
// usage: node pipeline/post-button.mjs <slug>      needs out/<slug>/{post.json,reel.mp4,cover.jpg}
// Prints a GitHub step output: status=pending (keep waiting in the next job) | posted | skipped | expired | already
import fs from 'node:fs';
import path from 'node:path';
import {fileURLToPath} from 'node:url';
import {fullCaption} from './caption.mjs';
import {ROOT, env, epDir, log, outDir, readJSON, writeJSON} from './util.mjs';

const PUBLISHED = path.join(ROOT, 'data/published.json');

/** 23:00 IST today (tomorrow if that has passed), never more than 22 hours away: the waiting jobs cover no more */
export function deadlineFor(now = Date.now()) {
  const IST = 5.5 * 3600_000;
  const local = new Date(now + IST);
  let end = Date.UTC(local.getUTCFullYear(), local.getUTCMonth(), local.getUTCDate(), 23) - IST;
  if (end <= now) end += 24 * 3600_000;
  return Math.min(end, now + 22 * 3600_000);
}

/** 'post' | 'skip' for a tap on our own message, else null (old buttons and other chats are ignored) */
export function readTap(update, {slug, messageId, chatId}) {
  const q = update?.callback_query;
  if (!q || q.message?.message_id !== messageId || String(q.message?.chat?.id) !== String(chatId)) return null;
  if (q.data === `ok:${slug}`) return 'post';
  if (q.data === `no:${slug}`) return 'skip';
  return null;
}

export const alreadyPosted = (published, slug) => published.some((p) => p.slug === slug && p.mediaId);

const tg = async (method, body) => {
  const r = await fetch(`https://api.telegram.org/bot${env('TELEGRAM_BOT_TOKEN')}/${method}`, {method: 'POST', headers: {'content-type': 'application/json'}, body: JSON.stringify(body)});
  return r.json();
};

async function post(slug) {
  const {publishReel} = await import('./instagram.mjs');
  const {publishToMediaBranch} = await import('./github-media.mjs');
  const dir = outDir(slug);
  const episode = readJSON(path.join(epDir(slug), 'episode.json'));
  // the designed cover needs a public link; the video is uploaded straight to Instagram
  const coverUrl = await publishToMediaBranch(path.join(dir, 'cover.jpg'), `${slug}/cover.jpg`);
  const opts = {coverUrl, caption: fullCaption(episode)};
  const video = path.join(dir, 'reel.mp4');
  try {
    return await publishReel({videoFile: video, ...opts});
  } catch (e) {
    // retry with a public link only when the upload itself was refused: after that the reel may already be live
    if (!/upload failed|Direct upload/i.test(e.message)) throw e;
    log(`direct upload failed (${e.message}); retrying with a public link`);
    return publishReel({videoUrl: await publishToMediaBranch(video, `${slug}/reel.mp4`), ...opts});
  }
}

async function main() {
  const slug = process.argv[2];
  const info = readJSON(path.join(outDir(slug), 'post.json'), null);
  if (!info) throw new Error(`no out/${slug}/post.json`);
  const ids = {slug, messageId: info.messageId, chatId: env('TELEGRAM_CHAT_ID')};
  const done = (status) => {
    if (process.env.GITHUB_OUTPUT) fs.appendFileSync(process.env.GITHUB_OUTPUT, `status=${status}\n`);
    log(`status: ${status}`);
  };
  const say = (text) => tg('sendMessage', {chat_id: ids.chatId, text, disable_web_page_preview: true}).catch(() => {});
  const removeButtons = () => tg('editMessageReplyMarkup', {chat_id: ids.chatId, message_id: ids.messageId, reply_markup: {inline_keyboard: []}}).catch(() => {});
  if (alreadyPosted(readJSON(PUBLISHED, []), slug)) return done('already');

  const until = Math.min(info.deadline, Date.now() + Number(process.env.WAIT_MINUTES || 340) * 60_000);
  let offset = 0;
  let tap = null;
  while (!tap && Date.now() < until) {
    let r;
    try {
      r = await tg('getUpdates', {offset, timeout: 50, allowed_updates: ['callback_query']});
    } catch (e) {
      r = {ok: false, description: e.message};
    }
    if (!r.ok) {
      log(`Telegram: ${r.description}`);
      await new Promise((res) => setTimeout(res, 15_000));
      continue;
    }
    for (const u of r.result) {
      offset = u.update_id + 1;
      tap = readTap(u, ids);
      if (tap) {
        await tg('answerCallbackQuery', {callback_query_id: u.callback_query.id, text: tap === 'post' ? 'Posting to Instagram…' : 'Skipped'}).catch(() => {});
        // confirm the tap to Telegram so a later job does not read it again
        await tg('getUpdates', {offset, timeout: 0}).catch(() => {});
        break;
      }
    }
  }

  if (!tap) {
    if (Date.now() < info.deadline) return done('pending');
    await removeButtons();
    await say(`No tap for ${slug}, so it was NOT posted. You can still post the video by hand.`);
    return done('expired');
  }
  await removeButtons();
  if (tap === 'skip') {
    await say(`Skipped ${slug}. Nothing was posted.`);
    return done('skipped');
  }
  let res;
  try {
    res = await post(slug);
  } catch (e) {
    await say(`Posting ${slug} failed: ${e.message.slice(0, 500)}\nCheck your profile first; if it is not there, post it by hand.`);
    throw e;
  }
  const list = readJSON(PUBLISHED, []);
  const row = list.filter((p) => p.slug === slug).at(-1);
  if (row) Object.assign(row, res, {delivered: 'instagram'});
  else list.push({slug, kind: 'reel', postedAt: new Date().toISOString(), ...res, delivered: 'instagram'});
  writeJSON(PUBLISHED, list);
  await say(`Posted: ${res.permalink ?? res.mediaId}\nNow pin the keyword comment, and DM the PDF to people who comment.`);
  return done('posted');
}

if (process.argv[1] === fileURLToPath(import.meta.url)) await main();
