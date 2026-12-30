/** Instagram caption: the text, then search keywords as one [comma, separated] list, then hashtags. */
export function fullCaption(episode) {
  const kw = episode.keywords?.length ? `[${episode.keywords.join(', ')}]` : '';
  return [episode.caption, kw, episode.hashtags.join(' ')].filter(Boolean).join('\n\n').slice(0, 2200);
}
