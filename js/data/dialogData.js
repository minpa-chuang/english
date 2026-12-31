/**
 * 日常情境對話題庫
 * lines: { speaker, en, zh }
 * keyPhrases: 可進拼句的關鍵句
 */
export const DIALOG_TOPICS = [
  {
    id: 'dialog-greeting',
    title: '見面問候與自我介紹',
    summary: '打招呼、詢問近況與簡單自我介紹',
    scene: '學校開學第一天，兩位同學初次見面。',
    lines: [
      { speaker: 'Amy', en: 'Hi! Are you new here?', zh: '嗨！你是新來的嗎？' },
      { speaker: 'Ben', en: 'Yes. My name is Ben. Nice to meet you.', zh: '是的。我叫 Ben。很高興認識你。' },
      { speaker: 'Amy', en: 'Nice to meet you, too. I am Amy.', zh: '我也很高興認識你。我是 Amy。' },
      { speaker: 'Ben', en: 'What class are you in?', zh: '你在哪一班？' },
      { speaker: 'Amy', en: 'I am in Class 701. How about you?', zh: '我在 701 班。你呢？' },
      { speaker: 'Ben', en: 'I am in Class 702. Where are you from?', zh: '我在 702 班。你來自哪裡？' },
      { speaker: 'Amy', en: 'I am from Taichung. I like music and sports.', zh: '我來自台中。我喜歡音樂和運動。' },
      { speaker: 'Ben', en: 'Cool! I like basketball. See you later!', zh: '酷！我喜歡籃球。待會見！' },
      { speaker: 'Amy', en: 'See you! Have a nice day.', zh: '待會見！祝你有美好的一天。' },
      { speaker: 'Ben', en: 'You too. Bye!', zh: '你也是。掰掰！' }
    ],
    keyPhrases: [
      { en: 'Nice to meet you.', zh: '很高興認識你。' },
      { en: 'What class are you in?', zh: '你在哪一班？' },
      { en: 'Where are you from?', zh: '你來自哪裡？' },
      { en: 'See you later!', zh: '待會見！' },
      { en: 'Have a nice day.', zh: '祝你有美好的一天。' }
    ]
  },
  {
    id: 'dialog-ordering',
    title: '餐廳點餐',
    summary: '看菜單、點餐、詢問口味與結帳',
    scene: '午餐時間，顧客在餐廳點餐。',
    lines: [
      { speaker: 'Waiter', en: 'Welcome! How many people?', zh: '歡迎光臨！幾位？' },
      { speaker: 'Customer', en: 'Two people, please.', zh: '兩位，謝謝。' },
      { speaker: 'Waiter', en: 'Here is the menu. Are you ready to order?', zh: '這是菜單。可以點餐了嗎？' },
      { speaker: 'Customer', en: 'Yes. I would like a hamburger and fries.', zh: '好。我要漢堡和薯條。' },
      { speaker: 'Waiter', en: 'Anything to drink?', zh: '要喝點什麼嗎？' },
      { speaker: 'Customer', en: 'A glass of orange juice, please.', zh: '請給我一杯橙汁。' },
      { speaker: 'Waiter', en: 'Would you like it spicy?', zh: '要辣的嗎？' },
      { speaker: 'Customer', en: 'No, thanks. Not too spicy.', zh: '不用，謝謝。不要太辣。' },
      { speaker: 'Waiter', en: 'Okay. Please wait a moment.', zh: '好的。請稍等一下。' },
      { speaker: 'Customer', en: 'Excuse me. Could we have the bill?', zh: '不好意思。可以結帳嗎？' },
      { speaker: 'Waiter', en: 'Sure. That will be 320 dollars.', zh: '當然。一共 320 元。' },
      { speaker: 'Customer', en: 'Here you are. Keep the change.', zh: '錢在這裡。不用找了。' },
      { speaker: 'Waiter', en: 'Thank you. Have a nice meal!', zh: '謝謝。用餐愉快！' },
      { speaker: 'Customer', en: 'Thanks. The food was delicious.', zh: '謝謝。食物很好吃。' }
    ],
    keyPhrases: [
      { en: 'Are you ready to order?', zh: '可以點餐了嗎？' },
      { en: 'I would like a hamburger and fries.', zh: '我要漢堡和薯條。' },
      { en: 'A glass of orange juice, please.', zh: '請給我一杯橙汁。' },
      { en: 'Could we have the bill?', zh: '可以結帳嗎？' },
      { en: 'The food was delicious.', zh: '食物很好吃。' }
    ]
  },
  {
    id: 'dialog-directions',
    title: '問路與指路',
    summary: '詢問地點、聽懂方向指示',
    scene: '遊客在街上向路人詢問圖書館怎麼走。',
    lines: [
      { speaker: 'Tourist', en: 'Excuse me. Where is the library?', zh: '不好意思。圖書館在哪裡？' },
      { speaker: 'Local', en: 'It is near the park. Are you walking?', zh: '它在公園附近。你走路嗎？' },
      { speaker: 'Tourist', en: 'Yes. How long does it take?', zh: '是的。要花多久？' },
      { speaker: 'Local', en: 'About ten minutes on foot.', zh: '走路大約十分鐘。' },
      { speaker: 'Tourist', en: 'Could you tell me the way?', zh: '可以告訴我怎麼走嗎？' },
      { speaker: 'Local', en: 'Go straight for two blocks.', zh: '直走兩個路口。' },
      { speaker: 'Local', en: 'Then turn left at the traffic light.', zh: '然後在紅綠燈左轉。' },
      { speaker: 'Local', en: 'The library is next to the post office.', zh: '圖書館在郵局旁邊。' },
      { speaker: 'Tourist', en: 'Is it on the right side?', zh: '它在右側嗎？' },
      { speaker: 'Local', en: 'Yes. You cannot miss it.', zh: '對。你不會錯過的。' },
      { speaker: 'Tourist', en: 'Thank you so much!', zh: '非常感謝！' },
      { speaker: 'Local', en: 'You are welcome. Have a good day!', zh: '不客氣。祝你有美好的一天！' }
    ],
    keyPhrases: [
      { en: 'Excuse me. Where is the library?', zh: '不好意思。圖書館在哪裡？' },
      { en: 'How long does it take?', zh: '要花多久？' },
      { en: 'Go straight for two blocks.', zh: '直走兩個路口。' },
      { en: 'Then turn left at the traffic light.', zh: '然後在紅綠燈左轉。' },
      { en: 'The library is next to the post office.', zh: '圖書館在郵局旁邊。' },
      { en: 'You cannot miss it.', zh: '你不會錯過的。' }
    ]
  },
  {
    id: 'dialog-shopping',
    title: '購物詢價與試穿',
    summary: '詢問價錢、尺寸與試穿衣服',
    scene: '週末在服飾店挑選外套。',
    lines: [
      { speaker: 'Clerk', en: 'Hello! May I help you?', zh: '你好！需要幫忙嗎？' },
      { speaker: 'Shopper', en: 'Yes. I am looking for a jacket.', zh: '是的。我在找一件外套。' },
      { speaker: 'Clerk', en: 'What color do you like?', zh: '你喜歡什麼顏色？' },
      { speaker: 'Shopper', en: 'Blue, please. What size is this?', zh: '藍色的。這件是什麼尺寸？' },
      { speaker: 'Clerk', en: 'It is medium. Would you like to try it on?', zh: '是 M 號。要試穿嗎？' },
      { speaker: 'Shopper', en: 'Yes, please. Where is the fitting room?', zh: '好。試衣間在哪？' },
      { speaker: 'Clerk', en: 'Over there, next to the mirror.', zh: '在那邊，鏡子旁邊。' },
      { speaker: 'Shopper', en: 'It fits well. How much is it?', zh: '很合身。多少錢？' },
      { speaker: 'Clerk', en: 'It is 890 dollars. It is on sale.', zh: '890 元。現在特價。' },
      { speaker: 'Shopper', en: 'Great! Do you take credit cards?', zh: '太好了！可以用信用卡嗎？' },
      { speaker: 'Clerk', en: 'Yes. Cash and cards are both fine.', zh: '可以。現金和卡片都可以。' },
      { speaker: 'Shopper', en: 'I will take it. Thank you.', zh: '我要買這件。謝謝。' },
      { speaker: 'Clerk', en: 'Thank you for shopping with us!', zh: '謝謝惠顧！' },
      { speaker: 'Shopper', en: 'Have a nice day!', zh: '祝你有美好的一天！' }
    ],
    keyPhrases: [
      { en: 'May I help you?', zh: '需要幫忙嗎？' },
      { en: 'I am looking for a jacket.', zh: '我在找一件外套。' },
      { en: 'Would you like to try it on?', zh: '要試穿嗎？' },
      { en: 'How much is it?', zh: '多少錢？' },
      { en: 'It is on sale.', zh: '現在特價。' },
      { en: 'Do you take credit cards?', zh: '可以用信用卡嗎？' }
    ]
  },
  {
    id: 'dialog-classroom',
    title: '課堂用語與請假',
    summary: '上課常用句、請假與請求幫忙',
    scene: '英文課上，學生與老師的互動。',
    lines: [
      { speaker: 'Teacher', en: 'Good morning, class. Please sit down.', zh: '同學們早安。請坐下。' },
      { speaker: 'Students', en: 'Good morning, teacher.', zh: '老師早安。' },
      { speaker: 'Teacher', en: 'Open your books to page twenty.', zh: '把書翻到第二十頁。' },
      { speaker: 'Lisa', en: 'Excuse me. May I borrow a pencil?', zh: '不好意思。我可以借一支鉛筆嗎？' },
      { speaker: 'Tom', en: 'Sure. Here you are.', zh: '當然。給你。' },
      { speaker: 'Teacher', en: 'Who can answer this question?', zh: '誰能回答這個問題？' },
      { speaker: 'Lisa', en: 'I raise my hand. May I try?', zh: '我舉手。我可以試試嗎？' },
      { speaker: 'Teacher', en: 'Yes, Lisa. Go ahead.', zh: '好，Lisa。請說。' },
      { speaker: 'Sam', en: 'Teacher, I do not feel well.', zh: '老師，我覺得不舒服。' },
      { speaker: 'Teacher', en: 'Do you need to see the nurse?', zh: '你需要去看護理師嗎？' },
      { speaker: 'Sam', en: 'Yes. May I leave for a minute?', zh: '是的。我可以離開一下嗎？' },
      { speaker: 'Teacher', en: 'Of course. Take your student ID with you.', zh: '當然。帶著學生證去。' },
      { speaker: 'Sam', en: 'Thank you, teacher.', zh: '謝謝老師。' },
      { speaker: 'Teacher', en: 'Please turn in your homework tomorrow.', zh: '請明天繳交作業。' }
    ],
    keyPhrases: [
      { en: 'Please sit down.', zh: '請坐下。' },
      { en: 'Open your books to page twenty.', zh: '把書翻到第二十頁。' },
      { en: 'May I borrow a pencil?', zh: '我可以借一支鉛筆嗎？' },
      { en: 'Who can answer this question?', zh: '誰能回答這個問題？' },
      { en: 'May I leave for a minute?', zh: '我可以離開一下嗎？' },
      { en: 'Please turn in your homework tomorrow.', zh: '請明天繳交作業。' }
    ]
  }
];

export function getDialogTopic(id) {
  return DIALOG_TOPICS.find((t) => t.id === id) || null;
}

export function getDialogKeyPhrasesForTiles() {
  const list = [];
  DIALOG_TOPICS.forEach((topic) => {
    topic.keyPhrases.forEach((p) => {
      list.push({ unitId: topic.id, en: p.en, zh: p.zh });
    });
  });
  return list;
}
