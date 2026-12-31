import { VOCAB_TOPICS, getVocabTopic } from '../data/vocabData.js';
import { isTTSAvailable, speakEnglish } from '../utils/speech.js';
import {
  loadState,
  getWordStatus,
  setWordStatus,
  recordVocabPerfectRound,
  getVocabTopicStats
} from '../utils/storage.js';
import { buildScramblePuzzle, isPuzzleCorrect } from '../utils/sentenceScramble.js';

function escapeHtml(str) {
  return String(str || '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function shuffle(arr) {
  const a = [...arr];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

function statusLabel(s) {
  if (s === 'mastered') return { text: '會用', cls: 'status-mastered' };
  if (s === 'known') return { text: '認識', cls: 'status-learning' };
  return { text: '未看', cls: 'status-none' };
}

/**
 * 主題單字：列表 → 學習卡／小測驗／關鍵句拼句
 */
export function mountVocabFlow(container, { onToast, onStateChanged }) {
  const ttsOk = isTTSAvailable();
  let topicId = null;
  let mode = 'list'; // list | cards | quiz | tiles
  let cardIndex = 0;
  let flipped = false;
  let showEnFirst = false;

  // quiz state
  let quiz = null;
  // tiles state
  let puzzles = [];
  let puzzleCursor = 0;

  function render() {
    if (mode === 'list') renderList();
    else if (mode === 'cards') renderCards();
    else if (mode === 'quiz') renderQuiz();
    else renderTiles();
  }

  function renderList() {
    container.innerHTML = `
      <section class="hero-banner">
        <h2>主題單字／片語</h2>
        <p>翻牌記憶、聽音測驗，再把關鍵句拿去拼一拼！</p>
      </section>
      <div class="unit-grid">
        ${VOCAB_TOPICS.map((t) => {
          const st = getVocabTopicStats(t.id, t.words.length);
          return `
            <button type="button" class="unit-card" data-topic="${t.id}">
              <div class="unit-card-top">
                <span class="grade-tag">單字</span>
                <span class="status-badge status-learning">${st.known}/${st.total} 認識</span>
              </div>
              <h3>${escapeHtml(t.title)}</h3>
              <p>${escapeHtml(t.summary)}</p>
              <p style="margin:0;font-size:0.82rem;color:var(--text-muted);">會用 ${st.mastered} 字｜共 ${t.words.length} 字</p>
            </button>`;
        }).join('')}
      </div>
    `;
    container.querySelectorAll('[data-topic]').forEach((btn) => {
      btn.addEventListener('click', () => {
        topicId = btn.dataset.topic;
        mode = 'cards';
        cardIndex = 0;
        flipped = false;
        render();
      });
    });
  }

  function modeTabs(active) {
    const tabs = [
      { id: 'cards', label: '學習卡' },
      { id: 'quiz', label: '小測驗' },
      { id: 'tiles', label: '關鍵句拼句' }
    ];
    return `
      <div class="filter-bar" style="margin-bottom:14px;">
        ${tabs
          .map(
            (t) =>
              `<button type="button" class="filter-chip ${active === t.id ? 'active' : ''}" data-mode="${t.id}">${t.label}</button>`
          )
          .join('')}
      </div>`;
  }

  function renderCards() {
    const topic = getVocabTopic(topicId);
    const word = topic.words[cardIndex];
    const st = statusLabel(getWordStatus(topicId, word.id));
    const front = showEnFirst ? word.en : word.zh;
    const backMain = showEnFirst ? word.zh : word.en;

    container.innerHTML = `
      <div class="flow-header">
        <button type="button" class="btn btn-secondary btn-sm" id="btn-back-list">返回列表</button>
        <div class="flow-title-group">
          <span>主題單字</span>
          <h2>${escapeHtml(topic.title)}</h2>
        </div>
      </div>
      ${modeTabs('cards')}
      <div class="panel-card">
        <div class="unit-card-top" style="margin-bottom:12px;">
          <span class="grade-tag">${cardIndex + 1} / ${topic.words.length}</span>
          <span class="status-badge ${st.cls}">${st.text}</span>
        </div>
        <button type="button" class="flash-card ${flipped ? 'flipped' : ''}" id="btn-flip" aria-label="翻牌">
          <div class="flash-face flash-front">
            <div class="flash-label">${showEnFirst ? '英文' : '中文'}</div>
            <div class="flash-main">${escapeHtml(front)}</div>
            <div class="flash-hint">點擊翻面</div>
          </div>
          <div class="flash-face flash-back">
            <div class="flash-label">${showEnFirst ? '中文' : '英文'}｜${escapeHtml(word.pos)}</div>
            <div class="flash-main">${escapeHtml(backMain)}</div>
            <div class="flash-example">${escapeHtml(word.example)}</div>
          </div>
        </button>
        <div class="audio-controls" style="margin:14px 0;">
          ${
            ttsOk
              ? `
            <button type="button" class="btn btn-soft btn-sm" id="btn-speak-word">聽單字</button>
            <button type="button" class="btn btn-secondary btn-sm" id="btn-speak-ex">聽例句</button>
          `
              : ''
          }
          <button type="button" class="btn btn-secondary btn-sm" id="btn-toggle-side">${
            showEnFirst ? '改：先看中文' : '改：先看英文'
          }</button>
        </div>
        <div class="flow-actions">
          <button type="button" class="btn btn-secondary" id="btn-prev" ${cardIndex === 0 ? 'disabled' : ''}>上一張</button>
          <button type="button" class="btn btn-soft" id="btn-mark-known">標為認識</button>
          <button type="button" class="btn btn-primary" id="btn-next">${
            cardIndex + 1 >= topic.words.length ? '完成' : '下一張'
          }</button>
        </div>
      </div>
    `;

    bindModeTabs();
    container.querySelector('#btn-back-list')?.addEventListener('click', () => {
      mode = 'list';
      topicId = null;
      render();
    });
    container.querySelector('#btn-flip')?.addEventListener('click', () => {
      flipped = !flipped;
      if (flipped && getWordStatus(topicId, word.id) === 'new') {
        setWordStatus(topicId, word.id, 'known');
        onStateChanged();
      }
      render();
    });
    container.querySelector('#btn-speak-word')?.addEventListener('click', () => speakEnglish(word.en, 0.9));
    container.querySelector('#btn-speak-ex')?.addEventListener('click', () => speakEnglish(word.example, 0.9));
    container.querySelector('#btn-toggle-side')?.addEventListener('click', () => {
      showEnFirst = !showEnFirst;
      flipped = false;
      render();
    });
    container.querySelector('#btn-mark-known')?.addEventListener('click', () => {
      setWordStatus(topicId, word.id, 'known');
      onStateChanged();
      onToast('已標為「認識」');
      render();
    });
    container.querySelector('#btn-prev')?.addEventListener('click', () => {
      cardIndex -= 1;
      flipped = false;
      render();
    });
    container.querySelector('#btn-next')?.addEventListener('click', () => {
      if (cardIndex + 1 >= topic.words.length) {
        onToast('本主題學習卡已看完，試試小測驗吧！');
        mode = 'quiz';
        startQuiz();
        return;
      }
      cardIndex += 1;
      flipped = false;
      render();
    });
  }

  function startQuiz() {
    const topic = getVocabTopic(topicId);
    const pool = shuffle(topic.words).slice(0, Math.min(10, topic.words.length));
    const types = ['en2zh', 'zh2en', 'listen', 'match'];
    // 前 8 題選擇，最後一題配對
    const questions = pool.slice(0, 8).map((word, i) => {
      const type = types[i % 3];
      const options = buildOptions(topic.words, word, type);
      return { type, word, options, answered: false, correct: false, selected: null };
    });
    const matchPairs = shuffle(pool.slice(0, 5));
    quiz = {
      questions,
      match: {
        left: shuffle(matchPairs.map((w) => ({ id: w.id, text: w.en }))),
        right: shuffle(matchPairs.map((w) => ({ id: w.id, text: w.zh }))),
        selectedLeft: null,
        matched: {},
        done: false
      },
      index: 0,
      correctCount: 0,
      phase: 'mc' // mc | match | result
    };
  }

  function buildOptions(allWords, correct, type) {
    const others = shuffle(allWords.filter((w) => w.id !== correct.id)).slice(0, 3);
    if (type === 'en2zh' || type === 'listen') {
      return shuffle([correct, ...others]).map((w) => ({ id: w.id, text: w.zh }));
    }
    return shuffle([correct, ...others]).map((w) => ({ id: w.id, text: w.en }));
  }

  function renderQuiz() {
    const topic = getVocabTopic(topicId);
    if (!quiz) startQuiz();

    if (quiz.phase === 'result') {
      const total = quiz.questions.length + 1;
      const pct = Math.round((quiz.correctCount / total) * 100);
      container.innerHTML = `
        <div class="flow-header">
          <button type="button" class="btn btn-secondary btn-sm" id="btn-back-list">返回列表</button>
          <div class="flow-title-group"><span>小測驗結果</span><h2>${escapeHtml(topic.title)}</h2></div>
        </div>
        ${modeTabs('quiz')}
        <div class="hero-banner">
          <h2>答對 ${quiz.correctCount} / ${total}（${pct}%）</h2>
          <p>${pct === 100 ? '太強了！連續兩輪全對可升級為「會用」。' : '再練一輪會更熟喔！'}</p>
        </div>
        <div class="flow-actions">
          <button type="button" class="btn btn-secondary" id="btn-to-cards">回學習卡</button>
          <button type="button" class="btn btn-primary" id="btn-retry-quiz">再測一次</button>
        </div>
      `;
      bindModeTabs();
      container.querySelector('#btn-back-list')?.addEventListener('click', () => {
        mode = 'list';
        render();
      });
      container.querySelector('#btn-to-cards')?.addEventListener('click', () => {
        mode = 'cards';
        render();
      });
      container.querySelector('#btn-retry-quiz')?.addEventListener('click', () => {
        startQuiz();
        render();
      });
      return;
    }

    if (quiz.phase === 'match') {
      renderMatch(topic);
      return;
    }

    const q = quiz.questions[quiz.index];
    const prompt =
      q.type === 'en2zh'
        ? `<div class="example-en">${escapeHtml(q.word.en)}</div><p class="scramble-hint">選出正確中文意思</p>`
        : q.type === 'zh2en'
        ? `<div class="tile-zh">${escapeHtml(q.word.zh)}</div><p class="scramble-hint">選出正確英文</p>`
        : `<p class="tile-zh">聽音選英文字</p>
           ${ttsOk ? `<button type="button" class="btn btn-soft" id="btn-quiz-listen">播放單字</button>` : '<p>此裝置不支援語音</p>'}`;

    container.innerHTML = `
      <div class="flow-header">
        <button type="button" class="btn btn-secondary btn-sm" id="btn-back-list">返回列表</button>
        <div class="flow-title-group">
          <span>第 ${quiz.index + 1} / ${quiz.questions.length} 題（選擇）</span>
          <h2>${escapeHtml(topic.title)}</h2>
        </div>
      </div>
      ${modeTabs('quiz')}
      <div class="panel-card">
        ${prompt}
        <div class="option-list" style="margin-top:14px;">
          ${q.options
            .map((opt, i) => {
              let cls = 'option-btn';
              if (q.answered) {
                if (opt.id === q.word.id) cls += ' correct';
                else if (q.selected === opt.id) cls += ' wrong';
              }
              return `<button type="button" class="${cls}" data-opt="${opt.id}" ${q.answered ? 'disabled' : ''}>${escapeHtml(opt.text)}</button>`;
            })
            .join('')}
        </div>
        ${
          q.answered
            ? `<div class="flow-actions"><button type="button" class="btn btn-primary btn-full" id="btn-quiz-next">${
                quiz.index + 1 >= quiz.questions.length ? '進入配對題' : '下一題'
              }</button></div>`
            : ''
        }
      </div>
    `;

    bindModeTabs();
    container.querySelector('#btn-back-list')?.addEventListener('click', () => {
      mode = 'list';
      render();
    });
    container.querySelector('#btn-quiz-listen')?.addEventListener('click', () => speakEnglish(q.word.en, 0.9));
    if (q.type === 'listen' && ttsOk) speakEnglish(q.word.en, 0.9);

    container.querySelectorAll('[data-opt]').forEach((btn) => {
      btn.addEventListener('click', () => {
        q.answered = true;
        q.selected = btn.dataset.opt;
        q.correct = q.selected === q.word.id;
        if (q.correct) {
          quiz.correctCount += 1;
          setWordStatus(topicId, q.word.id, 'known');
        }
        onStateChanged();
        render();
      });
    });
    container.querySelector('#btn-quiz-next')?.addEventListener('click', () => {
      if (quiz.index + 1 >= quiz.questions.length) {
        quiz.phase = 'match';
      } else {
        quiz.index += 1;
      }
      render();
    });
  }

  function renderMatch(topic) {
    const m = quiz.match;
    container.innerHTML = `
      <div class="flow-header">
        <button type="button" class="btn btn-secondary btn-sm" id="btn-back-list">返回列表</button>
        <div class="flow-title-group"><span>配對題（5 對）</span><h2>${escapeHtml(topic.title)}</h2></div>
      </div>
      ${modeTabs('quiz')}
      <div class="panel-card">
        <p class="scramble-hint">先點左邊英文，再點右邊中文配對</p>
        <div class="match-grid">
          <div class="match-col">
            ${m.left
              .map((item) => {
                const done = m.matched[item.id];
                const sel = m.selectedLeft === item.id;
                return `<button type="button" class="match-item ${done ? 'matched' : ''} ${sel ? 'selected' : ''}" data-left="${item.id}" ${done ? 'disabled' : ''}>${escapeHtml(item.text)}</button>`;
              })
              .join('')}
          </div>
          <div class="match-col">
            ${m.right
              .map((item) => {
                const done = m.matched[item.id];
                return `<button type="button" class="match-item ${done ? 'matched' : ''}" data-right="${item.id}" ${done ? 'disabled' : ''}>${escapeHtml(item.text)}</button>`;
              })
              .join('')}
          </div>
        </div>
        ${
          m.done
            ? `<div class="flow-actions" style="margin-top:14px;"><button type="button" class="btn btn-primary btn-full" id="btn-finish-quiz">查看結果</button></div>`
            : ''
        }
      </div>
    `;
    bindModeTabs();
    container.querySelector('#btn-back-list')?.addEventListener('click', () => {
      mode = 'list';
      render();
    });
    container.querySelectorAll('[data-left]').forEach((btn) => {
      btn.addEventListener('click', () => {
        m.selectedLeft = btn.dataset.left;
        render();
      });
    });
    container.querySelectorAll('[data-right]').forEach((btn) => {
      btn.addEventListener('click', () => {
        if (!m.selectedLeft) {
          onToast('請先點左邊的英文');
          return;
        }
        const leftId = m.selectedLeft;
        const rightId = btn.dataset.right;
        if (leftId === rightId) {
          m.matched[leftId] = true;
          setWordStatus(topicId, leftId, 'known');
          if (Object.keys(m.matched).length === m.left.length) {
            m.done = true;
            quiz.correctCount += 1;
          }
        } else {
          onToast('配對不對，再試一次');
        }
        m.selectedLeft = null;
        onStateChanged();
        render();
      });
    });
    container.querySelector('#btn-finish-quiz')?.addEventListener('click', () => {
      const total = quiz.questions.length + 1;
      if (quiz.correctCount === total) {
        const ids = quiz.questions.map((q) => q.word.id);
        recordVocabPerfectRound(topicId, ids);
        onToast('本輪全對！連續兩輪全對可升級為「會用」');
      }
      quiz.phase = 'result';
      onStateChanged();
      render();
    });
  }

  function initTiles() {
    const topic = getVocabTopic(topicId);
    const all = topic.keyPhrases.map((p, i) => ({ id: `${topic.id}-kp${i}`, en: p.en, zh: p.zh }));
    puzzleCursor = Math.min(5, all.length);
    puzzles = all.slice(0, puzzleCursor).map(buildScramblePuzzle);
    puzzles._all = all;
  }

  function renderTiles() {
    const topic = getVocabTopic(topicId);
    if (!puzzles.length) initTiles();
    const all = puzzles._all || topic.keyPhrases.map((p, i) => ({ id: `${topic.id}-kp${i}`, en: p.en, zh: p.zh }));

    container.innerHTML = `
      <div class="flow-header">
        <button type="button" class="btn btn-secondary btn-sm" id="btn-back-list">返回列表</button>
        <div class="flow-title-group"><span>關鍵句拼句</span><h2>${escapeHtml(topic.title)}</h2></div>
      </div>
      ${modeTabs('tiles')}
      <div class="panel-card">
        <p style="margin:0 0 12px;color:var(--text-muted);font-size:0.92rem;">把本主題關鍵句用單字方塊排正確，也可去「拼句練習」大量複習。</p>
        ${puzzles.map((p, idx) => renderOnePuzzle(p, idx)).join('')}
        ${
          puzzleCursor < all.length
            ? `<button type="button" class="btn btn-secondary btn-full" id="btn-more-kp">再出更多關鍵句</button>`
            : ''
        }
      </div>
    `;
    bindModeTabs();
    bindPuzzleEvents(all);
    container.querySelector('#btn-back-list')?.addEventListener('click', () => {
      mode = 'list';
      puzzles = [];
      render();
    });
  }

  function renderOnePuzzle(puzzle, idx) {
    const tileById = Object.fromEntries(puzzle.tiles.map((t) => [t.id, t]));
    const bank = puzzle.tiles.filter((t) => !puzzle.placed.includes(t.id));
    const allPlaced = puzzle.placed.length === puzzle.tiles.length;
    const answerCls = puzzle.checked ? (puzzle.isCorrect ? 'answer-correct' : 'answer-wrong') : '';
    return `
      <div class="example-item scramble-item">
        <p class="tile-zh">${escapeHtml(puzzle.zh)}</p>
        ${
          ttsOk
            ? `<div class="audio-controls" style="margin-bottom:10px;">
                <button type="button" class="btn btn-soft btn-sm" data-speak-p="${idx}">聽句子</button>
              </div>`
            : ''
        }
        ${
          puzzle.checked && puzzle.isCorrect
            ? `<div class="example-en" style="margin-bottom:8px;">${escapeHtml(puzzle.en)}</div>`
            : `<p class="scramble-hint">點選單字組成句子</p>`
        }
        <div class="tile-answer ${answerCls}">
          ${
            puzzle.placed.length === 0
              ? '<span class="tile-placeholder">點單字組成句子</span>'
              : puzzle.placed
                  .map(
                    (id) =>
                      `<button type="button" class="tile tile-placed" data-unplace="${idx}" data-tid="${id}" ${
                        puzzle.checked && puzzle.isCorrect ? 'disabled' : ''
                      }>${escapeHtml(tileById[id].text)}</button>`
                  )
                  .join('')
          }
          ${puzzle.endMark ? `<span class="tile-endmark">${escapeHtml(puzzle.endMark)}</span>` : ''}
        </div>
        <div class="tile-bank">
          ${bank
            .map(
              (t) =>
                `<button type="button" class="tile" data-place="${idx}" data-tid="${t.id}" ${
                  puzzle.checked && puzzle.isCorrect ? 'disabled' : ''
                }>${escapeHtml(t.text)}</button>`
            )
            .join('')}
        </div>
        <div class="flow-actions" style="margin-top:10px;">
          ${
            puzzle.checked
              ? puzzle.isCorrect
                ? ''
                : `<button type="button" class="btn btn-secondary btn-sm" data-retry="${idx}">再排一次</button>`
              : `
            <button type="button" class="btn btn-secondary btn-sm" data-clear="${idx}" ${puzzle.placed.length === 0 ? 'disabled' : ''}>清除</button>
            <button type="button" class="btn btn-primary btn-sm" data-check="${idx}" ${allPlaced ? '' : 'disabled'}>檢查</button>`
          }
        </div>
      </div>`;
  }

  function bindPuzzleEvents(all) {
    container.querySelectorAll('[data-speak-p]').forEach((btn) => {
      btn.addEventListener('click', () => speakEnglish(puzzles[Number(btn.dataset.speakP)].en, 0.9));
    });
    container.querySelectorAll('[data-place]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const p = puzzles[Number(btn.dataset.place)];
        p.placed.push(btn.dataset.tid);
        p.checked = false;
        render();
      });
    });
    container.querySelectorAll('[data-unplace]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const p = puzzles[Number(btn.dataset.unplace)];
        p.placed = p.placed.filter((id) => id !== btn.dataset.tid);
        p.checked = false;
        render();
      });
    });
    container.querySelectorAll('[data-clear]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const p = puzzles[Number(btn.dataset.clear)];
        p.placed = [];
        p.checked = false;
        render();
      });
    });
    container.querySelectorAll('[data-check]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const p = puzzles[Number(btn.dataset.check)];
        p.checked = true;
        p.isCorrect = isPuzzleCorrect(p);
        if (p.isCorrect) speakEnglish(p.en, 0.9);
        render();
      });
    });
    container.querySelectorAll('[data-retry]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const idx = Number(btn.dataset.retry);
        const old = puzzles[idx];
        const rebuilt = buildScramblePuzzle({ id: old.id, en: old.en, zh: old.zh });
        puzzles[idx] = rebuilt;
        puzzles._all = all;
        render();
      });
    });
    container.querySelector('#btn-more-kp')?.addEventListener('click', () => {
      const next = all.slice(puzzleCursor, puzzleCursor + 3).map(buildScramblePuzzle);
      puzzles.push(...next);
      puzzles._all = all;
      puzzleCursor += next.length;
      render();
    });
  }

  function bindModeTabs() {
    container.querySelectorAll('[data-mode]').forEach((btn) => {
      btn.addEventListener('click', () => {
        mode = btn.dataset.mode;
        if (mode === 'quiz') startQuiz();
        if (mode === 'tiles') {
          puzzles = [];
          initTiles();
        }
        if (mode === 'cards') flipped = false;
        render();
      });
    });
  }

  render();
}
