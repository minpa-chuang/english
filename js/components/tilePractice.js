import { TILE_SENTENCES, TILE_TOPIC_GROUPS } from '../data/sentenceTiles.js';
import { GRAMMAR_UNITS } from '../data/grammarData.js';
import { isTTSAvailable, speakEnglish } from '../utils/speech.js';
import { recordPractice } from '../utils/storage.js';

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

const unitTitle = (id) => GRAMMAR_UNITS.find((u) => u.id === id)?.title || '';
const unitGradeLabel = (id) => GRAMMAR_UNITS.find((u) => u.id === id)?.gradeLabel || '';

/** 建立單題：把單字打亂成磚塊（盡量避免與原順序相同） */
function buildQuestion(sentence) {
  const tiles = sentence.words.map((w, i) => ({ id: `${sentence.id}-${i}`, text: w }));
  let shuffled = shuffle(tiles);
  for (let tries = 0; tries < 6 && tiles.length > 1; tries++) {
    if (shuffled.map((t) => t.text).join(' ') !== sentence.words.join(' ')) break;
    shuffled = shuffle(tiles);
  }
  return { sentence, tiles: shuffled };
}

/**
 * 句型拼貼練習：點選單字磚塊排出正確英文句子，所有句子皆可語音播放
 */
export function mountTilePractice(container, { onToast, onStateChanged }) {
  const ttsOk = isTTSAvailable();

  const setup = { scope: 'all', unitId: '', count: 10 };
  let session = null;
  let phase = 'setup'; // 'setup' | 'quiz' | 'result'

  function getPool() {
    if (setup.unitId) return TILE_SENTENCES.filter((s) => s.unitId === setup.unitId);
    if (setup.scope === 'all') return TILE_SENTENCES;
    if (setup.scope === 'vocab') {
      return TILE_SENTENCES.filter((s) => String(s.unitId).startsWith('vocab-'));
    }
    if (setup.scope === 'dialog') {
      return TILE_SENTENCES.filter((s) => String(s.unitId).startsWith('dialog-'));
    }
    return TILE_SENTENCES.filter(
      (s) => GRAMMAR_UNITS.find((u) => u.id === s.unitId)?.grade === setup.scope
    );
  }

  function startSession() {
    const pool = shuffle(getPool());
    const picked = pool.slice(0, Math.min(setup.count, pool.length));
    session = {
      questions: picked.map(buildQuestion),
      index: 0,
      placed: [], // 已放入答案區的磚塊 id（依順序）
      checked: false,
      isCorrect: false,
      correctCount: 0,
      streak: 0,
      wrong: []
    };
    phase = 'quiz';
    render();
  }

  function speakBtn(text, label, rate = 0.95, extra = '') {
    if (!ttsOk) return '';
    return `<button type="button" class="btn btn-soft btn-sm" data-speak-text="${escapeHtml(
      text
    )}" data-rate="${rate}" ${extra}>${label}</button>`;
  }

  /* ---------------- 設定畫面 ---------------- */
  function renderSetup() {
    const pool = getPool();
    const grades = [
      { id: 'all', label: '全部' },
      { id: 0, label: '基礎入門' },
      { id: 1, label: '國一' },
      { id: 2, label: '國二' },
      { id: 3, label: '國三' },
      { id: 'vocab', label: '主題單字' },
      { id: 'dialog', label: '情境對話' }
    ];
    const counts = [10, 20, 30, 50];
    const topicOptions = [
      ...GRAMMAR_UNITS.map(
        (u) =>
          `<option value="${u.id}" ${setup.unitId === u.id ? 'selected' : ''}>${escapeHtml(
            u.gradeLabel
          )}｜${escapeHtml(u.title)}</option>`
      ),
      ...TILE_TOPIC_GROUPS.vocab.map(
        (t) =>
          `<option value="${t.id}" ${setup.unitId === t.id ? 'selected' : ''}>${escapeHtml(
            t.label
          )}</option>`
      ),
      ...TILE_TOPIC_GROUPS.dialog.map(
        (t) =>
          `<option value="${t.id}" ${setup.unitId === t.id ? 'selected' : ''}>${escapeHtml(
            t.label
          )}</option>`
      )
    ].join('');

    container.innerHTML = `
      <section class="hero-banner">
        <h2>句型拼貼練習</h2>
        <p>題庫共 ${TILE_SENTENCES.length} 題（含文法、單字例句與對話關鍵句）。每一句都能聽語音！</p>
      </section>

      <div class="panel-card">
        <h3>1. 選擇範圍</h3>
        <div class="filter-bar">
          ${grades
            .map(
              (g) => `<button type="button" class="filter-chip ${
                !setup.unitId && setup.scope === g.id ? 'active' : ''
              }" data-scope="${g.id}">${g.label}</button>`
            )
            .join('')}
        </div>
        <label class="input-label" for="unit-select">或指定單一主題／單元：</label>
        <select id="unit-select" class="text-input">
          <option value="">（不指定，依上方範圍）</option>
          ${topicOptions}
        </select>

        <h3 style="margin-top:20px;">2. 題數</h3>
        <div class="filter-bar">
          ${counts
            .map(
              (c) => `<button type="button" class="filter-chip ${
                setup.count === c ? 'active' : ''
              }" data-count="${c}">${c} 題</button>`
            )
            .join('')}
        </div>

        <p style="color:var(--text-muted);font-size:0.9rem;margin:6px 0 14px;">
          此範圍共有 <strong>${pool.length}</strong> 題可練習${
            pool.length < setup.count ? `（本次將出 ${pool.length} 題）` : ''
          }。
        </p>
        <button type="button" class="btn btn-primary btn-full" id="btn-start" ${
          pool.length === 0 ? 'disabled' : ''
        }>開始練習</button>
      </div>
    `;

    container.querySelectorAll('[data-scope]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const v = btn.dataset.scope;
        setup.scope = v === 'all' ? 'all' : Number(v);
        setup.unitId = '';
        render();
      });
    });
    container.querySelector('#unit-select')?.addEventListener('change', (e) => {
      setup.unitId = e.target.value;
      render();
    });
    container.querySelectorAll('[data-count]').forEach((btn) => {
      btn.addEventListener('click', () => {
        setup.count = Number(btn.dataset.count);
        render();
      });
    });
    container.querySelector('#btn-start')?.addEventListener('click', startSession);
  }

  /* ---------------- 作答畫面 ---------------- */
  function renderQuiz() {
    const total = session.questions.length;
    const q = session.questions[session.index];
    const s = q.sentence;
    const tileById = Object.fromEntries(q.tiles.map((t) => [t.id, t]));
    const bankTiles = q.tiles.filter((t) => !session.placed.includes(t.id));
    const allPlaced = session.placed.length === q.tiles.length;

    const answerCls = session.checked
      ? session.isCorrect
        ? 'answer-correct'
        : 'answer-wrong'
      : '';

    container.innerHTML = `
      <div class="flow-header">
        <button type="button" class="btn btn-secondary btn-sm" id="btn-quit">結束練習</button>
        <div class="flow-title-group">
          <span>第 ${session.index + 1} / ${total} 題｜答對 ${session.correctCount} 題</span>
          <h2>句型拼貼</h2>
        </div>
      </div>

      <div class="tile-progress"><div style="width:${
        (session.index / total) * 100
      }%"></div></div>

      <div class="panel-card">
        <div class="unit-card-top" style="margin-bottom:10px;">
          <span class="grade-tag">${escapeHtml(unitGradeLabel(s.unitId))}｜${escapeHtml(
            unitTitle(s.unitId)
          )}</span>
        </div>
        <p class="tile-zh">${escapeHtml(s.zh)}</p>
        ${
          ttsOk
            ? `<div class="audio-controls" style="margin-bottom:14px;">
                ${speakBtn(s.en, '聽句子', 0.95)}
                ${speakBtn(s.en, '慢速聽', 0.7)}
              </div>`
            : ''
        }

        <div class="tile-answer ${answerCls}" aria-label="答案區">
          ${
            session.placed.length === 0
              ? '<span class="tile-placeholder">點下方單字，排成正確句子</span>'
              : session.placed
                  .map(
                    (id) =>
                      `<button type="button" class="tile tile-placed" data-unplace="${id}" ${
                        session.checked ? 'disabled' : ''
                      }>${escapeHtml(tileById[id].text)}</button>`
                  )
                  .join('')
          }
          ${s.endMark ? `<span class="tile-endmark">${escapeHtml(s.endMark)}</span>` : ''}
        </div>

        <div class="tile-bank" aria-label="單字磚塊">
          ${bankTiles
            .map(
              (t) =>
                `<button type="button" class="tile" data-place="${t.id}" ${
                  session.checked ? 'disabled' : ''
                }>${escapeHtml(t.text)}</button>`
            )
            .join('')}
        </div>

        ${
          session.checked
            ? `
          <div class="feedback-box ${session.isCorrect ? 'feedback-pass' : 'feedback-warn'}">
            <strong>${session.isCorrect ? '答對了！' : '再看一次正確答案：'}</strong>
            <p style="margin:6px 0 10px;font-size:1.05rem;font-weight:700;">${escapeHtml(s.en)}</p>
            ${speakBtn(s.en, '再聽一次', 0.9)}
          </div>
          <div class="flow-actions">
            <button type="button" class="btn btn-primary btn-full" id="btn-next">${
              session.index + 1 >= total ? '查看結果' : '下一題'
            }</button>
          </div>`
            : `
          <div class="flow-actions">
            <button type="button" class="btn btn-secondary" id="btn-clear" ${
              session.placed.length === 0 ? 'disabled' : ''
            }>全部清除</button>
            <button type="button" class="btn btn-primary" id="btn-check" ${
              allPlaced ? '' : 'disabled'
            }>檢查答案</button>
          </div>`
        }
      </div>
    `;

    bindQuiz(q);
  }

  function bindQuiz(q) {
    container.querySelector('#btn-quit')?.addEventListener('click', () => {
      phase = 'setup';
      render();
    });

    container.querySelectorAll('[data-place]').forEach((btn) => {
      btn.addEventListener('click', () => {
        session.placed.push(btn.dataset.place);
        render();
      });
    });
    container.querySelectorAll('[data-unplace]').forEach((btn) => {
      btn.addEventListener('click', () => {
        session.placed = session.placed.filter((id) => id !== btn.dataset.unplace);
        render();
      });
    });
    container.querySelector('#btn-clear')?.addEventListener('click', () => {
      session.placed = [];
      render();
    });

    container.querySelector('#btn-check')?.addEventListener('click', () => {
      const tileById = Object.fromEntries(q.tiles.map((t) => [t.id, t]));
      const attempt = session.placed.map((id) => tileById[id].text.toLowerCase());
      const target = q.sentence.words.map((w) => w.toLowerCase());
      session.isCorrect = attempt.join(' ') === target.join(' ');
      session.checked = true;
      if (session.isCorrect) {
        session.correctCount += 1;
        session.streak += 1;
      } else {
        session.streak = 0;
        session.wrong.push(q.sentence);
      }
      recordPractice(session.isCorrect, session.streak);
      onStateChanged();
      speakEnglish(q.sentence.en, 0.9); // 檢查後自動播放正確句子
      render();
    });

    container.querySelector('#btn-next')?.addEventListener('click', () => {
      if (session.index + 1 >= session.questions.length) {
        phase = 'result';
      } else {
        session.index += 1;
        session.placed = [];
        session.checked = false;
        session.isCorrect = false;
      }
      render();
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  }

  /* ---------------- 結果畫面 ---------------- */
  function renderResult() {
    const total = session.questions.length;
    const pct = Math.round((session.correctCount / total) * 100);
    const msg =
      pct === 100 ? '全對！你是句型小達人！' : pct >= 70 ? '很棒，繼續保持！' : '多練習幾次就會更熟喔！';

    container.innerHTML = `
      <div class="hero-banner">
        <h2>練習完成</h2>
        <p>${msg}</p>
      </div>

      <div class="stats-grid">
        <div class="stat-card"><div class="stat-value">${session.correctCount}/${total}</div><div class="stat-label">答對題數</div></div>
        <div class="stat-card"><div class="stat-value">${pct}%</div><div class="stat-label">正確率</div></div>
      </div>

      ${
        session.wrong.length > 0
          ? `<div class="panel-card">
              <h3>需要再複習的句子</h3>
              ${session.wrong
                .map(
                  (s) => `
                <div class="example-item">
                  <div class="example-en">${escapeHtml(s.en)}</div>
                  <div class="example-zh">${escapeHtml(s.zh)}</div>
                  ${ttsOk ? `<div class="audio-controls">${speakBtn(s.en, '聽句子', 0.95)}${speakBtn(s.en, '慢速聽', 0.7)}</div>` : ''}
                </div>`
                )
                .join('')}
            </div>`
          : ''
      }

      <div class="flow-actions">
        <button type="button" class="btn btn-secondary" id="btn-setup">回到設定</button>
        <button type="button" class="btn btn-primary" id="btn-again">再練一次</button>
      </div>
    `;

    container.querySelector('#btn-setup')?.addEventListener('click', () => {
      phase = 'setup';
      render();
    });
    container.querySelector('#btn-again')?.addEventListener('click', startSession);
  }

  function render() {
    if (phase === 'setup') renderSetup();
    else if (phase === 'quiz') renderQuiz();
    else renderResult();

    // 所有帶 data-speak-text 的按鈕統一綁定語音播放
    container.querySelectorAll('[data-speak-text]').forEach((btn) => {
      btn.addEventListener('click', () => {
        speakEnglish(btn.dataset.speakText, Number(btn.dataset.rate) || 0.95);
      });
    });
  }

  render();
}
