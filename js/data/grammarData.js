/**
 * 國中核心英語文法題庫（國一至國三共 9 大必考主題）
 * 每個單元對應費曼學習法 4 步驟所需內容
 */
export const GRAMMAR_UNITS = [
  {
    id: 'be-vs-verb',
    grade: 1,
    gradeLabel: '國一',
    title: 'be 動詞 vs. 一般動詞',
    summary: '分清楚「是/在/狀態」與「動作」，不再把兩個動詞擠在同一句！',
    formula: '主詞 + am / is / are + 名詞或形容詞  ｜  主詞 + 一般動詞（動作）',
    keyPoints: [
      'be 動詞（am / is / are）用來表示「是、在、狀態」，後面通常接名詞、形容詞或地點。',
      '一般動詞（eat, play, go, like...）用來表示具體的「動作」。',
      '一個簡單句裡只能有一個主角動詞，be 動詞和一般動詞原形「不能」直接黏在一起。'
    ],
    examples: [
      { en: 'She is happy today.', zh: '她今天很開心。（狀態 -> 用 is）' },
      { en: 'I play basketball after school.', zh: '我放學後打籃球。（動作 -> 用 play）' }
    ],
    xiaodouQuestion: '小老師！為什麼我不能寫 "I am like apples"？be 動詞跟一般動詞到底差在哪裡呀？',
    hintChips: ['be動詞表狀態', '一般動詞表動作', '一句只能有一個主要動詞'],
    conceptGroups: [
      {
        label: 'be 動詞的用途（狀態/是/在）',
        keywords: ['狀態', '形容詞', '名詞', '是', '在', 'am', 'is', 'are', 'be']
      },
      {
        label: '一般動詞的用途（動作）',
        keywords: ['動作', '做', '行為', '一般動詞', 'play', 'like', 'go', 'eat']
      },
      {
        label: '兩者不能直接同時當主要動詞',
        keywords: ['不能', '不可以', '只能', '分開', '擇一', '一起', '同時', '不要']
      }
    ],
    mistakes: [
      {
        wrongSentence: 'I am go to school by bus.',
        prompt: '小豆想說「我搭公車上學」，但寫錯了！哪一個改法最正確？',
        options: [
          { text: 'I go to school by bus.（把 am 刪掉，go 已經是動作了）', correct: true, explain: '答對了！go 是表示動作的一般動詞，不需要再加 am。' },
          { text: 'I is go to school by bus.（把 am 改成 is）', correct: false, explain: 'I 要配 am，而且重點是 am 和 go 不能直接黏在一起喔。' },
          { text: 'I am to school by bus.（把 go 刪掉）', correct: false, explain: '少了 go 就沒有「去」的動作了。' }
        ]
      },
      {
        wrongSentence: 'He happy very much.',
        prompt: '小豆想說「他非常開心」，這句漏掉了什麼？',
        options: [
          { text: 'He does happy very much.', correct: false, explain: 'happy 是形容詞不是動作，不能用助動詞 does。' },
          { text: 'He is very happy.（happy 是形容詞，需要 be 動詞 is）', correct: true, explain: '太棒了！形容詞前面要有 be 動詞撐場，而且 very 要放在形容詞前面。' },
          { text: 'He are happy very much.', correct: false, explain: '主詞是 He，be 動詞要配 is 不是 are 喔。' }
        ]
      }
    ],
    mantra: '狀態用 be，動作找一般，一山不容二虎別黏在一起！'
  },
  {
    id: 'present-simple',
    grade: 1,
    gradeLabel: '國一',
    title: '現在簡單式（第三人稱單數）',
    summary: '習慣與事實都用它，遇到「他/她/它」記得幫動詞加 s/es！',
    formula: 'He / She / It + V-s/es  ｜  否定/疑問用 does + 原形動詞',
    keyPoints: [
      '用來表達「每天的習慣」、「規律的事」或「不變的事實」。',
      '主詞是第三人稱單數（He, She, It 或單一個人名/物品）時，現在式一般動詞字尾要加 s 或 es。',
      '一旦出現助動詞 does / doesn\'t，後面的動詞就像被吸走能量一樣，要變回「原形」。'
    ],
    examples: [
      { en: 'My brother watches TV every night.', zh: '我哥哥每天晚上都看電視。' },
      { en: 'Does she like cats?', zh: '她喜歡貓嗎？（有 does，like 用原形）' }
    ],
    xiaodouQuestion: '小老師，什麼是「第三人稱單數」？為什麼有時候動詞要加 s，有時候又不用加？',
    hintChips: ['he/she/it', '動詞加s或es', '有does要變原形'],
    conceptGroups: [
      {
        label: '誰是第三人稱單數（he/she/it 或單數人/物）',
        keywords: ['he', 'she', 'it', '他', '她', '它', '單數', '一個人', '第三人稱']
      },
      {
        label: '動詞要加 s 或 es',
        keywords: ['加s', '加 s', 'es', '字尾', 's']
      },
      {
        label: '助動詞 does 後面動詞要還原原形',
        keywords: ['does', 'doesn', '原形', '還原', '不用加', '習慣', '事實']
      }
    ],
    mistakes: [
      {
        wrongSentence: 'She play piano every day.',
        prompt: '小豆想說「她每天彈鋼琴」，幫他找出錯在哪裡！',
        options: [
          { text: 'She plays the piano every day.（She 是三單，play 要加 s）', correct: true, explain: '正確！主詞是 She，現在簡單式動詞要加 s，樂器前也習慣加 the。' },
          { text: 'She playing piano every day.', correct: false, explain: 'every day 是習慣，要用現在簡單式，不是 playing。' },
          { text: 'She does play piano every day.', correct: false, explain: '平常敘述習慣直接用 plays 即可，不需要加 does。' }
        ]
      },
      {
        wrongSentence: 'Does Tom likes pizza?',
        prompt: '小豆問「Tom 喜歡披薩嗎？」，這句犯了什麼經典錯誤？',
        options: [
          { text: 'Do Tom likes pizza?', correct: false, explain: 'Tom 是三單，助動詞要用 Does 才對。' },
          { text: 'Does Tom like pizza?（已經有 Does 了，like 要變回原形）', correct: true, explain: '抓到了！助動詞 Does 是「照妖鏡」，後面的動詞要打回原形。' },
          { text: 'Is Tom likes pizza?', correct: false, explain: 'like 是一般動詞，不能跟 Is 混用。' }
        ]
      }
    ],
    mantra: '三單動詞加 s，遇見 does 打回原形！'
  },
  {
    id: 'present-continuous',
    grade: 1,
    gradeLabel: '國一',
    title: '現在進行式',
    summary: '正在發生的動作！記得「be 動詞 + V-ing」兩個缺一不可。',
    formula: '主詞 + am / is / are + V-ing（正在……）',
    keyPoints: [
      '表示「此時此刻正在進行」的動作，常搭配 now, right now, Look!, Listen!。',
      '結構一定是「be 動詞（am/is/are）+ 動詞 ing」，少掉 be 動詞就不成立。',
      '動詞變化注意：字尾有不發音 e 要去 e 加 ing（make -> making）；短母音+單子音重複字尾（run -> running）。'
    ],
    examples: [
      { en: 'Look! The dog is running fast.', zh: '看！那隻狗正在跑得很快。' },
      { en: 'They are studying English now.', zh: '他們現在正在讀英文。' }
    ],
    xiaodouQuestion: '小老師！如果我要說「我正在吃午餐」，直接寫 "I eating lunch" 為什麼不行？',
    hintChips: ['正在發生', 'be動詞+V-ing', '不能漏掉be動詞'],
    conceptGroups: [
      {
        label: '表示正在進行的動作',
        keywords: ['正在', '現在', 'now', 'look', '進行']
      },
      {
        label: '一定要有 be 動詞（am/is/are）',
        keywords: ['be', 'am', 'is', 'are', '不能少', '缺一不可']
      },
      {
        label: '動詞要加 ing',
        keywords: ['ing', 'v-ing', 'ving']
      }
    ],
    mistakes: [
      {
        wrongSentence: 'We watching a movie now.',
        prompt: '小豆想說「我們現在正在看電影」，少了什麼關鍵零件？',
        options: [
          { text: 'We are watching a movie now.（補上 be 動詞 are）', correct: true, explain: '完全正確！be + V-ing 是最佳拍檔，少了 are 就不對。' },
          { text: 'We is watching a movie now.', correct: false, explain: '主詞是複數 We，be 動詞要配 are 不是 is。' },
          { text: 'We watch a movie now.', correct: false, explain: '有 now 表示正在進行，要用進行式 are watching。' }
        ]
      },
      {
        wrongSentence: 'She is swiming in the pool.',
        prompt: '小豆把「游泳」拼錯了！swim 加 ing 要注意什麼？',
        options: [
          { text: 'She is swimming in the pool.（重複字尾 m 再加 ing）', correct: true, explain: '好眼力！swim 是短母音 + 單子音結尾，要重複字尾 m 變成 swimming。' },
          { text: 'She is swim in the pool.', correct: false, explain: 'be 動詞後面不能直接接原形動詞 swim。' },
          { text: 'She swimming in the pool.', correct: false, explain: '這樣漏掉了 be 動詞 is 喔！' }
        ]
      }
    ],
    mantra: '正在進行雙人組：be 動詞牽手 V-ing，少了誰都不行！'
  },
  {
    id: 'past-simple',
    grade: 2,
    gradeLabel: '國二',
    title: '過去簡單式',
    summary: '聊昨天、上週發生的事！規則加 ed，不規則背起來，遇到 did 變原形。',
    formula: '主詞 + V-ed / 不規則過去式  ｜  否定/疑問用 did + 原形動詞',
    keyPoints: [
      '用來描述「過去某個時間點」已經發生的事，常見時間詞：yesterday, last night, two days ago。',
      '規則動詞字尾加 ed（play -> played）；不規則動詞要特別記（go -> went, eat -> ate）。',
      '否定句用 didn\'t + 原形動詞，疑問句用 Did + 主詞 + 原形動詞（did 已經代表過去了，後面動詞不用再變過去式）。'
    ],
    examples: [
      { en: 'I visited my grandma last Sunday.', zh: '我上週日去拜訪了奶奶。' },
      { en: 'Did you eat breakfast this morning?', zh: '你今天早上吃早餐了嗎？' }
    ],
    xiaodouQuestion: '小老師！既然是過去發生的事，為什麼 "Did you went there?" 是錯的？went 不是過去式嗎？',
    hintChips: ['過去時間', '加ed或不規則', '有did後面用原形'],
    conceptGroups: [
      {
        label: '表示過去發生的事',
        keywords: ['過去', '昨天', '以前', 'yesterday', 'last', 'ago']
      },
      {
        label: '動詞變過去式（ed 或不規則）',
        keywords: ['ed', '過去式', '不規則', 'went', 'ate']
      },
      {
        label: '出現 did / didn\'t 後面要用原形動詞',
        keywords: ['did', 'didn', '原形', '還原', '已經代表過去']
      }
    ],
    mistakes: [
      {
        wrongSentence: 'He didn\'t went to the party yesterday.',
        prompt: '小豆想說「他昨天沒去派對」，哪裡重複標記過去式了？',
        options: [
          { text: 'He didn\'t go to the party yesterday.（有 didn\'t，went 改回原形 go）', correct: true, explain: '抓得漂亮！didn\'t 已經說明是過去了，後面的動詞要變回原形 go。' },
          { text: 'He don\'t went to the party yesterday.', correct: false, explain: 'yesterday 是過去時間，助動詞要用 didn\'t 不是 don\'t。' },
          { text: 'He wasn\'t go to the party yesterday.', correct: false, explain: 'go 是一般動詞，否定要用 didn\'t，不能用 wasn\'t。' }
        ]
      },
      {
        wrongSentence: 'I buy a new comic book last week.',
        prompt: '小豆說「我上週買了一本新漫畫」，動詞忘了變身！',
        options: [
          { text: 'I buyed a new comic book last week.', correct: false, explain: 'buy 是不規則動詞，不能直接加 ed 喔！' },
          { text: 'I bought a new comic book last week.（buy 的過去式是不規則 bought）', correct: true, explain: '太厲害了！buy -> bought 是國中必考不規則變化。' },
          { text: 'I am buying a new comic book last week.', correct: false, explain: 'last week 是過去時間，不能用現在進行式。' }
        ]
      }
    ],
    mantra: '過去式變身 ed 或不規則，一見 did 馬上變回原形！'
  },
  {
    id: 'future-tense',
    grade: 2,
    gradeLabel: '國二',
    title: '未來式（will / be going to）',
    summary: '計畫明天與未來！will 跟 be going to 後面都要接原形動詞。',
    formula: '主詞 + will + 原形動詞  ｜  主詞 + am/is/are + going to + 原形動詞',
    keyPoints: [
      '表示「未來將要發生」的事，常搭配 tomorrow, next week, soon。',
      'will 常用於「臨時決定、推測、承諾」；be going to 常用於「事前已經計畫好」或「看跡象快要發生」。',
      '無論是 will 還是 be going to，後面都接「原形動詞」，且兩者不能同時出現（不可寫 will going to）。'
    ],
    examples: [
      { en: 'It will rain tomorrow.', zh: '明天將會下雨。' },
      { en: 'We are going to visit Tainan next month.', zh: '我們下個月打算去台南玩。' }
    ],
    xiaodouQuestion: '小老師！will 跟 be going to 都可以說「將會」，它們有什麼差別？後面動詞要加什麼？',
    hintChips: ['未來將會', 'will臨時或推測', 'be going to計畫好', '後面都接原形動詞'],
    conceptGroups: [
      {
        label: '表示未來即將發生的事',
        keywords: ['未來', '將會', '明天', 'tomorrow', 'next', '還沒發生']
      },
      {
        label: 'will 與 be going to 的用法',
        keywords: ['will', 'going to', '計畫', '打算', '決定', '推測']
      },
      {
        label: '後面都接原形動詞',
        keywords: ['原形', '不能加s', '不能一起用']
      }
    ],
    mistakes: [
      {
        wrongSentence: 'She will goes to Japan next year.',
        prompt: '小豆想說「她明年要去日本」，will 後面出了什麼問題？',
        options: [
          { text: 'She will go to Japan next year.（will 是助動詞，後面用原形 go）', correct: true, explain: '答對！will 後面不管主詞是不是三單，一律接原形動詞。' },
          { text: 'She will going to Japan next year.', correct: false, explain: 'will 後面不能直接接 going，也不能和 going to 混用。' },
          { text: 'She is will go to Japan next year.', correct: false, explain: 'will 和 is 不能同時當助動詞疊在一起喔。' }
        ]
      },
      {
        wrongSentence: 'I going to study tonight.',
        prompt: '小豆說「我今晚打算讀書」，漏掉了哪一個字？',
        options: [
          { text: 'I am going to study tonight.（be going to 不能漏掉 am）', correct: true, explain: '沒錯！be going to 的 be 動詞（am/is/are）一定要寫出來。' },
          { text: 'I will going to study tonight.', correct: false, explain: 'will 跟 going to 不能同時出現喔。' },
          { text: 'I am going to studying tonight.', correct: false, explain: 'to 後面要接原形動詞 study，不是 studying。' }
        ]
      }
    ],
    mantra: 'will 推測臨時起意，be going to 計畫好，後面一律接原形！'
  },
  {
    id: 'infinitive-gerund',
    grade: 2,
    gradeLabel: '國二',
    title: '不定詞（to V）與動名詞（V-ing）',
    summary: '一句話想放兩個動作怎麼辦？把第二個動詞變成 to V 或 V-ing！',
    formula: 'want / plan / need + to V  ｜  enjoy / practice / finish + V-ing',
    keyPoints: [
      '一個句子不能直接把兩個一般動詞黏在一起（不能寫 enjoy play），要把第二個動詞改成 to V 或 V-ing。',
      'want, need, plan, decide, hope 這類偏「未來/目標」的動詞，後面常接不定詞 to V。',
      'enjoy, practice, finish, keep, mind 這類動詞，以及所有「介系詞（in, on, at, about, for...）」後面，都要接動名詞 V-ing。'
    ],
    examples: [
      { en: 'I want to learn guitar.', zh: '我想學吉他。（want + to V）' },
      { en: 'He enjoys listening to music.', zh: '他很享受聽音樂。（enjoy + V-ing）' }
    ],
    xiaodouQuestion: '小老師！為什麼 "want" 後面要接 to V，但 "enjoy" 後面卻要接 V-ing？介系詞後面又要接哪一個？',
    hintChips: ['兩個動詞不能直接連', 'want/plan接to V', 'enjoy/practice/介系詞接V-ing'],
    conceptGroups: [
      {
        label: '不定詞 to V 的搭配（want/plan/need 等）',
        keywords: ['to v', 'to', 'want', 'plan', 'need', 'decide', '不定詞']
      },
      {
        label: '動名詞 V-ing 的搭配（enjoy/practice/finish 等）',
        keywords: ['v-ing', 'ving', 'ing', 'enjoy', 'practice', 'finish', '動名詞']
      },
      {
        label: '介系詞後面或不能直接連兩個原形動詞',
        keywords: ['介系詞', '不能直接', '兩個動詞', '名詞', 'in', 'about', 'for']
      }
    ],
    mistakes: [
      {
        wrongSentence: 'She enjoys to read comic books.',
        prompt: '小豆想說「她喜歡看漫畫」，enjoy 後面該接什麼？',
        options: [
          { text: 'She enjoys reading comic books.（enjoy 後面要接 V-ing）', correct: true, explain: '太準了！enjoy 是國中必考的 V-ing 動詞。' },
          { text: 'She enjoys read comic books.', correct: false, explain: '兩個動詞不能直接黏在一起喔。' },
          { text: 'She enjoy reading comic books.', correct: false, explain: 'She 是三單，enjoys 的 s 不能漏掉！' }
        ]
      },
      {
        wrongSentence: 'Thank you for help me.',
        prompt: '小豆想說「謝謝你幫我」，介系詞 for 後面怎麼改？',
        options: [
          { text: 'Thank you for to help me.', correct: false, explain: '介系詞後面不會再接不定詞 to V。' },
          { text: 'Thank you for helping me.（介系詞後面一律接 V-ing）', correct: true, explain: '超讚！只要看到介系詞（for, about, in, of...），後面動詞直接加 ing。' },
          { text: 'Thank you for helped me.', correct: false, explain: '介系詞後面要放名詞或動名詞 V-ing，不是過去式。' }
        ]
      }
    ],
    mantra: 'want/plan 找 to V，enjoy/practice 與介系詞一律找 V-ing！'
  },
  {
    id: 'present-perfect',
    grade: 3,
    gradeLabel: '國三',
    title: '現在完成式',
    summary: '從過去一直影響到現在！掌握 have/has + p.p. 與 since/for。',
    formula: '主詞 + have / has + 過去分詞 (p.p.)',
    keyPoints: [
      '用來表達三種意思：「已經完成（already/yet）」、「曾經有過經驗（ever/never）」、「從過去持續到現在（since/for）」。',
      '結構是 have / has + p.p.（第三人稱單數用 has），這裏的 have 不是「擁有」，而是助動詞。',
      'for + 一段時間（for three years）；since + 過去時間點（since 2022）。注意：不能跟明確的過去時間點（如 yesterday）混用。'
    ],
    examples: [
      { en: 'I have lived here for five years.', zh: '我已經在這裡住了五年。（持續到現在）' },
      { en: 'She has already finished her homework.', zh: '她已經寫完功課了。' }
    ],
    xiaodouQuestion: '小老師！現在完成式跟過去式都是以前發生的事，差在哪裡？還有 for 跟 since 我老是搞混！',
    hintChips: ['have/has + p.p.', '影響或持續到現在', 'for接一段時間', 'since接時間點'],
    conceptGroups: [
      {
        label: '公式結構 have / has + p.p.',
        keywords: ['have', 'has', 'p.p', 'pp', '過去分詞']
      },
      {
        label: '與過去式的差別（持續或影響到現在/經驗/已經完成）',
        keywords: ['現在', '持續', '影響', '已經', '經驗', '曾經']
      },
      {
        label: 'for 與 since 的區別',
        keywords: ['for', 'since', '一段時間', '時間點']
      }
    ],
    mistakes: [
      {
        wrongSentence: 'I have lived in Taipei since three years.',
        prompt: '小豆想說「我在台北住了三年」，since 用對了嗎？',
        options: [
          { text: 'I have lived in Taipei for three years.（three years 是一段時間，要用 for）', correct: true, explain: '完全正確！一段時間用 for，特定起點（如 since 2023）才用 since。' },
          { text: 'I lived in Taipei since three years.', correct: false, explain: '不但 since 用錯，持續到現在也該用現在完成式 have lived。' },
          { text: 'I has lived in Taipei for three years.', correct: false, explain: '主詞是 I，要搭配 have 不是 has 喔。' }
        ]
      },
      {
        wrongSentence: 'He has see that movie twice.',
        prompt: '小豆想說「他看過那部電影兩次」，動詞形式哪裡錯？',
        options: [
          { text: 'He has saw that movie twice.', correct: false, explain: 'saw 是過去式，完成式要用過去分詞 p.p.！' },
          { text: 'He has seen that movie twice.（have/has 後面要接 p.p. seen）', correct: true, explain: '答對了！see - saw - seen，完成式要用第三態 seen。' },
          { text: 'He have seen that movie twice.', correct: false, explain: 'He 是第三人稱單數，要用 has。' }
        ]
      }
    ],
    mantra: 'have/has 配 p.p. 連到現在，for 接一段時間，since 接起點！'
  },
  {
    id: 'passive-voice',
    grade: 3,
    gradeLabel: '國三',
    title: '被動語態',
    summary: '當主角是「被做的東西」時出場！核心公式就是 be + p.p.。',
    formula: '受詞變主詞 + be 動詞（依時態變化）+ p.p. (+ by 動作者)',
    keyPoints: [
      '當我們想強調「東西被怎麼了」或不知道是誰做的，就用被動語態。',
      '萬用核心公式是「be + p.p.」：現在被動用 am/is/are + p.p.，過去被動用 was/were + p.p.，未來被動用 will be + p.p.。',
      '要寫出「被誰做」時，在後面加上 by + 受格（例如 by him / by my mom）。'
    ],
    examples: [
      { en: 'The cake was made by my mom.', zh: '這個蛋糕是我媽媽做的。（過去被動）' },
      { en: 'English is spoken in many countries.', zh: '很多國家都說英文。（現在被動）' }
    ],
    xiaodouQuestion: '小老師！主動句怎麼變成被動句？為什麼有時候用 is，有時候又要用 was？',
    hintChips: ['主詞是被動接收者', 'be + p.p.', 'be動詞看時態', 'by加動作者'],
    conceptGroups: [
      {
        label: '核心公式 be + p.p.',
        keywords: ['be', 'p.p', 'pp', '過去分詞', 'is', 'was', 'are', 'were']
      },
      {
        label: '語意是被動（受詞變主詞 / 被……）',
        keywords: ['被', '受詞', '主詞', '強調']
      },
      {
        label: 'be 動詞隨時態變化（或 by 動作者）',
        keywords: ['時態', '過去', '現在', 'by', 'was', 'were']
      }
    ],
    mistakes: [
      {
        wrongSentence: 'The window broke by the boy yesterday.',
        prompt: '小豆想說「窗戶昨天被那個男孩打破了」，少了哪個關鍵？',
        options: [
          { text: 'The window was broken by the boy yesterday.（過去被動：was + p.p.）', correct: true, explain: '超棒！窗戶不會自己打破，要用被動語態，且昨天是過去式，所以用 was broken。' },
          { text: 'The window is broken by the boy yesterday.', correct: false, explain: '有 yesterday 是過去時間，be 動詞要改用 was。' },
          { text: 'The window was broke by the boy yesterday.', correct: false, explain: 'broke 是過去式，被動語態要用 p.p. broken 喔！' }
        ]
      },
      {
        wrongSentence: 'These apples are eat by the kids.',
        prompt: '小豆想說「這些蘋果被孩子們吃了」，eat 要怎麼變？',
        options: [
          { text: 'These apples are ate by the kids.', correct: false, explain: 'ate 是過去式，被動要接 p.p.。' },
          { text: 'These apples are eaten by the kids.（eat 的 p.p. 是 eaten）', correct: true, explain: '沒錯！be + p.p.，eat 的第三態是 eaten。' },
          { text: 'These apples is eaten by the kids.', correct: false, explain: 'apples 是複數，be 動詞要用 are。' }
        ]
      }
    ],
    mantra: '被動公式 be + p.p.，時態看 be 動詞，誰做的交給 by！'
  },
  {
    id: 'relative-pronouns',
    grade: 3,
    gradeLabel: '國三',
    title: '關係代名詞（who / which / that）',
    summary: '用一句話來形容前面的人或物！看「先行詞」是人還是物就搞定。',
    formula: '先行詞（人）+ who / that + 子句  ｜  先行詞（物）+ which / that + 子句',
    keyPoints: [
      '關係代名詞就像膠水，把兩句話黏起來，用來補充說明前面那個名詞（叫做「先行詞」）。',
      '先行詞是「人」用 who（或 that）；先行詞是「動物或物品」用 which（或 that）。',
      '關代當主格時，後面的動詞單複數要跟著「先行詞」走（例如 The boy who likes... / The boys who like...）。'
    ],
    examples: [
      { en: 'The girl who is wearing a red hat is my sister.', zh: '戴著紅帽子的那個女孩是我妹妹。' },
      { en: 'I like the book which you gave me.', zh: '我喜歡你給我的那本書。' }
    ],
    xiaodouQuestion: '小老師！who、which、that 什麼時候該用哪一個？後面的動詞單複數要看誰？',
    hintChips: ['人用who', '物用which', 'that人跟物都行', '動詞看先行詞'],
    conceptGroups: [
      {
        label: '人用 who',
        keywords: ['who', '人']
      },
      {
        label: '物或動物用 which',
        keywords: ['which', '物', '東西', '動物']
      },
      {
        label: 'that 萬用或動詞跟著先行詞',
        keywords: ['that', '先行詞', '單複數', '形容', '修飾', '連接']
      }
    ],
    mistakes: [
      {
        wrongSentence: 'I have a friend which lives in Kaohsiung.',
        prompt: '小豆想說「我有一個住在高雄的朋友」，關代選對了嗎？',
        options: [
          { text: 'I have a friend who lives in Kaohsiung.（friend 是人，要用 who 或 that）', correct: true, explain: '答對了！先行詞 a friend 是人，不能用 which，要改用 who 或 that。' },
          { text: 'I have a friend which live in Kaohsiung.', correct: false, explain: 'which 不能用來指人，而且 friend 是單數，動詞要加 s。' },
          { text: 'I have a friend who live in Kaohsiung.', correct: false, explain: 'who 改對了，但先行詞 a friend 是單數，動詞要維持 lives 喔！' }
        ]
      },
      {
        wrongSentence: 'The dog who is barking is cute.',
        prompt: '小豆想說「正在叫的那隻狗很可愛」，哪個字用錯了？',
        options: [
          { text: 'The dog which is barking is cute.（動物通常用 which 或 that）', correct: true, explain: '正確！國中會考中，動物與物品的關代用 which 或 that。' },
          { text: 'The dog who are barking is cute.', correct: false, explain: 'dog 是單數動物，既不能用 who 也不能用 are。' },
          { text: 'The dog is barking is cute.', correct: false, explain: '少了關代連接，句子會出現兩個動詞 is，變成錯句喔！' }
        ]
      }
    ],
    mantra: '人找 who、物找 which、that 兩邊通吃，動詞跟著先行詞！'
  },

  /* ===================== 擴充單元：國一 ===================== */
  {
    id: 'countable-nouns',
    grade: 1,
    gradeLabel: '國一',
    title: '名詞單複數與可數／不可數',
    summary: '一個還是很多個？water 為什麼不能加 s？一次搞懂名詞的變化。',
    formula: '可數：a/an + 單數 ｜ 複數 + s/es  ｜  不可數：不加 s、不加 a',
    keyPoints: [
      '可數名詞可以一個一個數：單數前面加 a / an，兩個以上字尾加 s 或 es（box -> boxes）。',
      '不可數名詞無法一個一個數（water, milk, rice, money, homework），不加 s，前面也不能加 a / an。',
      '想表達不可數名詞的「量」，要靠單位詞：a glass of water、a piece of paper、two bottles of milk。'
    ],
    examples: [
      { en: 'I have two brothers and a sister.', zh: '我有兩個哥哥/弟弟和一個姊姊/妹妹。' },
      { en: 'She drinks a glass of milk every morning.', zh: '她每天早上喝一杯牛奶。' }
    ],
    xiaodouQuestion: '小老師！為什麼可以說 two books，卻不能說 two waters？那我要怎麼說「兩杯水」呢？',
    hintChips: ['可數加s', '不可數不加s也不加a', '用單位詞數不可數', 'a/an只能用在單數'],
    conceptGroups: [
      {
        label: '可數名詞：單數加 a/an、複數加 s/es',
        keywords: ['可數', '單數', '複數', 'a', 'an', 's', 'es']
      },
      {
        label: '不可數名詞不加 s 也不加 a/an',
        keywords: ['不可數', '不加s', '不加 s', '不能加', '不加a', '不加']
      },
      {
        label: '用單位詞（a glass of...）表示不可數的量',
        keywords: ['單位', 'glass', 'piece', 'bottle', 'cup', 'of', '杯', '瓶', '片']
      }
    ],
    mistakes: [
      {
        wrongSentence: 'I need two waters.',
        prompt: '小豆想說「我需要兩杯水」，哪一個改法正確？',
        options: [
          { text: 'I need two glasses of water.（用單位詞 glass 變複數，water 保持不變）', correct: true, explain: '答對了！不可數名詞要借單位詞來數，變複數的是單位詞 glasses。' },
          { text: 'I need two water.', correct: false, explain: 'water 不可數，不能直接用 two 數它。' },
          { text: 'I need a waters.', correct: false, explain: '不可數名詞前面不能加 a，字尾也不能加 s。' }
        ]
      },
      {
        wrongSentence: 'She has a lot of homeworks today.',
        prompt: '小豆想說「她今天有很多功課」，哪裡有問題？',
        options: [
          { text: 'She has a lot of homework today.（homework 是不可數，不加 s）', correct: true, explain: '沒錯！homework 是不可數名詞，永遠不加 s。' },
          { text: 'She has a lot of a homework today.', correct: false, explain: '不可數名詞前面不能加 a。' },
          { text: 'She have a lot of homeworks today.', correct: false, explain: 'She 是三單要用 has，而且 homework 仍然不能加 s。' }
        ]
      }
    ],
    mantra: '能數的加 s，不能數的借單位，a 只配單數！'
  },
  {
    id: 'wh-questions',
    grade: 1,
    gradeLabel: '國一',
    title: '疑問詞 Wh- 問句',
    summary: 'what、where、when、who、why、how——問對問題才聽得到想要的答案！',
    formula: '疑問詞 + be 動詞 / do(does) + 主詞 + ...?',
    keyPoints: [
      '疑問詞要放在句首：what（什麼）、where（哪裡）、when（何時）、who（誰）、why（為什麼）、how（如何）。',
      '疑問詞後面接的是「疑問句語序」：be 動詞或助動詞 do/does 要放在主詞前面。',
      '如果句中的動詞是一般動詞，要用 do/does 幫忙，這時一般動詞要用原形（Where does he live?）。'
    ],
    examples: [
      { en: 'Where do you live?', zh: '你住在哪裡？' },
      { en: 'Why is she so happy today?', zh: '她今天為什麼這麼開心？' }
    ],
    xiaodouQuestion: '小老師！"Where he lives?" 為什麼不對？疑問詞後面的句子該怎麼排？',
    hintChips: ['疑問詞放句首', '後面用疑問句語序', '一般動詞要借do/does', 'does後面用原形'],
    conceptGroups: [
      {
        label: '疑問詞放句首（what/where/when/who/why/how）',
        keywords: ['句首', 'what', 'where', 'when', 'who', 'why', 'how', '疑問詞']
      },
      {
        label: 'be 動詞或 do/does 要放在主詞前面',
        keywords: ['主詞前', '前面', '倒裝', 'do', 'does', 'be', '助動詞']
      },
      {
        label: '用 does 後動詞要用原形',
        keywords: ['原形', '還原', 'does', '不加s', '不加 s']
      }
    ],
    mistakes: [
      {
        wrongSentence: 'Where he lives?',
        prompt: '小豆想問「他住在哪裡？」，疑問句少了什麼？',
        options: [
          { text: 'Where does he live?（加 does 並把 lives 改回原形 live）', correct: true, explain: '正確！一般動詞的疑問句要借 does，動詞回到原形。' },
          { text: 'Where he does live?', correct: false, explain: 'does 要放在主詞 he 的前面才是疑問句語序。' },
          { text: 'Where is he lives?', correct: false, explain: 'is 與一般動詞 lives 不能同時出現。' }
        ]
      },
      {
        wrongSentence: 'What does she likes?',
        prompt: '小豆想問「她喜歡什麼？」，哪一個動詞多此一舉？',
        options: [
          { text: 'What does she like?（有 does，likes 的 s 要拿掉）', correct: true, explain: '抓到了！does 已經負責「三單」，後面的動詞回原形 like。' },
          { text: 'What do she likes?', correct: false, explain: 'she 是三單，助動詞要用 does。' },
          { text: 'What she does like?', correct: false, explain: '疑問句語序要把 does 放在主詞 she 前面。' }
        ]
      }
    ],
    mantra: '疑問詞放句首，助動詞擠進主詞前，動詞乖乖回原形！'
  },
  {
    id: 'prepositions',
    grade: 1,
    gradeLabel: '國一',
    title: '時間與地點介系詞（in / on / at）',
    summary: 'in、on、at 到底差在哪？用「範圍大小」一次記起來！',
    formula: '時間：at + 時刻 ｜ on + 日期/星期 ｜ in + 月份/年/季節/上午下午晚上',
    keyPoints: [
      '時間介系詞用「範圍大小」記：at（最小，幾點幾分）< on（某一天）< in（較長的時段：月、年、季節）。',
      '例外要特別記：at night（在晚上）、at noon（中午），但 in the morning / afternoon / evening。',
      '地點也是同樣概念：at + 小地點或一個點（at the door）、on + 表面（on the table）、in + 空間內部（in the room）。'
    ],
    examples: [
      { en: 'The class starts at 8:00 on Monday.', zh: '這堂課星期一八點開始。' },
      { en: 'My birthday is in May, and I was born in 2012.', zh: '我的生日在五月，我出生在 2012 年。' }
    ],
    xiaodouQuestion: '小老師！in、on、at 都是「在」的意思，我該怎麼判斷要用哪一個啊？',
    hintChips: ['at接幾點', 'on接某一天', 'in接月份年份季節', 'at night是例外'],
    conceptGroups: [
      {
        label: 'at 用於幾點（時刻）或小地點',
        keywords: ['at', '幾點', '時刻', '小地點', '點']
      },
      {
        label: 'on 用於某一天或表面',
        keywords: ['on', '星期', '日期', '某一天', '表面', '日']
      },
      {
        label: 'in 用於月份、年份、季節或空間內',
        keywords: ['in', '月', '年', '季節', '裡面', '內部', '範圍大']
      }
    ],
    mistakes: [
      {
        wrongSentence: 'I get up in 6:30 on the morning.',
        prompt: '小豆想說「我早上六點半起床」，兩個介系詞都用錯位置了！',
        options: [
          { text: 'I get up at 6:30 in the morning.（幾點用 at，上午用 in the morning）', correct: true, explain: '完全正確！幾點整用 at，in the morning 是固定用法。' },
          { text: 'I get up on 6:30 at the morning.', correct: false, explain: '時刻用 at，on 是用在某一天，而且 in the morning 才是固定搭配。' },
          { text: 'I get up at 6:30 on the morning.', correct: false, explain: 'at 6:30 對了，但上午要說 in the morning。' }
        ]
      },
      {
        wrongSentence: 'We have a test in Friday.',
        prompt: '小豆想說「我們星期五有考試」，介系詞要換成哪個？',
        options: [
          { text: 'We have a test at Friday.', correct: false, explain: 'at 是用在幾點，星期要用 on。' },
          { text: 'We have a test on Friday.（星期幾用 on）', correct: true, explain: '答對！星期、日期這類「某一天」都用 on。' },
          { text: 'We have a test of Friday.', correct: false, explain: 'of 不是時間介系詞。' }
        ]
      }
    ],
    mantra: '幾點用 at，某天用 on，月年季節用 in，範圍由小到大！'
  },

  /* ===================== 擴充單元：國二 ===================== */
  {
    id: 'comparatives',
    grade: 2,
    gradeLabel: '國二',
    title: '比較級與最高級',
    summary: '比較兩個人加 -er + than，比較三個以上用 the + -est！',
    formula: '比較級：形容詞-er / more + 形容詞 + than  ｜  最高級：the + 形容詞-est / most + 形容詞',
    keyPoints: [
      '比較「兩者」用比較級，後面常接 than（比……還要）：taller than、more interesting than。',
      '比較「三者以上」用最高級，前面要加 the：the tallest、the most beautiful。',
      '短的形容詞（一音節）直接加 -er/-est；長的形容詞（三音節以上）前面加 more/most。不規則要背：good -> better -> best，bad -> worse -> worst。'
    ],
    examples: [
      { en: 'My brother is taller than me.', zh: '我哥哥比我高。' },
      { en: 'This is the most interesting book in the library.', zh: '這是圖書館裡最有趣的一本書。' }
    ],
    xiaodouQuestion: '小老師！"more taller" 為什麼是錯的？什麼時候用 -er，什麼時候用 more？',
    hintChips: ['兩個比較級接than', '三個以上最高級要the', '短字加er est', '長字用more most'],
    conceptGroups: [
      {
        label: '比較級（兩者）用 -er/more 加 than',
        keywords: ['比較級', 'than', 'er', 'more', '兩個', '兩者']
      },
      {
        label: '最高級（三者以上）要加 the 與 -est/most',
        keywords: ['最高級', 'the', 'est', 'most', '三個', '最']
      },
      {
        label: '長短形容詞與不規則變化的區別',
        keywords: ['長', '短', '音節', '不規則', 'better', 'best', 'worse', 'worst', '不能一起']
      }
    ],
    mistakes: [
      {
        wrongSentence: 'She is more taller than her sister.',
        prompt: '小豆想說「她比她妹妹高」，哪裡多餘了？',
        options: [
          { text: 'She is taller than her sister.（tall 是短字，加 -er 就好，不能再加 more）', correct: true, explain: '沒錯！more 和 -er 不能同時使用，這叫雙重比較。' },
          { text: 'She is more tall than her sister.', correct: false, explain: 'tall 是短形容詞，應該直接加 -er。' },
          { text: 'She is the taller than her sister.', correct: false, explain: '比較級前面不加 the，而且不能與 than 一起配最高級的 the。' }
        ]
      },
      {
        wrongSentence: 'He is best student in our class.',
        prompt: '小豆想說「他是我們班最好的學生」，漏了什麼？',
        options: [
          { text: 'He is the best student in our class.（最高級前面要加 the）', correct: true, explain: '正確！最高級一定要加 the，good 的最高級是 best。' },
          { text: 'He is gooder student in our class.', correct: false, explain: 'good 是不規則變化，沒有 gooder。' },
          { text: 'He is better student in our class.', correct: false, explain: 'better 是比較級，三者以上要用最高級 the best。' }
        ]
      }
    ],
    mantra: '兩個比 -er than，三個以上 the -est，長字用 more/most，雙重比較不可以！'
  },
  {
    id: 'modal-verbs',
    grade: 2,
    gradeLabel: '國二',
    title: '助動詞（can / should / must / may）',
    summary: '能力、建議、義務、許可——助動詞後面一律用原形動詞。',
    formula: '主詞 + can / should / must / may + 原形動詞',
    keyPoints: [
      'can 表示能力或可以（I can swim.）、should 表示建議（You should sleep early.）、must 表示必須（You must wear a helmet.）、may 表示許可或可能。',
      '助動詞後面的動詞一律用「原形」，即使主詞是 he/she/it 也不加 s。',
      '否定在助動詞後面加 not（cannot、should not、must not）；疑問句把助動詞移到主詞前面（Can you help me?）。'
    ],
    examples: [
      { en: 'You should drink more water.', zh: '你應該多喝水。' },
      { en: 'Can she speak English?', zh: '她會說英文嗎？' }
    ],
    xiaodouQuestion: '小老師！為什麼 "She can swims" 是錯的？助動詞後面的動詞到底要怎麼變？',
    hintChips: ['can能力', 'should建議', 'must必須', '後面一律用原形'],
    conceptGroups: [
      {
        label: '各助動詞的意思（can 能力、should 建議、must 必須）',
        keywords: ['can', 'should', 'must', 'may', '能力', '建議', '必須', '應該', '可以']
      },
      {
        label: '後面動詞用原形（不加 s、不加 ing）',
        keywords: ['原形', '不加s', '不加 s', '不用加', '還原']
      },
      {
        label: '否定加 not、疑問句助動詞移到主詞前',
        keywords: ['not', '否定', '疑問', '主詞前', '前面', '倒裝']
      }
    ],
    mistakes: [
      {
        wrongSentence: 'She can plays the piano very well.',
        prompt: '小豆想說「她很會彈鋼琴」，can 後面的動詞怎麼修？',
        options: [
          { text: 'She can play the piano very well.（can 後面用原形 play）', correct: true, explain: '答對！助動詞後面的動詞一律用原形，不管主詞是誰。' },
          { text: 'She cans play the piano very well.', correct: false, explain: '助動詞本身不會因為三單而加 s。' },
          { text: 'She can to play the piano very well.', correct: false, explain: 'can 後面直接接原形動詞，不需要 to。' }
        ]
      },
      {
        wrongSentence: 'Do you can swim?',
        prompt: '小豆想問「你會游泳嗎？」，疑問句怎麼改？',
        options: [
          { text: 'Can you swim?（助動詞 can 直接移到主詞前面，不需要 do）', correct: true, explain: '超棒！有助動詞就不用再借 do/does。' },
          { text: 'Do you can to swim?', correct: false, explain: 'can 已經是助動詞，不需要 do，也不需要 to。' },
          { text: 'You can swim?', correct: false, explain: '這樣只是語調上揚的直述句，不是標準疑問句。' }
        ]
      }
    ],
    mantra: '助動詞三不：不加 s、不加 to、不借 do，後面永遠原形！'
  },
  {
    id: 'conjunctions',
    grade: 2,
    gradeLabel: '國二',
    title: '連接詞（because / but / so / when / if）',
    summary: '把兩句話黏起來！because 和 so 是原因與結果，不能同時出現。',
    formula: '原因：because + 子句 ｜ 結果：so + 子句 ｜ 轉折：but ｜ 時間：when ｜ 假如：if',
    keyPoints: [
      'because（因為）引導原因，so（所以）引導結果；中文會說「因為……所以……」，但英文只能擇一，不能同時用。',
      'but（但是）表示轉折，and（而且）表示並列，or（或者）表示選擇。',
      'when（當……的時候）和 if（如果）引導的子句若放在句首，後面要加逗號；而且 if 子句即使談未來，動詞也用現在式。'
    ],
    examples: [
      { en: 'I stayed home because it was raining.', zh: '因為下雨，所以我待在家。' },
      { en: 'If it rains tomorrow, we will stay home.', zh: '如果明天下雨，我們就待在家。' }
    ],
    xiaodouQuestion: '小老師！中文都說「因為……所以……」，為什麼英文 "Because..., so..." 不行呢？',
    hintChips: ['because原因', 'so結果', '兩個不能同時用', 'if子句用現在式'],
    conceptGroups: [
      {
        label: 'because 引導原因、so 引導結果',
        keywords: ['because', 'so', '原因', '結果', '因為', '所以']
      },
      {
        label: 'because 與 so 不能同時出現在同一句',
        keywords: ['不能同時', '擇一', '二選一', '不可以一起', '不能一起', '只能']
      },
      {
        label: 'but / when / if 的用法',
        keywords: ['but', 'when', 'if', '轉折', '當', '如果', '假如', '現在式']
      }
    ],
    mistakes: [
      {
        wrongSentence: 'Because it was cold, so I wore a coat.',
        prompt: '小豆想說「因為很冷，所以我穿了外套」，哪裡重複了？',
        options: [
          { text: 'Because it was cold, I wore a coat.（because 和 so 擇一使用）', correct: true, explain: '答對！英文的 because 和 so 不能同時出現，留一個就好。' },
          { text: 'Because it was cold, but I wore a coat.', correct: false, explain: 'but 是轉折，語意與原因結果不符。' },
          { text: 'Because it was cold, and so I wore a coat.', correct: false, explain: '依舊同時使用了 because 與 so 的概念，多此一舉。' }
        ]
      },
      {
        wrongSentence: 'If it will rain tomorrow, I will stay home.',
        prompt: '小豆想說「如果明天下雨，我就待在家」，if 子句哪裡不對？',
        options: [
          { text: 'If it rains tomorrow, I will stay home.（if 子句用現在式表示未來）', correct: true, explain: '正確！if 子句不用 will，用現在式代替未來，主要子句才用 will。' },
          { text: 'If it rained tomorrow, I will stay home.', correct: false, explain: '時態不一致，if 子句不該用過去式。' },
          { text: 'If it is raining tomorrow, I stay home.', correct: false, explain: '主要子句要表達未來，應該用 will stay。' }
        ]
      }
    ],
    mantra: 'because 與 so 二選一，if 與 when 子句不用 will！'
  },
  {
    id: 'past-continuous',
    grade: 2,
    gradeLabel: '國二',
    title: '過去進行式',
    summary: '當時正在做什麼？「was/were + V-ing」，常和 when / while 一起出現。',
    formula: '主詞 + was / were + V-ing',
    keyPoints: [
      '表示「過去某個時間點正在進行的動作」，例如 at 8 last night、when you called。',
      '主詞是 I / he / she / it / 單數名詞用 was，you / we / they / 複數名詞用 were。',
      '常見句型：「過去進行式 + when + 過去簡單式」，表示正在做某事時，另一個動作突然發生（I was sleeping when the phone rang.）。'
    ],
    examples: [
      { en: 'I was doing my homework at nine last night.', zh: '我昨晚九點正在寫功課。' },
      { en: 'They were playing basketball when it started to rain.', zh: '他們正在打籃球時開始下雨了。' }
    ],
    xiaodouQuestion: '小老師！過去進行式跟過去簡單式有什麼不一樣？什麼時候用 was，什麼時候用 were？',
    hintChips: ['過去某時正在進行', 'was/were + V-ing', '單數用was複數用were', 'when後面接過去簡單式'],
    conceptGroups: [
      {
        label: '表示過去某個時間點「正在進行」',
        keywords: ['正在', '過去', '當時', '進行']
      },
      {
        label: '公式 was / were + V-ing',
        keywords: ['was', 'were', 'ing', 'v-ing']
      },
      {
        label: 'was 配單數、were 配 you/複數；或 when 搭配過去簡單式',
        keywords: ['單數', '複數', 'you', 'when', 'while', '突然', '打斷']
      }
    ],
    mistakes: [
      {
        wrongSentence: 'We was watching TV when you called.',
        prompt: '小豆想說「你打來時我們正在看電視」，be 動詞選錯了嗎？',
        options: [
          { text: 'We were watching TV when you called.（We 是複數，要用 were）', correct: true, explain: '答對了！We、You、They 配 were。' },
          { text: 'We was watch TV when you called.', correct: false, explain: '除了 was 錯誤，watch 也沒有加 ing。' },
          { text: 'We are watching TV when you called.', correct: false, explain: 'called 是過去式，主要動作也要用過去進行式。' }
        ]
      },
      {
        wrongSentence: 'She was cook dinner at six yesterday.',
        prompt: '小豆想說「她昨天六點正在煮晚餐」，動詞形式哪裡錯？',
        options: [
          { text: 'She was cooking dinner at six yesterday.（was 後面要加 V-ing）', correct: true, explain: '正確！過去進行式的公式是 was/were + V-ing。' },
          { text: 'She were cooking dinner at six yesterday.', correct: false, explain: 'She 是單數，要用 was 不是 were。' },
          { text: 'She was cooked dinner at six yesterday.', correct: false, explain: 'cooked 是過去式／被動，進行式要用 cooking。' }
        ]
      }
    ],
    mantra: '當時正在做，was/were 牽手 V-ing，被打斷的動作用過去式！'
  },

  /* ===================== 擴充單元：國三 ===================== */
  {
    id: 'conditionals',
    grade: 3,
    gradeLabel: '國三',
    title: '條件句與假設語氣（if）',
    summary: '真實的可能用現在式，不真實的假設用過去式——if 的兩種世界。',
    formula: '可能：If + 現在式, will + 原形  ｜  假設：If + 過去式 (were), would + 原形',
    keyPoints: [
      '第一類條件句（未來可能發生）：If + 現在簡單式, 主詞 + will + 原形動詞。',
      '第二類假設語氣（與現在事實相反或不太可能）：If + 過去式, 主詞 + would + 原形動詞。',
      '假設語氣中的 be 動詞，不管主詞是什麼，都用 were（If I were you, I would study harder.）。'
    ],
    examples: [
      { en: 'If you study hard, you will pass the test.', zh: '如果你用功讀書，你會通過考試。（有可能）' },
      { en: 'If I were a bird, I would fly to you.', zh: '如果我是一隻鳥，我就會飛向你。（不可能）' }
    ],
    xiaodouQuestion: '小老師！同樣是 if，為什麼有的句子用 will，有的卻用 would？而且為什麼 "If I were you" 用 were？',
    hintChips: ['可能發生用will', '不真實假設用would', 'if子句用過去式', 'be動詞一律用were'],
    conceptGroups: [
      {
        label: '真實可能：if + 現在式，主要子句用 will',
        keywords: ['可能', '現在式', 'will', '真的', '會發生']
      },
      {
        label: '不真實假設：if + 過去式，主要子句用 would',
        keywords: ['假設', '不可能', '過去式', 'would', '相反', '不真實']
      },
      {
        label: '假設中 be 動詞用 were',
        keywords: ['were', 'be動詞', 'be 動詞', '一律']
      }
    ],
    mistakes: [
      {
        wrongSentence: 'If I was you, I would study harder.',
        prompt: '小豆想說「如果我是你，我會更用功」，這個假設語氣哪裡不標準？',
        options: [
          { text: 'If I were you, I would study harder.（假設語氣的 be 動詞用 were）', correct: true, explain: '答對了！假設語氣中的 be 動詞一律用 were。' },
          { text: 'If I am you, I would study harder.', correct: false, explain: '與事實相反的假設要用過去式，不能用 am。' },
          { text: 'If I were you, I will study harder.', correct: false, explain: '假設語氣主要子句要用 would，不是 will。' }
        ]
      },
      {
        wrongSentence: 'If it will rain tomorrow, we will cancel the trip.',
        prompt: '小豆想說「如果明天下雨，我們就取消旅行」，if 子句怎麼改？',
        options: [
          { text: 'If it rains tomorrow, we will cancel the trip.（if 子句用現在式代替未來）', correct: true, explain: '正確！if 子句不加 will，用現在式表示未來。' },
          { text: 'If it would rain tomorrow, we will cancel the trip.', correct: false, explain: 'if 子句裡不放 would 或 will。' },
          { text: 'If it rained tomorrow, we will cancel the trip.', correct: false, explain: '過去式是假設語氣用的，這裡是真實的可能。' }
        ]
      }
    ],
    mantra: '可能用 will，假設用 would；if 子句不放 will，be 動詞都是 were！'
  },
  {
    id: 'indirect-questions',
    grade: 3,
    gradeLabel: '國三',
    title: '間接問句（名詞子句）',
    summary: '把問句藏進句子裡，語序要變回「直述句」，不再借 do/does！',
    formula: '主要子句 + 疑問詞 / if / whether + 主詞 + 動詞（直述句語序）',
    keyPoints: [
      '當一個問句被放進另一個句子裡（例如 Do you know ...? / I don\'t know ...），它就變成間接問句。',
      '間接問句的語序要改回「直述句」：疑問詞 + 主詞 + 動詞，不再使用 do/does/did 倒裝。',
      '原本的 Yes/No 問句改成間接問句時，要用 if 或 whether 連接（Do you know if he is home?）。'
    ],
    examples: [
      { en: 'Do you know where he lives?', zh: '你知道他住在哪裡嗎？' },
      { en: 'I wonder if she will come to the party.', zh: '我想知道她會不會來派對。' }
    ],
    xiaodouQuestion: '小老師！"Do you know where does he live?" 為什麼不對？問句放進句子裡要怎麼排？',
    hintChips: ['語序變回直述句', '不再用do/does', 'Yes/No問句用if', '疑問詞後接主詞再動詞'],
    conceptGroups: [
      {
        label: '間接問句：疑問詞 + 主詞 + 動詞（直述句語序）',
        keywords: ['直述', '語序', '主詞', '動詞', '順序']
      },
      {
        label: '不再使用 do/does/did',
        keywords: ['do', 'does', 'did', '不用', '不再', '拿掉', '不需要']
      },
      {
        label: 'Yes/No 問句改用 if / whether',
        keywords: ['if', 'whether', 'yes', 'no', '是否']
      }
    ],
    mistakes: [
      {
        wrongSentence: 'Do you know where does he live?',
        prompt: '小豆想問「你知道他住在哪裡嗎？」，後半句要怎麼修？',
        options: [
          { text: 'Do you know where he lives?（改成直述句語序，does 拿掉，動詞還原為三單 lives）', correct: true, explain: '完全正確！間接問句不倒裝，動詞時態變化回到直述句。' },
          { text: 'Do you know where he live?', correct: false, explain: '拿掉 does 後，動詞要恢復成三單 lives。' },
          { text: 'Do you know does he live where?', correct: false, explain: '語序混亂，間接問句要照疑問詞、主詞、動詞排。' }
        ]
      },
      {
        wrongSentence: 'I don\'t know is she at home.',
        prompt: '小豆想說「我不知道她在不在家」，Yes/No 問句放進句子要怎麼辦？',
        options: [
          { text: 'I don\'t know if she is at home.（用 if 連接，主詞在前）', correct: true, explain: '答對！Yes/No 問句改成間接問句要加 if 或 whether。' },
          { text: 'I don\'t know that she is at home.', correct: false, explain: 'that 不表示「是否」，意思會變成「我不知道她在家」。' },
          { text: 'I don\'t know is she at home or not.', correct: false, explain: '依舊用了疑問句語序，需要加 if 並調整順序。' }
        ]
      }
    ],
    mantra: '問句藏進句子裡，語序變回直述句，Yes/No 靠 if 連接！'
  },
  {
    id: 'too-enough-so-that',
    grade: 3,
    gradeLabel: '國三',
    title: '句型：too...to / enough to / so...that',
    summary: '太……而不能、夠……可以、如此……以致於——三個會考超愛的句型。',
    formula: 'too + 形容詞 + to V ｜ 形容詞 + enough + to V ｜ so + 形容詞 + that + 子句',
    keyPoints: [
      'too + 形容詞 + to V：太……而不能……（含否定意味，句中不需要再加 not）。',
      '形容詞 + enough + to V：夠……可以……；注意 enough 要放在「形容詞後面」。',
      'so + 形容詞 + that + 子句：如此……以致於……；若形容詞後有名詞則用 such + (a/an) + 形容詞 + 名詞 + that。'
    ],
    examples: [
      { en: 'The box is too heavy for me to carry.', zh: '這個箱子太重了，我搬不動。' },
      { en: 'He is old enough to drive a car.', zh: '他已經夠大可以開車了。' }
    ],
    xiaodouQuestion: '小老師！"too...to" 本身就有「不能」的意思，那我還需要加 not 嗎？enough 又該放在哪裡？',
    hintChips: ['too to太而不能', 'enough放形容詞後面', 'so that如此以致於', 'too to不用再加not'],
    conceptGroups: [
      {
        label: 'too...to：太……而不能（本身已含否定）',
        keywords: ['too', '太', '不能', '否定', '不用加not', '不用 not']
      },
      {
        label: 'enough 放在形容詞後面，接 to V',
        keywords: ['enough', '夠', '後面', '形容詞後']
      },
      {
        label: 'so...that 如此……以致於',
        keywords: ['so', 'that', '如此', '以致於', 'such']
      }
    ],
    mistakes: [
      {
        wrongSentence: 'She is enough tall to reach the shelf.',
        prompt: '小豆想說「她夠高可以拿到架子」，enough 放錯位置了！',
        options: [
          { text: 'She is tall enough to reach the shelf.（enough 要放在形容詞後面）', correct: true, explain: '沒錯！修飾形容詞時，enough 放在形容詞「後面」。' },
          { text: 'She is too tall to reach the shelf.', correct: false, explain: 'too...to 的意思是「太高所以拿不到」，意思相反了。' },
          { text: 'She is tall enough reach the shelf.', correct: false, explain: 'enough 後面要接不定詞 to V。' }
        ]
      },
      {
        wrongSentence: 'The soup is too hot to not drink.',
        prompt: '小豆想說「這湯太燙了，不能喝」，句型哪裡多此一舉？',
        options: [
          { text: 'The soup is too hot to drink.（too...to 本身已有「不能」的意思，不用再加 not）', correct: true, explain: '答對！too...to 已經帶有否定意味，再加 not 就變成雙重否定。' },
          { text: 'The soup is hot enough to drink.', correct: false, explain: '這句意思是「夠燙可以喝」，與原意相反。' },
          { text: 'The soup is so hot to drink.', correct: false, explain: 'so 要搭配 that 子句，不是 to V。' }
        ]
      }
    ],
    mantra: 'too to 已含不能，enough 擺在形容詞後，so 一定要配 that！'
  },
  {
    id: 'participles',
    grade: 3,
    gradeLabel: '國三',
    title: '分詞修飾（V-ing / p.p. 形容詞）',
    summary: 'interesting 還是 interested？主動用 V-ing，被動用 p.p.，一次分清楚。',
    formula: '令人……的（事物）用 V-ing  ｜  感到……的（人）用 p.p.',
    keyPoints: [
      '情緒動詞（interest, excite, bore, surprise, tire）的分詞可以當形容詞：V-ing 表示「令人感到……的」，p.p. 表示「感到……的」。',
      '修飾「事物」或「造成情緒的來源」用 V-ing（The movie is boring.）；描述「人感受到的情緒」用 p.p.（I am bored.）。',
      '分詞也能放在名詞前或後面修飾名詞：a sleeping baby（睡著的嬰兒）、a broken window（被打破的窗戶）。'
    ],
    examples: [
      { en: 'The story is very interesting, so I am interested in it.', zh: '這個故事很有趣，所以我對它很感興趣。' },
      { en: 'Look at the sleeping baby and the broken window.', zh: '看那個正在睡覺的嬰兒和那扇破掉的窗戶。' }
    ],
    xiaodouQuestion: '小老師！interesting 和 interested 都是「有趣」嗎？我要怎麼判斷要用哪一個？',
    hintChips: ['V-ing令人感到', 'p.p.感到', '事物用V-ing', '人的感受用p.p.'],
    conceptGroups: [
      {
        label: 'V-ing：令人感到……（描述事物、造成情緒的來源）',
        keywords: ['v-ing', 'ing', '令人', '事物', '主動', '造成']
      },
      {
        label: 'p.p.：感到……（描述人的感受）',
        keywords: ['p.p', 'pp', 'ed', '感到', '人', '被動', '感受']
      },
      {
        label: '分詞可修飾名詞（a sleeping baby / a broken window）',
        keywords: ['修飾', '名詞', 'sleeping', 'broken', '形容詞']
      }
    ],
    mistakes: [
      {
        wrongSentence: 'The movie was very bored.',
        prompt: '小豆想說「這部電影很無聊」，形容詞要怎麼改？',
        options: [
          { text: 'The movie was very boring.（電影是造成無聊的來源，用 V-ing）', correct: true, explain: '答對了！事物「令人感到無聊」用 boring。' },
          { text: 'The movie was very bore.', correct: false, explain: 'bore 是動詞，不能直接當形容詞。' },
          { text: 'The movie were very bored.', correct: false, explain: 'movie 是單數，而且 bored 是形容人的感受。' }
        ]
      },
      {
        wrongSentence: 'I am very exciting about the trip.',
        prompt: '小豆想說「我對這趟旅行感到很興奮」，怎麼改才對？',
        options: [
          { text: 'I am very excited about the trip.（人的感受用 p.p. excited）', correct: true, explain: '正確！描述「人感到興奮」用 excited。' },
          { text: 'I am very excite about the trip.', correct: false, explain: 'excite 是動詞，形容人的感受要用 excited。' },
          { text: 'I am very excitedly about the trip.', correct: false, explain: '副詞不能放在 be 動詞後面描述人的感受。' }
        ]
      }
    ],
    mantra: '事物令人用 V-ing，人的感受用 p.p.，名詞前後都能修飾！'
  },

  /* ===================== 擴充單元：基礎入門（國小銜接／國一暖身） ===================== */
  {
    id: 'basic-structure',
    grade: 0,
    gradeLabel: '基礎',
    title: '英文句子的基本結構（主詞 + 動詞）',
    summary: '英文句子一定要有主詞和動詞！先學會排順序，再學其他文法。',
    formula: '主詞 (S) + 動詞 (V) + 受詞 (O) + 地點 + 時間',
    keyPoints: [
      '英文句子一定要有「主詞」和「動詞」，不能像中文一樣隨便省略主詞（天氣、時間的句子用 It 當主詞）。',
      '語序是：主詞 -> 動詞 -> 受詞（I eat apples.），受詞要緊跟在動詞後面。',
      '需要地點和時間時，順序通常是「地點在前、時間在後」（I play basketball in the park every day.）。形容詞放在名詞前面（a red bag）。'
    ],
    examples: [
      { en: 'I eat breakfast at home every morning.', zh: '我每天早上在家吃早餐。' },
      { en: 'She has a red bag.', zh: '她有一個紅色的包包。' }
    ],
    xiaodouQuestion: '小老師！中文可以說「下雨了」，為什麼英文不能只寫 "Is raining"？句子的順序又該怎麼排？',
    hintChips: ['一定要有主詞和動詞', '受詞跟在動詞後面', '地點在前時間在後', '形容詞放名詞前面'],
    conceptGroups: [
      {
        label: '句子一定要有主詞和動詞',
        keywords: ['主詞', '動詞', '一定要有', '必須有', '不能省略']
      },
      {
        label: '順序：主詞 -> 動詞 -> 受詞',
        keywords: ['受詞', '順序', '後面', '先後', '跟在']
      },
      {
        label: '地點在前、時間在後，形容詞放名詞前',
        keywords: ['地點', '時間', '形容詞', '名詞前']
      }
    ],
    mistakes: [
      {
        wrongSentence: 'Is raining now.',
        prompt: '小豆想說「現在正在下雨」，這句話少了什麼？',
        options: [
          { text: 'It is raining now.（英文一定要有主詞，天氣用 It）', correct: true, explain: '答對了！英文句子不能沒有主詞，談天氣和時間用 It 當主詞。' },
          { text: 'Rain is now.', correct: false, explain: '這樣沒有表達「正在下」的進行意思，語意不通。' },
          { text: 'Is rain now.', correct: false, explain: '依舊沒有正確的主詞與動詞排列。' }
        ]
      },
      {
        wrongSentence: 'I play in the park basketball every day.',
        prompt: '小豆想說「我每天在公園打籃球」，哪裡排錯了？',
        options: [
          { text: 'I play basketball in the park every day.（受詞緊跟動詞，再放地點、時間）', correct: true, explain: '正確！順序是主詞、動詞、受詞、地點、時間。' },
          { text: 'I basketball play in the park every day.', correct: false, explain: '受詞要放在動詞後面，不是前面。' },
          { text: 'I in the park play basketball every day.', correct: false, explain: '地點不能夾在主詞和動詞中間。' }
        ]
      }
    ],
    mantra: '主詞動詞缺一不可，受詞跟著動詞，地點先、時間後！'
  },
  {
    id: 'pronouns',
    grade: 0,
    gradeLabel: '基礎',
    title: '人稱代名詞（主格、所有格、受格）',
    summary: 'I、my、me 差在哪？看它在句子裡站什麼位置！',
    formula: '主格：I / you / he / she / it / we / they  ｜  所有格：my / your / his / her / its / our / their  ｜  受格：me / you / him / her / it / us / them',
    keyPoints: [
      '主格放在動詞前面當「主詞」：She is my friend.（她是我的朋友）。',
      '所有格放在名詞前面表示「誰的」：my book、her bag、their dog。所有格後面一定要接名詞。',
      '受格放在動詞或介系詞後面當「受詞」：I like her.、Help me.、Look at them.。'
    ],
    examples: [
      { en: 'She is my teacher, and I like her.', zh: '她是我的老師，而且我喜歡她。' },
      { en: 'They love their dog, and we help them.', zh: '他們愛他們的狗，而我們幫助他們。' }
    ],
    xiaodouQuestion: '小老師！I、my、me 都是「我」，我什麼時候該用哪一個？為什麼 "Her is my friend" 是錯的？',
    hintChips: ['主格當主詞', '所有格後面接名詞', '受格放在動詞後面'],
    conceptGroups: [
      {
        label: '主格當主詞（放在動詞前面）',
        keywords: ['主格', '主詞', '動詞前', '做動作的人']
      },
      {
        label: '所有格表示「誰的」，後面接名詞',
        keywords: ['所有格', '的', '擁有', '後面接名詞', '名詞前']
      },
      {
        label: '受格放在動詞或介系詞後面當受詞',
        keywords: ['受格', '受詞', '動詞後', '介系詞後', '被']
      }
    ],
    mistakes: [
      {
        wrongSentence: 'Her is my best friend.',
        prompt: '小豆想說「她是我最好的朋友」，主詞用錯了！',
        options: [
          { text: 'She is my best friend.（當主詞要用主格 She）', correct: true, explain: '沒錯！Her 是受格或所有格，當主詞要用主格 She。' },
          { text: 'Hers is my best friend.', correct: false, explain: 'Hers 是「她的東西」，不能當「她」這個人。' },
          { text: 'Her are my best friend.', correct: false, explain: '主詞還是不能用 Her，而且 be 動詞也不對。' }
        ]
      },
      {
        wrongSentence: 'I like they very much.',
        prompt: '小豆想說「我很喜歡他們」，動詞後面該用哪一種？',
        options: [
          { text: 'I like them very much.（動詞後面要用受格 them）', correct: true, explain: '正確！like 後面是受詞，要用受格 them。' },
          { text: 'I like their very much.', correct: false, explain: 'their 是所有格，後面一定要接名詞。' },
          { text: 'I likes they very much.', correct: false, explain: '主詞是 I，動詞不加 s，而且 they 也還是用錯。' }
        ]
      }
    ],
    mantra: '主格當主詞，所有格後接名詞，受格跟在動詞後！'
  },
  {
    id: 'articles',
    grade: 0,
    gradeLabel: '基礎',
    title: '冠詞 a / an / the',
    summary: 'a 還是 an？看「發音」不是看字母；the 用在大家都知道的東西！',
    formula: 'a + 子音發音開頭  ｜  an + 母音發音開頭  ｜  the + 特定、已經提過的人事物',
    keyPoints: [
      'a / an 表示「一個」，用在第一次提到、不特定的單數可數名詞（a dog）。複數和不可數名詞不加 a / an。',
      'a 用在「子音發音」前面（a book），an 用在「母音發音」前面（an apple, an hour）。要看發音，不是看字母：honest 的 h 不發音，所以是 an honest boy。',
      'the 用在特定、雙方都知道或再次提到的東西（I have a dog. The dog is cute.）。球類運動、三餐前面通常不加冠詞（play baseball, have lunch），樂器前要加 the（play the piano）。'
    ],
    examples: [
      { en: 'I have a cat and an umbrella.', zh: '我有一隻貓和一把雨傘。' },
      { en: 'I saw a movie, and the movie was great.', zh: '我看了一部電影，那部電影很棒。' }
    ],
    xiaodouQuestion: '小老師！a 和 an 要怎麼分？還有 the 又是什麼時候才用呢？',
    hintChips: ['a接子音發音', 'an接母音發音', '看發音不看字母', 'the指特定的'],
    conceptGroups: [
      {
        label: 'a / an 表示「一個」、不特定',
        keywords: ['一個', '不特定', '第一次', '單數']
      },
      {
        label: 'a 接子音發音、an 接母音發音',
        keywords: ['母音', '子音', '發音', 'aeiou']
      },
      {
        label: 'the 用在特定或再次提到的東西',
        keywords: ['特定', '再次', '已經', '指定', '雙方都知道', '那個']
      }
    ],
    mistakes: [
      {
        wrongSentence: 'She is a honest girl.',
        prompt: '小豆想說「她是一個誠實的女孩」，冠詞要換成什麼？',
        options: [
          { text: 'She is an honest girl.（honest 的 h 不發音，是母音發音，用 an）', correct: true, explain: '答對了！冠詞看發音，honest 開頭是母音 /o/，所以用 an。' },
          { text: 'She is the honest girl.', correct: false, explain: '這裡不是特定的某個女孩，不用 the。' },
          { text: 'She is honest girl.', correct: false, explain: '單數可數名詞前面不能漏掉冠詞。' }
        ]
      },
      {
        wrongSentence: 'I play the basketball after school.',
        prompt: '小豆想說「我放學後打籃球」，哪裡多了字？',
        options: [
          { text: 'I play basketball after school.（球類運動前面不加冠詞）', correct: true, explain: '正確！球類運動前面不加 the 也不加 a。' },
          { text: 'I play a basketball after school.', correct: false, explain: '球類運動名稱前面不加 a。' },
          { text: 'I play basketballs after school.', correct: false, explain: '球類運動名稱不用變複數。' }
        ]
      }
    ],
    mantra: 'a 子音 an 母音看發音，特定再提用 the，球類三餐不加冠詞！'
  },
  {
    id: 'demonstratives',
    grade: 0,
    gradeLabel: '基礎',
    title: '指示代名詞（this / that / these / those）',
    summary: '近用 this/these，遠用 that/those，單複數還要配對 is/are！',
    formula: 'This / That + is + 單數  ｜  These / Those + are + 複數',
    keyPoints: [
      'this（這個）和 these（這些）指「近處」的東西；that（那個）和 those（那些）指「遠處」的東西。',
      'this / that 是單數，後面配 is；these / those 是複數，後面配 are，名詞也要用複數。',
      '問答句型：What is this? It is a pen.（單數用 it）；What are those? They are books.（複數用 they）。'
    ],
    examples: [
      { en: 'This is my bag, and that is your bag.', zh: '這是我的包包，那是你的包包。' },
      { en: 'These are my shoes, and those are your shoes.', zh: '這些是我的鞋子，那些是你的鞋子。' }
    ],
    xiaodouQuestion: '小老師！this 和 that 差在哪？為什麼 "These is my pencils" 不對？',
    hintChips: ['近用this these', '遠用that those', '單數配is', '複數配are'],
    conceptGroups: [
      {
        label: '近處用 this/these，遠處用 that/those',
        keywords: ['近', '遠', '距離']
      },
      {
        label: '單數用 this/that，複數用 these/those',
        keywords: ['單數', '複數']
      },
      {
        label: 'be 動詞要跟著單複數（is / are）',
        keywords: ['be動詞', 'be 動詞', '配', '跟著', 'are']
      }
    ],
    mistakes: [
      {
        wrongSentence: 'These is my pencils.',
        prompt: '小豆想說「這些是我的鉛筆」，be 動詞選錯了！',
        options: [
          { text: 'These are my pencils.（These 是複數，be 動詞用 are）', correct: true, explain: '答對！these 和 those 是複數，要配 are。' },
          { text: 'This are my pencils.', correct: false, explain: 'This 是單數，不能配 are。' },
          { text: 'These am my pencils.', correct: false, explain: 'am 只能搭配 I。' }
        ]
      },
      {
        wrongSentence: 'Look at this two boys over there.',
        prompt: '小豆想說「看那邊的那兩個男孩」，指示詞哪裡錯？',
        options: [
          { text: 'Look at those two boys over there.（男孩是複數且距離遠，用 those）', correct: true, explain: '正確！複數 + 距離遠，用 those。' },
          { text: 'Look at these two boys over there.', correct: false, explain: 'these 是指近處，但 over there 表示遠處。' },
          { text: 'Look at that two boys over there.', correct: false, explain: 'that 是單數，後面不能接 two boys。' }
        ]
      }
    ],
    mantra: '近用 this these，遠用 that those，單複數配 is are！'
  },
  {
    id: 'be-negative-question',
    grade: 0,
    gradeLabel: '基礎',
    title: 'be 動詞的否定句與疑問句',
    summary: '否定在後面加 not，疑問把 be 移到最前面，回答也要用 be！',
    formula: '否定：主詞 + am / is / are + not  ｜  疑問：Am / Is / Are + 主詞 ...?',
    keyPoints: [
      '否定句：在 be 動詞後面加 not（is not = isn\'t，are not = aren\'t）。I am not 不能縮寫成 amn\'t。',
      '疑問句：把 be 動詞移到句首（You are tired. -> Are you tired?）。',
      '簡答要用 be 動詞，而且主詞改成代名詞：Is Tom a student? Yes, he is. / No, he isn\'t.。回答 Yes 時不縮寫（不說 Yes, he\'s.）。'
    ],
    examples: [
      { en: 'She is not at home.', zh: '她不在家。' },
      { en: 'Are you a student? Yes, I am.', zh: '你是學生嗎？是的，我是。' }
    ],
    xiaodouQuestion: '小老師！be 動詞的句子怎麼變成否定和問句？問 "Are you hungry?" 要怎麼回答才對？',
    hintChips: ['否定在be後面加not', '疑問be移到句首', '回答要用be動詞', '簡答用代名詞'],
    conceptGroups: [
      {
        label: '否定句：be 動詞後面加 not',
        keywords: ['not', '否定', '後面加']
      },
      {
        label: '疑問句：be 動詞移到句首',
        keywords: ['句首', '移到', '疑問', '最前面', '前面']
      },
      {
        label: '簡答要用 be 動詞與代名詞',
        keywords: ['簡答', '回答', 'yes', 'no', '代名詞']
      }
    ],
    mistakes: [
      {
        wrongSentence: 'I not am tired today.',
        prompt: '小豆想說「我今天不累」，not 放錯位置了！',
        options: [
          { text: 'I am not tired today.（not 放在 be 動詞後面）', correct: true, explain: '答對！否定就是在 be 動詞後面加 not。' },
          { text: 'I not tired today.', correct: false, explain: '少了 be 動詞 am。' },
          { text: 'I don\'t am tired today.', correct: false, explain: 'be 動詞不需要借 don\'t。' }
        ]
      },
      {
        wrongSentence: 'Are you hungry? Yes, I do.',
        prompt: '小豆回答「是的，我餓了」，回答哪裡錯？',
        options: [
          { text: 'Yes, I am.（問句用 Are，回答也要用 be 動詞 am）', correct: true, explain: '正確！怎麼問就怎麼答，be 動詞問句要用 be 動詞回答。' },
          { text: 'Yes, you are.', correct: false, explain: '回答的人是 I，不是 you。' },
          { text: 'Yes, I am not.', correct: false, explain: 'Yes 後面不能接 not。' }
        ]
      }
    ],
    mantra: 'be 否定後面加 not，疑問 be 跑句首，怎麼問就怎麼答！'
  },
  {
    id: 'do-does-negative-question',
    grade: 0,
    gradeLabel: '基礎',
    title: '一般動詞的否定句與疑問句（do / does）',
    summary: '一般動詞不能直接加 not，要先借 do 或 does 來幫忙！',
    formula: '否定：主詞 + do / does + not + 原形動詞  ｜  疑問：Do / Does + 主詞 + 原形動詞 ...?',
    keyPoints: [
      '一般動詞不能直接加 not，要借助動詞 do 或 does 來造否定句和疑問句。',
      '主詞是 I / you / we / they 用 do（don\'t），主詞是 he / she / it 或單數名詞用 does（doesn\'t）。',
      '借了 do / does 之後，後面的動詞要用「原形」。簡答也用 do / does：Does she like cats? Yes, she does. / No, she doesn\'t.。'
    ],
    examples: [
      { en: 'I don\'t like carrots.', zh: '我不喜歡紅蘿蔔。' },
      { en: 'Does she play tennis? Yes, she does.', zh: '她打網球嗎？是的，她打。' }
    ],
    xiaodouQuestion: '小老師！為什麼 "I not like milk" 不對？一般動詞的否定句和問句該怎麼造？',
    hintChips: ['一般動詞借do/does', '三單用does', '借完後動詞用原形', '簡答也用do/does'],
    conceptGroups: [
      {
        label: '一般動詞要借 do / does 幫忙',
        keywords: ['借', '助動詞', '幫忙', 'do', 'does']
      },
      {
        label: '三單用 does，其他用 do',
        keywords: ['三單', '他', '她', '單數', 'does']
      },
      {
        label: '借了之後動詞回原形',
        keywords: ['原形', '還原', '不加s', '不加 s']
      }
    ],
    mistakes: [
      {
        wrongSentence: 'I not like milk.',
        prompt: '小豆想說「我不喜歡牛奶」，否定句怎麼改？',
        options: [
          { text: 'I don\'t like milk.（一般動詞要借 don\'t）', correct: true, explain: '答對！一般動詞的否定要借 do not（don\'t）。' },
          { text: 'I am not like milk.', correct: false, explain: 'be 動詞與一般動詞不能同時使用。' },
          { text: 'I no like milk.', correct: false, explain: '英文否定不能直接用 no 放在動詞前面。' }
        ]
      },
      {
        wrongSentence: 'Does he plays soccer?',
        prompt: '小豆想問「他踢足球嗎？」，哪個字要改？',
        options: [
          { text: 'Does he play soccer?（有 Does，動詞回到原形 play）', correct: true, explain: '正確！does 已經負責三單，後面的動詞用原形。' },
          { text: 'Do he plays soccer?', correct: false, explain: 'he 是三單，要用 Does，而且動詞也要用原形。' },
          { text: 'Is he plays soccer?', correct: false, explain: 'plays 是一般動詞，不能和 Is 一起用。' }
        ]
      }
    ],
    mantra: '一般動詞借 do/does，三單用 does，借完動詞回原形！'
  },
  {
    id: 'there-be',
    grade: 0,
    gradeLabel: '基礎',
    title: 'There is / There are 句型',
    summary: '想說「某地有某物」，用 There is / are，而且不能搭配 have！',
    formula: 'There is + 單數 / 不可數名詞  ｜  There are + 複數名詞 + 地點',
    keyPoints: [
      'There is / There are 表示「某處有某物」，這裡的「有」是存在，不用 have。',
      'be 動詞要看「後面的名詞」：單數或不可數用 is，複數用 are（There is a pen. / There are two pens.）。',
      '否定在 be 後面加 not：There isn\'t... / There aren\'t...；疑問句把 be 移到 There 前面：Is there a bank near here? Yes, there is.。'
    ],
    examples: [
      { en: 'There is a cat under the table.', zh: '桌子下面有一隻貓。' },
      { en: 'There are three apples in the box.', zh: '箱子裡有三顆蘋果。' }
    ],
    xiaodouQuestion: '小老師！中文說「桌上有兩本書」，為什麼英文不能寫 "There have two books"？is 和 are 怎麼選？',
    hintChips: ['There be表示有', 'be看後面的名詞', '不能和have一起用', '疑問把be移到前面'],
    conceptGroups: [
      {
        label: 'There be 表示「某處有某物」',
        keywords: ['there', '有', '存在', '某處']
      },
      {
        label: 'be 動詞看後面的名詞（單數 is、複數 are）',
        keywords: ['單數', '複數', '後面的名詞', '名詞']
      },
      {
        label: '不能和 have 一起使用',
        keywords: ['have', '不能', '不用', '不可以', '不要']
      }
    ],
    mistakes: [
      {
        wrongSentence: 'There have two books on the desk.',
        prompt: '小豆想說「書桌上有兩本書」，哪裡用錯了？',
        options: [
          { text: 'There are two books on the desk.（表示「有」用 There are，不用 have）', correct: true, explain: '答對了！There be 本身就是「有」，不能再加 have。' },
          { text: 'There is two books on the desk.', correct: false, explain: 'books 是複數，be 動詞要用 are。' },
          { text: 'There has two books on the desk.', correct: false, explain: 'There be 句型裡不使用 has 或 have。' }
        ]
      },
      {
        wrongSentence: 'There is many students in the room.',
        prompt: '小豆想說「教室裡有很多學生」，be 動詞和名詞怎麼改？',
        options: [
          { text: 'There are many students in the room.（students 是複數，用 are）', correct: true, explain: '正確！many 後面是複數名詞，be 動詞用 are。' },
          { text: 'There is many student in the room.', correct: false, explain: 'many 後面要接複數名詞。' },
          { text: 'There are many student in the room.', correct: false, explain: 'be 動詞對了，但 many 後面的名詞要加 s。' }
        ]
      }
    ],
    mantra: 'There be 表示有，be 看後面名詞，有 there 就不用 have！'
  },
  {
    id: 'imperatives',
    grade: 0,
    gradeLabel: '基礎',
    title: '祈使句（命令、請求與建議）',
    summary: '叫別人做事或不要做事，直接用原形動詞開頭，主詞 you 可以省略！',
    formula: '肯定：原形動詞 ...  ｜  否定：Don\'t + 原形動詞  ｜  客氣：Please + 原形動詞',
    keyPoints: [
      '祈使句用來命令、請求或建議，對象是對面的 you，所以「省略主詞」，直接用原形動詞開頭（Open the door.）。',
      '否定在句首加 Don\'t，後面接原形動詞（Don\'t run.）。加 please 會更有禮貌（Please sit down.）。',
      'be 動詞的祈使句用原形 Be（Be quiet! Don\'t be late.）。Let\'s + 原形動詞表示「我們一起……吧」（Let\'s go.）。'
    ],
    examples: [
      { en: 'Please open the door.', zh: '請把門打開。' },
      { en: 'Don\'t run in the hall.', zh: '不要在走廊上跑。' }
    ],
    xiaodouQuestion: '小老師！"Don\'t running" 為什麼不對？還有，叫別人安靜要怎麼說才對？',
    hintChips: ['省略主詞you', '動詞用原形', '否定加Don\'t', 'be動詞用Be'],
    conceptGroups: [
      {
        label: '省略主詞 you，直接用動詞開頭',
        keywords: ['省略', '主詞', 'you', '沒有主詞', '開頭']
      },
      {
        label: '動詞用原形',
        keywords: ['原形', '還原', '不加s', '不加 s']
      },
      {
        label: '否定用 Don\'t，客氣用 please',
        keywords: ['don', '否定', 'please', '禮貌', '不要']
      }
    ],
    mistakes: [
      {
        wrongSentence: 'Don\'t running in the classroom.',
        prompt: '小豆想說「不要在教室裡跑」，Don\'t 後面該用什麼形式？',
        options: [
          { text: 'Don\'t run in the classroom.（Don\'t 後面用原形動詞）', correct: true, explain: '答對！祈使句否定是 Don\'t + 原形動詞。' },
          { text: 'Don\'t to run in the classroom.', correct: false, explain: 'Don\'t 後面不需要加 to。' },
          { text: 'Not run in the classroom.', correct: false, explain: '祈使句的否定要用 Don\'t，不是 Not。' }
        ]
      },
      {
        wrongSentence: 'Please are careful.',
        prompt: '小豆想說「請小心」，be 動詞要怎麼用？',
        options: [
          { text: 'Please be careful.（祈使句的 be 動詞用原形 be）', correct: true, explain: '正確！祈使句裡 be 動詞要用原形 be。' },
          { text: 'Please is careful.', correct: false, explain: '祈使句沒有主詞，be 動詞要用原形，不是 is。' },
          { text: 'Please careful.', correct: false, explain: 'careful 是形容詞，前面要有 be 動詞。' }
        ]
      }
    ],
    mantra: '祈使句省主詞，動詞用原形，否定加 Don\'t，be 也要變 Be！'
  },
  {
    id: 'frequency-adverbs',
    grade: 0,
    gradeLabel: '基礎',
    title: '頻率副詞（always / usually / often / sometimes / never）',
    summary: '多常做這件事？記得頻率副詞的位置：be 動詞後、一般動詞前！',
    formula: 'always (100%) > usually > often > sometimes > seldom > never (0%)',
    keyPoints: [
      '頻率副詞表示「多常做」：always 總是、usually 通常、often 常常、sometimes 有時候、seldom 很少、never 從不。',
      '位置規則：放在 be 動詞或助動詞的「後面」（She is always late.），一般動詞的「前面」（He often plays basketball.）。',
      'never 本身就已經是否定的意思，不能再加 not 或 don\'t。想問頻率可以用 How often...?。'
    ],
    examples: [
      { en: 'She is always on time.', zh: '她總是準時。' },
      { en: 'I usually go to school by bike.', zh: '我通常騎腳踏車上學。' }
    ],
    xiaodouQuestion: '小老師！always 和 often 要放在句子的哪裡？為什麼 "doesn\'t never" 是錯的？',
    hintChips: ['放be動詞後面', '放一般動詞前面', 'never已經是否定', '問頻率用How often'],
    conceptGroups: [
      {
        label: '放在 be 動詞（或助動詞）後面',
        keywords: ['be動詞後', 'be 動詞後', 'be動詞的後', 'be 動詞的後', '後面']
      },
      {
        label: '放在一般動詞前面',
        keywords: ['一般動詞前', '一般動詞的前', '前面']
      },
      {
        label: 'never 本身已經是否定',
        keywords: ['never', '否定', '不用not', '不加not', '不能再加']
      }
    ],
    mistakes: [
      {
        wrongSentence: 'She goes always to school by bus.',
        prompt: '小豆想說「她總是搭公車上學」，always 放錯位置了！',
        options: [
          { text: 'She always goes to school by bus.（頻率副詞放在一般動詞前面）', correct: true, explain: '正確！always 要放在一般動詞 goes 的前面。' },
          { text: 'She goes to always school by bus.', correct: false, explain: 'always 不能放在 to 和名詞中間。' },
          { text: 'She always go to school by bus.', correct: false, explain: '位置對了，但主詞是三單，動詞要用 goes。' }
        ]
      },
      {
        wrongSentence: 'He doesn\'t never eat breakfast.',
        prompt: '小豆想說「他從不吃早餐」，哪裡出現雙重否定？',
        options: [
          { text: 'He never eats breakfast.（never 已含否定，不用 doesn\'t）', correct: true, explain: '答對！never 本身就是否定，直接放在動詞前面就好。' },
          { text: 'He never doesn\'t eat breakfast.', correct: false, explain: '依舊是雙重否定。' },
          { text: 'He never eat breakfast.', correct: false, explain: '主詞是 He，動詞要加 s：eats。' }
        ]
      }
    ],
    mantra: 'be 後一般前，頻率副詞站對位，never 自帶否定！'
  },
  {
    id: 'have-has',
    grade: 0,
    gradeLabel: '基礎',
    title: 'have / has 的用法',
    summary: '擁有就用 have，三單換成 has；借了 does 就換回 have！',
    formula: 'I / you / we / they + have  ｜  he / she / it + has  ｜  don\'t / doesn\'t + have',
    keyPoints: [
      'have 表示「擁有、有」（I have a pen.），也可以表示「吃、喝」（have lunch）。',
      '主詞是三單（he / she / it / 單數名詞）時用 has；其他主詞（I / you / we / they）用 have。',
      '否定和疑問要借 do / does，借了之後 have 要用「原形」，不能再寫成 has（Does she have a pen?）。have / has 不能和 be 動詞同時使用。'
    ],
    examples: [
      { en: 'My brother has a new bike.', zh: '我哥哥有一輛新腳踏車。' },
      { en: 'Do you have any pens?', zh: '你有任何筆嗎？' }
    ],
    xiaodouQuestion: '小老師！have 和 has 怎麼分？為什麼 "Does he has a pen?" 是錯的？',
    hintChips: ['三單用has', '其他主詞用have', '借了does用have', '不能和be動詞一起用'],
    conceptGroups: [
      {
        label: '三單用 has，其他用 have',
        keywords: ['三單', '他', '她', '單數', 'has']
      },
      {
        label: '否定與疑問借 do / does',
        keywords: ['借', 'does', 'doesn', 'do', '助動詞']
      },
      {
        label: '借了之後用原形 have，不和 be 動詞同時用',
        keywords: ['原形', '還原', '不能再', '不能和', 'be']
      }
    ],
    mistakes: [
      {
        wrongSentence: 'She have a beautiful dress.',
        prompt: '小豆想說「她有一件漂亮的洋裝」，動詞形式不對！',
        options: [
          { text: 'She has a beautiful dress.（She 是三單，用 has）', correct: true, explain: '答對！第三人稱單數的 have 要變成 has。' },
          { text: 'She haves a beautiful dress.', correct: false, explain: 'have 的三單形是 has，不是 haves。' },
          { text: 'She is have a beautiful dress.', correct: false, explain: 'be 動詞和 have 不能同時使用。' }
        ]
      },
      {
        wrongSentence: 'Does he has a computer?',
        prompt: '小豆想問「他有電腦嗎？」，has 要怎麼改？',
        options: [
          { text: 'Does he have a computer?（有 Does，have 回到原形）', correct: true, explain: '正確！does 已經負責三單，後面的 have 用原形。' },
          { text: 'Do he have a computer?', correct: false, explain: 'he 是三單，助動詞要用 Does。' },
          { text: 'Does he having a computer?', correct: false, explain: 'Does 後面要接原形，不是 having。' }
        ]
      }
    ],
    mantra: '三單用 has，借了 does 就回 have，擁有別配 be！'
  },
  {
    id: 'possessive-noun',
    grade: 0,
    gradeLabel: '基礎',
    title: '名詞所有格（\'s 與 of）',
    summary: '誰的東西？人用 \'s，複數 s 結尾只加 \'，物品用 of！',
    formula: '人 / 動物：名詞 + \'s + 名詞  ｜  複數 s 結尾：名詞s + \'  ｜  物品：the + 名詞 + of + 名詞',
    keyPoints: [
      '表示「某人的東西」，在人名或名詞後面加 \'s（Tom\'s bike 湯姆的腳踏車）。',
      '複數名詞字尾已經有 s，只要加 \'（the boys\' room）；不規則複數（children, men）要加 \'s（children\'s toys）。',
      '無生命的東西（門、書的封面）通常用 of 來表示（the door of the room）。所有格後面的名詞可以省略：This bike is Tom\'s.。'
    ],
    examples: [
      { en: 'This is Tom\'s bike.', zh: '這是 Tom 的腳踏車。' },
      { en: 'The teachers\' room is on the second floor.', zh: '老師們的辦公室在二樓。' }
    ],
    xiaodouQuestion: '小老師！"Tom bag" 為什麼不行？加 \'s 和用 of 有什麼不一樣？',
    hintChips: ['人用\'s', '複數s結尾只加\'', '物品用of', '不規則複數加\'s'],
    conceptGroups: [
      {
        label: '人或動物用 \'s 表示擁有',
        keywords: ["'s", '所有格', '誰的', '擁有', '的']
      },
      {
        label: '複數 s 結尾只加 \'',
        keywords: ['複數', 's結尾', '只加', '撇號', '字尾']
      },
      {
        label: '物品用 of',
        keywords: ['of', '物品', '東西', '無生命', '門']
      }
    ],
    mistakes: [
      {
        wrongSentence: 'This is the Tom bag.',
        prompt: '小豆想說「這是 Tom 的包包」，怎麼改？',
        options: [
          { text: 'This is Tom\'s bag.（人的東西用 \'s，不加 the）', correct: true, explain: '答對！擁有者後面加 \'s，不需要 the。' },
          { text: 'This is Toms bag.', correct: false, explain: '漏掉了所有格的撇號 \'。' },
          { text: 'This is the bag Tom.', correct: false, explain: '語序錯誤，也沒有表示擁有的 \'s 或 of。' }
        ]
      },
      {
        wrongSentence: 'The door\'s of the room is blue.',
        prompt: '小豆想說「房間的門是藍色的」，哪裡多餘了？',
        options: [
          { text: 'The door of the room is blue.（物品用 of，不加 \'s）', correct: true, explain: '正確！無生命的東西用 of 表示「的」。' },
          { text: 'The room\'s door of is blue.', correct: false, explain: '句型混亂，of 後面少了名詞。' },
          { text: 'The door of room\'s is blue.', correct: false, explain: 'of 的用法不用再加 \'s。' }
        ]
      }
    ],
    mantra: '人用 \'s，複數 s 後只加 \'，東西用 of！'
  }
];

// 依年級排序（Array.prototype.sort 為穩定排序，同年級維持原先順序）
GRAMMAR_UNITS.sort((a, b) => a.grade - b.grade);
