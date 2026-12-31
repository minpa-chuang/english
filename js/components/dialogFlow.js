import { DIALOG_TOPICS, getDialogTopic } from '../data/dialogData.js';
import { isTTSAvailable, speakEnglish } from '../utils/speech.js';
import {
  getDialogStats,
  recordDialogComplete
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

/**
 * 情境對話：聽讀全文 → 選下一句 → 關鍵句拼句
 */
export function mountDialogFlow(container, { onToast, onStateChanged }) {
  const ttsOk = isTTSAvailable();
  let topicId = null;
  let mode = 'list'; // list | read | quiz | tiles
  let showZh = true;
  let quiz = null;
  let puzzles = [];
  let puzzleCursor = 0;

  function render() {
    if (mode === 'list') renderList();
    else if (mode === 'read') renderRead();
    else if (mode === 'quiz') renderQuiz();
    else renderTiles();
  }

  function renderList() {
    container.innerHTML = `
      <section class="hero-banner">
        <h2>日常情境對話</h2>
        <p>先聽再說，練習「下一句」反應，再拼關鍵片語。</p>
      </section>
      <div class="unit-grid">
        ${DIALOG_TOPICS.map((t) => {
          const st = getDialogStats(t.id);
          return `
            <button type="button" class="unit-card" data-topic="${t.id}">
              <div class="unit-card-top">
                <span class="grade-tag">對話</span>
                <span class="status-badge ${st.completed ? 'status-mastered' : 'status-none'}">
                  ${st.completed ? `完成 ${st.completed} 次` : '未開始'}
                </span>
              </div>
              <h3>${escapeHtml(t.title)}</h3>
              <p>${escapeHtml(t.summary)}</p>
              <p style="margin:0;font-size:0.82rem;color:var(--text-muted);">${t.lines.length} 句</p>
            </button>`;
        }).join('')}
      </div>
    `;
    container.querySelectorAll('[data-topic]').forEach((btn) => {
      btn.addEventListener('click', () => {
        topicId = btn.dataset.topic;
        mode = 'read';
        render();
      });
    });
  }

  function modeTabs(active) {
    const tabs = [
      { id: 'read', label: '聽讀對話' },
      { id: 'quiz', label: '下一句練習' },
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

  function bindModeTabs() {
    container.querySelectorAll('[data-mode]').forEach((btn) => {
      btn.addEventListener('click', () => {
        mode = btn.dataset.mode;
        if (mode === 'quiz') startQuiz();
        if (mode === 'tiles') {
          puzzles = [];
          initTiles();
        }
        render();
      });
    });
  }

  function renderRead() {
    const topic = getDialogTopic(topicId);
    container.innerHTML = `
      <div class="flow-header">
        <button type="button" class="btn btn-secondary btn-sm" id="btn-back-list">返回列表</button>
        <div class="flow-title-group">
          <span>情境對話</span>
          <h2>${escapeHtml(topic.title)}</h2>
        </div>
      </div>
      ${modeTabs('read')}
      <div class="panel-card">
        <p style="margin:0 0 12px;color:var(--text-muted);font-size:0.92rem;">場景：${escapeHtml(topic.scene)}</p>
        <div class="audio-controls" style="margin-bottom:14px;">
          ${ttsOk ? `<button type="button" class="btn btn-soft btn-sm" id="btn-play-all">整段朗讀</button>` : ''}
          <button type="button" class="btn btn-secondary btn-sm" id="btn-toggle-zh">${
            showZh ? '隱藏中文' : '顯示中文'
          }</button>
        </div>
        <div class="dialog-thread">
          ${topic.lines
            .map(
              (line, idx) => `
            <div class="dialog-bubble ${idx % 2 === 0 ? 'left' : 'right'}">
              <div class="dialog-speaker">${escapeHtml(line.speaker)}</div>
              <div class="dialog-en">${escapeHtml(line.en)}</div>
              ${showZh ? `<div class="dialog-zh">${escapeHtml(line.zh)}</div>` : ''}
              ${
                ttsOk
                  ? `<button type="button" class="btn btn-soft btn-sm" data-speak-line="${idx}">聽這句</button>`
                  : ''
              }
            </div>`
            )
            .join('')}
        </div>
        <div class="flow-actions" style="margin-top:16px;">
          <button type="button" class="btn btn-primary btn-full" id="btn-to-quiz">練習「下一句是誰說？」</button>
        </div>
      </div>
    `;

    bindModeTabs();
    container.querySelector('#btn-back-list')?.addEventListener('click', () => {
      mode = 'list';
      topicId = null;
      render();
    });
    container.querySelector('#btn-toggle-zh')?.addEventListener('click', () => {
      showZh = !showZh;
      render();
    });
    container.querySelectorAll('[data-speak-line]').forEach((btn) => {
      btn.addEventListener('click', () => {
        speakEnglish(topic.lines[Number(btn.dataset.speakLine)].en, 0.95);
      });
    });
    container.querySelector('#btn-play-all')?.addEventListener('click', async () => {
      for (const line of topic.lines) {
        speakEnglish(line.en, 0.95);
        await new Promise((r) => setTimeout(r, Math.min(3500, 800 + line.en.split(' ').length * 320)));
      }
    });
    container.querySelector('#btn-to-quiz')?.addEventListener('click', () => {
      mode = 'quiz';
      startQuiz();
      render();
    });
  }

  function startQuiz() {
    const topic = getDialogTopic(topicId);
    // 從第 1 句開始，給出前文，選下一句
    const items = [];
    for (let i = 0; i < topic.lines.length - 1; i++) {
      const correct = topic.lines[i + 1];
      const distractors = shuffle(
        topic.lines.filter((_, j) => j !== i + 1 && j !== i)
      ).slice(0, 3);
      const options = shuffle([correct, ...distractors]);
      items.push({
        prevIndex: i,
        correctIndex: i + 1,
        options,
        answered: false,
        selected: null,
        correct: false
      });
    }
    quiz = {
      items: shuffle(items).slice(0, Math.min(8, items.length)),
      index: 0,
      correctCount: 0
    };
  }

  function renderQuiz() {
    const topic = getDialogTopic(topicId);
    if (!quiz) startQuiz();

    if (quiz.index >= quiz.items.length) {
      const total = quiz.items.length;
      const pct = Math.round((quiz.correctCount / total) * 100);
      recordDialogComplete(topicId);
      onStateChanged();
      container.innerHTML = `
        <div class="flow-header">
          <button type="button" class="btn btn-secondary btn-sm" id="btn-back-list">返回列表</button>
          <div class="flow-title-group"><span>練習結果</span><h2>${escapeHtml(topic.title)}</h2></div>
        </div>
        ${modeTabs('quiz')}
        <div class="hero-banner">
          <h2>答對 ${quiz.correctCount} / ${total}（${pct}%）</h2>
          <p>已記錄完成本情境對話一次。</p>
        </div>
        <div class="flow-actions">
          <button type="button" class="btn btn-secondary" id="btn-to-read">回聽讀</button>
          <button type="button" class="btn btn-primary" id="btn-retry">再練一次</button>
        </div>
      `;
      bindModeTabs();
      container.querySelector('#btn-back-list')?.addEventListener('click', () => {
        mode = 'list';
        render();
      });
      container.querySelector('#btn-to-read')?.addEventListener('click', () => {
        mode = 'read';
        render();
      });
      container.querySelector('#btn-retry')?.addEventListener('click', () => {
        startQuiz();
        render();
      });
      return;
    }

    const q = quiz.items[quiz.index];
    const prev = topic.lines[q.prevIndex];

    container.innerHTML = `
      <div class="flow-header">
        <button type="button" class="btn btn-secondary btn-sm" id="btn-back-list">返回列表</button>
        <div class="flow-title-group">
          <span>第 ${quiz.index + 1} / ${quiz.items.length} 題</span>
          <h2>下一句是誰說？</h2>
        </div>
      </div>
      ${modeTabs('quiz')}
      <div class="panel-card">
        <div class="dialog-bubble left">
          <div class="dialog-speaker">${escapeHtml(prev.speaker)}</div>
          <div class="dialog-en">${escapeHtml(prev.en)}</div>
          ${showZh ? `<div class="dialog-zh">${escapeHtml(prev.zh)}</div>` : ''}
        </div>
        <p class="scramble-hint" style="margin:14px 0;">選出正確的下一句</p>
        <div class="option-list">
          ${q.options
            .map((opt, i) => {
              let cls = 'option-btn';
              const isCorrectOpt = opt.en === topic.lines[q.correctIndex].en;
              if (q.answered) {
                if (isCorrectOpt) cls += ' correct';
                else if (q.selected === i) cls += ' wrong';
              }
              return `<button type="button" class="${cls}" data-opt="${i}" ${q.answered ? 'disabled' : ''}>
                <strong>${escapeHtml(opt.speaker)}</strong>：${escapeHtml(opt.en)}
              </button>`;
            })
            .join('')}
        </div>
        ${
          q.answered
            ? `<div class="flow-actions"><button type="button" class="btn btn-primary btn-full" id="btn-next">下一題</button></div>`
            : ''
        }
      </div>
    `;

    bindModeTabs();
    container.querySelector('#btn-back-list')?.addEventListener('click', () => {
      mode = 'list';
      render();
    });
    container.querySelectorAll('[data-opt]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const i = Number(btn.dataset.opt);
        q.answered = true;
        q.selected = i;
        q.correct = q.options[i].en === topic.lines[q.correctIndex].en;
        if (q.correct) {
          quiz.correctCount += 1;
          if (ttsOk) speakEnglish(q.options[i].en, 0.95);
        }
        render();
      });
    });
    container.querySelector('#btn-next')?.addEventListener('click', () => {
      quiz.index += 1;
      render();
    });
  }

  function initTiles() {
    const topic = getDialogTopic(topicId);
    const all = topic.keyPhrases.map((p, i) => ({ id: `${topic.id}-kp${i}`, en: p.en, zh: p.zh }));
    puzzleCursor = Math.min(5, all.length);
    puzzles = all.slice(0, puzzleCursor).map(buildScramblePuzzle);
    puzzles._all = all;
  }

  function renderTiles() {
    const topic = getDialogTopic(topicId);
    if (!puzzles.length) initTiles();
    const all = puzzles._all;

    container.innerHTML = `
      <div class="flow-header">
        <button type="button" class="btn btn-secondary btn-sm" id="btn-back-list">返回列表</button>
        <div class="flow-title-group"><span>關鍵句拼句</span><h2>${escapeHtml(topic.title)}</h2></div>
      </div>
      ${modeTabs('tiles')}
      <div class="panel-card">
        ${puzzles
          .map((puzzle, idx) => {
            const tileById = Object.fromEntries(puzzle.tiles.map((t) => [t.id, t]));
            const bank = puzzle.tiles.filter((t) => !puzzle.placed.includes(t.id));
            const allPlaced = puzzle.placed.length === puzzle.tiles.length;
            const answerCls = puzzle.checked
              ? puzzle.isCorrect
                ? 'answer-correct'
                : 'answer-wrong'
              : '';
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
                    <button type="button" class="btn btn-secondary btn-sm" data-clear="${idx}" ${
                      puzzle.placed.length === 0 ? 'disabled' : ''
                    }>清除</button>
                    <button type="button" class="btn btn-primary btn-sm" data-check="${idx}" ${
                      allPlaced ? '' : 'disabled'
                    }>檢查</button>`
                  }
                </div>
              </div>`;
          })
          .join('')}
        ${
          puzzleCursor < all.length
            ? `<button type="button" class="btn btn-secondary btn-full" id="btn-more-kp">再出更多關鍵句</button>`
            : ''
        }
      </div>
    `;

    bindModeTabs();
    container.querySelector('#btn-back-list')?.addEventListener('click', () => {
      mode = 'list';
      puzzles = [];
      render();
    });
    container.querySelectorAll('[data-speak-p]').forEach((btn) => {
      btn.addEventListener('click', () => speakEnglish(puzzles[Number(btn.dataset.speakP)].en, 0.9));
    });
    container.querySelectorAll('[data-place]').forEach((btn) => {
      btn.addEventListener('click', () => {
        puzzles[Number(btn.dataset.place)].placed.push(btn.dataset.tid);
        puzzles[Number(btn.dataset.place)].checked = false;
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
        puzzles[idx] = buildScramblePuzzle({ id: old.id, en: old.en, zh: old.zh });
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

  render();
}
