/**
 * 把英文句子拆成單字磚塊，並打亂順序（盡量避免碰巧與正確句相同）
 */
/** 去掉單字前後的標點，但保留縮寫／所有格裡的撇號（don't、Tom's） */
function cleanWord(token) {
  return String(token)
    .replace(/^[^A-Za-z0-9']+|[^A-Za-z0-9']+$/g, '')
    .trim();
}

export function parseSentence(en) {
  const text = String(en || '').trim();
  const match = text.match(/[.?!]$/);
  const endMark = match ? match[0] : '';
  const body = endMark ? text.slice(0, -1) : text;
  return {
    en: text,
    endMark,
    words: body.split(/\s+/).map(cleanWord).filter(Boolean)
  };
}

export function shuffle(arr) {
  const a = [...arr];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

/**
 * 建立一題拼句狀態
 * @param {{ id: string, en: string, zh: string }} sentence
 */
export function buildScramblePuzzle(sentence) {
  const parsed = parseSentence(sentence.en);
  const tiles = parsed.words.map((w, i) => ({ id: `${sentence.id}-w${i}`, text: w }));
  let shuffled = shuffle(tiles);
  for (let tries = 0; tries < 8 && tiles.length > 1; tries++) {
    if (shuffled.map((t) => t.text).join(' ') !== parsed.words.join(' ')) break;
    shuffled = shuffle(tiles);
  }
  return {
    id: sentence.id,
    en: parsed.en,
    zh: sentence.zh || '',
    endMark: parsed.endMark,
    words: parsed.words,
    tiles: shuffled,
    placed: [],
    checked: false,
    isCorrect: false
  };
}

export function isPuzzleCorrect(puzzle) {
  const tileById = Object.fromEntries(puzzle.tiles.map((t) => [t.id, t]));
  const attempt = puzzle.placed.map((id) => (tileById[id]?.text || '').toLowerCase());
  const target = puzzle.words.map((w) => w.toLowerCase());
  return attempt.join(' ') === target.join(' ');
}
