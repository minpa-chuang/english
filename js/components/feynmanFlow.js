import { evaluateFeynmanExplanation } from '../utils/feynmanEvaluator.js';
import {
  isTTSAvailable,
  speakEnglish,
  isRecognitionAvailable,
  createSpeechRecognizer
} from '../utils/speech.js';
import { getUnitNote, saveUnitNote } from '../utils/storage.js';
import { TILE_SENTENCES } from '../data/sentenceTiles.js';
import { buildScramblePuzzle, isPuzzleCorrect } from '../utils/sentenceScramble.js';

function escapeHtml(str) {
  return String(str || '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

/** 蒐集本單元例句：單元內建例句 + 同單元拼句題庫（去重） */
function collectUnitSentences(unit) {
  const seen = new Set();
  const list = [];

  unit.examples.forEach((ex, idx) => {
    const key = ex.en.trim().toLowerCase();
    if (seen.has(key)) return;
    seen.add(key);
    list.push({ id: `${unit.id}-ex${idx}`, en: ex.en, zh: ex.zh });
  });

  TILE_SENTENCES.filter((s) => s.unitId === unit.id).forEach((s) => {
    const key = s.en.trim().toLowerCase();
    if (seen.has(key)) return;
    seen.add(key);
    list.push({ id: s.id, en: s.en, zh: s.zh });
  });

  return list;
}

/**
 * 渲染並控制單一文法單元的費曼 4 步驟流程
 */
export function mountFeynmanFlow(container, unit, { onExit, onToast, onStateChanged }) {
  const saved = getUnitNote(unit.id);
  const unitSentences = collectUnitSentences(unit);

  const flowState = {
    step: 1,
    explanation: saved?.explanation || '',
    example: saved?.example || '',
    mantra: saved?.mantra || unit.mantra,
    evalResult: null,
    mistakeIndex: 0,
    mistakeAnswered: false,
    mistakeCorrect: false,
    selectedOptionIdx: null,
    isRecording: false,
    recognizer: null,
    // Step 1：例句拼句狀態（預設先顯示前 5 題，可「再出 5 題」）
    puzzles: unitSentences.slice(0, 5).map(buildScramblePuzzle),
    puzzleCursor: 5
  };

  function stopRecordingIfNeeded() {
    if (flowState.recognizer && flowState.isRecording) {
      try {
        flowState.recognizer.stop();
      } catch {
        // 忽略停止錯誤
      }
      flowState.isRecording = false;
    }
  }

  function renderStepper() {
    const steps = ['1. 抓重點', '2. 教小豆', '3. 找碴改錯', '4. 筆記卡'];
    return `
      <div class="stepper" role="tablist" aria-label="費曼學習步驟">
        ${steps
          .map((label, idx) => {
            const num = idx + 1;
            const cls =
              num === flowState.step ? 'active' : num < flowState.step ? 'done' : '';
            return `<div class="step-pill ${cls}">${label}</div>`;
          })
          .join('')}
      </div>
    `;
  }

  function renderOnePuzzle(puzzle, idx) {
    const ttsOk = isTTSAvailable();
    const tileById = Object.fromEntries(puzzle.tiles.map((t) => [t.id, t]));
    const bankTiles = puzzle.tiles.filter((t) => !puzzle.placed.includes(t.id));
    const allPlaced = puzzle.placed.length === puzzle.tiles.length;
    const answerCls = puzzle.checked
      ? puzzle.isCorrect
        ? 'answer-correct'
        : 'answer-wrong'
      : '';

    return `
      <div class="example-item scramble-item" data-puzzle-idx="${idx}">
        <div class="unit-card-top" style="margin-bottom:8px;">
          <span class="grade-tag">例句 ${idx + 1}</span>
          ${
            puzzle.checked && puzzle.isCorrect
              ? '<span class="status-badge status-mastered">拼對了</span>'
              : ''
          }
        </div>
        <p class="tile-zh">${escapeHtml(puzzle.zh)}</p>
        ${
          ttsOk
            ? `<div class="audio-controls" style="margin-bottom:12px;">
                <button type="button" class="btn btn-soft btn-sm" data-speak-puzzle="${idx}" data-rate="0.95">聽句子</button>
                <button type="button" class="btn btn-secondary btn-sm" data-speak-puzzle="${idx}" data-rate="0.7">慢速聽</button>
              </div>`
            : ''
        }

        ${
          puzzle.checked && puzzle.isCorrect
            ? `<div class="example-en" style="margin-bottom:10px;">${escapeHtml(puzzle.en)}</div>`
            : `<p class="scramble-hint">點選下方單字方塊，排出正確英文句子</p>`
        }

        <div class="tile-answer ${answerCls}" aria-label="答案區">
          ${
            puzzle.placed.length === 0
              ? '<span class="tile-placeholder">點單字組成句子</span>'
              : puzzle.placed
                  .map(
                    (id) =>
                      `<button type="button" class="tile tile-placed" data-puzzle-unplace="${idx}" data-tile-id="${id}" ${
                        puzzle.checked && puzzle.isCorrect ? 'disabled' : ''
                      }>${escapeHtml(tileById[id].text)}</button>`
                  )
                  .join('')
          }
          ${puzzle.endMark ? `<span class="tile-endmark">${escapeHtml(puzzle.endMark)}</span>` : ''}
        </div>

        <div class="tile-bank" aria-label="單字磚塊">
          ${bankTiles
            .map(
              (t) =>
                `<button type="button" class="tile" data-puzzle-place="${idx}" data-tile-id="${t.id}" ${
                  puzzle.checked && puzzle.isCorrect ? 'disabled' : ''
                }>${escapeHtml(t.text)}</button>`
            )
            .join('')}
        </div>

        ${
          puzzle.checked
            ? `
          <div class="feedback-box ${puzzle.isCorrect ? 'feedback-pass' : 'feedback-warn'}" style="margin-top:12px;">
            <strong>${puzzle.isCorrect ? '拼對了！' : '再排一次，正確句子是：'}</strong>
            <p style="margin:6px 0 0;font-weight:700;">${escapeHtml(puzzle.en)}</p>
          </div>
          <div class="flow-actions" style="margin-top:10px;">
            ${
              puzzle.isCorrect
                ? ''
                : `<button type="button" class="btn btn-secondary btn-sm" data-puzzle-retry="${idx}">再排一次</button>`
            }
            ${
              ttsOk
                ? `<button type="button" class="btn btn-soft btn-sm" data-speak-puzzle="${idx}" data-rate="0.9">再聽一次</button>`
                : ''
            }
          </div>`
            : `
          <div class="flow-actions" style="margin-top:12px;">
            <button type="button" class="btn btn-secondary btn-sm" data-puzzle-clear="${idx}" ${
              puzzle.placed.length === 0 ? 'disabled' : ''
            }>全部清除</button>
            <button type="button" class="btn btn-secondary btn-sm" data-puzzle-reshuffle="${idx}">再打亂</button>
            <button type="button" class="btn btn-primary btn-sm" data-puzzle-check="${idx}" ${
              allPlaced ? '' : 'disabled'
            }>檢查答案</button>
          </div>`
        }
      </div>
    `;
  }

  function renderStep1() {
    const solved = flowState.puzzles.filter((p) => p.checked && p.isCorrect).length;
    const hasMore = flowState.puzzleCursor < unitSentences.length;

    return `
      <div class="panel-card">
        <h3>核心公式</h3>
        <div class="formula-box">${escapeHtml(unit.formula)}</div>
        <h3>白話重點整理</h3>
        <ul class="key-points-list">
          ${unit.keyPoints.map((pt) => `<li>${escapeHtml(pt)}</li>`).join('')}
        </ul>
      </div>

      <div class="panel-card">
        <div class="unit-card-top" style="margin-bottom:12px;">
          <h3 style="margin:0;">聽例句 + 拼句練習</h3>
          <span class="grade-tag">已拼對 ${solved} / ${flowState.puzzles.length}</span>
        </div>
        <p style="margin:0 0 14px;color:var(--text-muted);font-size:0.92rem;">
          先聽句子抓語感，再把亂數排列的單字方塊點選重組。拼對後才顯示完整英文。
        </p>
        ${flowState.puzzles.map((p, idx) => renderOnePuzzle(p, idx)).join('')}
        ${
          hasMore
            ? `<button type="button" class="btn btn-secondary btn-full" id="btn-more-puzzles" style="margin-top:8px;">
                再出 5 題拼句（本單元共 ${unitSentences.length} 題，還有 ${unitSentences.length - flowState.puzzleCursor} 題）
              </button>`
            : ''
        }
      </div>

      <div class="flow-actions">
        <button type="button" class="btn btn-primary btn-full" id="btn-to-step2">
          我懂了！換我當小老師教小豆
        </button>
      </div>
    `;
  }

  function renderStep2() {
    const recOk = isRecognitionAvailable();
    const res = flowState.evalResult;

    return `
      <div class="xiaodou-box">
        <div class="xiaodou-avatar" aria-hidden="true">豆</div>
        <div class="xiaodou-bubble">
          <strong>小學生「小豆」舉手發問：</strong>
          <p>${escapeHtml(unit.xiaodouQuestion)}</p>
        </div>
      </div>

      <div class="panel-card">
        <label class="input-label" for="feynman-exp">
          用你自己的白話教小豆（越簡單越好懂）：
        </label>
        <div class="hint-chips" aria-label="快速靈感提示">
          ${unit.hintChips
            .map(
              (chip) =>
                `<button type="button" class="hint-chip" data-chip="${escapeHtml(chip)}">+ ${escapeHtml(chip)}</button>`
            )
            .join('')}
        </div>
        <textarea
          id="feynman-exp"
          class="textarea-input"
          placeholder="例如：當主詞是 he/she/it 的時候，動詞要加 s..."
        >${escapeHtml(flowState.explanation)}</textarea>

        ${
          recOk
            ? `
          <div class="voice-row">
            <button type="button" id="btn-voice" class="btn btn-sm ${flowState.isRecording ? 'btn-recording' : 'btn-secondary'}">
              ${flowState.isRecording ? '正在聽你說...（點此停止）' : '用語音口說解釋'}
            </button>
            <span style="font-size:0.82rem;color:var(--text-muted);">平板/手機直接用講的更快！</span>
          </div>
        `
            : ''
        }

        <label class="input-label" for="feynman-ex" style="margin-top:14px;">
          造一個你自己的英文例句給小豆看：
        </label>
        <input
          id="feynman-ex"
          type="text"
          class="text-input"
          placeholder="例如：She plays basketball every day."
          value="${escapeHtml(flowState.example)}"
        />

        ${
          res
            ? `
          <div class="feedback-box ${res.passed ? 'feedback-pass' : 'feedback-warn'}">
            <strong>${escapeHtml(res.summary)}</strong>
            ${
              res.feedback.length > 0
                ? `<ul>${res.feedback.map((f) => `<li>${escapeHtml(f)}</li>`).join('')}</ul>`
                : ''
            }
          </div>
        `
            : ''
        }

        <div class="flow-actions">
          <button type="button" class="btn btn-secondary" id="btn-back-step1">回上一步</button>
          <button type="button" class="btn btn-primary" id="btn-check-teach">講給小豆聽</button>
        </div>

        ${
          res?.passed
            ? `
          <div class="flow-actions" style="margin-top:10px;">
            <button type="button" class="btn btn-success btn-full" id="btn-to-step3">
              進入 Step 3：幫小豆找碴改錯
            </button>
          </div>
        `
            : ''
        }
      </div>
    `;
  }

  function renderStep3() {
    const q = unit.mistakes[flowState.mistakeIndex];
    const total = unit.mistakes.length;
    const isLast = flowState.mistakeIndex === total - 1;

    return `
      <div class="panel-card">
        <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:12px;">
          <h3 style="margin:0;">幫小豆批改作業</h3>
          <span class="grade-tag">第 ${flowState.mistakeIndex + 1} / ${total} 題</span>
        </div>

        <div class="wrong-sentence-box">
          <div class="tag">小豆寫的錯句</div>
          <div class="wrong-sentence-text">${escapeHtml(q.wrongSentence)}</div>
        </div>

        <p style="font-weight:700;margin:0 0 14px;">${escapeHtml(q.prompt)}</p>

        <div class="option-list">
          ${q.options
            .map((opt, idx) => {
              let cls = 'option-btn';
              if (flowState.mistakeAnswered && flowState.selectedOptionIdx === idx) {
                cls += opt.correct ? ' correct' : ' wrong';
              } else if (flowState.mistakeAnswered && opt.correct) {
                cls += ' correct';
              }
              return `
                <button
                  type="button"
                  class="${cls}"
                  data-opt="${idx}"
                  ${flowState.mistakeAnswered ? 'disabled' : ''}
                >
                  ${escapeHtml(opt.text)}
                </button>
              `;
            })
            .join('')}
        </div>

        ${
          flowState.mistakeAnswered
            ? `
          <div class="feedback-box ${flowState.mistakeCorrect ? 'feedback-pass' : 'feedback-warn'}">
            <strong>${flowState.mistakeCorrect ? '批改正確！' : '差一點點，看詳解：'}</strong>
            <p style="margin:6px 0 0;">${escapeHtml(q.options[flowState.selectedOptionIdx].explain)}</p>
            ${
              isTTSAvailable()
                ? `<div class="audio-controls" style="margin-top:10px;">
                    <button type="button" class="btn btn-soft btn-sm" data-speak-correct>聽正確句子</button>
                  </div>`
                : ''
            }
          </div>
          <div class="flow-actions">
            ${
              !flowState.mistakeCorrect
                ? `<button type="button" class="btn btn-secondary" id="btn-retry-q">再選一次</button>`
                : isLast
                ? `<button type="button" class="btn btn-success btn-full" id="btn-to-step4">全部改完！產生我的費曼筆記卡</button>`
                : `<button type="button" class="btn btn-primary btn-full" id="btn-next-q">下一題</button>`
            }
          </div>
        `
            : `
          <div class="flow-actions">
            <button type="button" class="btn btn-secondary" id="btn-back-step2">回上一步</button>
          </div>
        `
        }
      </div>
    `;
  }

  function renderStep4() {
    const ttsOk = isTTSAvailable();
    return `
      <div class="feynman-card">
        <h3 style="margin:0 0 12px;">你的專屬費曼筆記卡</h3>
        <div class="mantra-banner">${escapeHtml(flowState.mantra)}</div>

        <div class="note-section">
          <div class="note-section-label">一句話口訣（可自訂改成更好記的版本）</div>
          <input id="feynman-mantra" type="text" class="text-input" value="${escapeHtml(flowState.mantra)}" />
        </div>

        <div class="note-section">
          <div class="note-section-label">我教小豆的白話解釋</div>
          <div class="note-section-body">${escapeHtml(flowState.explanation)}</div>
        </div>

        <div class="note-section">
          <div class="note-section-label">我的自創英文例句</div>
          <div class="note-section-body" style="display:flex;justify-content:space-between;align-items:center;gap:10px;flex-wrap:wrap;">
            <strong>${escapeHtml(flowState.example)}</strong>
            ${
              ttsOk
                ? `<button type="button" class="btn btn-soft btn-sm" id="btn-speak-own">朗讀我的例句</button>`
                : ''
            }
          </div>
        </div>
      </div>

      <div class="flow-actions">
        <button type="button" class="btn btn-secondary" id="btn-back-step3">回上一步</button>
        <button type="button" class="btn btn-success" id="btn-finish-save">儲存筆記並成為小老師達人</button>
      </div>
    `;
  }

  function render() {
    let bodyHtml = '';
    if (flowState.step === 1) bodyHtml = renderStep1();
    else if (flowState.step === 2) bodyHtml = renderStep2();
    else if (flowState.step === 3) bodyHtml = renderStep3();
    else bodyHtml = renderStep4();

    container.innerHTML = `
      <div class="flow-header">
        <button type="button" class="btn btn-secondary btn-sm" id="btn-exit-flow">返回列表</button>
        <div class="flow-title-group">
          <span>${escapeHtml(unit.gradeLabel)}${unit.grade === 0 ? '入門文法' : '核心文法'}</span>
          <h2>${escapeHtml(unit.title)}</h2>
        </div>
      </div>
      ${renderStepper()}
      ${bodyHtml}
    `;

    bindEvents();
  }

  function bindEvents() {
    container.querySelector('#btn-exit-flow')?.addEventListener('click', () => {
      stopRecordingIfNeeded();
      onExit();
    });

    if (flowState.step === 1) {
      container.querySelectorAll('[data-speak-puzzle]').forEach((btn) => {
        btn.addEventListener('click', () => {
          const idx = Number(btn.dataset.speakPuzzle);
          const rate = Number(btn.dataset.rate) || 0.95;
          const puzzle = flowState.puzzles[idx];
          if (puzzle) speakEnglish(puzzle.en, rate);
        });
      });

      container.querySelectorAll('[data-puzzle-place]').forEach((btn) => {
        btn.addEventListener('click', () => {
          const idx = Number(btn.dataset.puzzlePlace);
          const puzzle = flowState.puzzles[idx];
          if (!puzzle || (puzzle.checked && puzzle.isCorrect)) return;
          puzzle.placed.push(btn.dataset.tileId);
          puzzle.checked = false;
          puzzle.isCorrect = false;
          render();
        });
      });

      container.querySelectorAll('[data-puzzle-unplace]').forEach((btn) => {
        btn.addEventListener('click', () => {
          const idx = Number(btn.dataset.puzzleUnplace);
          const puzzle = flowState.puzzles[idx];
          if (!puzzle || (puzzle.checked && puzzle.isCorrect)) return;
          puzzle.placed = puzzle.placed.filter((id) => id !== btn.dataset.tileId);
          puzzle.checked = false;
          puzzle.isCorrect = false;
          render();
        });
      });

      container.querySelectorAll('[data-puzzle-clear]').forEach((btn) => {
        btn.addEventListener('click', () => {
          const puzzle = flowState.puzzles[Number(btn.dataset.puzzleClear)];
          if (!puzzle) return;
          puzzle.placed = [];
          puzzle.checked = false;
          puzzle.isCorrect = false;
          render();
        });
      });

      container.querySelectorAll('[data-puzzle-reshuffle]').forEach((btn) => {
        btn.addEventListener('click', () => {
          const idx = Number(btn.dataset.puzzleReshuffle);
          const old = flowState.puzzles[idx];
          if (!old) return;
          flowState.puzzles[idx] = buildScramblePuzzle({
            id: old.id,
            en: old.en,
            zh: old.zh
          });
          render();
        });
      });

      container.querySelectorAll('[data-puzzle-check]').forEach((btn) => {
        btn.addEventListener('click', () => {
          const puzzle = flowState.puzzles[Number(btn.dataset.puzzleCheck)];
          if (!puzzle) return;
          puzzle.checked = true;
          puzzle.isCorrect = isPuzzleCorrect(puzzle);
          if (puzzle.isCorrect) speakEnglish(puzzle.en, 0.9);
          render();
        });
      });

      container.querySelectorAll('[data-puzzle-retry]').forEach((btn) => {
        btn.addEventListener('click', () => {
          const idx = Number(btn.dataset.puzzleRetry);
          const old = flowState.puzzles[idx];
          if (!old) return;
          flowState.puzzles[idx] = buildScramblePuzzle({
            id: old.id,
            en: old.en,
            zh: old.zh
          });
          render();
        });
      });

      container.querySelector('#btn-more-puzzles')?.addEventListener('click', () => {
        const next = unitSentences.slice(flowState.puzzleCursor, flowState.puzzleCursor + 5);
        next.forEach((s) => flowState.puzzles.push(buildScramblePuzzle(s)));
        flowState.puzzleCursor += next.length;
        render();
        onToast(`已再出 ${next.length} 題拼句`);
      });

      container.querySelector('#btn-to-step2')?.addEventListener('click', () => {
        saveUnitNote(unit.id, { status: saved?.status === 'mastered' ? 'mastered' : 'learning' });
        onStateChanged();
        flowState.step = 2;
        render();
      });
    } else if (flowState.step === 2) {
      const expEl = container.querySelector('#feynman-exp');
      const exEl = container.querySelector('#feynman-ex');

      expEl?.addEventListener('input', (e) => {
        flowState.explanation = e.target.value;
      });
      exEl?.addEventListener('input', (e) => {
        flowState.example = e.target.value;
      });

      container.querySelectorAll('[data-chip]').forEach((chipBtn) => {
        chipBtn.addEventListener('click', () => {
          const text = chipBtn.dataset.chip;
          flowState.explanation = flowState.explanation
            ? `${flowState.explanation} ${text}`
            : text;
          if (expEl) {
            expEl.value = flowState.explanation;
            expEl.focus();
          }
        });
      });

      container.querySelector('#btn-voice')?.addEventListener('click', () => {
        if (flowState.isRecording) {
          stopRecordingIfNeeded();
          render();
          return;
        }
        const rec = createSpeechRecognizer({
          lang: 'zh-TW',
          onResult: (transcript) => {
            flowState.explanation = flowState.explanation
              ? `${flowState.explanation} ${transcript}`
              : transcript;
          },
          onError: () => {
            onToast('無法啟用語音辨識，請改用打字輸入');
          },
          onEnd: () => {
            flowState.isRecording = false;
            render();
          }
        });
        if (rec) {
          flowState.recognizer = rec;
          flowState.isRecording = true;
          render();
          try {
            rec.start();
          } catch {
            flowState.isRecording = false;
            render();
          }
        }
      });

      container.querySelector('#btn-back-step1')?.addEventListener('click', () => {
        stopRecordingIfNeeded();
        flowState.step = 1;
        render();
      });

      container.querySelector('#btn-check-teach')?.addEventListener('click', () => {
        stopRecordingIfNeeded();
        flowState.evalResult = evaluateFeynmanExplanation(
          unit,
          flowState.explanation,
          flowState.example
        );
        saveUnitNote(unit.id, {
          explanation: flowState.explanation,
          example: flowState.example,
          status: saved?.status === 'mastered' ? 'mastered' : 'learning'
        });
        onStateChanged();
        render();
      });

      container.querySelector('#btn-to-step3')?.addEventListener('click', () => {
        flowState.step = 3;
        flowState.mistakeIndex = 0;
        flowState.mistakeAnswered = false;
        flowState.selectedOptionIdx = null;
        render();
      });
    } else if (flowState.step === 3) {
      container.querySelectorAll('[data-opt]').forEach((btn) => {
        btn.addEventListener('click', () => {
          const idx = Number(btn.dataset.opt);
          const q = unit.mistakes[flowState.mistakeIndex];
          flowState.mistakeAnswered = true;
          flowState.selectedOptionIdx = idx;
          flowState.mistakeCorrect = Boolean(q.options[idx].correct);
          render();
        });
      });

      container.querySelector('#btn-back-step2')?.addEventListener('click', () => {
        flowState.step = 2;
        render();
      });

      // 朗讀正確句子：取正確選項中「（」之前的英文部分
      container.querySelector('[data-speak-correct]')?.addEventListener('click', () => {
        const q = unit.mistakes[flowState.mistakeIndex];
        const correctOpt = q.options.find((o) => o.correct);
        if (correctOpt) speakEnglish(correctOpt.text.split('（')[0].trim(), 0.9);
      });

      container.querySelector('#btn-retry-q')?.addEventListener('click', () => {
        flowState.mistakeAnswered = false;
        flowState.selectedOptionIdx = null;
        render();
      });

      container.querySelector('#btn-next-q')?.addEventListener('click', () => {
        flowState.mistakeIndex += 1;
        flowState.mistakeAnswered = false;
        flowState.selectedOptionIdx = null;
        render();
      });

      container.querySelector('#btn-to-step4')?.addEventListener('click', () => {
        flowState.step = 4;
        render();
      });
    } else if (flowState.step === 4) {
      const mantraInput = container.querySelector('#feynman-mantra');
      mantraInput?.addEventListener('input', (e) => {
        flowState.mantra = e.target.value;
      });

      container.querySelector('#btn-speak-own')?.addEventListener('click', () => {
        speakEnglish(flowState.example, 0.9);
      });

      container.querySelector('#btn-back-step3')?.addEventListener('click', () => {
        flowState.step = 3;
        render();
      });

      container.querySelector('#btn-finish-save')?.addEventListener('click', () => {
        saveUnitNote(unit.id, {
          explanation: flowState.explanation,
          example: flowState.example,
          mantra: flowState.mantra.trim() || unit.mantra,
          status: 'mastered'
        });
        onStateChanged();
        onToast('恭喜！已儲存費曼筆記並獲得「小老師達人」徽章！');
        onExit();
      });
    }
  }

  render();
}
