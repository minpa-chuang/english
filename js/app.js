import { GRAMMAR_UNITS } from './data/grammarData.js';
import { VOCAB_TOPICS } from './data/vocabData.js';
import { DIALOG_TOPICS } from './data/dialogData.js';
import {
  loadState,
  clearAllData,
  getVocabTopicStats,
  getDialogStats
} from './utils/storage.js';
import { isTTSAvailable, speakEnglish } from './utils/speech.js';
import { mountFeynmanFlow } from './components/feynmanFlow.js';
import { mountTilePractice } from './components/tilePractice.js';
import { mountVocabFlow } from './components/vocabFlow.js';
import { mountDialogFlow } from './components/dialogFlow.js';

const appMain = document.getElementById('app-main');
const streakCountEl = document.getElementById('streak-count');
const toastContainer = document.getElementById('toast-container');

let currentView = 'learn'; // learn | vocab | dialog | practice | notes | stats
let selectedGrade = 'all'; // 'all' | 1 | 2 | 3
let activeUnitId = null;

function escapeHtml(str) {
  return String(str || '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function showToast(message) {
  const el = document.createElement('div');
  el.className = 'toast';
  el.textContent = message;
  toastContainer.appendChild(el);
  setTimeout(() => el.remove(), 3200);
}

function updateHeaderStats() {
  const state = loadState();
  if (streakCountEl) {
    streakCountEl.textContent = String(state.streakDays || 0);
  }
}

function updateNavActive() {
  document.querySelectorAll('[data-view]').forEach((btn) => {
    btn.classList.toggle('active', btn.dataset.view === currentView);
  });
}

function getStatusInfo(note) {
  if (!note || !note.status) {
    return { label: '未開始', cls: 'status-none' };
  }
  if (note.status === 'mastered') {
    return { label: '小老師達人', cls: 'status-mastered' };
  }
  return { label: '學習中', cls: 'status-learning' };
}

function renderLearnView() {
  const state = loadState();
  const filtered =
    selectedGrade === 'all'
      ? GRAMMAR_UNITS
      : GRAMMAR_UNITS.filter((u) => u.grade === selectedGrade);

  const grades = [
    { id: 'all', label: '全部年級' },
    { id: 0, label: '基礎入門' },
    { id: 1, label: '國一必考' },
    { id: 2, label: '國二必考' },
    { id: 3, label: '國三會考' }
  ];

  appMain.innerHTML = `
    <section class="hero-banner">
      <h2>用費曼學習法，把國中英文教到懂！</h2>
      <p>選一個文法單元，用白話教會虛擬小學生「小豆」，就能真正記在腦袋裡。</p>
    </section>

    <div class="filter-bar" role="tablist" aria-label="年級篩選">
      ${grades
        .map(
          (g) => `
        <button
          type="button"
          class="filter-chip ${selectedGrade === g.id ? 'active' : ''}"
          data-grade="${g.id}"
        >
          ${g.label}
        </button>
      `
        )
        .join('')}
    </div>

    <div class="unit-grid">
      ${filtered
        .map((unit) => {
          const status = getStatusInfo(state.notes[unit.id]);
          return `
          <button type="button" class="unit-card" data-unit-id="${unit.id}">
            <div class="unit-card-top">
              <span class="grade-tag">${escapeHtml(unit.gradeLabel)}</span>
              <span class="status-badge ${status.cls}">${status.label}</span>
            </div>
            <h3>${escapeHtml(unit.title)}</h3>
            <p>${escapeHtml(unit.summary)}</p>
          </button>
        `;
        })
        .join('')}
    </div>
  `;

  appMain.querySelectorAll('[data-grade]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const val = btn.dataset.grade;
      selectedGrade = val === 'all' ? 'all' : Number(val);
      renderLearnView();
    });
  });

  appMain.querySelectorAll('[data-unit-id]').forEach((card) => {
    card.addEventListener('click', () => {
      openUnit(card.dataset.unitId);
    });
  });
}

