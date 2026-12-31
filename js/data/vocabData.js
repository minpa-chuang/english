/**
 * 主題單字／片語題庫
 * words: { id, en, zh, pos, example }
 * keyPhrases: 可進拼句練習的關鍵句 [{ en, zh }]
 */
function w(en, zh, pos, example) {
  return { id: en.toLowerCase().replace(/[^a-z0-9]+/g, '-'), en, zh, pos, example, audioText: en };
}

export const VOCAB_TOPICS = [
  {
    id: 'vocab-school',
    title: '校園生活',
    summary: '科目、教室用品與校園作息必備字',
    words: [
      w('subject', '科目', 'n.', 'Math is my favorite subject.'),
      w('timetable', '課表', 'n.', 'Check your timetable every morning.'),
      w('homework', '功課／作業', 'n.', 'I finish my homework after dinner.'),
      w('exam', '考試', 'n.', 'We have an English exam tomorrow.'),
      w('classroom', '教室', 'n.', 'Please keep the classroom clean.'),
      w('blackboard', '黑板', 'n.', 'The teacher writes on the blackboard.'),
      w('textbook', '教科書', 'n.', 'Open your textbook to page ten.'),
      w('notebook', '筆記本', 'n.', 'Write the new words in your notebook.'),
      w('eraser', '橡皮擦', 'n.', 'Can I borrow your eraser?'),
      w('ruler', '尺', 'n.', 'Use a ruler to draw a straight line.'),
      w('pencil case', '鉛筆盒', 'n.', 'My pencil case is in my bag.'),
      w('backpack', '背包', 'n.', 'This backpack is too heavy.'),
      w('recess', '下課休息', 'n.', 'We play dodge ball at recess.'),
      w('library', '圖書館', 'n.', 'She studies in the library.'),
      w('gym', '體育館', 'n.', 'PE class is in the gym.'),
      w('cafeteria', '餐廳／食堂', 'n.', 'Lunch is served in the cafeteria.'),
      w('principal', '校長', 'n.', 'The principal spoke at the assembly.'),
      w('classmate', '同學', 'n.', 'My classmates are very friendly.'),
      w('attendance', '出席', 'n.', 'Please take attendance now.'),
      w('absent', '缺席的', 'adj.', 'Tom was absent yesterday.'),
      w('late', '遲到的', 'adj.', 'Do not be late for class.'),
      w('pass', '及格／通過', 'v.', 'I hope I can pass the test.'),
      w('fail', '不及格／失敗', 'v.', 'He failed the math quiz.'),
      w('project', '專題／企劃', 'n.', 'Our science project is due Friday.'),
      w('presentation', '報告／簡報', 'n.', 'She gave a clear presentation.'),
      w('uniform', '制服', 'n.', 'We wear a school uniform.'),
      w('locker', '置物櫃', 'n.', 'Put your bag in the locker.'),
      w('bell', '鐘聲', 'n.', 'The bell rings at eight.')
    ],
    keyPhrases: [
      { en: 'Open your textbook to page ten.', zh: '把教科書翻到第十頁。' },
      { en: 'I finish my homework after dinner.', zh: '我晚餐後寫完功課。' },
      { en: 'Do not be late for class.', zh: '上課不要遲到。' },
      { en: 'We have an English exam tomorrow.', zh: '我們明天有英文考試。' },
      { en: 'Can I borrow your eraser?', zh: '我可以借你的橡皮擦嗎？' },
      { en: 'She studies in the library.', zh: '她在圖書館讀書。' }
    ]
  },
  {
    id: 'vocab-family',
    title: '家庭與人物',
    summary: '親屬、外貌與個性形容詞',
    words: [
      w('parents', '父母', 'n.', 'My parents work hard every day.'),
      w('grandparents', '祖父母', 'n.', 'I visit my grandparents on Sundays.'),
      w('cousin', '表／堂兄弟姊妹', 'n.', 'My cousin lives in Kaohsiung.'),
      w('uncle', '叔叔／伯父／舅舅', 'n.', 'My uncle is a doctor.'),
      w('aunt', '阿姨／姑姑／伯母', 'n.', 'Aunt Mary makes great cookies.'),
      w('nephew', '姪子／外甥', 'n.', 'Her nephew is five years old.'),
      w('niece', '姪女／外甥女', 'n.', 'This gift is for my niece.'),
      w('neighbor', '鄰居', 'n.', 'Our neighbor is very kind.'),
      w('tall', '高的', 'adj.', 'My brother is tall and thin.'),
      w('short', '矮的／短的', 'adj.', 'She has short black hair.'),
      w('slim', '苗條的', 'adj.', 'He looks slim after exercise.'),
      w('handsome', '英俊的', 'adj.', 'That actor is handsome.'),
      w('pretty', '漂亮的', 'adj.', 'She looks pretty in the dress.'),
      w('friendly', '友善的', 'adj.', 'Our teacher is friendly.'),
      w('shy', '害羞的', 'adj.', 'The shy boy sat quietly.'),
      w('funny', '好笑的／有趣的', 'adj.', 'He tells funny stories.'),
      w('hard-working', '勤奮的', 'adj.', 'She is a hard-working student.'),
      w('honest', '誠實的', 'adj.', 'An honest friend tells the truth.'),
      w('patient', '有耐心的', 'adj.', 'Please be patient with kids.'),
      w('outgoing', '外向的', 'adj.', 'Outgoing people make friends easily.'),
      w('serious', '認真的／嚴肅的', 'adj.', 'He looks serious in class.'),
      w('twins', '雙胞胎', 'n.', 'The twins look the same.'),
      w('only child', '獨生子女', 'n.', 'I am an only child.'),
      w('relative', '親戚', 'n.', 'Many relatives came to the wedding.'),
      w('appearance', '外貌', 'n.', 'Do not judge by appearance.'),
      w('personality', '個性', 'n.', 'She has a warm personality.')
    ],
    keyPhrases: [
      { en: 'My parents work hard every day.', zh: '我父母每天都很努力工作。' },
      { en: 'My cousin lives in Kaohsiung.', zh: '我的表親住在高雄。' },
      { en: 'Our teacher is friendly.', zh: '我們的老師很友善。' },
      { en: 'She has short black hair.', zh: '她有一頭黑色短髮。' },
      { en: 'I am an only child.', zh: '我是獨生子女。' },
      { en: 'Please be patient with kids.', zh: '請對孩子有耐心。' }
    ]
  },
  {
    id: 'vocab-food',
    title: '食物與餐廳',
    summary: '餐點、飲料與點餐常用語',
    words: [
      w('menu', '菜單', 'n.', 'May I see the menu?'),
      w('order', '點餐／訂單', 'v./n.', 'I would like to order soup.'),
      w('bill', '帳單', 'n.', 'Could we have the bill?'),
      w('waiter', '男服務生', 'n.', 'The waiter brought our drinks.'),
      w('waitress', '女服務生', 'n.', 'Ask the waitress for water.'),
      w('appetizer', '前菜', 'n.', 'We shared an appetizer.'),
      w('main course', '主菜', 'n.', 'The main course looks delicious.'),
      w('dessert', '甜點', 'n.', 'Ice cream is my favorite dessert.'),
      w('beverage', '飲料', 'n.', 'What beverage do you want?'),
      w('spicy', '辣的', 'adj.', 'This dish is too spicy for me.'),
      w('sour', '酸的', 'adj.', 'Lemons taste sour.'),
      w('salty', '鹹的', 'adj.', 'The soup is a little salty.'),
      w('sweet', '甜的', 'adj.', 'These cookies are sweet.'),
      w('fried', '油炸的', 'adj.', 'I like fried chicken.'),
      w('steamed', '清蒸的', 'adj.', 'Steamed fish is healthy.'),
      w('vegetarian', '素食者／素食的', 'n./adj.', 'Is there a vegetarian option?'),
      w('allergy', '過敏', 'n.', 'I have a peanut allergy.'),
      w('delicious', '美味的', 'adj.', 'The noodles are delicious.'),
      w('thirsty', '口渴的', 'adj.', 'I am thirsty after PE.'),
      w('hungry', '飢餓的', 'adj.', 'We are hungry for lunch.'),
      w('snack', '點心', 'n.', 'Fruit is a healthy snack.'),
      w('breakfast', '早餐', 'n.', 'I eat breakfast at seven.'),
      w('recipe', '食譜', 'n.', 'Mom followed a new recipe.'),
      w('ingredient', '食材／原料', 'n.', 'Buy the ingredients first.'),
      w('chopsticks', '筷子', 'n.', 'Can you use chopsticks?'),
      w('napkin', '餐巾紙', 'n.', 'Please pass me a napkin.'),
      w('takeout', '外帶', 'n.', 'We ordered takeout tonight.'),
      w('reservation', '訂位', 'n.', 'I made a reservation for two.')
    ],
    keyPhrases: [
      { en: 'May I see the menu?', zh: '我可以看菜單嗎？' },
      { en: 'I would like to order soup.', zh: '我想點湯。' },
      { en: 'Could we have the bill?', zh: '可以請結帳嗎？' },
      { en: 'This dish is too spicy for me.', zh: '這道菜對我來說太辣了。' },
      { en: 'Is there a vegetarian option?', zh: '有素食選項嗎？' },
      { en: 'I made a reservation for two.', zh: '我訂了兩人的位子。' }
    ]
  },
  {
    id: 'vocab-transport',
    title: '交通與地點',
    summary: '交通工具、方向與公共場所',
    words: [
      w('subway', '捷運／地鐵', 'n.', 'Take the subway to Taipei Main Station.'),
      w('bus stop', '公車站', 'n.', 'Wait for me at the bus stop.'),
      w('train station', '火車站', 'n.', 'The train station is crowded.'),
      w('airport', '機場', 'n.', 'We arrived at the airport early.'),
      w('ticket', '票', 'n.', 'I bought a round-trip ticket.'),
      w('fare', '車資／票價', 'n.', 'How much is the bus fare?'),
      w('transfer', '轉乘', 'v./n.', 'Transfer at the next station.'),
      w('platform', '月台', 'n.', 'The train is on platform three.'),
      w('traffic jam', '塞車', 'n.', 'There is a traffic jam downtown.'),
      w('crosswalk', '行人穿越道', 'n.', 'Use the crosswalk to cross.'),
      w('traffic light', '紅綠燈', 'n.', 'Stop at the red traffic light.'),
      w('direction', '方向', 'n.', 'Can you give me directions?'),
      w('straight', '直直地', 'adv.', 'Go straight for two blocks.'),
      w('turn left', '左轉', 'v.', 'Turn left at the corner.'),
      w('turn right', '右轉', 'v.', 'Turn right after the bank.'),
      w('intersection', '十字路口', 'n.', 'Meet me at the intersection.'),
      w('museum', '博物館', 'n.', 'The museum opens at nine.'),
      w('hospital', '醫院', 'n.', 'Take him to the hospital.'),
      w('post office', '郵局', 'n.', 'Is there a post office nearby?'),
      w('convenience store', '便利商店', 'n.', 'Buy water at the convenience store.'),
      w('department store', '百貨公司', 'n.', 'We shopped at the department store.'),
      w('parking lot', '停車場', 'n.', 'The parking lot is full.'),
      w('bridge', '橋', 'n.', 'Walk across the bridge.'),
      w('downtown', '市區', 'n./adv.', 'They work downtown.'),
      w('suburb', '郊區', 'n.', 'I live in the suburbs.'),
      w('map', '地圖', 'n.', 'Check the map on your phone.'),
      w('passenger', '乘客', 'n.', 'Passengers must wear seat belts.'),
      w('driver', '司機／駕駛', 'n.', 'The driver stopped carefully.')
    ],
    keyPhrases: [
      { en: 'Take the subway to Taipei Main Station.', zh: '搭捷運到台北車站。' },
      { en: 'Go straight for two blocks.', zh: '直走兩個路口。' },
      { en: 'Turn left at the corner.', zh: '在轉角左轉。' },
      { en: 'Is there a post office nearby?', zh: '附近有郵局嗎？' },
      { en: 'How much is the bus fare?', zh: '公車票價多少錢？' },
      { en: 'There is a traffic jam downtown.', zh: '市區塞車了。' }
    ]
  },
  {
    id: 'vocab-feelings',
    title: '情緒與健康',
    summary: '情緒、身體狀況與求助用語',
    words: [
      w('happy', '開心的', 'adj.', 'I feel happy today.'),
      w('sad', '難過的', 'adj.', 'She looks sad after the news.'),
      w('angry', '生氣的', 'adj.', 'Do not get angry so easily.'),
      w('worried', '擔心的', 'adj.', 'I am worried about the exam.'),
      w('excited', '興奮的', 'adj.', 'We are excited about the trip.'),
      w('bored', '無聊的', 'adj.', 'He felt bored in the long meeting.'),
      w('nervous', '緊張的', 'adj.', 'I get nervous before tests.'),
      w('surprised', '驚訝的', 'adj.', 'She was surprised by the gift.'),
      w('tired', '疲倦的', 'adj.', 'I am tired after PE class.'),
      w('sick', '生病的', 'adj.', 'He stayed home because he was sick.'),
      w('fever', '發燒', 'n.', 'She has a high fever.'),
      w('cough', '咳嗽', 'n./v.', 'His cough is getting worse.'),
      w('sore throat', '喉嚨痛', 'n.', 'I have a sore throat.'),
      w('headache', '頭痛', 'n.', 'This noise gives me a headache.'),
      w('stomachache', '胃痛／肚子痛', 'n.', 'He has a stomachache.'),
      w('medicine', '藥', 'n.', 'Take the medicine after meals.'),
      w('doctor', '醫生', 'n.', 'You should see a doctor.'),
      w('nurse', '護理師', 'n.', 'The nurse checked my temperature.'),
      w('appointment', '預約', 'n.', 'I made a dentist appointment.'),
      w('rest', '休息', 'v./n.', 'You need more rest.'),
      w('hurt', '疼痛／受傷', 'v.', 'My knee hurts when I run.'),
      w('injury', '傷／傷害', 'n.', 'The injury needs ice.'),
      w('help', '幫助', 'v./n.', 'Please help me carry this.'),
      w('emergency', '緊急情況', 'n.', 'Call 119 in an emergency.'),
      w('calm', '冷靜的', 'adj.', 'Stay calm and breathe slowly.'),
      w('confident', '有自信的', 'adj.', 'She feels confident now.'),
      w('lonely', '寂寞的', 'adj.', 'He felt lonely in the new city.'),
      w('relaxed', '放鬆的', 'adj.', 'Music makes me relaxed.')
    ],
    keyPhrases: [
      { en: 'I am worried about the exam.', zh: '我擔心這次考試。' },
      { en: 'We are excited about the trip.', zh: '我們對這趟旅行感到興奮。' },
      { en: 'You should see a doctor.', zh: '你應該去看醫生。' },
      { en: 'I have a sore throat.', zh: '我喉嚨痛。' },
      { en: 'Please help me carry this.', zh: '請幫我拿這個。' },
      { en: 'Stay calm and breathe slowly.', zh: '保持冷靜，慢慢呼吸。' }
    ]
  },
  {
    id: 'vocab-confusable',
    title: '易混淆字',
    summary: '國中常考易混動詞與相近字',
    words: [
      w('borrow', '借入', 'v.', 'May I borrow your pen?'),
      w('lend', '借出', 'v.', 'I can lend you my book.'),
      w('bring', '帶來', 'v.', 'Please bring your lunch tomorrow.'),
      w('take', '帶走／花費', 'v.', 'Take an umbrella with you.'),
      w('listen', '聽（有意注意）', 'v.', 'Listen to the teacher carefully.'),
      w('hear', '聽見', 'v.', 'Did you hear that noise?'),
      w('look', '看（注視）', 'v.', 'Look at the blackboard.'),
      w('see', '看見／了解', 'v.', 'I see a bird in the tree.'),
      w('watch', '觀看', 'v.', 'We watch a movie on Friday.'),
      w('say', '說（內容）', 'v.', 'What did she say?'),
      w('tell', '告訴', 'v.', 'Please tell me the truth.'),
      w('speak', '說話／演說', 'v.', 'Can you speak English?'),
      w('talk', '談話', 'v.', 'They talk about sports.'),
      w('make', '製作／使成為', 'v.', 'I make a cake for Mom.'),
      w('do', '做（事情／作業）', 'v.', 'Do your homework first.'),
      w('wear', '穿著（狀態）', 'v.', 'She wears glasses.'),
      w('put on', '穿上（動作）', 'v.', 'Put on your jacket.'),
      w('find', '找到', 'v.', 'I found my keys.'),
      w('look for', '尋找', 'v.', 'I am looking for my bag.'),
      w('forget', '忘記', 'v.', 'Do not forget your homework.'),
      w('leave', '離開／遺忘留下', 'v.', 'I left my phone at home.'),
      w('hope', '希望', 'v.', 'I hope you feel better.'),
      w('wish', '祝願／希望（較難）', 'v.', 'I wish you a happy birthday.'),
      w('spend', '花費（時間／金錢）', 'v.', 'I spend two hours reading.'),
      w('cost', '花費（物作主詞）', 'v.', 'The ticket costs 200 dollars.'),
      w('raise', '舉起／養育', 'v.', 'Raise your hand to ask.'),
      w('rise', '升起／上升', 'v.', 'The sun rises in the east.'),
      w('remember', '記得', 'v.', 'Remember to lock the door.')
    ],
    keyPhrases: [
      { en: 'May I borrow your pen?', zh: '我可以借你的筆嗎？' },
      { en: 'I can lend you my book.', zh: '我可以借書給你。' },
      { en: 'Listen to the teacher carefully.', zh: '仔細聽老師說話。' },
      { en: 'Please tell me the truth.', zh: '請告訴我實話。' },
      { en: 'Do your homework first.', zh: '先做你的功課。' },
      { en: 'The sun rises in the east.', zh: '太陽從東邊升起。' },
      { en: 'I left my phone at home.', zh: '我把手機忘在家了。' },
      { en: 'Raise your hand to ask.', zh: '要問問題請舉手。' }
    ]
  }
];

export function getVocabTopic(id) {
  return VOCAB_TOPICS.find((t) => t.id === id) || null;
}

/** 匯出所有可拼句的關鍵句（含 unitId） */
export function getVocabKeyPhrasesForTiles() {
  const list = [];
  VOCAB_TOPICS.forEach((topic) => {
    topic.keyPhrases.forEach((p) => {
      list.push({ unitId: topic.id, en: p.en, zh: p.zh });
    });
    // 也把例句加入拼句池（去重由合併端處理）
    topic.words.forEach((word) => {
      if (word.example) list.push({ unitId: topic.id, en: word.example, zh: `${word.en}｜${word.zh}` });
    });
  });
  return list;
}
