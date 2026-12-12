// How a question name is set on the cover: at most 3 lines, as large as fits the name box (940 wide, 340 high).
// A name of 10 characters or fewer, or a single word, stays on one line.
export function coverName(name) {
  const words = String(name).split(/\s+/).filter(Boolean);
  const splits = (from, lines) => {
    if (lines === 1) return [[words.slice(from).join(' ')]];
    const out = [];
    for (let end = from + 1; end <= words.length - lines + 1; end++)
      for (const rest of splits(end, lines - 1)) out.push([words.slice(from, end).join(' '), ...rest]);
    return out;
  };
  const sizeOf = (lines) => {
    const longest = Math.max(...lines.map((l) => l.length));
    return Math.floor(Math.min(lines.length > 1 ? 140 : 210, 940 / (longest * 0.5), 340 / (lines.length * 1.14)));
  };
  const oneLine = words.length === 1 || words.join(' ').length <= 10;
  let best = null;
  for (const count of oneLine ? [1] : [2, 3].filter((n) => n <= words.length))
    for (const lines of splits(0, count)) {
      const size = sizeOf(lines);
      const longest = Math.max(...lines.map((l) => l.length));
      // bigger type first, then fewer lines, then the most even lines
      if (!best || size > best.size || (size === best.size && lines.length === best.lines.length && longest < best.longest)) best = {lines, size, longest};
    }
  return {lines: best.lines, size: best.size};
}