function openUnit(unitId) {
  const unit = GRAMMAR_UNITS.find((u) => u.id === unitId);
  if (!unit) return;
  activeUnitId = unitId;
  mountFeynmanFlow(appMain, unit, {
    onExit: () => {
      activeUnitId = null;
      renderCurrentView();
    },
    onToast: showToast,
    onStateChanged: updateHeaderStats
  });
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

function renderNotesView() {
  const state = loadState();
  const ttsOk = isTTSAvailable();
  const notedUnits = GRAMMAR_UNITS.filter(
    (u) => state.notes[u.id] && (state.notes[u.id].explanation || state.notes[u.id].mantra)
  );

  if (notedUnits.length === 0) {
    appMain.innerHTML = `
      <div class="empty-state">
        <h3>還沒有費曼筆記卡喔！</h3>
        <p>快去「文法單元」挑一個主題，教會小豆並存下你的第一張筆記卡吧。</p>
        <button type="button" class="btn btn-primary" id="btn-go-learn" style="margin-top:12px;">
          前往文法單元
        </button>
      </div>
    `;
    appMain.querySelector('#btn-go-learn')?.addEventListener('click', () => {
      switchView('learn');
    });
    return;
  }

  appMain.innerHTML = `
    <h2 style="margin:0 0 16px;">我的費曼筆記庫（${notedUnits.length} 張）</h2>
    ${notedUnits
      .map((unit) => {
        const note = state.notes[unit.id];
        const status = getStatusInfo(note);
        return `
        <article class="feynman-card">
          <div class="unit-card-top" style="margin-bottom:10px;">
            <span class="grade-tag">${escapeHtml(unit.gradeLabel)}｜${escapeHtml(unit.title)}</span>
            <span class="status-badge ${status.cls}">${status.label}</span>
          </div>
          <div class="mantra-banner">${escapeHtml(note.mantra || unit.mantra)}</div>
          <div class="note-section">
            <div class="note-section-label">我的白話解釋</div>
            <div class="note-section-body">${escapeHtml(note.explanation || '尚未填寫')}</div>
          </div>
          ${
            note.example
              ? `
            <div class="note-section">
              <div class="note-section-label">我的英文例句</div>
              <div class="note-section-body" style="display:flex;justify-content:space-between;align-items:center;gap:8px;flex-wrap:wrap;">
                <strong>${escapeHtml(note.example)}</strong>
                ${
                  ttsOk
                    ? `<button type="button" class="btn btn-soft btn-sm" data-speak-note="${escapeHtml(note.example)}">朗讀</button>`
                    : ''
                }
              </div>
            </div>
          `
              : ''
          }
          <button type="button" class="btn btn-secondary btn-sm" data-reopen="${unit.id}">
            重新練習 / 修改筆記
          </button>
        </article>
      `;
      })
      .join('')}
  `;

  appMain.querySelectorAll('[data-speak-note]').forEach((btn) => {
    btn.addEventListener('click', () => {
      speakEnglish(btn.dataset.speakNote, 0.9);
    });
  });

  appMain.querySelectorAll('[data-reopen]').forEach((btn) => {
    btn.addEventListener('click', () => {
      currentView = 'learn';
      updateNavActive();
      openUnit(btn.dataset.reopen);
    });
  });
}

function renderStatsView() {
  const state = loadState();
  const totalUnits = GRAMMAR_UNITS.length;
  const masteredCount = GRAMMAR_UNITS.filter(
    (u) => state.notes[u.id]?.status === 'mastered'
  ).length;
  const learningCount = GRAMMAR_UNITS.filter(
    (u) => state.notes[u.id]?.status === 'learning'
  ).length;
  const percent = Math.round((masteredCount / totalUnits) * 100);

  const gradeSummary = [0, 1, 2, 3].map((g) => {
    const units = GRAMMAR_UNITS.filter((u) => u.grade === g);
    const done = units.filter((u) => state.notes[u.id]?.status === 'mastered').length;
    return { label: g === 0 ? '基礎入門' : `國${['一', '二', '三'][g - 1]}`, done, total: units.length };
  });

  appMain.innerHTML = `
    <h2 style="margin:0 0 16px;">我的學習統計</h2>
    <div class="stats-grid">
      <div class="stat-card">
        <div class="stat-value">${masteredCount}/${totalUnits}</div>
        <div class="stat-label">小老師達人單元</div>
      </div>
      <div class="stat-card">
        <div class="stat-value">${percent}%</div>
        <div class="stat-label">總掌握度</div>
      </div>
      <div class="stat-card">
        <div class="stat-value">${learningCount}</div>
        <div class="stat-label">進行中單元</div>
      </div>
      <div class="stat-card">
        <div class="stat-value">${state.streakDays || 0}</div>
        <div class="stat-label">連續學習天數</div>
      </div>
    </div>

    <div class="panel-card">
      <h3>句型拼貼練習紀錄</h3>
      <p style="margin:0;font-size:0.95rem;">
        累計作答 <strong>${state.practice.answered}</strong> 題，答對
        <strong>${state.practice.correct}</strong> 題（正確率
        <strong>${state.practice.answered ? Math.round((state.practice.correct / state.practice.answered) * 100) : 0}%</strong>），
        最高連續答對 <strong>${state.practice.bestStreak}</strong> 題。
      </p>
    </div>

    <div class="panel-card">
      <h3>主題單字進度</h3>
      ${VOCAB_TOPICS.map((t) => {
        const st = getVocabTopicStats(t.id, t.words.length);
        const pct = Math.round((st.known / st.total) * 100);
        return `
          <div style="margin-bottom:12px;">
            <div style="display:flex;justify-content:space-between;font-weight:700;font-size:0.9rem;margin-bottom:4px;">
              <span>${escapeHtml(t.title)}</span>
              <span>認識 ${st.known}/${st.total}｜會用 ${st.mastered}</span>
            </div>
            <div style="height:10px;background:var(--surface-soft);border-radius:999px;overflow:hidden;">
              <div style="width:${pct}%;height:100%;background:var(--primary);border-radius:999px;"></div>
            </div>
          </div>`;
      }).join('')}
    </div>

    <div class="panel-card">
      <h3>情境對話進度</h3>
      ${DIALOG_TOPICS.map((t) => {
        const st = getDialogStats(t.id);
        return `
          <div style="display:flex;justify-content:space-between;padding:8px 0;border-bottom:1px solid var(--border);font-size:0.92rem;">
            <span>${escapeHtml(t.title)}</span>
            <strong>${st.completed ? `完成 ${st.completed} 次` : '尚未練習'}</strong>
          </div>`;
      }).join('')}
    </div>

    <div class="panel-card">
      <h3>快捷入口</h3>
      <div class="flow-actions">
        <button type="button" class="btn btn-secondary" id="btn-go-notes">我的費曼筆記</button>
        <button type="button" class="btn btn-soft" id="btn-go-vocab">主題單字</button>
        <button type="button" class="btn btn-soft" id="btn-go-dialog">情境對話</button>
      </div>
    </div>

    <div class="panel-card">
      <h3>各年級完成進度</h3>
      ${gradeSummary
        .map((gs) => {
          const pct = Math.round((gs.done / gs.total) * 100);
          return `
          <div style="margin-bottom:14px;">
            <div style="display:flex;justify-content:space-between;font-weight:700;font-size:0.92rem;margin-bottom:6px;">
              <span>${gs.label}${gs.label === '基礎入門' ? '' : '核心文法'}</span>
              <span>${gs.done} / ${gs.total}（${pct}%）</span>
            </div>
            <div style="height:12px;background:var(--surface-soft);border-radius:999px;overflow:hidden;">
              <div style="width:${pct}%;height:100%;background:var(--primary);border-radius:999px;transition:width 0.3s;"></div>
            </div>
          </div>
        `;
        })
        .join('')}
    </div>

    <div class="panel-card">
      <h3>資料管理</h3>
      <p style="margin:0 0 12px;color:var(--text-muted);font-size:0.9rem;">
        所有筆記與進度皆安全儲存在你的手機或平板瀏覽器中，免註冊、離線也能複習。
      </p>
      <button type="button" class="btn btn-secondary btn-sm" id="btn-reset-all">
        清除所有學習紀錄
      </button>
    </div>
  `;

  appMain.querySelector('#btn-go-notes')?.addEventListener('click', () => switchView('notes'));
  appMain.querySelector('#btn-go-vocab')?.addEventListener('click', () => switchView('vocab'));
  appMain.querySelector('#btn-go-dialog')?.addEventListener('click', () => switchView('dialog'));

  appMain.querySelector('#btn-reset-all')?.addEventListener('click', () => {
    if (window.confirm('確定要清除所有費曼筆記與學習進度嗎？此動作無法復原。')) {
      clearAllData();
      updateHeaderStats();
      showToast('已清除所有學習紀錄');
      renderStatsView();
    }
  });
}

function renderCurrentView() {
  updateNavActive();
  updateHeaderStats();
  if (activeUnitId) {
    openUnit(activeUnitId);
    return;
  }
  if (currentView === 'learn') renderLearnView();
  else if (currentView === 'vocab') {
    mountVocabFlow(appMain, { onToast: showToast, onStateChanged: updateHeaderStats });
  } else if (currentView === 'dialog') {
    mountDialogFlow(appMain, { onToast: showToast, onStateChanged: updateHeaderStats });
  } else if (currentView === 'practice') {
    mountTilePractice(appMain, { onToast: showToast, onStateChanged: updateHeaderStats });
  } else if (currentView === 'notes') renderNotesView();
  else renderStatsView();
}

function switchView(view) {
  currentView = view;
  activeUnitId = null;
  renderCurrentView();
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

document.querySelectorAll('[data-view]').forEach((btn) => {
  btn.addEventListener('click', () => switchView(btn.dataset.view));
});

// 註冊 PWA Service Worker
if ('serviceWorker' in navigator) {
  window.addEventListener('load', () => {
    navigator.serviceWorker.register('./sw.js').catch(() => {
      // 本地非 HTTPS 或檔案協定下略過
    });
  });
}

renderCurrentView();
