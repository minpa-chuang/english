/**
 * 純前端費曼學習法檢核引擎
 * 檢查學生教給「小豆」的白話解釋是否涵蓋核心概念，並檢核自創英文例句格式
 */
export function evaluateFeynmanExplanation(unit, explanationText, exampleText) {
  const cleanExp = (explanationText || '').trim();
  const cleanEx = (exampleText || '').trim();
  const lowerExp = cleanExp.toLowerCase();

  const feedback = [];
  const matchedLabels = [];
  const missingLabels = [];

  // 1. 檢查字數是否足夠
  if (cleanExp.length < 12) {
    feedback.push('解釋有點太短囉！試著多講一兩句，讓小豆聽懂怎麼使用。');
  }

  // 2. 檢查核心概念覆蓋率
  for (const group of unit.conceptGroups) {
    const hit = group.keywords.some((kw) => lowerExp.includes(kw.toLowerCase()));
    if (hit) {
      matchedLabels.push(group.label);
    } else {
      missingLabels.push(group.label);
    }
  }

  const coverageRatio = unit.conceptGroups.length > 0
    ? matchedLabels.length / unit.conceptGroups.length
    : 1;

  if (missingLabels.length > 0) {
    feedback.push(`小豆還有點霧煞煞，你可以補充說明：${missingLabels.join('、')}。`);
  }

  // 3. 檢查自創英文例句
  const hasEnglishLetters = /[a-zA-Z]{2,}/.test(cleanEx);
  const wordCount = cleanEx.split(/\s+/).filter(Boolean).length;
  let exampleValid = true;

  if (!cleanEx) {
    exampleValid = false;
    feedback.push('別忘了造一個自己的英文例句給小豆看喔！');
  } else if (!hasEnglishLetters || wordCount < 3) {
    exampleValid = false;
    feedback.push('例句請輸入完整的英文句子（至少 3 個英文單字）。');
  }

  // 至少命中 2/3 核心概念且字數達標、例句有效即通過
  const passed = cleanExp.length >= 12 && coverageRatio >= 0.66 && exampleValid;

  let summary = '';
  if (passed) {
    summary = missingLabels.length === 0
      ? '太強了小老師！你的解釋白話又完整，小豆完全聽懂了！'
      : '講得很清楚！小豆大概懂了，準備進入下一步幫他找碴改錯吧！';
  } else {
    summary = '小豆舉手發問：老師我還差一點點就懂了，可以再幫我補充一下嗎？';
  }

  return {
    passed,
    summary,
    matchedLabels,
    missingLabels,
    feedback
  };
}
