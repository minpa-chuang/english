const STORAGE_KEY = 'feynman_english_jhs_v1';

const defaultState = () => ({
  notes: {}, // { [unitId]: { explanation, example, mantra, status, updatedAt } }
  streakDays: 0,
  lastStudyDate: null,
  totalCompleted: 0,
  practice: { answered: 0, correct: 0, bestStreak: 0 },
  // 單字進度：{ [topicId]: { [wordId]: 'new' | 'known' | 'mastered', perfectRounds: number } }
  vocab: {},
  // 對話進度：{ [topicId]: { completed: number, lastAt: string } }
  dialog: {}
});

function getTodayStr() {
  const d = new Date();
  const y = d.getFullYear();
  const m = String(d.getMonth() + 1).padStart(2, '0');
  const day = String(d.getDate()).padStart(2, '0');
  return `${y}-${m}-${day}`;
}

export function loadState() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return defaultState();
    const parsed = JSON.parse(raw);
    return {
      ...defaultState(),
      ...parsed,
      notes: parsed.notes || {},
      practice: { ...defaultState().practice, ...(parsed.practice || {}) },
      vocab: parsed.vocab || {},
      dialog: parsed.dialog || {}
    };
  } catch {
    return defaultState();
  }
}

export function saveState(state) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  } catch {
    // 忽略隱私模式或配額不足錯誤
  }
}

/**
 * 記錄今日學習並更新連續天數
 */
export function touchStudyStreak(state) {
  const today = getTodayStr();
  if (state.lastStudyDate === today) return state;

  if (state.lastStudyDate) {
    const prev = new Date(state.lastStudyDate + 'T00:00:00');
    const curr = new Date(today + 'T00:00:00');
    const diffDays = Math.round((curr - prev) / (1000 * 60 * 60 * 24));
    state.streakDays = diffDays === 1 ? (state.streakDays || 0) + 1 : 1;
  } else {
    state.streakDays = 1;
  }
  state.lastStudyDate = today;
  return state;
}

/**
 * 儲存單元的費曼筆記與熟練度
 */
export function saveUnitNote(unitId, payload) {
  const state = loadState();
  const prev = state.notes[unitId] || {};
  const wasMastered = prev.status === 'mastered';

  state.notes[unitId] = {
    ...prev,
    ...payload,
    updatedAt: new Date().toISOString()
  };

  if (!wasMastered && payload.status === 'mastered') {
    state.totalCompleted = (state.totalCompleted || 0) + 1;
  }

  touchStudyStreak(state);
  saveState(state);
  return state;
}

/**
 * 記錄一題拼句練習的結果與目前連續答對數
 */
export function recordPractice(isCorrect, currentStreak = 0) {
  const state = loadState();
  state.practice.answered += 1;
  if (isCorrect) state.practice.correct += 1;
  if (currentStreak > state.practice.bestStreak) {
    state.practice.bestStreak = currentStreak;
  }
  touchStudyStreak(state);
  saveState(state);
  return state;
}

export function getUnitNote(unitId) {
  const state = loadState();
  return state.notes[unitId] || null;
}

/** 取得單字熟練度：new | known | mastered */
export function getWordStatus(topicId, wordId) {
  const state = loadState();
  return state.vocab[topicId]?.[wordId] || 'new';
}

export function setWordStatus(topicId, wordId, status) {
  const state = loadState();
  if (!state.vocab[topicId]) state.vocab[topicId] = {};
  const prev = state.vocab[topicId][wordId];
  // 不降級：mastered > known > new
  const rank = { new: 0, known: 1, mastered: 2 };
  if ((rank[status] || 0) >= (rank[prev] || 0)) {
    state.vocab[topicId][wordId] = status;
  }
  touchStudyStreak(state);
  saveState(state);
  return state;
}

/** 記錄單字測驗完美回合；連續兩輪全對升級為 mastered */
export function recordVocabPerfectRound(topicId, wordIds) {
  const state = loadState();
  if (!state.vocab[topicId]) state.vocab[topicId] = {};
  const metaKey = '__perfectRounds';
  const rounds = (state.vocab[topicId][metaKey] || 0) + 1;
  state.vocab[topicId][metaKey] = rounds;

  wordIds.forEach((id) => {
    const cur = state.vocab[topicId][id] || 'new';
    if (cur === 'new') state.vocab[topicId][id] = 'known';
    if (rounds >= 2 && cur !== 'mastered') state.vocab[topicId][id] = 'mastered';
  });

  touchStudyStreak(state);
  saveState(state);
  return state;
}

export function getVocabTopicStats(topicId, totalWords) {
  const state = loadState();
  const map = state.vocab[topicId] || {};
  let known = 0;
  let mastered = 0;
  Object.entries(map).forEach(([k, v]) => {
    if (k.startsWith('__')) return;
    if (v === 'known' || v === 'mastered') known += 1;
    if (v === 'mastered') mastered += 1;
  });
  return { known, mastered, total: totalWords, perfectRounds: map.__perfectRounds || 0 };
}

export function recordDialogComplete(topicId) {
  const state = loadState();
  const prev = state.dialog[topicId] || { completed: 0 };
  state.dialog[topicId] = {
    completed: (prev.completed || 0) + 1,
    lastAt: new Date().toISOString()
  };
  touchStudyStreak(state);
  saveState(state);
  return state;
}

export function getDialogStats(topicId) {
  const state = loadState();
  return state.dialog[topicId] || { completed: 0, lastAt: null };
}

export function clearAllData() {
  localStorage.removeItem(STORAGE_KEY);
}
