import { EXTRA_RAW } from './sentenceTilesExtra.js';
import { getVocabKeyPhrasesForTiles } from './vocabData.js';
import { getDialogKeyPhrasesForTiles } from './dialogData.js';

/**
 * 句型拼貼題庫：每題為一個完整英文句子，練習時會被拆成單字磚塊讓學生點選排列。
 * 格式：[單元 id, 英文句子, 中文翻譯]
 * 句末標點（. ? !）會固定顯示在答案區，不拆成磚塊。
 */
const RAW = [
  // ---------- 國一：be 動詞 vs. 一般動詞 ----------
  ['be-vs-verb', 'She is my English teacher.', '她是我的英文老師。'],
  ['be-vs-verb', 'I like apples very much.', '我非常喜歡蘋果。'],
  ['be-vs-verb', 'They are in the classroom now.', '他們現在在教室裡。'],
  ['be-vs-verb', 'My father works in a hospital.', '我爸爸在醫院工作。'],
  ['be-vs-verb', 'The students are very happy today.', '學生們今天非常開心。'],
  ['be-vs-verb', 'We play basketball after school.', '我們放學後打籃球。'],
  ['be-vs-verb', 'He is not tired.', '他不累。'],

  // ---------- 國一：現在簡單式 ----------
  ['present-simple', 'She watches TV every night.', '她每天晚上都看電視。'],
  ['present-simple', 'My brother plays the piano on Sundays.', '我哥哥星期天彈鋼琴。'],
  ['present-simple', 'Does he like pizza?', '他喜歡披薩嗎？'],
  ['present-simple', 'The sun rises in the east.', '太陽從東邊升起。'],
  ['present-simple', "Tom doesn't eat breakfast.", 'Tom 不吃早餐。'],
  ['present-simple', 'Water freezes at zero degrees.', '水在零度時結冰。'],
  ['present-simple', 'My mother goes to work by bus.', '我媽媽搭公車去上班。'],

  // ---------- 國一：現在進行式 ----------
  ['present-continuous', 'Look! The dog is running fast.', '看！那隻狗正在跑得很快。'],
  ['present-continuous', 'They are studying English now.', '他們現在正在讀英文。'],
  ['present-continuous', 'I am eating lunch with my friends.', '我正在和朋友們吃午餐。'],
  ['present-continuous', 'What are you doing right now?', '你現在正在做什麼？'],
  ['present-continuous', 'She is not sleeping at the moment.', '她此刻沒有在睡覺。'],
  ['present-continuous', 'The children are playing in the park.', '孩子們正在公園裡玩。'],
  ['present-continuous', 'We are waiting for the bus.', '我們正在等公車。'],

  // ---------- 國一：名詞單複數 ----------
  ['countable-nouns', 'I have two brothers and a sister.', '我有兩個兄弟和一個姊妹。'],
  ['countable-nouns', 'She drinks a glass of milk every morning.', '她每天早上喝一杯牛奶。'],
  ['countable-nouns', 'We need three pieces of paper.', '我們需要三張紙。'],
  ['countable-nouns', 'There are many boxes in the room.', '房間裡有很多箱子。'],
  ['countable-nouns', 'He has too much homework today.', '他今天的功課太多了。'],
  ['countable-nouns', 'Can I have a bottle of water?', '我可以要一瓶水嗎？'],
  ['countable-nouns', 'My mother buys some rice and eggs.', '我媽媽買了一些米和雞蛋。'],

  // ---------- 國一：Wh- 問句 ----------
  ['wh-questions', 'Where do you live?', '你住在哪裡？'],
  ['wh-questions', 'Why is she so happy today?', '她今天為什麼這麼開心？'],
  ['wh-questions', 'What does he like to eat?', '他喜歡吃什麼？'],
  ['wh-questions', 'When does the class start?', '這堂課什麼時候開始？'],
  ['wh-questions', 'Who is your best friend?', '誰是你最好的朋友？'],
  ['wh-questions', 'How do you go to school?', '你怎麼去上學？'],
  ['wh-questions', 'What time do you get up?', '你幾點起床？'],

  // ---------- 國一：介系詞 ----------
  ['prepositions', 'The class starts at eight on Monday.', '這堂課星期一八點開始。'],
  ['prepositions', 'My birthday is in May.', '我的生日在五月。'],
  ['prepositions', 'I was born in 2012.', '我出生於 2012 年。'],
  ['prepositions', 'The book is on the table.', '書在桌子上。'],
  ['prepositions', 'She is waiting at the door.', '她正在門口等。'],
  ['prepositions', 'We have lunch at noon.', '我們中午吃午餐。'],
  ['prepositions', 'He goes to bed at ten at night.', '他晚上十點上床睡覺。'],

  // ---------- 國二：過去簡單式 ----------
  ['past-simple', 'I visited my grandma last Sunday.', '我上週日去拜訪了奶奶。'],
  ['past-simple', 'Did you eat breakfast this morning?', '你今天早上吃早餐了嗎？'],
  ['past-simple', "He didn't go to the party yesterday.", '他昨天沒有去派對。'],
  ['past-simple', 'We watched a movie two days ago.', '我們兩天前看了一部電影。'],
  ['past-simple', 'She bought a new bag last week.', '她上週買了一個新包包。'],
  ['past-simple', 'My sister cleaned her room yesterday.', '我姊姊昨天打掃了她的房間。'],
  ['past-simple', 'They went to Tainan last summer.', '他們去年夏天去了台南。'],

  // ---------- 國二：未來式 ----------
  ['future-tense', 'It will rain tomorrow.', '明天會下雨。'],
  ['future-tense', 'We are going to visit Tainan next month.', '我們下個月打算去台南玩。'],
  ['future-tense', 'I will help you with your homework.', '我會幫你寫功課。'],
  ['future-tense', 'She is going to buy a new phone.', '她打算買一支新手機。'],
  ['future-tense', 'Will you come to my birthday party?', '你會來我的生日派對嗎？'],
  ['future-tense', 'They are not going to play baseball today.', '他們今天不打算打棒球。'],
  ['future-tense', 'He will be a doctor in the future.', '他將來會成為醫生。'],

  // ---------- 國二：不定詞與動名詞 ----------
  ['infinitive-gerund', 'I want to learn guitar.', '我想學吉他。'],
  ['infinitive-gerund', 'He enjoys listening to music.', '他很享受聽音樂。'],
  ['infinitive-gerund', 'She plans to study abroad.', '她計畫出國讀書。'],
  ['infinitive-gerund', 'Thank you for helping me.', '謝謝你幫我。'],
  ['infinitive-gerund', 'They finished doing their homework.', '他們做完功課了。'],
  ['infinitive-gerund', 'My dream is to travel around the world.', '我的夢想是環遊世界。'],
  ['infinitive-gerund', 'Do you mind opening the window?', '你介意打開窗戶嗎？'],

  // ---------- 國二：比較級與最高級 ----------
  ['comparatives', 'My brother is taller than me.', '我哥哥比我高。'],
  ['comparatives', 'This is the most interesting book in the library.', '這是圖書館裡最有趣的一本書。'],
  ['comparatives', 'She runs faster than her friend.', '她跑得比她朋友快。'],
  ['comparatives', 'Today is hotter than yesterday.', '今天比昨天熱。'],
  ['comparatives', 'He is the best student in our class.', '他是我們班最好的學生。'],
  ['comparatives', 'This bag is more expensive than that one.', '這個包包比那個貴。'],
  ['comparatives', 'Math is the most difficult subject for me.', '數學對我來說是最難的科目。'],

  // ---------- 國二：助動詞 ----------
  ['modal-verbs', 'You should drink more water.', '你應該多喝水。'],
  ['modal-verbs', 'Can she speak English?', '她會說英文嗎？'],
  ['modal-verbs', 'We must wear helmets.', '我們必須戴安全帽。'],
  ['modal-verbs', 'He cannot swim very well.', '他不太會游泳。'],
  ['modal-verbs', 'May I use your pen?', '我可以用你的筆嗎？'],
  ['modal-verbs', 'You should not eat too much candy.', '你不應該吃太多糖果。'],
  ['modal-verbs', 'She can play the piano.', '她會彈鋼琴。'],

  // ---------- 國二：連接詞 ----------
  ['conjunctions', 'I stayed home because it was raining.', '因為下雨，所以我待在家。'],
  ['conjunctions', 'If it rains tomorrow, we will stay home.', '如果明天下雨，我們就待在家。'],
  ['conjunctions', 'I was tired, but I finished my homework.', '我很累，但我寫完了功課。'],
  ['conjunctions', 'When he came home, I was cooking.', '他回到家時，我正在煮飯。'],
  ['conjunctions', 'It was cold, so I wore a coat.', '天氣很冷，所以我穿了外套。'],
  ['conjunctions', 'Do you want tea or coffee?', '你想要茶還是咖啡？'],
  ['conjunctions', 'She likes dogs and cats.', '她喜歡狗和貓。'],

  // ---------- 國二：過去進行式 ----------
  ['past-continuous', 'I was doing my homework at nine last night.', '我昨晚九點正在寫功課。'],
  ['past-continuous', 'They were playing basketball when it started to rain.', '他們正在打籃球時開始下雨了。'],
  ['past-continuous', 'What were you doing at that time?', '你那時候正在做什麼？'],
  ['past-continuous', 'She was cooking dinner at six.', '她六點時正在煮晚餐。'],
  ['past-continuous', 'We were watching TV when you called.', '你打來時我們正在看電視。'],
  ['past-continuous', 'He was not sleeping in class.', '他那時沒有在課堂上睡覺。'],
  ['past-continuous', 'The children were singing in the garden.', '孩子們當時正在花園裡唱歌。'],

  // ---------- 國三：現在完成式 ----------
  ['present-perfect', 'I have lived here for five years.', '我已經住在這裡五年了。'],
  ['present-perfect', 'She has already finished her homework.', '她已經寫完功課了。'],
  ['present-perfect', 'Have you ever been to Japan?', '你曾經去過日本嗎？'],
  ['present-perfect', 'He has not eaten lunch yet.', '他還沒吃午餐。'],
  ['present-perfect', 'We have known each other since 2020.', '我們從 2020 年就認識了。'],
  ['present-perfect', 'They have played basketball for two hours.', '他們已經打了兩個小時的籃球。'],
  ['present-perfect', 'My brother has gone to school.', '我弟弟已經去上學了。'],

  // ---------- 國三：被動語態 ----------
  ['passive-voice', 'The cake was made by my mom.', '這個蛋糕是我媽媽做的。'],
  ['passive-voice', 'English is spoken in many countries.', '很多國家都說英文。'],
  ['passive-voice', 'The window was broken yesterday.', '窗戶昨天被打破了。'],
  ['passive-voice', 'These books are written by a famous writer.', '這些書是一位知名作家寫的。'],
  ['passive-voice', 'The homework will be finished tomorrow.', '功課明天會被完成。'],
  ['passive-voice', 'Rice is grown in warm places.', '稻米種植在溫暖的地方。'],
  ['passive-voice', 'Was the room cleaned by Tom?', '這個房間是 Tom 打掃的嗎？'],

  // ---------- 國三：關係代名詞 ----------
  ['relative-pronouns', 'The girl who is wearing a red hat is my sister.', '戴著紅帽子的那個女孩是我妹妹。'],
  ['relative-pronouns', 'I like the book which you gave me.', '我喜歡你給我的那本書。'],
  ['relative-pronouns', 'This is the man who helped me.', '這就是幫助我的那個男人。'],
  ['relative-pronouns', 'The dog that is barking is very cute.', '正在叫的那隻狗很可愛。'],
  ['relative-pronouns', 'She has a friend who lives in Kaohsiung.', '她有一個住在高雄的朋友。'],
  ['relative-pronouns', 'The movie which we watched was great.', '我們看的那部電影很棒。'],
  ['relative-pronouns', 'I know the boy who won the game.', '我認識贏得比賽的那個男孩。'],

  // ---------- 國三：條件句與假設語氣 ----------
  ['conditionals', 'If you study hard, you will pass the test.', '如果你用功讀書，你會通過考試。'],
  ['conditionals', 'If I were a bird, I would fly to you.', '如果我是一隻鳥，我就會飛向你。'],
  ['conditionals', 'If it is sunny tomorrow, we will go hiking.', '如果明天天氣晴朗，我們就去健行。'],
  ['conditionals', 'If I were you, I would study harder.', '如果我是你，我會更用功。'],
  ['conditionals', 'She would be happy if you came.', '如果你來，她會很開心。'],
  ['conditionals', 'If I had a lot of money, I would travel around the world.', '如果我有很多錢，我就會環遊世界。'],
  ['conditionals', 'If he does not hurry, he will miss the bus.', '如果他不快一點，就會錯過公車。'],

  // ---------- 國三：間接問句 ----------
  ['indirect-questions', 'Do you know where he lives?', '你知道他住在哪裡嗎？'],
  ['indirect-questions', 'I wonder if she will come to the party.', '我想知道她會不會來派對。'],
  ['indirect-questions', 'Can you tell me what time it is?', '你可以告訴我現在幾點嗎？'],
  ['indirect-questions', "I don't know why he is late.", '我不知道他為什麼遲到。'],
  ['indirect-questions', 'Do you know how she goes to school?', '你知道她怎麼去上學嗎？'],
  ['indirect-questions', 'Please tell me whether he is at home.', '請告訴我他在不在家。'],
  ['indirect-questions', 'I want to know who broke the window.', '我想知道是誰打破了窗戶。'],

  // ---------- 國三：too...to / enough / so...that ----------
  ['too-enough-so-that', 'The box is too heavy for me to carry.', '這個箱子太重了，我搬不動。'],
  ['too-enough-so-that', 'He is old enough to drive a car.', '他已經夠大可以開車了。'],
  ['too-enough-so-that', "She is so tired that she can't walk.", '她累到走不動了。'],
  ['too-enough-so-that', 'It is too cold to go swimming.', '天氣太冷了，不能去游泳。'],
  ['too-enough-so-that', 'The room is big enough for ten people.', '這個房間夠大，可以容納十個人。'],
  ['too-enough-so-that', 'He ran so fast that nobody could catch him.', '他跑得太快，沒有人追得上他。'],
  ['too-enough-so-that', 'This is such a good movie that I want to see it again.', '這部電影太好看了，我想再看一次。'],

  // ---------- 國三：分詞修飾 ----------
  ['participles', 'The story is very interesting.', '這個故事非常有趣。'],
  ['participles', 'I am interested in science.', '我對科學感興趣。'],
  ['participles', 'Look at the sleeping baby.', '看那個正在睡覺的嬰兒。'],
  ['participles', 'The broken window needs to be fixed.', '那扇破掉的窗戶需要修理。'],
  ['participles', 'The boring movie made me sleepy.', '那部無聊的電影讓我想睡覺。'],
  ['participles', 'She was surprised at the news.', '她對這個消息感到驚訝。'],
  ['participles', 'We are excited about the trip.', '我們對這趟旅行感到興奮。'],

  // ==================== 基礎入門 ====================
  // ---------- 基礎：句子基本結構 ----------
  ['basic-structure', 'I eat breakfast at home every morning.', '我每天早上在家吃早餐。'],
  ['basic-structure', 'She has a red bag.', '她有一個紅色的包包。'],
  ['basic-structure', 'It is raining now.', '現在正在下雨。'],
  ['basic-structure', 'I play basketball in the park every day.', '我每天在公園打籃球。'],
  ['basic-structure', 'My sister reads books in her room.', '我姊姊在她的房間看書。'],
  ['basic-structure', 'The students study English every day.', '學生們每天學英文。'],
  ['basic-structure', 'He drinks milk in the morning.', '他早上喝牛奶。'],

  // ---------- 基礎：人稱代名詞 ----------
  ['pronouns', 'She is my best friend.', '她是我最好的朋友。'],
  ['pronouns', 'They love their dog very much.', '他們非常愛他們的狗。'],
  ['pronouns', 'We help them every day.', '我們每天幫助他們。'],
  ['pronouns', 'I give him my book.', '我把我的書給他。'],
  ['pronouns', 'Do you know her name?', '你知道她的名字嗎？'],
  ['pronouns', 'Our teacher likes us.', '我們的老師喜歡我們。'],
  ['pronouns', 'He is my brother and his name is Tom.', '他是我哥哥，他的名字叫 Tom。'],

  // ---------- 基礎：冠詞 ----------
  ['articles', 'I have a cat and an umbrella.', '我有一隻貓和一把雨傘。'],
  ['articles', 'She is an honest girl.', '她是一個誠實的女孩。'],
  ['articles', 'I saw a movie and the movie was great.', '我看了一部電影，那部電影很棒。'],
  ['articles', 'He plays the piano very well.', '他鋼琴彈得很好。'],
  ['articles', 'We play baseball after school.', '我們放學後打棒球。'],
  ['articles', 'There is an apple on the table.', '桌上有一顆蘋果。'],
  ['articles', 'Please close the door.', '請把門關上。'],

  // ---------- 基礎：指示代名詞 ----------
  ['demonstratives', 'This is my bag.', '這是我的包包。'],
  ['demonstratives', 'That is your pencil.', '那是你的鉛筆。'],
  ['demonstratives', 'These are my new shoes.', '這些是我的新鞋子。'],
  ['demonstratives', 'Those boys are my classmates.', '那些男孩是我的同學。'],
  ['demonstratives', 'What is this?', '這是什麼？'],
  ['demonstratives', 'Are those your books?', '那些是你的書嗎？'],
  ['demonstratives', 'Look at that tall building.', '看那棟高樓。'],

  // ---------- 基礎：be 動詞否定與疑問 ----------
  ['be-negative-question', 'She is not at home.', '她不在家。'],
  ['be-negative-question', 'Are you a student?', '你是學生嗎？'],
  ['be-negative-question', 'I am not tired today.', '我今天不累。'],
  ['be-negative-question', 'Is your father a doctor?', '你爸爸是醫生嗎？'],
  ['be-negative-question', 'They are not in the classroom.', '他們不在教室裡。'],
  ['be-negative-question', 'Is it a cat or a dog?', '那是貓還是狗？'],
  ['be-negative-question', 'We are good friends.', '我們是好朋友。'],

  // ---------- 基礎：do / does 否定與疑問 ----------
  ['do-does-negative-question', "I don't like carrots.", '我不喜歡紅蘿蔔。'],
  ['do-does-negative-question', 'Does she play tennis?', '她打網球嗎？'],
  ['do-does-negative-question', "They don't watch TV on weekdays.", '他們平日不看電視。'],
  ['do-does-negative-question', 'Do you speak English?', '你會說英文嗎？'],
  ['do-does-negative-question', "He doesn't eat breakfast.", '他不吃早餐。'],
  ['do-does-negative-question', 'Does your brother go to school by bike?', '你哥哥騎腳踏車上學嗎？'],
  ['do-does-negative-question', 'We do not have class today.', '我們今天沒有課。'],

  // ---------- 基礎：There is / are ----------
  ['there-be', 'There is a cat under the table.', '桌子下面有一隻貓。'],
  ['there-be', 'There are three apples in the box.', '箱子裡有三顆蘋果。'],
  ['there-be', 'Is there a bank near here?', '這附近有銀行嗎？'],
  ['there-be', "There aren't any students in the room.", '教室裡沒有任何學生。'],
  ['there-be', 'Are there any books on the desk?', '書桌上有書嗎？'],
  ['there-be', 'There is some water in the bottle.', '瓶子裡有一些水。'],
  ['there-be', 'There are many people in the park.', '公園裡有很多人。'],

  // ---------- 基礎：祈使句 ----------
  ['imperatives', 'Please open the door.', '請把門打開。'],
  ['imperatives', "Don't run in the hall.", '不要在走廊上跑。'],
  ['imperatives', 'Be quiet in the library.', '在圖書館要保持安靜。'],
  ['imperatives', "Let's go to the park.", '我們去公園吧。'],
  ['imperatives', 'Listen to the teacher carefully.', '要仔細聽老師說話。'],
  ['imperatives', "Don't be late for school.", '上學不要遲到。'],
  ['imperatives', 'Please sit down.', '請坐下。'],

  // ---------- 基礎：頻率副詞 ----------
  ['frequency-adverbs', 'She is always on time.', '她總是準時。'],
  ['frequency-adverbs', 'I usually go to school by bike.', '我通常騎腳踏車上學。'],
  ['frequency-adverbs', 'He never eats breakfast.', '他從不吃早餐。'],
  ['frequency-adverbs', 'We often play basketball after school.', '我們放學後常常打籃球。'],
  ['frequency-adverbs', 'My mother sometimes cooks dinner.', '我媽媽有時候煮晚餐。'],
  ['frequency-adverbs', 'They are seldom late for class.', '他們很少上課遲到。'],
  ['frequency-adverbs', 'How often do you exercise?', '你多久運動一次？'],

  // ---------- 基礎：have / has ----------
  ['have-has', 'My brother has a new bike.', '我哥哥有一輛新腳踏車。'],
  ['have-has', 'Do you have any pens?', '你有任何筆嗎？'],
  ['have-has', 'She has long black hair.', '她有一頭黑色長髮。'],
  ['have-has', 'They have two dogs.', '他們有兩隻狗。'],
  ['have-has', 'Does he have a computer?', '他有電腦嗎？'],
  ['have-has', "I don't have any brothers.", '我沒有任何兄弟。'],
  ['have-has', 'We have lunch at noon.', '我們中午吃午餐。'],

  // ---------- 基礎：名詞所有格 ----------
  ['possessive-noun', "This is Tom's bike.", '這是 Tom 的腳踏車。'],
  ['possessive-noun', "The teachers' room is on the second floor.", '老師們的辦公室在二樓。'],
  ['possessive-noun', "These are the children's toys.", '這些是孩子們的玩具。'],
  ['possessive-noun', 'The door of the room is blue.', '房間的門是藍色的。'],
  ['possessive-noun', "My mother's name is Mary.", '我媽媽的名字叫 Mary。'],
  ['possessive-noun', "That bag is Lucy's.", '那個包包是 Lucy 的。'],
  ['possessive-noun', 'The cover of the book is red.', '這本書的封面是紅色的。']
];

