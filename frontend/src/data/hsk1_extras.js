/**
 * Supplementary original study material for HSK 1.
 *
 * Everything in this file is original learning content authored for hsk-v1
 * to give the learner extra exposure to each lesson's vocabulary and
 * grammar — extra example sentences, mini-dialogues, additional reading
 * paragraphs and additional exercises. It only reuses standard HSK 1
 * vocabulary and grammar patterns; no third-party textbook content is
 * reproduced.
 *
 * Schema mirrors `hsk1.js` so the same Lesson page can render it.
 */

// helper to build an example object compactly
const ex = (cn, pinyin, ar, en) => ({ cn, pinyin, ar, en });

// Per-lesson extra grammar / dialogue / reading / exercises.
// Keyed by lesson id (1..15). Every key is optional.
export const LESSON_EXTRAS = {
  1: {
    extraGrammar: [
      {
        title: { ar: "النفي بـ 不", en: "Negation with 不", cn: "用「不」否定" },
        explain: {
          ar: "ضع 不 قبل الفعل أو الصفة. 我不是学生 = أنا لست طالبًا.",
          en: "Put 不 in front of the verb or adjective. 我不是学生 = I am not a student.",
          cn: "「不」放在动词或形容词前面，表示否定。",
        },
        examples: [
          ex("我不是老师。", "wǒ bú shì lǎo shī.", "أنا لست معلّمًا.", "I am not a teacher."),
          ex("他不好。",     "tā bù hǎo.",          "هو ليس بخير.",     "He is not well."),
        ],
      },
      {
        title: { ar: "إعادة السؤال بـ 呢", en: "Bouncing the question back with 呢", cn: "用「呢」反问" },
        explain: {
          ar: "بعد سؤال أو خبر يمكنك ردّ السؤال بـ N + 呢؟",
          en: "After someone asks or states something, reflect the question with N + 呢?",
          cn: "在对方问完之后，用「N + 呢？」把问题抛回去。",
        },
        examples: [
          ex("我很好，你呢？", "wǒ hěn hǎo, nǐ ne?", "أنا بخير، وأنت؟", "I'm fine, and you?"),
          ex("我是学生，他呢？", "wǒ shì xué sheng, tā ne?", "أنا طالب، وهو؟", "I'm a student, what about him?"),
        ],
      },
    ],
    dialogues: [
      [
        ex("A: 你好！", "nǐ hǎo!", "أ: مرحبًا!", "A: Hello!"),
        ex("B: 你好！", "nǐ hǎo!", "ب: مرحبًا!", "B: Hello!"),
        ex("A: 你叫什么名字？", "nǐ jiào shén me míng zi?", "أ: ما اسمك؟", "A: What's your name?"),
        ex("B: 我叫李红。你呢？", "wǒ jiào lǐ hóng. nǐ ne?", "ب: اسمي لي هونغ. وأنت؟", "B: I'm Li Hong. And you?"),
        ex("A: 我叫王明。", "wǒ jiào wáng míng.", "أ: اسمي وانغ مينغ.", "A: I'm Wang Ming."),
      ],
    ],
    extraReading: [
      ex("再见！明天见。", "zài jiàn! míng tiān jiàn.", "إلى اللقاء! أراك غدًا.", "Goodbye! See you tomorrow."),
      ex("谢谢老师！", "xiè xie lǎo shī!", "شكرًا أيّها المعلّم!", "Thank you, teacher!"),
    ],
    extraExercises: [
      {
        type: "mcq",
        question: { ar: "ما العبارة المناسبة عند الفراق؟", en: "Which is the right word when leaving?", cn: "离开时常用哪一个？" },
        options: [
          { id: "a", ar: "再见", en: "再见", cn: "再见" },
          { id: "b", ar: "你好", en: "你好", cn: "你好" },
          { id: "c", ar: "谢谢", en: "谢谢", cn: "谢谢" },
        ],
        answer: "a",
      },
      {
        type: "fill",
        sentence: { cn: "我 ___ 老师。", pinyin: "wǒ ___ lǎo shī." },
        prompt: { ar: "أكمل: أنا لست معلّمًا.", en: "Fill in: I am not a teacher.", cn: "补全：我不是老师。" },
        options: ["不是", "是", "有"],
        answer: "不是",
      },
    ],
  },

  2: {
    extraGrammar: [
      {
        title: { ar: "كلمة الاستفهام 谁", en: "Question word 谁 (who)", cn: "「谁」表示「谁」" },
        explain: {
          ar: "تستخدم 谁 للسؤال عن الشخص. تأتي في موقع الفاعل أو المفعول.",
          en: "谁 means 'who'. Place it where the subject or object would be.",
          cn: "「谁」用来问人，可作主语或宾语。",
        },
        examples: [
          ex("他是谁？", "tā shì shéi?", "من هو؟", "Who is he?"),
          ex("谁是老师？", "shéi shì lǎo shī?", "من المعلّم؟", "Who is the teacher?"),
        ],
      },
    ],
    dialogues: [
      [
        ex("A: 你是哪国人？", "nǐ shì nǎ guó rén?", "أ: من أيّ بلد أنت؟", "A: Where are you from?"),
        ex("B: 我是中国人。你呢？", "wǒ shì zhōng guó rén. nǐ ne?", "ب: أنا صينيّ. وأنت؟", "B: I'm Chinese. You?"),
        ex("A: 我是美国人。", "wǒ shì měi guó rén.", "أ: أنا أمريكيّ.", "A: I'm American."),
      ],
    ],
    extraReading: [
      ex("我学汉语。", "wǒ xué hàn yǔ.", "أنا أدرس اللغة الصينيّة.", "I study Chinese."),
      ex("汉语很有意思。", "hàn yǔ hěn yǒu yì si.", "اللغة الصينيّة ممتعة جدًّا.", "Chinese is very interesting."),
    ],
    extraExercises: [
      {
        type: "mcq",
        question: { ar: "كيف نسأل (من هو)؟", en: "How do you ask 'who is he'?", cn: "怎么问「他是谁」？" },
        options: [
          { id: "a", ar: "他是谁？", en: "他是谁？", cn: "他是谁？" },
          { id: "b", ar: "他什么？", en: "他什么？", cn: "他什么？" },
          { id: "c", ar: "他叫的？", en: "他叫的？", cn: "他叫的？" },
        ],
        answer: "a",
      },
    ],
  },

  3: {
    extraGrammar: [
      {
        title: { ar: "الظرف 很 قبل الصفة", en: "Adverb 很 before adjectives", cn: "「很」+ 形容词" },
        explain: {
          ar: "الصفة الصينيّة تحتاج إلى 很 (أو ظرف آخر) قبلها لتعمل وحدها كخبر. 妈妈很好 = أمّي بخير.",
          en: "Predicate adjectives in Chinese usually take 很 (or another adverb). 妈妈很好 = Mom is fine.",
          cn: "形容词作谓语时一般要用「很」等副词。",
        },
        examples: [
          ex("姐姐很高。", "jiě jie hěn gāo.", "أختي طويلة.", "My older sister is tall."),
          ex("我家很大。", "wǒ jiā hěn dà.",   "بيتي كبير.",  "My home is big."),
        ],
      },
    ],
    dialogues: [
      [
        ex("A: 你家有几个人？", "nǐ jiā yǒu jǐ ge rén?", "أ: كم شخصًا في عائلتك؟", "A: How many people are in your family?"),
        ex("B: 我家有四个人。", "wǒ jiā yǒu sì ge rén.", "ب: في عائلتي أربعة أشخاص.", "B: There are four of us."),
        ex("A: 都是谁？", "dōu shì shéi?", "أ: من هم؟", "A: Who are they?"),
        ex("B: 爸爸、妈妈、哥哥和我。", "bà ba, mā ma, gē ge hé wǒ.", "ب: أبي، أمّي، أخي الأكبر وأنا.", "B: Dad, Mom, my older brother and I."),
      ],
    ],
    extraReading: [
      ex("我没有妹妹，但是有一个姐姐。", "wǒ méi yǒu mèi mei, dàn shì yǒu yí ge jiě jie.", "ليس لديّ أخت صغرى، لكن لديّ أخت كبرى.", "I have no younger sister, but I have an older sister."),
    ],
    extraExercises: [
      {
        type: "mcq",
        question: { ar: "ما النفي الصحيح لـ 有؟", en: "What is the correct negation of 有?", cn: "「有」的否定是哪一个？" },
        options: [
          { id: "a", ar: "不有", en: "不有", cn: "不有" },
          { id: "b", ar: "没有", en: "没有", cn: "没有" },
          { id: "c", ar: "无有", en: "无有", cn: "无有" },
        ],
        answer: "b",
      },
    ],
  },

  4: {
    extraGrammar: [
      {
        title: { ar: "أداة العدّ 个", en: "Measure word 个", cn: "量词「个」" },
        explain: {
          ar: "بعد العدد ضع 个 ثم الاسم: 一个人، 三个学生.",
          en: "Put 个 between number and noun: 一个人 (one person), 三个学生 (three students).",
          cn: "数 + 个 + 名词，例如「一个人」「三个学生」。",
        },
        examples: [
          ex("我有两个哥哥。", "wǒ yǒu liǎng ge gē ge.", "لدي أخوان أكبر منّي.", "I have two older brothers."),
          ex("一个苹果多少钱？", "yí ge píng guǒ duō shao qián?", "كم سعر التفّاحة الواحدة؟", "How much is one apple?"),
        ],
      },
    ],
    dialogues: [
      [
        ex("A: 你今年多大？", "nǐ jīn nián duō dà?", "أ: كم عمرك هذا العام؟", "A: How old are you this year?"),
        ex("B: 我十八岁。", "wǒ shí bā suì.", "ب: عمري ثمانية عشر عامًا.", "B: I'm eighteen."),
        ex("A: 你妹妹呢？", "nǐ mèi mei ne?", "أ: وأختك الصغرى؟", "A: And your younger sister?"),
        ex("B: 她七岁。", "tā qī suì.", "ب: عمرها سبع سنوات.", "B: She is seven."),
      ],
    ],
    extraReading: [
      ex("这本书十块钱。", "zhè běn shū shí kuài qián.", "هذا الكتاب بعشرة يوان.", "This book is 10 kuai."),
      ex("那个苹果五块。", "nà ge píng guǒ wǔ kuài.",   "تلك التفّاحة بخمسة.", "That apple is 5."),
    ],
    extraExercises: [
      {
        type: "fill",
        sentence: { cn: "我有 ___ 个哥哥。", pinyin: "wǒ yǒu ___ ge gē ge." },
        prompt: { ar: "أدخل العدد الصحيح: عندي اثنان.", en: "Fill in: I have two.", cn: "填入「两」。" },
        options: ["二", "两", "三"],
        answer: "两",
      },
    ],
  },

  5: {
    extraGrammar: [
      {
        title: { ar: "الزمن قبل الفعل", en: "Time word goes before verb", cn: "时间词放在动词前" },
        explain: {
          ar: "في الصينيّة كلمة الوقت تأتي قبل الفعل: 我明天去 = سأذهب غدًا.",
          en: "Time expressions appear before the verb: 我明天去 = I'll go tomorrow.",
          cn: "时间词在动词前面：我明天去。",
        },
        examples: [
          ex("我今天看书。", "wǒ jīn tiān kàn shū.", "أقرأ كتابًا اليوم.", "I'm reading today."),
          ex("他明天来。",   "tā míng tiān lái.",     "هو سيأتي غدًا.",   "He will come tomorrow."),
        ],
      },
    ],
    dialogues: [
      [
        ex("A: 现在几点？", "xiàn zài jǐ diǎn?", "أ: كم الساعة الآن؟", "A: What time is it now?"),
        ex("B: 现在八点半。", "xiàn zài bā diǎn bàn.", "ب: الآن الثامنة والنصف.", "B: It's half past eight."),
        ex("A: 今天星期几？", "jīn tiān xīng qī jǐ?", "أ: ما هو يوم اليوم؟", "A: What day is today?"),
        ex("B: 今天星期三。", "jīn tiān xīng qī sān.", "ب: اليوم الأربعاء.", "B: Today is Wednesday."),
      ],
    ],
    extraReading: [
      ex("我每天七点起床。", "wǒ měi tiān qī diǎn qǐ chuáng.", "أستيقظ كلّ يوم في السابعة.", "I get up at seven every day."),
    ],
    extraExercises: [
      {
        type: "mcq",
        question: { ar: "ما يوم 星期日؟", en: "Which day is 星期日?", cn: "「星期日」是哪一天？" },
        options: [
          { id: "a", ar: "الإثنين", en: "Monday", cn: "Monday" },
          { id: "b", ar: "الجمعة",  en: "Friday", cn: "Friday" },
          { id: "c", ar: "الأحد",   en: "Sunday", cn: "Sunday" },
        ],
        answer: "c",
      },
    ],
  },

  6: {
    extraGrammar: [
      {
        title: { ar: "الفعل + 的 لجملة الإضافة", en: "Verb + 的 to form a noun-like phrase", cn: "动词 +「的」" },
        explain: {
          ar: "بعد الفعل يمكن استخدام 的 لتحوّل ما يسبقها إلى وصف اسمي. 我吃的苹果 = التفّاحة التي آكلها.",
          en: "Verb + 的 turns the verb phrase into a modifier. 我吃的苹果 = the apple I eat.",
          cn: "动词后加「的」可作修饰语：我吃的苹果。",
        },
        examples: [
          ex("我做的菜很好吃。", "wǒ zuò de cài hěn hǎo chī.", "الطعام الذي أعدّه لذيذ.", "The food I make is tasty."),
        ],
      },
    ],
    dialogues: [
      [
        ex("A: 你喜欢吃什么？", "nǐ xǐ huan chī shén me?", "أ: ماذا تحبّ أن تأكل؟", "A: What do you like to eat?"),
        ex("B: 我喜欢吃苹果。", "wǒ xǐ huan chī píng guǒ.", "ب: أحبّ أن آكل التفّاح.", "B: I like to eat apples."),
        ex("A: 喝什么？", "hē shén me?", "أ: وماذا تشرب؟", "A: And to drink?"),
        ex("B: 我喝茶。", "wǒ hē chá.", "ب: أشرب الشاي.", "B: I drink tea."),
      ],
    ],
    extraReading: [
      ex("我每天早上喝水。", "wǒ měi tiān zǎo shang hē shuǐ.", "أشرب الماء كلّ صباح.", "I drink water every morning."),
    ],
    extraExercises: [
      {
        type: "match",
        prompt: { ar: "وصّل بين الكلمة ومعناها.", en: "Match the words.", cn: "连一连。" },
        pairs: [
          { left: "苹果", rightAr: "تفّاح", rightEn: "apple" },
          { left: "茶",   rightAr: "شاي",   rightEn: "tea" },
          { left: "水",   rightAr: "ماء",  rightEn: "water" },
          { left: "米饭", rightAr: "أرز",  rightEn: "rice" },
        ],
      },
    ],
  },

  7: {
    extraGrammar: [
      {
        title: { ar: "الصفة كخبر", en: "Adjective as predicate", cn: "形容词作谓语" },
        explain: {
          ar: "الصفة الصينيّة لا تحتاج 是. مثل: 这个杯子很大.",
          en: "Predicate adjectives don't take 是. e.g. 这个杯子很大 = This cup is big.",
          cn: "形容词谓语不需要「是」：这个杯子很大。",
        },
        examples: [
          ex("天气很冷。", "tiān qì hěn lěng.", "الطقس بارد.", "The weather is cold."),
          ex("汉语不难。", "hàn yǔ bù nán.",     "الصينيّة ليست صعبة.", "Chinese is not hard."),
        ],
      },
    ],
    dialogues: [
      [
        ex("A: 这本书怎么样？", "zhè běn shū zěn me yàng?", "أ: كيف هذا الكتاب؟", "A: How is this book?"),
        ex("B: 很有意思！", "hěn yǒu yì si!", "ب: ممتع جدًّا!", "B: Very interesting!"),
      ],
    ],
    extraReading: [
      ex("我们的老师很好。", "wǒ men de lǎo shī hěn hǎo.", "معلّمنا ممتاز.", "Our teacher is very good."),
    ],
    extraExercises: [
      {
        type: "mcq",
        question: { ar: "ما هو الترتيب الصحيح؟", en: "Pick the correct order", cn: "正确的语序" },
        options: [
          { id: "a", ar: "他高很", en: "他高很", cn: "他高很" },
          { id: "b", ar: "他很高", en: "他很高", cn: "他很高" },
          { id: "c", ar: "高他很", en: "高他很", cn: "高他很" },
        ],
        answer: "b",
      },
    ],
  },

  8: {
    extraGrammar: [
      {
        title: { ar: "السؤال بـ 哪 + اسم", en: "哪 + noun questions", cn: "「哪」+ 名词" },
        explain: {
          ar: "تستخدم 哪 + اسم للسؤال (أيّ ...). 哪个学生؟",
          en: "哪 + noun = which (one). 哪个学生？= Which student?",
          cn: "「哪」+ 名词，例如哪个学生。",
        },
        examples: [
          ex("你想去哪儿？", "nǐ xiǎng qù nǎr?", "إلى أين تريد الذهاب؟", "Where do you want to go?"),
        ],
      },
    ],
    dialogues: [
      [
        ex("A: 你去哪儿？", "nǐ qù nǎr?", "أ: إلى أين تذهب؟", "A: Where are you going?"),
        ex("B: 我去学校。", "wǒ qù xué xiào.", "ب: أذهب إلى المدرسة.", "B: I'm going to school."),
        ex("A: 怎么去？", "zěn me qù?", "أ: كيف تذهب؟", "A: How do you go?"),
        ex("B: 我坐出租车。", "wǒ zuò chū zū chē.", "ب: أركب سيّارة الأجرة.", "B: I take a taxi."),
      ],
    ],
    extraReading: [
      ex("学校在饭店后面。", "xué xiào zài fàn diàn hòu mian.", "المدرسة خلف المطعم.", "The school is behind the restaurant."),
    ],
    extraExercises: [
      {
        type: "mcq",
        question: { ar: "كيف نقول (إلى أين)؟", en: "How to ask 'where to'?", cn: "「去哪儿」是什么意思？" },
        options: [
          { id: "a", ar: "إلى أين", en: "where to", cn: "where to" },
          { id: "b", ar: "متى",     en: "when",    cn: "when" },
          { id: "c", ar: "لماذا",   en: "why",     cn: "why" },
        ],
        answer: "a",
      },
    ],
  },

  9: {
    extraGrammar: [
      {
        title: { ar: "الفعل المساعد 想", en: "Auxiliary 想 (want to)", cn: "助动词「想」" },
        explain: {
          ar: "想 + فعل = أريد أن. 我想喝茶 = أريد أن أشرب الشاي.",
          en: "想 + verb = want to. 我想喝茶 = I want to drink tea.",
          cn: "「想」+ 动词表示「想要」。",
        },
        examples: [
          ex("我想去中国。", "wǒ xiǎng qù zhōng guó.", "أريد الذهاب إلى الصين.", "I want to go to China."),
        ],
      },
    ],
    dialogues: [
      [
        ex("A: 今天天气怎么样？", "jīn tiān tiān qì zěn me yàng?", "أ: كيف الطقس اليوم؟", "A: How's the weather today?"),
        ex("B: 今天很热。", "jīn tiān hěn rè.", "ب: اليوم حارّ.", "B: It's very hot today."),
        ex("A: 明天呢？", "míng tiān ne?", "أ: وغدًا؟", "A: And tomorrow?"),
        ex("B: 明天下雨。", "míng tiān xià yǔ.", "ب: غدًا ستمطر.", "B: It'll rain tomorrow."),
      ],
    ],
    extraReading: [
      ex("北京的冬天很冷。", "běi jīng de dōng tiān hěn lěng.", "شتاء بكين بارد جدًّا.", "Beijing winters are very cold."),
    ],
    extraExercises: [
      {
        type: "mcq",
        question: { ar: "ما معنى 下雨؟", en: "What does 下雨 mean?", cn: "「下雨」是什么意思？" },
        options: [
          { id: "a", ar: "تمطر",    en: "to rain",   cn: "to rain" },
          { id: "b", ar: "مشمس",   en: "sunny",     cn: "sunny" },
          { id: "c", ar: "ثلج",     en: "snow",      cn: "snow" },
        ],
        answer: "a",
      },
    ],
  },

  10: {
    extraGrammar: [
      {
        title: { ar: "المتمّم 在 + مكان", en: "在 + place", cn: "「在」+ 地点" },
        explain: {
          ar: "在 + اسم المكان قبل الفعل لبيان مكان حدوث الفعل. 我在家吃饭 = آكل في البيت.",
          en: "在 + place before the verb tells where the action happens. 我在家吃饭 = I eat at home.",
          cn: "「在」+ 地点，放在动词前。",
        },
        examples: [
          ex("我在学校学习。", "wǒ zài xué xiào xué xí.", "أدرس في المدرسة.", "I study at school."),
        ],
      },
    ],
    dialogues: [
      [
        ex("A: 你每天做什么？", "nǐ měi tiān zuò shén me?", "أ: ماذا تفعل كلّ يوم؟", "A: What do you do every day?"),
        ex("B: 我学习汉语。", "wǒ xué xí hàn yǔ.", "ب: أدرس الصينيّة.", "B: I study Chinese."),
        ex("A: 在哪儿学？", "zài nǎr xué?", "أ: أين تدرس؟", "A: Where do you study?"),
        ex("B: 在大学。", "zài dà xué.", "ب: في الجامعة.", "B: At university."),
      ],
    ],
    extraReading: [
      ex("我每天看书、听音乐。", "wǒ měi tiān kàn shū, tīng yīn yuè.", "أقرأ كلّ يوم وأستمع إلى الموسيقى.", "Every day I read and listen to music."),
    ],
    extraExercises: [
      {
        type: "fill",
        sentence: { cn: "他 ___ 家吃饭。", pinyin: "tā ___ jiā chī fàn." },
        prompt: { ar: "أكمل بـ (في).", en: "Fill the blank with the locative.", cn: "填入「在」。" },
        options: ["在", "去", "是"],
        answer: "在",
      },
    ],
  },

  11: {
    extraGrammar: [
      {
        title: { ar: "السؤال بـ 怎么", en: "Question word 怎么", cn: "「怎么」" },
        explain: {
          ar: "怎么 + فعل = كيف. 怎么去؟ 怎么写؟",
          en: "怎么 + verb = how (to). 怎么去？= How (do I) go?",
          cn: "「怎么」+ 动词表示「如何」。",
        },
        examples: [
          ex("这个字怎么读？", "zhè ge zì zěn me dú?", "كيف يُقرأ هذا الحرف؟", "How do you read this character?"),
        ],
      },
    ],
    dialogues: [
      [
        ex("A: 你身体怎么样？", "nǐ shēn tǐ zěn me yàng?", "أ: كيف صحّتك؟", "A: How is your health?"),
        ex("B: 我有点儿不舒服。", "wǒ yǒu diǎnr bù shū fu.", "ب: أنا لست على ما يرام قليلًا.", "B: I'm not feeling well."),
        ex("A: 去医院吧。", "qù yī yuàn ba.", "أ: اذهب إلى المستشفى.", "A: You'd better go to the hospital."),
      ],
    ],
    extraReading: [
      ex("身体好，学习好。", "shēn tǐ hǎo, xué xí hǎo.", "إذا كانت الصحّة جيّدة فالدراسة جيّدة.", "Good health, good study."),
    ],
    extraExercises: [
      {
        type: "mcq",
        question: { ar: "أيّ كلمة تعني (مستشفى)؟", en: "Which means 'hospital'?", cn: "「医院」是什么？" },
        options: [
          { id: "a", ar: "学校", en: "学校", cn: "学校" },
          { id: "b", ar: "医院", en: "医院", cn: "医院" },
          { id: "c", ar: "饭店", en: "饭店", cn: "饭店" },
        ],
        answer: "b",
      },
    ],
  },

  12: {
    extraGrammar: [
      {
        title: { ar: "الإحساس بالأفعال 喜欢 / 爱", en: "Feeling verbs 喜欢 / 爱", cn: "「喜欢」「爱」" },
        explain: {
          ar: "喜欢 = يحبّ (مفضّل) و 爱 = يحبّ بقوّة. كلاهما + اسم أو فعل.",
          en: "喜欢 = like, 爱 = love. Both can take a noun or verb.",
          cn: "「喜欢」/「爱」+ 名词或动词。",
        },
        examples: [
          ex("我喜欢学习汉语。", "wǒ xǐ huan xué xí hàn yǔ.", "أحبّ تعلّم الصينيّة.", "I like learning Chinese."),
          ex("她爱听音乐。",     "tā ài tīng yīn yuè.",       "هي تحبّ الاستماع إلى الموسيقى.", "She loves listening to music."),
        ],
      },
    ],
    dialogues: [
      [
        ex("A: 你喜欢做什么？", "nǐ xǐ huan zuò shén me?", "أ: ماذا تحبّ أن تفعل؟", "A: What do you like to do?"),
        ex("B: 我喜欢看电影。", "wǒ xǐ huan kàn diàn yǐng.", "ب: أحبّ مشاهدة الأفلام.", "B: I like watching movies."),
        ex("A: 你常去吗？", "nǐ cháng qù ma?", "أ: هل تذهب كثيرًا؟", "A: Do you go often?"),
        ex("B: 一个星期一次。", "yí ge xīng qī yí cì.", "ب: مرّة في الأسبوع.", "B: Once a week."),
      ],
    ],
    extraReading: [
      ex("我的爱好是看书和听音乐。", "wǒ de ài hào shì kàn shū hé tīng yīn yuè.", "هواياتي القراءة والاستماع للموسيقى.", "My hobbies are reading and listening to music."),
    ],
    extraExercises: [
      {
        type: "fill",
        sentence: { cn: "我 ___ 看电影。", pinyin: "wǒ ___ kàn diàn yǐng." },
        prompt: { ar: "أدخل (يحبّ).", en: "Fill in 'like'.", cn: "填入「喜欢」。" },
        options: ["喜欢", "想要", "看见"],
        answer: "喜欢",
      },
    ],
  },

  13: {
    extraGrammar: [
      {
        title: { ar: "الأمر باللطف بـ 请", en: "Polite request with 请", cn: "用「请」礼貌请求" },
        explain: {
          ar: "请 + فعل = من فضلك ...! 请进 = تفضّل بالدخول.",
          en: "请 + verb = please ...! 请进 = please come in.",
          cn: "「请」+ 动词表示礼貌请求。",
        },
        examples: [
          ex("请坐。",  "qǐng zuò.",  "تفضّل بالجلوس.", "Please sit down."),
          ex("请喝茶。", "qǐng hē chá.", "تفضّل اشرب الشاي.", "Please have some tea."),
        ],
      },
    ],
    dialogues: [
      [
        ex("A: 老师，我可以问一下吗？", "lǎo shī, wǒ kě yǐ wèn yí xià ma?", "أ: أستاذ، هل يمكنني أن أسأل؟", "A: Teacher, may I ask something?"),
        ex("B: 请问。", "qǐng wèn.", "ب: تفضّل.", "B: Please ask."),
      ],
    ],
    extraReading: [
      ex("老师在前面，学生在后面。", "lǎo shī zài qián mian, xué sheng zài hòu mian.", "المعلّم في المقدّمة والطلّاب في الخلف.", "The teacher is in front, the students are behind."),
    ],
    extraExercises: [
      {
        type: "mcq",
        question: { ar: "ما الأكثر تأدّبًا؟", en: "Which is the most polite?", cn: "哪个最礼貌？" },
        options: [
          { id: "a", ar: "请坐", en: "请坐", cn: "请坐" },
          { id: "b", ar: "坐", en: "坐", cn: "坐" },
          { id: "c", ar: "你坐", en: "你坐", cn: "你坐" },
        ],
        answer: "a",
      },
    ],
  },

  14: {
    extraGrammar: [
      {
        title: { ar: "صياغة الزمن الماضي بـ 了", en: "Past / completed action with 了", cn: "动作完成 + 了" },
        explain: {
          ar: "أضف 了 بعد الفعل لتدلّ على اكتمال الفعل. 我吃了 = أكلتُ.",
          en: "Append 了 to the verb to indicate completed action. 我吃了 = I ate.",
          cn: "动词后加「了」表示动作完成。",
        },
        examples: [
          ex("他买了一个苹果。", "tā mǎi le yí ge píng guǒ.", "اشترى تفّاحة.", "He bought an apple."),
          ex("我看了那本书。",   "wǒ kàn le nà běn shū.",       "قرأت ذلك الكتاب.", "I read that book."),
        ],
      },
    ],
    dialogues: [
      [
        ex("A: 你昨天做什么了？", "nǐ zuó tiān zuò shén me le?", "أ: ماذا فعلت أمس؟", "A: What did you do yesterday?"),
        ex("B: 我看书了，也学习汉语了。", "wǒ kàn shū le, yě xué xí hàn yǔ le.", "ب: قرأت، ودرست الصينيّة أيضًا.", "B: I read and also studied Chinese."),
      ],
    ],
    extraReading: [
      ex("昨天我去了商店，买了一些水果。", "zuó tiān wǒ qù le shāng diàn, mǎi le yì xiē shuǐ guǒ.", "أمس ذهبت إلى المتجر واشتريت بعض الفاكهة.", "Yesterday I went to the shop and bought some fruit."),
    ],
    extraExercises: [
      {
        type: "fill",
        sentence: { cn: "我昨天 ___ 苹果。", pinyin: "wǒ zuó tiān ___ píng guǒ." },
        prompt: { ar: "أضف فعل الماضي (اشتريت).", en: "Add the past-tense verb 'bought'.", cn: "填入「买了」。" },
        options: ["买", "买了", "买的"],
        answer: "买了",
      },
    ],
  },

  15: {
    extraGrammar: [
      {
        title: { ar: "روابط الجمل: 和 / 也 / 都", en: "Connectors 和 / 也 / 都", cn: "连接词：和、也、都" },
        explain: {
          ar: "和 = و (بين الأسماء)، 也 = أيضًا (قبل الفعل)، 都 = كلّ (قبل الفعل).",
          en: "和 connects nouns (and). 也 = also/too (before verb). 都 = all (before verb).",
          cn: "和：连接名词；也：在动词前；都：表示「全部」。",
        },
        examples: [
          ex("我和朋友去学校。", "wǒ hé péng you qù xué xiào.", "أذهب مع صديقي إلى المدرسة.", "My friend and I go to school."),
          ex("他也是学生。",      "tā yě shì xué sheng.",         "هو أيضًا طالب.", "He is also a student."),
          ex("我们都喜欢茶。",    "wǒ men dōu xǐ huan chá.",     "كلّنا نحبّ الشاي.", "We all like tea."),
        ],
      },
    ],
    dialogues: [
      [
        ex("A: 你的同学也学汉语吗？", "nǐ de tóng xué yě xué hàn yǔ ma?", "أ: هل زملاؤك يدرسون الصينيّة أيضًا؟", "A: Do your classmates also study Chinese?"),
        ex("B: 我们都学。", "wǒ men dōu xué.", "ب: نحن جميعًا ندرسها.", "B: We all study it."),
      ],
    ],
    extraReading: [
      ex("我和朋友都喜欢北京的天气。", "wǒ hé péng you dōu xǐ huan běi jīng de tiān qì.", "أنا وصديقي نحبّ طقس بكين.", "My friend and I both like Beijing's weather."),
    ],
    extraExercises: [
      {
        type: "mcq",
        question: { ar: "(جميعهم) بالصينيّة؟", en: "Which means 'all (of them)'?", cn: "「都」是什么意思？" },
        options: [
          { id: "a", ar: "ربط بين الأسماء", en: "and (between nouns)", cn: "and" },
          { id: "b", ar: "أيضًا",            en: "also",                cn: "also" },
          { id: "c", ar: "جميع",             en: "all",                 cn: "all" },
        ],
        answer: "c",
      },
    ],
  },
};