function cleanWord(token) {
  return String(token)
    .replace(/^[^A-Za-z0-9']+|[^A-Za-z0-9']+$/g, '')
    .trim();
}

const TOPIC_RAW = [
  ...getVocabKeyPhrasesForTiles().map((p) => [p.unitId, p.en, p.zh]),
  ...getDialogKeyPhrasesForTiles().map((p) => [p.unitId, p.en, p.zh])
];

const ALL_RAW = [...RAW, ...EXTRA_RAW, ...TOPIC_RAW];

// 依 unitId + 英文句去重，避免單字例句與關鍵句重複
const seen = new Set();
const DEDUPED = ALL_RAW.filter(([unitId, en]) => {
  const key = `${unitId}|${String(en).trim().toLowerCase()}`;
  if (seen.has(key)) return false;
  seen.add(key);
  return true;
});

export const TILE_SENTENCES = DEDUPED.map(([unitId, en, zh], idx) => {
  const match = en.match(/[.?!]$/);
  const endMark = match ? match[0] : '';
  const body = endMark ? en.slice(0, -1) : en;
  return {
    id: `t${idx}`,
    unitId,
    en,
    zh,
    endMark,
    words: body.split(/\s+/).map(cleanWord).filter(Boolean)
  };
});

/** 拼句篩選用的額外主題標籤 */
export const TILE_TOPIC_GROUPS = {
  vocab: [
    { id: 'vocab-school', label: '單字｜校園生活' },
    { id: 'vocab-family', label: '單字｜家庭與人物' },
    { id: 'vocab-food', label: '單字｜食物與餐廳' },
    { id: 'vocab-transport', label: '單字｜交通與地點' },
    { id: 'vocab-feelings', label: '單字｜情緒與健康' },
    { id: 'vocab-confusable', label: '單字｜易混淆字' }
  ],
  dialog: [
    { id: 'dialog-greeting', label: '對話｜見面問候' },
    { id: 'dialog-ordering', label: '對話｜餐廳點餐' },
    { id: 'dialog-directions', label: '對話｜問路指路' },
    { id: 'dialog-shopping', label: '對話｜購物試穿' },
    { id: 'dialog-classroom', label: '對話｜課堂用語' }
  ]
};