// Quick study reference: tone-marker rules + common HSK 1 high-leverage chunks.
export const STUDY_NOTES = {
  toneRules: {
    title: { ar: "النبرات الأربع + النبرة المحايدة", en: "The four tones + neutral", cn: "四声 + 轻声" },
    items: [
      { tone: "1", marker: "ˉ",  desc: { ar: "نبرة عالية مستقيمة (مثل: mā 妈)",                en: "High level (e.g. mā 妈)",                  cn: "第一声：高平调（mā 妈）" } },
      { tone: "2", marker: "ˊ",  desc: { ar: "نبرة صاعدة من الوسط للأعلى (mán 麻)",            en: "Rising from mid to high (mán)",            cn: "第二声：上升调（má 麻）" } },
      { tone: "3", marker: "ˇ",  desc: { ar: "نبرة هابطة-صاعدة (mǎ 马)",                       en: "Dipping (low-falling-rising, mǎ 马)",      cn: "第三声：上声（mǎ 马）" } },
      { tone: "4", marker: "ˋ",  desc: { ar: "نبرة هابطة من العالي للمنخفض (mà 骂)",            en: "Falling from high to low (mà 骂)",         cn: "第四声：去声（mà 骂）" } },
      { tone: "0", marker: "·",  desc: { ar: "نبرة محايدة قصيرة (ma 吗)",                      en: "Neutral / short (ma 吗)",                  cn: "轻声：短促（ma 吗）" } },
    ],
  },
  sentenceShape: {
    title: { ar: "بنية الجملة: ز.م.ف + ف + م", en: "Sentence shape: TIME-PLACE-SUBJ + VERB + OBJ", cn: "汉语语序" },
    bullets: [
      { ar: "ترتيب أساسي: فاعل + فعل + مفعول.",            en: "Base order: Subject + Verb + Object.",                                cn: "基本：主语 + 动词 + 宾语。" },
      { ar: "الزمن قبل الفعل: 我明天去学校.",                en: "Time goes before the verb: 我明天去学校.",                            cn: "时间 + 动词。" },
      { ar: "المكان مع 在: 我在家吃饭.",                     en: "Place with 在 before the verb: 我在家吃饭.",                          cn: "「在」+ 地点 + 动词。" },
      { ar: "السؤال: استبدال الكلمة بكلمة استفهام أو بإضافة 吗.", en: "Question: replace with question word, or add 吗 at the end.",     cn: "问句：换疑问词或句末加「吗」。" },
    ],
  },
  examTips: {
    title: { ar: "نصائح سريعة قبل الامتحان", en: "Last-minute exam tips", cn: "考前小贴士" },
    bullets: [
      { ar: "ركّز على الـ 150 كلمة الأساسيّة — أيّ كلمة خارجها لا تظهر في HSK 1.",  en: "Focus on the 150 core words — anything else won't appear in HSK 1.",                                  cn: "只考 150 词。" },
      { ar: "ميّز أدوات الاستفهام: 谁 (من) · 什么 (ماذا) · 哪儿 (أين) · 多少/几 (كم) · 怎么 (كيف).", en: "Master question words: 谁 / 什么 / 哪儿 / 多少 / 几 / 怎么 / 怎么样.",                              cn: "掌握疑问词。" },
      { ar: "تذكّر: نفي 有 بـ 没 وليس 不.",                                   en: "Negate 有 with 没, not 不.",                                                                              cn: "「有」的否定是「没有」。" },
      { ar: "تأكّد من ترتيب التاريخ: السنة → الشهر → اليوم.",                  en: "Date order: year → month → day.",                                                                       cn: "年→月→日。" },
      { ar: "اقرأ الجملة كاملة قبل اختيار الجواب — كثير من الفروق في حرف واحد.", en: "Always read the full sentence first — many distractors differ by one character.",                       cn: "先读完整句再选答案。" },
    ],
  },
};
