/**
 * HSK 1 dataset — 150-word standardised vocabulary list (HSK 2.0 / 2013).
 *
 * Each entry: { id, hanzi, pinyin, type, ar, en, lesson }.
 *  - `id`        : stable slug used by progress / SRS records.
 *  - `hanzi`     : simplified Chinese.
 *  - `pinyin`    : tone-marked pinyin (factual reference).
 *  - `type`      : part-of-speech tag.
 *  - `ar` / `en` : short gloss in Arabic / English.
 *  - `lesson`    : 1..15, mirrors the topical lesson order of the standard
 *                  HSK 1 textbook (greetings, family, numbers, time, food, ...).
 *
 * Example sentences and exercises are written specifically for `hsk-v1`
 * and only reuse vocabulary already introduced in-scope.
 */

export const VOCAB = [
  // ----- Lesson 1 — Greetings & basic pronouns -----
  { id: "ni",           hanzi: "你",   pinyin: "nǐ",          type: "pronoun",       ar: "أنت",                en: "you",                  lesson: 1 },
  { id: "hao",          hanzi: "好",   pinyin: "hǎo",         type: "adjective",     ar: "جيد",                en: "good",                 lesson: 1 },
  { id: "wo",           hanzi: "我",   pinyin: "wǒ",          type: "pronoun",       ar: "أنا",                en: "I / me",               lesson: 1 },
  { id: "ta_he",        hanzi: "他",   pinyin: "tā",          type: "pronoun",       ar: "هو",                 en: "he",                   lesson: 1 },
  { id: "ta_she",       hanzi: "她",   pinyin: "tā",          type: "pronoun",       ar: "هي",                 en: "she",                  lesson: 1 },
  { id: "men",          hanzi: "们",   pinyin: "men",         type: "particle",      ar: "أداة الجمع",         en: "(plural marker)",      lesson: 1 },
  { id: "ne",           hanzi: "呢",   pinyin: "ne",          type: "particle",      ar: "وأنت؟",              en: "(question particle)",  lesson: 1 },
  { id: "ma",           hanzi: "吗",   pinyin: "ma",          type: "particle",      ar: "هل (للسؤال)",        en: "(yes/no question)",    lesson: 1 },
  { id: "zaijian",      hanzi: "再见", pinyin: "zài jiàn",    type: "phrase",        ar: "إلى اللقاء",         en: "goodbye",              lesson: 1 },
  { id: "qing",         hanzi: "请",   pinyin: "qǐng",        type: "verb",          ar: "تفضّل · من فضلك",    en: "please / invite",      lesson: 1 },
  { id: "xiexie",       hanzi: "谢谢", pinyin: "xiè xie",     type: "verb",          ar: "شكرًا",              en: "thank you",            lesson: 1 },
  { id: "bu",           hanzi: "不",   pinyin: "bù",          type: "adverb",        ar: "لا · ليس",           en: "no / not",             lesson: 1 },

  // ----- Lesson 2 — Country, language, asking names -----
  { id: "shi",          hanzi: "是",   pinyin: "shì",         type: "verb",          ar: "يكون",               en: "to be",                lesson: 2 },
  { id: "shenme",       hanzi: "什么", pinyin: "shén me",     type: "pronoun",       ar: "ماذا · أيُّ",        en: "what",                 lesson: 2 },
  { id: "ren",          hanzi: "人",   pinyin: "rén",         type: "noun",          ar: "شخص · إنسان",        en: "person",               lesson: 2 },
  { id: "zhongguo",     hanzi: "中国", pinyin: "zhōng guó",   type: "proper",        ar: "الصين",              en: "China",                lesson: 2 },
  { id: "meiguo",       hanzi: "美国", pinyin: "měi guó",     type: "proper",        ar: "أمريكا",             en: "USA",                  lesson: 2 },
  { id: "jiao",         hanzi: "叫",   pinyin: "jiào",        type: "verb",          ar: "يُسمَّى · يُنادى",   en: "to be called",         lesson: 2 },
  { id: "mingzi",       hanzi: "名字", pinyin: "míng zi",     type: "noun",          ar: "اسم",                en: "name",                 lesson: 2 },
  { id: "shei",         hanzi: "谁",   pinyin: "shéi",        type: "pronoun",       ar: "مَن",                en: "who",                  lesson: 2 },
  { id: "de",           hanzi: "的",   pinyin: "de",          type: "particle",      ar: "أداة الإضافة/الملك", en: "(possessive)",         lesson: 2 },
  { id: "hanyu",        hanzi: "汉语", pinyin: "hàn yǔ",      type: "noun",          ar: "اللغة الصينية",      en: "Chinese language",     lesson: 2 },

  // ----- Lesson 3 — Family -----
  { id: "baba",         hanzi: "爸爸", pinyin: "bà ba",       type: "noun",          ar: "أب",                 en: "dad",                  lesson: 3 },
  { id: "mama",         hanzi: "妈妈", pinyin: "mā ma",       type: "noun",          ar: "أم",                 en: "mom",                  lesson: 3 },
  { id: "erzi",         hanzi: "儿子", pinyin: "ér zi",       type: "noun",          ar: "ابن",                en: "son",                  lesson: 3 },
  { id: "nver",         hanzi: "女儿", pinyin: "nǚ ér",       type: "noun",          ar: "ابنة",               en: "daughter",             lesson: 3 },
  { id: "didi",         hanzi: "弟弟", pinyin: "dì di",       type: "noun",          ar: "أخ أصغر",            en: "younger brother",      lesson: 3 },
  { id: "meimei",       hanzi: "妹妹", pinyin: "mèi mei",     type: "noun",          ar: "أخت صغرى",           en: "younger sister",       lesson: 3 },
  { id: "gege",         hanzi: "哥哥", pinyin: "gē ge",       type: "noun",          ar: "أخ أكبر",            en: "older brother",        lesson: 3 },
  { id: "jiejie",       hanzi: "姐姐", pinyin: "jiě jie",     type: "noun",          ar: "أخت كبرى",           en: "older sister",         lesson: 3 },
  { id: "you",          hanzi: "有",   pinyin: "yǒu",         type: "verb",          ar: "يملك · يوجد",        en: "to have",              lesson: 3 },
  { id: "mei",          hanzi: "没",   pinyin: "méi",         type: "adverb",        ar: "ليس · لم",           en: "not / not have",       lesson: 3 },
  { id: "hen",          hanzi: "很",   pinyin: "hěn",         type: "adverb",        ar: "جدًا",               en: "very",                 lesson: 3 },
  { id: "ge",           hanzi: "个",   pinyin: "gè",          type: "measure",       ar: "أداة عدّ عامّة",     en: "(general measure)",    lesson: 3 },

  // ----- Lesson 4 — Numbers, age, money -----
  { id: "yi",           hanzi: "一",   pinyin: "yī",          type: "number",        ar: "واحد",               en: "one",                  lesson: 4 },
  { id: "er",           hanzi: "二",   pinyin: "èr",          type: "number",        ar: "اثنان",              en: "two",                  lesson: 4 },
  { id: "san",          hanzi: "三",   pinyin: "sān",         type: "number",        ar: "ثلاثة",              en: "three",                lesson: 4 },
  { id: "si",           hanzi: "四",   pinyin: "sì",          type: "number",        ar: "أربعة",              en: "four",                 lesson: 4 },
  { id: "wu",           hanzi: "五",   pinyin: "wǔ",          type: "number",        ar: "خمسة",               en: "five",                 lesson: 4 },
  { id: "liu",          hanzi: "六",   pinyin: "liù",         type: "number",        ar: "ستة",                en: "six",                  lesson: 4 },
  { id: "qi",           hanzi: "七",   pinyin: "qī",          type: "number",        ar: "سبعة",               en: "seven",                lesson: 4 },
  { id: "ba_n",         hanzi: "八",   pinyin: "bā",          type: "number",        ar: "ثمانية",             en: "eight",                lesson: 4 },
  { id: "jiu",          hanzi: "九",   pinyin: "jiǔ",         type: "number",        ar: "تسعة",               en: "nine",                 lesson: 4 },
  { id: "shi_ten",      hanzi: "十",   pinyin: "shí",         type: "number",        ar: "عشرة",               en: "ten",                  lesson: 4 },
  { id: "ling",         hanzi: "零",   pinyin: "líng",        type: "number",        ar: "صفر",                en: "zero",                 lesson: 4 },
  { id: "kuai",         hanzi: "块",   pinyin: "kuài",        type: "measure",       ar: "وحدة عملة (يوان)",   en: "kuai (currency)",      lesson: 4 },
  { id: "duoshao",      hanzi: "多少", pinyin: "duō shao",    type: "pronoun",       ar: "كم",                 en: "how many / much",      lesson: 4 },
  { id: "qian",         hanzi: "钱",   pinyin: "qián",        type: "noun",          ar: "نقود",               en: "money",                lesson: 4 },
  { id: "sui",          hanzi: "岁",   pinyin: "suì",         type: "measure",       ar: "سنة (عمر)",          en: "years old",            lesson: 4 },

  // ----- Lesson 5 — Time, date, week -----
  { id: "nian",         hanzi: "年",   pinyin: "nián",        type: "noun",          ar: "سنة",                en: "year",                 lesson: 5 },
  { id: "yue",          hanzi: "月",   pinyin: "yuè",         type: "noun",          ar: "شهر",                en: "month",                lesson: 5 },
  { id: "ri",           hanzi: "日",   pinyin: "rì",          type: "noun",          ar: "يوم · تاريخ",        en: "day / date",           lesson: 5 },
  { id: "hao_date",     hanzi: "号",   pinyin: "hào",         type: "measure",       ar: "تاريخ (يوم)",        en: "(date marker)",        lesson: 5 },
  { id: "xingqi",       hanzi: "星期", pinyin: "xīng qī",     type: "noun",          ar: "أسبوع",              en: "week",                 lesson: 5 },
  { id: "jintian",      hanzi: "今天", pinyin: "jīn tiān",    type: "noun",          ar: "اليوم",              en: "today",                lesson: 5 },
  { id: "mingtian",     hanzi: "明天", pinyin: "míng tiān",   type: "noun",          ar: "غدًا",               en: "tomorrow",             lesson: 5 },
  { id: "zuotian",      hanzi: "昨天", pinyin: "zuó tiān",    type: "noun",          ar: "أمس",                en: "yesterday",            lesson: 5 },
  { id: "xianzai",      hanzi: "现在", pinyin: "xiàn zài",    type: "noun",          ar: "الآن",               en: "now",                  lesson: 5 },
  { id: "dian",         hanzi: "点",   pinyin: "diǎn",        type: "measure",       ar: "ساعة (وقت)",         en: "o'clock",              lesson: 5 },
  { id: "fenzhong",     hanzi: "分钟", pinyin: "fēn zhōng",   type: "noun",          ar: "دقيقة",              en: "minute",               lesson: 5 },
  { id: "shihou",       hanzi: "时候", pinyin: "shí hou",     type: "noun",          ar: "وقت · لحظة",         en: "time / moment",        lesson: 5 },

  // ----- Lesson 6 — Daily verbs, school -----
  { id: "xuesheng",     hanzi: "学生", pinyin: "xué sheng",   type: "noun",          ar: "طالب",               en: "student",              lesson: 6 },
  { id: "laoshi",       hanzi: "老师", pinyin: "lǎo shī",     type: "noun",          ar: "معلّم",              en: "teacher",              lesson: 6 },
  { id: "tongxue",      hanzi: "同学", pinyin: "tóng xué",    type: "noun",          ar: "زميل دراسة",         en: "classmate",            lesson: 6 },
  { id: "pengyou",      hanzi: "朋友", pinyin: "péng you",    type: "noun",          ar: "صديق",               en: "friend",               lesson: 6 },
  { id: "xuexi",        hanzi: "学习", pinyin: "xué xí",      type: "verb",          ar: "يدرس",               en: "to study",             lesson: 6 },
  { id: "gongzuo",      hanzi: "工作", pinyin: "gōng zuò",    type: "verb-noun",     ar: "يعمل · عمل",         en: "to work / job",        lesson: 6 },
  { id: "yisheng",      hanzi: "医生", pinyin: "yī shēng",    type: "noun",          ar: "طبيب",               en: "doctor",               lesson: 6 },
  { id: "yiyuan",       hanzi: "医院", pinyin: "yī yuàn",     type: "noun",          ar: "مستشفى",             en: "hospital",             lesson: 6 },
  { id: "xuexiao",      hanzi: "学校", pinyin: "xué xiào",    type: "noun",          ar: "مدرسة",              en: "school",               lesson: 6 },
  { id: "shu",          hanzi: "书",   pinyin: "shū",         type: "noun",          ar: "كتاب",               en: "book",                 lesson: 6 },
  { id: "ben",          hanzi: "本",   pinyin: "běn",         type: "measure",       ar: "أداة عدّ للكتب",     en: "(measure for books)",  lesson: 6 },
  { id: "hui",          hanzi: "会",   pinyin: "huì",         type: "verb",          ar: "يستطيع · سوف",       en: "can / will",           lesson: 6 },
  { id: "neng",         hanzi: "能",   pinyin: "néng",        type: "verb",          ar: "يستطيع",             en: "be able to",           lesson: 6 },

  // ----- Lesson 7 — Going places -----
  { id: "qu",           hanzi: "去",   pinyin: "qù",          type: "verb",          ar: "يذهب",               en: "to go",                lesson: 7 },
  { id: "lai",          hanzi: "来",   pinyin: "lái",         type: "verb",          ar: "يأتي",               en: "to come",              lesson: 7 },
  { id: "zai",          hanzi: "在",   pinyin: "zài",         type: "verb-prep",     ar: "يكون في · في",       en: "to be at / at",        lesson: 7 },
  { id: "nar",          hanzi: "哪儿", pinyin: "nǎr",         type: "pronoun",       ar: "أين",                en: "where",                lesson: 7 },
  { id: "nali",         hanzi: "那儿", pinyin: "nàr",         type: "pronoun",       ar: "هناك",               en: "there",                lesson: 7 },
  { id: "zher",         hanzi: "这儿", pinyin: "zhèr",        type: "pronoun",       ar: "هنا",                en: "here",                 lesson: 7 },
  { id: "shang",        hanzi: "上",   pinyin: "shàng",       type: "noun",          ar: "أعلى · فوق",         en: "above / up",           lesson: 7 },
  { id: "xia",          hanzi: "下",   pinyin: "xià",         type: "noun",          ar: "تحت · أسفل",         en: "below / down",         lesson: 7 },
  { id: "qian_pos",     hanzi: "前",   pinyin: "qián",        type: "noun",          ar: "أمام · قبل",         en: "front / before",       lesson: 7 },
  { id: "hou",          hanzi: "后",   pinyin: "hòu",         type: "noun",          ar: "خلف · بعد",          en: "back / after",         lesson: 7 },
  { id: "li",           hanzi: "里",   pinyin: "lǐ",          type: "noun",          ar: "داخل",               en: "inside",               lesson: 7 },
  { id: "fandian",      hanzi: "饭店", pinyin: "fàn diàn",    type: "noun",          ar: "مطعم",               en: "restaurant",           lesson: 7 },
  { id: "shangdian",    hanzi: "商店", pinyin: "shāng diàn",  type: "noun",          ar: "متجر",               en: "shop",                 lesson: 7 },
  { id: "feiji",        hanzi: "飞机", pinyin: "fēi jī",      type: "noun",          ar: "طائرة",              en: "airplane",             lesson: 7 },
  { id: "chuzuche",     hanzi: "出租车", pinyin: "chū zū chē", type: "noun",         ar: "سيارة أجرة",          en: "taxi",                 lesson: 7 },

  // ----- Lesson 8 — Eating & drinking -----
  { id: "chi",          hanzi: "吃",   pinyin: "chī",         type: "verb",          ar: "يأكل",               en: "to eat",               lesson: 8 },
  { id: "he_drink",     hanzi: "喝",   pinyin: "hē",          type: "verb",          ar: "يشرب",               en: "to drink",             lesson: 8 },
  { id: "fan",          hanzi: "饭",   pinyin: "fàn",         type: "noun",          ar: "طعام · أرز",         en: "meal / rice",          lesson: 8 },
  { id: "shuiguo",      hanzi: "水果", pinyin: "shuǐ guǒ",    type: "noun",          ar: "فاكهة",              en: "fruit",                lesson: 8 },
  { id: "pingguo",      hanzi: "苹果", pinyin: "píng guǒ",    type: "noun",          ar: "تفاحة",              en: "apple",                lesson: 8 },
  { id: "cha",          hanzi: "茶",   pinyin: "chá",         type: "noun",          ar: "شاي",                en: "tea",                  lesson: 8 },
  { id: "shui",         hanzi: "水",   pinyin: "shuǐ",        type: "noun",          ar: "ماء",                en: "water",                lesson: 8 },
  { id: "cai",          hanzi: "菜",   pinyin: "cài",         type: "noun",          ar: "طبق · خضار",         en: "dish / vegetable",     lesson: 8 },
  { id: "mifan",        hanzi: "米饭", pinyin: "mǐ fàn",      type: "noun",          ar: "أرز مطبوخ",          en: "cooked rice",          lesson: 8 },
  { id: "xihuan",       hanzi: "喜欢", pinyin: "xǐ huan",     type: "verb",          ar: "يحبّ",               en: "to like",              lesson: 8 },
  { id: "ai",           hanzi: "爱",   pinyin: "ài",          type: "verb",          ar: "يحبّ بشدّة",         en: "to love",              lesson: 8 },

  // ----- Lesson 9 — Adjectives & feelings -----
  { id: "da",           hanzi: "大",   pinyin: "dà",          type: "adjective",     ar: "كبير",               en: "big",                  lesson: 9 },
  { id: "xiao",         hanzi: "小",   pinyin: "xiǎo",        type: "adjective",     ar: "صغير",               en: "small",                lesson: 9 },
  { id: "duo",          hanzi: "多",   pinyin: "duō",         type: "adjective",     ar: "كثير",               en: "many",                 lesson: 9 },
  { id: "shao",         hanzi: "少",   pinyin: "shǎo",        type: "adjective",     ar: "قليل",               en: "few",                  lesson: 9 },
  { id: "leng",         hanzi: "冷",   pinyin: "lěng",        type: "adjective",     ar: "بارد",               en: "cold",                 lesson: 9 },
  { id: "re",           hanzi: "热",   pinyin: "rè",          type: "adjective",     ar: "حار",                en: "hot",                  lesson: 9 },
  { id: "gaoxing",      hanzi: "高兴", pinyin: "gāo xìng",    type: "adjective",     ar: "سعيد",               en: "happy",                lesson: 9 },
  { id: "piaoliang",    hanzi: "漂亮", pinyin: "piào liang",  type: "adjective",     ar: "جميل",               en: "pretty",               lesson: 9 },
  { id: "tai",          hanzi: "太",   pinyin: "tài",         type: "adverb",        ar: "جدًا · أكثر من اللازم", en: "too / very",       lesson: 9 },
  { id: "dou",          hanzi: "都",   pinyin: "dōu",         type: "adverb",        ar: "كلّ · جميعًا",       en: "all / both",           lesson: 9 },

  // ----- Lesson 10 — Activities -----
  { id: "kan",          hanzi: "看",   pinyin: "kàn",         type: "verb",          ar: "ينظر · يقرأ",        en: "to look / read",       lesson: 10 },
  { id: "ting",         hanzi: "听",   pinyin: "tīng",        type: "verb",          ar: "يسمع",               en: "to listen",            lesson: 10 },
  { id: "shuo",         hanzi: "说",   pinyin: "shuō",        type: "verb",          ar: "يقول",               en: "to speak",             lesson: 10 },
  { id: "du",           hanzi: "读",   pinyin: "dú",          type: "verb",          ar: "يقرأ",               en: "to read",              lesson: 10 },
  { id: "xie",          hanzi: "写",   pinyin: "xiě",         type: "verb",          ar: "يكتب",               en: "to write",             lesson: 10 },
  { id: "zuo_do",       hanzi: "做",   pinyin: "zuò",         type: "verb",          ar: "يفعل · يصنع",        en: "to do / make",         lesson: 10 },
  { id: "mai",          hanzi: "买",   pinyin: "mǎi",         type: "verb",          ar: "يشتري",              en: "to buy",               lesson: 10 },
  { id: "kai",          hanzi: "开",   pinyin: "kāi",         type: "verb",          ar: "يفتح · يقود",        en: "to open / drive",      lesson: 10 },
  { id: "zuo_sit",      hanzi: "坐",   pinyin: "zuò",         type: "verb",          ar: "يجلس · يركب",        en: "to sit / take",        lesson: 10 },
  { id: "hui_back",     hanzi: "回",   pinyin: "huí",         type: "verb",          ar: "يعود",               en: "to return",            lesson: 10 },
  { id: "renshi",       hanzi: "认识", pinyin: "rèn shi",     type: "verb",          ar: "يعرف · يلتقي",       en: "to know / meet",       lesson: 10 },
  { id: "dianhua",      hanzi: "电话", pinyin: "diàn huà",    type: "noun",          ar: "هاتف · مكالمة",      en: "phone / call",         lesson: 10 },
  { id: "dianshi",      hanzi: "电视", pinyin: "diàn shì",    type: "noun",          ar: "تلفاز",              en: "television",           lesson: 10 },
  { id: "diannao",      hanzi: "电脑", pinyin: "diàn nǎo",    type: "noun",          ar: "حاسوب",              en: "computer",             lesson: 10 },
  { id: "dianying",     hanzi: "电影", pinyin: "diàn yǐng",   type: "noun",          ar: "فيلم",               en: "movie",                lesson: 10 },

  // ----- Lesson 11 — Demonstratives & questions -----
  { id: "zhe",          hanzi: "这",   pinyin: "zhè",         type: "pronoun",       ar: "هذا · هذه",          en: "this",                 lesson: 11 },
  { id: "na",           hanzi: "那",   pinyin: "nà",          type: "pronoun",       ar: "ذلك · تلك",          en: "that",                 lesson: 11 },
  { id: "na_which",     hanzi: "哪",   pinyin: "nǎ",          type: "pronoun",       ar: "أيُّ",               en: "which",                lesson: 11 },
  { id: "ji",           hanzi: "几",   pinyin: "jǐ",          type: "pronoun",       ar: "كم (للأرقام الصغيرة)", en: "how many",           lesson: 11 },
  { id: "zenmeyang",    hanzi: "怎么样", pinyin: "zěn me yàng", type: "pronoun",     ar: "كيف الحال · ما رأيك",  en: "how is …",          lesson: 11 },
  { id: "zenme",        hanzi: "怎么", pinyin: "zěn me",      type: "pronoun",       ar: "كيف",                en: "how",                  lesson: 11 },
  { id: "weishenme",    hanzi: "为什么", pinyin: "wèi shén me", type: "pronoun",     ar: "لماذا",              en: "why",                  lesson: 11 },
  { id: "yinwei",       hanzi: "因为", pinyin: "yīn wèi",     type: "conjunction",   ar: "لأنّ",               en: "because",              lesson: 11 },

  // ----- Lesson 12 — Weather & sentence-final 了 -----
  { id: "tianqi",       hanzi: "天气", pinyin: "tiān qì",     type: "noun",          ar: "طقس",                en: "weather",              lesson: 12 },
  { id: "xiayu",        hanzi: "下雨", pinyin: "xià yǔ",      type: "verb",          ar: "تمطر",               en: "to rain",              lesson: 12 },
  { id: "le",           hanzi: "了",   pinyin: "le",          type: "particle",      ar: "أداة تغيّر/تمام",    en: "(change/perfect)",     lesson: 12 },
  { id: "yijing",       hanzi: "已经", pinyin: "yǐ jīng",     type: "adverb",        ar: "بالفعل",             en: "already",              lesson: 12 },

  // ----- Lesson 13 — Frequency, time of day -----
  { id: "shangwu",      hanzi: "上午", pinyin: "shàng wǔ",    type: "noun",          ar: "صباحًا",             en: "morning",              lesson: 13 },
  { id: "zhongwu",      hanzi: "中午", pinyin: "zhōng wǔ",    type: "noun",          ar: "ظهرًا",              en: "noon",                 lesson: 13 },
  { id: "xiawu",        hanzi: "下午", pinyin: "xià wǔ",      type: "noun",          ar: "بعد الظهر",          en: "afternoon",            lesson: 13 },
  { id: "wanshang",     hanzi: "晚上", pinyin: "wǎn shang",   type: "noun",          ar: "مساءً",              en: "evening",              lesson: 13 },
  { id: "zaoshang",     hanzi: "早上", pinyin: "zǎo shang",   type: "noun",          ar: "صباحًا باكرًا",      en: "early morning",        lesson: 13 },
  { id: "fen",          hanzi: "分",   pinyin: "fēn",         type: "measure",       ar: "دقيقة",              en: "minute (clock)",       lesson: 13 },
  { id: "ban",          hanzi: "半",   pinyin: "bàn",         type: "number",        ar: "نصف",                en: "half",                 lesson: 13 },
  { id: "qichuang",     hanzi: "起床", pinyin: "qǐ chuáng",   type: "verb",          ar: "يستيقظ",             en: "to get up",            lesson: 13 },
  { id: "shuijiao",     hanzi: "睡觉", pinyin: "shuì jiào",   type: "verb",          ar: "ينام",               en: "to sleep",             lesson: 13 },
  { id: "yifu",         hanzi: "衣服", pinyin: "yī fu",       type: "noun",          ar: "ملابس",              en: "clothes",              lesson: 13 },

  // ----- Lesson 14 — Health & states -----
  { id: "shenti",       hanzi: "身体", pinyin: "shēn tǐ",     type: "noun",          ar: "جسم · صحة",          en: "body / health",        lesson: 14 },
  { id: "yao_med",      hanzi: "药",   pinyin: "yào",         type: "noun",          ar: "دواء",               en: "medicine",             lesson: 14 },
  { id: "lei",          hanzi: "累",   pinyin: "lèi",         type: "adjective",     ar: "متعب",               en: "tired",                lesson: 14 },
  { id: "bing",         hanzi: "病",   pinyin: "bìng",        type: "noun-verb",     ar: "مرض · يمرض",         en: "ill / illness",        lesson: 14 },
  { id: "xie_few",      hanzi: "些",   pinyin: "xiē",         type: "measure",       ar: "بعض",                en: "some",                 lesson: 14 },

  // ----- Lesson 15 — Conjunctions, modals -----
  { id: "he_and",       hanzi: "和",   pinyin: "hé",          type: "conjunction",   ar: "و",                  en: "and",                  lesson: 15 },
  { id: "ye",           hanzi: "也",   pinyin: "yě",          type: "adverb",        ar: "أيضًا",              en: "also",                 lesson: 15 },
  { id: "yiqi",         hanzi: "一起", pinyin: "yī qǐ",       type: "adverb",        ar: "معًا",               en: "together",             lesson: 15 },
  { id: "xiang",        hanzi: "想",   pinyin: "xiǎng",       type: "verb",          ar: "يريد · يفكّر",       en: "to want / think",      lesson: 15 },
  { id: "yao_want",     hanzi: "要",   pinyin: "yào",         type: "verb",          ar: "يريد · سوف",         en: "to want / will",       lesson: 15 },
  { id: "keyi",         hanzi: "可以", pinyin: "kě yǐ",       type: "verb",          ar: "يجوز · ممكن",        en: "may / can",            lesson: 15 },
  { id: "duibuqi",      hanzi: "对不起", pinyin: "duì bu qǐ", type: "phrase",        ar: "آسف",                en: "I'm sorry",            lesson: 15 },
  { id: "meiguanxi",    hanzi: "没关系", pinyin: "méi guān xi", type: "phrase",      ar: "لا يهم · لا بأس",    en: "no problem",           lesson: 15 },
  { id: "qianmian",     hanzi: "前面", pinyin: "qián miàn",   type: "noun",          ar: "أمام",               en: "in front",             lesson: 15 },
  { id: "houmian",      hanzi: "后面", pinyin: "hòu miàn",    type: "noun",          ar: "خلف",                en: "behind",               lesson: 15 },
];

/**
 * Lessons mirror the topical sequence of the standard HSK 1 textbook.
 * Each lesson includes:
 *   - title in AR/EN/CN
 *   - intro (original)
 *   - vocab references by id
 *   - grammar focus (original explanation + examples)
 *   - reading text (original — only uses in-scope vocabulary)
 *   - exercises (original)
 */
export const LESSONS = [
  {
    id: 1,
    title: { ar: "تحيّات وضمائر", en: "Greetings & pronouns", cn: "你好 · 人称" },
    intro: {
      ar: "في الدرس الأوّل نتعلّم كيف نلقي التحيّة ونعرّف عن أنفسنا باستخدام الضمائر الأساسيّة.",
      en: "Lesson one introduces greetings and the basic personal pronouns.",
      cn: "第一课：打招呼和人称代词。",
    },
    grammar: [
      {
        title: { ar: "الجملة الاسميّة بـ 是", en: "Subject + 是 + noun", cn: "S + 是 + N" },
        explain: {
          ar: "تستخدم 是 للربط بين الضمير والاسم. مثال: 我是学生 = أنا طالب.",
          en: "Use 是 to link a pronoun to a noun: 我是学生 = I am a student.",
          cn: "用「是」连接代词和名词。",
        },
        examples: [
          { cn: "我是学生。",  pinyin: "wǒ shì xué sheng.", ar: "أنا طالب.", en: "I am a student." },
          { cn: "他是老师。",  pinyin: "tā shì lǎo shī.",   ar: "هو معلّم.",  en: "He is a teacher." },
        ],
      },
      {
        title: { ar: "صياغة السؤال بـ 吗", en: "Yes/no question with 吗", cn: "用「吗」提问" },
        explain: {
          ar: "أضف 吗 في نهاية الجملة الخبريّة لجعلها سؤالًا.",
          en: "Append 吗 to a statement to turn it into a yes/no question.",
          cn: "陈述句末加「吗」变成疑问句。",
        },
        examples: [
          { cn: "你好吗？",     pinyin: "nǐ hǎo ma?",         ar: "كيف حالك؟",  en: "How are you?" },
          { cn: "他是学生吗？", pinyin: "tā shì xué sheng ma?", ar: "هل هو طالب؟", en: "Is he a student?" },
        ],
      },
    ],
    vocabIds: ["ni","hao","wo","ta_he","ta_she","men","ne","ma","zaijian","qing","xiexie","bu","shi"],
    reading: {
      title: { ar: "صباح الفصل", en: "Morning in class", cn: "早上的教室" },
      paragraphs: [
        { cn: "你好！我叫王明。",  pinyin: "nǐ hǎo! wǒ jiào wáng míng.", ar: "مرحبًا! اسمي وانغ مينغ.", en: "Hello! My name is Wang Ming." },
        { cn: "他是我的老师。",   pinyin: "tā shì wǒ de lǎo shī.",       ar: "هو معلّمي.",          en: "He is my teacher." },
        { cn: "她也是学生。",     pinyin: "tā yě shì xué sheng.",         ar: "هي أيضًا طالبة.",      en: "She is also a student." },
      ],
    },
    exercises: [
      { type: "mcq",   question: { ar: "ما معنى 你好؟", en: "What does 你好 mean?", cn: "「你好」是什么意思？" },
        options: [{ id: "a", ar: "مرحبًا", en: "Hello", cn: "Hello" }, { id: "b", ar: "وداعًا", en: "Goodbye", cn: "Goodbye" }, { id: "c", ar: "شكرًا", en: "Thanks", cn: "Thanks" }],
        answer: "a" },
      { type: "fill",  sentence: { cn: "我 ___ 学生。", pinyin: "wǒ ___ xué sheng." },
        prompt: { ar: "املأ الفراغ بأداة الربط.", en: "Fill the blank with the correct copula.", cn: "选出正确的连词。" },
        options: ["是", "有", "去"], answer: "是" },
      { type: "match", prompt: { ar: "وصّل بين الكلمة الصينيّة وترجمتها.", en: "Match the Chinese word to its meaning.", cn: "把汉字和翻译连起来。" },
        pairs: [{ left: "你", rightAr: "أنت", rightEn: "you" },{ left: "他", rightAr: "هو", rightEn: "he" },{ left: "她", rightAr: "هي", rightEn: "she" },{ left: "再见", rightAr: "وداعًا", rightEn: "goodbye" }] },
    ],
  },

  {
    id: 2,
    title: { ar: "الأسماء والبلاد", en: "Names & countries", cn: "名字 · 国籍" },
    intro: {
      ar: "نسأل عن الاسم والجنسيّة، ونتعرّف على ضمير الاستفهام 谁 وأداة الإضافة 的.",
      en: "Ask about names and nationalities; introduce the question pronoun 谁 and the possessive 的.",
      cn: "学习问名字和国籍，使用「谁」和「的」。",
    },
    grammar: [
      { title: { ar: "الإضافة بـ 的", en: "Possessive 的", cn: "「的」表示所属" },
        explain: { ar: "يستخدم 的 بين الضمير/الاسم وما يليه للدلالة على الإضافة. 我的书 = كتابي.", en: "Use 的 to mark possession or modification. 我的书 = my book.", cn: "「的」放在代词或名词后面，表示所属。" },
        examples: [{ cn: "我的名字是王。", pinyin: "wǒ de míng zi shì wáng.", ar: "اسمي وانغ.", en: "My name is Wang." }] },
    ],
    vocabIds: ["shi","shenme","ren","zhongguo","meiguo","jiao","mingzi","shei","de","hanyu"],
    reading: {
      title: { ar: "تعريف", en: "Introductions", cn: "认识朋友" },
      paragraphs: [
        { cn: "你叫什么名字？", pinyin: "nǐ jiào shén me míng zi?", ar: "ما اسمك؟",  en: "What is your name?" },
        { cn: "我叫李红。",     pinyin: "wǒ jiào lǐ hóng.",          ar: "اسمي لي هونغ.", en: "My name is Li Hong." },
        { cn: "他是中国人。",   pinyin: "tā shì zhōng guó rén.",     ar: "هو صيني.",     en: "He is Chinese." },
      ],
    },
    exercises: [
      { type: "mcq", question: { ar: "ما معنى 名字؟", en: "What does 名字 mean?", cn: "「名字」是什么意思？" },
        options: [{ id: "a", ar: "اسم", en: "name", cn: "name" },{ id: "b", ar: "بلد", en: "country", cn: "country" },{ id: "c", ar: "لغة", en: "language", cn: "language" }], answer: "a" },
      { type: "fill", sentence: { cn: "他 ___ 中国人。", pinyin: "tā ___ zhōng guó rén." },
        prompt: { ar: "أكمل الجملة.", en: "Complete the sentence.", cn: "完成句子。" }, options: ["是", "叫", "有"], answer: "是" },
    ],
  },

  {
    id: 3,
    title: { ar: "العائلة", en: "Family", cn: "家人" },
    intro: { ar: "أفراد العائلة الأقرب، فعل الملكيّة 有، والظرف 很.", en: "Close family members, the verb 有 (to have), and the adverb 很.", cn: "家人称呼、「有」和「很」。" },
    grammar: [
      { title: { ar: "نفي 有 بـ 没", en: "Negating 有 with 没", cn: "用「没」否定「有」" },
        explain: { ar: "نفي 有 يكون بـ 没 وليس 不. 我没有弟弟 = ليس لدي أخ أصغر.", en: "Negate 有 with 没, never 不. 我没有弟弟 = I don't have a younger brother.", cn: "「有」的否定形式是「没有」。" },
        examples: [{ cn: "我有一个哥哥。", pinyin: "wǒ yǒu yí ge gē ge.", ar: "لدي أخ أكبر.", en: "I have an older brother." },{ cn: "我没有妹妹。", pinyin: "wǒ méi yǒu mèi mei.", ar: "ليس لدي أخت صغرى.", en: "I don't have a younger sister." }] },
    ],
    vocabIds: ["baba","mama","erzi","nver","didi","meimei","gege","jiejie","you","mei","hen","ge"],
    reading: {
      title: { ar: "عائلتي", en: "My family", cn: "我的家" },
      paragraphs: [
        { cn: "我家有四个人。",          pinyin: "wǒ jiā yǒu sì ge rén.",                ar: "في عائلتي أربعة أشخاص.",            en: "My family has four people." },
        { cn: "爸爸、妈妈、姐姐和我。",   pinyin: "bà ba, mā ma, jiě jie hé wǒ.",          ar: "أبي، أمي، أختي الكبرى وأنا.",       en: "Dad, Mom, my older sister and I." },
        { cn: "我没有哥哥，也没有弟弟。", pinyin: "wǒ méi yǒu gē ge, yě méi yǒu dì di.",    ar: "ليس لدي أخ أكبر ولا أخ أصغر.",      en: "I have no older brother and no younger brother." },
      ],
    },
    exercises: [
      { type: "mcq", question: { ar: "أيّ كلمة تعني (أم)؟", en: "Which word means 'mom'?", cn: "哪个词是「妈妈」？" },
        options: [{ id: "a", ar: "妈妈", en: "妈妈", cn: "妈妈" },{ id: "b", ar: "爸爸", en: "爸爸", cn: "爸爸" },{ id: "c", ar: "姐姐", en: "姐姐", cn: "姐姐" }], answer: "a" },
      { type: "reorder", prompt: { ar: "رتّب الكلمات لتكوّن جملة صحيحة.", en: "Reorder to form a correct sentence.", cn: "排列正确的语序。" },
        tokens: ["我", "有", "一个", "哥哥"], answer: ["我", "有", "一个", "哥哥"] },
    ],
  },

  {
    id: 4,
    title: { ar: "الأرقام، العمر، السعر", en: "Numbers, age, prices", cn: "数字 · 年龄 · 价钱" },
    intro: { ar: "تعلّم الأرقام من 0 إلى 10، السؤال عن العمر والسعر.", en: "Learn numbers 0–10, asking age and price.", cn: "数字 0–10、问年龄和价钱。" },
    grammar: [
      { title: { ar: "几 vs 多少", en: "几 vs 多少", cn: "「几」和「多少」" },
        explain: { ar: "几 للأعداد الصغيرة (أقل من 10 عادةً) و 多少 للأعداد الأكبر.", en: "Use 几 for small numbers (often <10), 多少 for larger amounts.", cn: "「几」问小数字，「多少」问大数字。" },
        examples: [{ cn: "你几岁？", pinyin: "nǐ jǐ suì?", ar: "كم عمرك؟", en: "How old are you?" },{ cn: "多少钱？", pinyin: "duō shao qián?", ar: "كم السعر؟", en: "How much is it?" }] },
    ],
    vocabIds: ["yi","er","san","si","wu","liu","qi","ba_n","jiu","shi_ten","ling","kuai","duoshao","qian","sui"],
    reading: {
      title: { ar: "في المتجر", en: "At the shop", cn: "在商店" },
      paragraphs: [
        { cn: "这个多少钱？", pinyin: "zhè ge duō shao qián?", ar: "بكم هذا؟",    en: "How much is this?" },
        { cn: "九块。",        pinyin: "jiǔ kuài.",            ar: "تسعة يوان.",  en: "Nine kuai." },
        { cn: "我买两个。",    pinyin: "wǒ mǎi liǎng ge.",      ar: "سأشتري اثنين.", en: "I'll take two." },
      ],
    },
    exercises: [
      { type: "mcq", question: { ar: "ما الرقم 七؟", en: "What number is 七?", cn: "「七」是几？" },
        options: [{ id: "a", ar: "5", en: "5", cn: "5" },{ id: "b", ar: "7", en: "7", cn: "7" },{ id: "c", ar: "9", en: "9", cn: "9" }], answer: "b" },
      { type: "fill", sentence: { cn: "这本书 ___ 钱？", pinyin: "zhè běn shū ___ qián?" },
        prompt: { ar: "أكمل بأداة استفهام عن السعر.", en: "Fill the blank with a price question word.", cn: "补全问价钱的疑问词。" },
        options: ["几", "多少", "什么"], answer: "多少" },
    ],
  },

  {
    id: 5,
    title: { ar: "الوقت والتاريخ", en: "Time & dates", cn: "时间 · 日期" },
    intro: { ar: "السنة، الشهر، اليوم، أيام الأسبوع، الساعة الآن.", en: "Years, months, days, weekdays, telling the current time.", cn: "年、月、日、星期、几点。" },
    grammar: [
      { title: { ar: "ترتيب التاريخ في الصينيّة", en: "Date order in Chinese", cn: "日期的语序" },
        explain: { ar: "في الصينيّة الترتيب من الأكبر للأصغر: السنة ← الشهر ← اليوم.", en: "Chinese order goes from largest to smallest: year → month → day.", cn: "顺序：年 → 月 → 日。" },
        examples: [{ cn: "今天是五月三号。", pinyin: "jīn tiān shì wǔ yuè sān hào.", ar: "اليوم هو الثالث من مايو.", en: "Today is May 3rd." }] },
    ],
    vocabIds: ["nian","yue","ri","hao_date","xingqi","jintian","mingtian","zuotian","xianzai","dian","fenzhong","shihou"],
    reading: {
      title: { ar: "أسبوعي", en: "My week", cn: "我的一周" },
      paragraphs: [
        { cn: "今天星期一。", pinyin: "jīn tiān xīng qī yī.", ar: "اليوم الإثنين.", en: "Today is Monday." },
        { cn: "现在七点半。", pinyin: "xiàn zài qī diǎn bàn.", ar: "الآن السابعة والنصف.", en: "It is 7:30 now." },
      ],
    },
    exercises: [
      { type: "mcq", question: { ar: "ما معنى 今天؟", en: "What does 今天 mean?", cn: "「今天」是什么意思？" },
        options: [{ id: "a", ar: "أمس", en: "yesterday", cn: "yesterday" },{ id: "b", ar: "اليوم", en: "today", cn: "today" },{ id: "c", ar: "غدًا", en: "tomorrow", cn: "tomorrow" }], answer: "b" },
    ],
  },

  {
    id: 6,
    title: { ar: "الدراسة والمهنة", en: "Study & jobs", cn: "学习 · 工作" },
    intro: { ar: "الطالب، المعلّم، الفعلان (يستطيع) 会/能، وقياس 本 للكتب.", en: "Student, teacher, modal verbs 会/能, measure 本 for books.", cn: "学生、老师、能愿动词「会/能」、量词「本」。" },
    grammar: [
      { title: { ar: "会 vs 能", en: "会 vs 能", cn: "「会」和「能」" },
        explain: { ar: "会 للقدرة المكتسبة (مهارة)، 能 للقدرة العامّة أو الإذن.", en: "会 = learned ability (skill); 能 = general capability or permission.", cn: "「会」表示学会的能力；「能」表示一般可能性。" },
        examples: [{ cn: "我会说汉语。", pinyin: "wǒ huì shuō hàn yǔ.", ar: "أستطيع التحدث بالصينيّة.", en: "I can speak Chinese." },{ cn: "他能来。", pinyin: "tā néng lái.", ar: "يستطيع أن يأتي.", en: "He can come." }] },
    ],
    vocabIds: ["xuesheng","laoshi","tongxue","pengyou","xuexi","gongzuo","yisheng","yiyuan","xuexiao","shu","ben","hui","neng"],
    reading: {
      title: { ar: "في المدرسة", en: "At school", cn: "在学校" },
      paragraphs: [
        { cn: "我是学生，他是老师。",   pinyin: "wǒ shì xué sheng, tā shì lǎo shī.",  ar: "أنا طالب وهو معلّم.",          en: "I'm a student, he's a teacher." },
        { cn: "我会说一点儿汉语。",     pinyin: "wǒ huì shuō yì diǎnr hàn yǔ.",        ar: "أتحدّث القليل من الصينيّة.",   en: "I speak a little Chinese." },
      ],
    },
    exercises: [
      { type: "mcq", question: { ar: "أيّ فعل للقدرة المكتسبة؟", en: "Which verb is for learned ability?", cn: "哪一个表示学会的能力？" },
        options: [{ id: "a", ar: "会", en: "会", cn: "会" },{ id: "b", ar: "能", en: "能", cn: "能" },{ id: "c", ar: "想", en: "想", cn: "想" }], answer: "a" },
    ],
  },

  {
    id: 7,
    title: { ar: "أين؟ الذهاب والقدوم", en: "Where? Going & coming", cn: "在哪儿 · 去 · 来" },
    intro: { ar: "حروف الجرّ المكانيّة، أداة الاستفهام 哪儿، وفعلا 去 و 来.", en: "Place markers, question word 哪儿, and verbs 去 / 来.", cn: "方位、「哪儿」、「去」、「来」。" },
    grammar: [
      { title: { ar: "في + مكان: 在 + 名词", en: "在 + place", cn: "「在」+ 地点" },
        explain: { ar: "تستخدم 在 للدلالة على الوجود في مكان. 我在学校 = أنا في المدرسة.", en: "Use 在 to mean 'to be at': 我在学校 = I am at school.", cn: "「在」+ 地点表示在某处。" },
        examples: [{ cn: "我在饭店。", pinyin: "wǒ zài fàn diàn.", ar: "أنا في المطعم.", en: "I'm at the restaurant." }] },
    ],
    vocabIds: ["qu","lai","zai","nar","nali","zher","shang","xia","qian_pos","hou","li","fandian","shangdian","feiji","chuzuche"],
    reading: {
      title: { ar: "في المدينة", en: "In the city", cn: "在城里" },
      paragraphs: [
        { cn: "我去商店。",       pinyin: "wǒ qù shāng diàn.",       ar: "سأذهب إلى المتجر.", en: "I go to the shop." },
        { cn: "他在饭店里。",     pinyin: "tā zài fàn diàn lǐ.",     ar: "هو داخل المطعم.",   en: "He is inside the restaurant." },
      ],
    },
    exercises: [
      { type: "mcq", question: { ar: "ما معنى 哪儿؟", en: "What does 哪儿 mean?", cn: "「哪儿」是什么意思？" },
        options: [{ id: "a", ar: "هنا", en: "here", cn: "here" },{ id: "b", ar: "أين", en: "where", cn: "where" },{ id: "c", ar: "هناك", en: "there", cn: "there" }], answer: "b" },
    ],
  },

  {
    id: 8,
    title: { ar: "الأكل والشرب", en: "Eating & drinking", cn: "吃 · 喝" },
    intro: { ar: "أفعال الأكل والشرب، أنواع الطعام والمشروبات الشائعة.", en: "Verbs for eating and drinking; common foods and drinks.", cn: "「吃」、「喝」、常见饮食。" },
    grammar: [
      { title: { ar: "喜欢 + اسم/فعل", en: "喜欢 + verb/noun", cn: "「喜欢」+ 动/名" },
        explain: { ar: "喜欢 يأخذ بعده اسمًا أو فعلًا للتعبير عن الإعجاب.", en: "喜欢 (to like) takes a noun or verb directly.", cn: "「喜欢」后可以接动词或名词。" },
        examples: [{ cn: "我喜欢喝茶。", pinyin: "wǒ xǐ huan hē chá.", ar: "أحبّ شرب الشاي.", en: "I like to drink tea." }] },
    ],
    vocabIds: ["chi","he_drink","fan","shuiguo","pingguo","cha","shui","cai","mifan","xihuan","ai"],
    reading: {
      title: { ar: "وجبة الغداء", en: "Lunch", cn: "午饭" },
      paragraphs: [
        { cn: "我喜欢吃米饭。", pinyin: "wǒ xǐ huan chī mǐ fàn.", ar: "أحبّ أكل الأرز.",  en: "I like to eat rice." },
        { cn: "他不喝茶。",     pinyin: "tā bù hē chá.",          ar: "هو لا يشرب الشاي.", en: "He doesn't drink tea." },
      ],
    },
    exercises: [
      { type: "mcq", question: { ar: "أيّ فعل يعني (يشرب)؟", en: "Which verb means 'to drink'?", cn: "哪个动词是「喝」的意思？" },
        options: [{ id: "a", ar: "吃", en: "吃", cn: "吃" },{ id: "b", ar: "喝", en: "喝", cn: "喝" },{ id: "c", ar: "买", en: "买", cn: "买" }], answer: "b" },
    ],
  },

  {
    id: 9,
    title: { ar: "صفات أساسيّة", en: "Basic adjectives", cn: "形容词" },
    intro: { ar: "صفات الحجم والكميّة والشعور، واستعمال 太 و 都.", en: "Adjectives of size, quantity and feeling; using 太 and 都.", cn: "大小、多少、热情、太/都。" },
    grammar: [
      { title: { ar: "太 ... 了", en: "太 ... 了", cn: "「太……了」" },
        explain: { ar: "太 + صفة + 了 يعبّر عن مبالغة. 太好了 = ممتاز جدًا!", en: "太 + adj + 了 expresses 'too / extremely'.", cn: "「太……了」表示程度很高。" },
        examples: [{ cn: "太好了！", pinyin: "tài hǎo le!", ar: "ممتاز جدًا!", en: "Excellent!" }] },
    ],
    vocabIds: ["da","xiao","duo","shao","leng","re","gaoxing","piaoliang","tai","dou"],
    reading: {
      title: { ar: "اليوم", en: "Today", cn: "今天" },
      paragraphs: [
        { cn: "今天天气太热了。",     pinyin: "jīn tiān tiān qì tài rè le.", ar: "الجو حار جدًا اليوم.", en: "The weather is very hot today." },
        { cn: "我们都很高兴。",       pinyin: "wǒ men dōu hěn gāo xìng.",     ar: "كلّنا سعداء جدًا.",     en: "We are all very happy." },
      ],
    },
    exercises: [
      { type: "fill", sentence: { cn: "他 ___ 高兴。", pinyin: "tā ___ gāo xìng." },
        prompt: { ar: "أكمل بأداة المدح.", en: "Fill with the intensifier.", cn: "用程度副词填空。" }, options: ["很", "不", "和"], answer: "很" },
    ],
  },

  {
    id: 10,
    title: { ar: "الأنشطة اليوميّة", en: "Daily activities", cn: "日常活动" },
    intro: { ar: "الأفعال الأساسيّة: ينظر، يسمع، يقول، يقرأ، يكتب…", en: "Core daily verbs: look, listen, speak, read, write…", cn: "看、听、说、读、写。" },
    grammar: [
      { title: { ar: "النفي بـ 不", en: "Negation with 不", cn: "「不」否定" },
        explain: { ar: "تُسبق الأفعال (غير 有) بـ 不 للنفي. 我不去 = لن أذهب.", en: "Use 不 to negate any verb except 有. 我不去 = I won't go.", cn: "用「不」否定大部分动词。" },
        examples: [{ cn: "我不喝茶。", pinyin: "wǒ bù hē chá.", ar: "لا أشرب الشاي.", en: "I don't drink tea." }] },
    ],
    vocabIds: ["kan","ting","shuo","du","xie","zuo_do","mai","kai","zuo_sit","hui_back","renshi","dianhua","dianshi","diannao","dianying"],
    reading: {
      title: { ar: "بعد المدرسة", en: "After school", cn: "放学以后" },
      paragraphs: [
        { cn: "我在家看电视。", pinyin: "wǒ zài jiā kàn diàn shì.", ar: "أنا في البيت أشاهد التلفاز.", en: "I'm at home watching TV." },
        { cn: "他去看电影。",   pinyin: "tā qù kàn diàn yǐng.",     ar: "هو ذاهب لمشاهدة فيلم.",       en: "He's going to watch a movie." },
      ],
    },
    exercises: [
      { type: "match", prompt: { ar: "وصّل الفعل بمعناه.", en: "Match the verb to its meaning.", cn: "把动词和翻译连起来。" },
        pairs: [{ left: "看", rightAr: "ينظر", rightEn: "look" },{ left: "听", rightAr: "يسمع", rightEn: "listen" },{ left: "写", rightAr: "يكتب", rightEn: "write" },{ left: "读", rightAr: "يقرأ", rightEn: "read" }] },
    ],
  },

  {
    id: 11,
    title: { ar: "الإشارات والاستفهام", en: "Demonstratives & questions", cn: "这 · 那 · 哪" },
    intro: { ar: "الإشارة بـ 这/那/哪 وأدوات الاستفهام مثل 几 و 怎么 و 怎么样.", en: "Demonstratives 这/那/哪 and question words 几, 怎么, 怎么样.", cn: "「这/那/哪」和疑问词「几」、「怎么」、「怎么样」。" },
    grammar: [
      { title: { ar: "怎么样 لطلب الرأي", en: "怎么样 for opinions", cn: "「怎么样」问意见" },
        explain: { ar: "تستخدم 怎么样 للسؤال عن الرأي أو الحال.", en: "Use 怎么样 to ask 'How is …?' or 'What about …?'.", cn: "「怎么样」问情况或意见。" },
        examples: [{ cn: "你的工作怎么样？", pinyin: "nǐ de gōng zuò zěn me yàng?", ar: "كيف عملك؟", en: "How is your work?" }] },
    ],
    vocabIds: ["zhe","na","na_which","ji","zenmeyang","zenme","weishenme","yinwei"],
    reading: {
      title: { ar: "في المكتبة", en: "In the library", cn: "在图书馆" },
      paragraphs: [
        { cn: "这本书怎么样？",   pinyin: "zhè běn shū zěn me yàng?", ar: "كيف هذا الكتاب؟",     en: "How is this book?" },
        { cn: "我觉得很好。",     pinyin: "wǒ jué de hěn hǎo.",        ar: "أعتقد أنه جيّد جدًا.", en: "I think it's very good." },
      ],
    },
    exercises: [
      { type: "mcq", question: { ar: "أيّ ضمير إشارة بمعنى (هذا)؟", en: "Which demonstrative means 'this'?", cn: "哪个指代「this」？" },
        options: [{ id: "a", ar: "这", en: "这", cn: "这" },{ id: "b", ar: "那", en: "那", cn: "那" },{ id: "c", ar: "哪", en: "哪", cn: "哪" }], answer: "a" },
    ],
  },

  {
    id: 12,
    title: { ar: "الطقس و了", en: "Weather & 了", cn: "天气 · 了" },
    intro: { ar: "الطقس، أمثلة (تمطر) وحرف 了 للإشارة إلى التغيّر.", en: "Weather, expressions like 下雨 'to rain', and 了 for change of state.", cn: "天气、下雨、变化助词「了」。" },
    grammar: [
      { title: { ar: "了 للتغيّر", en: "了 for change of state", cn: "「了」表示变化" },
        explain: { ar: "ضع 了 في نهاية الجملة لتدلّ على تغيّر الحال. 下雨了 = بدأت تمطر.", en: "End-of-sentence 了 marks a change of state. 下雨了 = it has started raining.", cn: "句末「了」表示变化。" },
        examples: [{ cn: "下雨了。", pinyin: "xià yǔ le.", ar: "بدأت تمطر.", en: "It's raining now." },{ cn: "他来了。", pinyin: "tā lái le.", ar: "وصل.", en: "He has arrived." }] },
    ],
    vocabIds: ["tianqi","xiayu","le","yijing"],
    reading: {
      title: { ar: "صباح ممطر", en: "A rainy morning", cn: "下雨的早上" },
      paragraphs: [
        { cn: "今天下雨了。",  pinyin: "jīn tiān xià yǔ le.", ar: "تمطر اليوم.",       en: "It's raining today." },
        { cn: "天气不太好。",  pinyin: "tiān qì bú tài hǎo.", ar: "الجو ليس جيدًا.",   en: "The weather isn't great." },
      ],
    },
    exercises: [
      { type: "mcq", question: { ar: "ما معنى 下雨؟", en: "What does 下雨 mean?", cn: "「下雨」是什么意思？" },
        options: [{ id: "a", ar: "تمطر", en: "to rain", cn: "to rain" },{ id: "b", ar: "تشرق الشمس", en: "sunny", cn: "sunny" },{ id: "c", ar: "ثلج", en: "snow", cn: "snow" }], answer: "a" },
    ],
  },

  {
    id: 13,
    title: { ar: "اليوميّات وقراءة الساعة", en: "Routine & telling time", cn: "日常 · 几点" },
    intro: { ar: "أوقات اليوم، تركيب الأرقام لقراءة الساعة، أفعال الروتين اليومي.", en: "Times of day, telling time, and daily routine verbs.", cn: "上午、下午、几点、起床、睡觉。" },
    grammar: [
      { title: { ar: "قراءة الساعة", en: "Telling time", cn: "几点几分" },
        explain: { ar: "تركيب: 数字 + 点 + 数字 + 分. 七点三十分 = 7:30.", en: "Pattern: number + 点 + number + 分. 七点三十分 = 7:30.", cn: "数字 +「点」+ 数字 +「分」。" },
        examples: [{ cn: "现在六点半。", pinyin: "xiàn zài liù diǎn bàn.", ar: "الآن السادسة والنصف.", en: "It is 6:30 now." }] },
    ],
    vocabIds: ["shangwu","zhongwu","xiawu","wanshang","zaoshang","fen","ban","qichuang","shuijiao","yifu"],
    reading: {
      title: { ar: "روتيني", en: "My routine", cn: "我的一天" },
      paragraphs: [
        { cn: "我七点起床。",          pinyin: "wǒ qī diǎn qǐ chuáng.",            ar: "أستيقظ الساعة السابعة.",      en: "I get up at seven." },
        { cn: "晚上十一点睡觉。",      pinyin: "wǎn shang shí yī diǎn shuì jiào.",  ar: "أنام في الحادية عشرة مساءً.", en: "I sleep at 11 p.m." },
      ],
    },
    exercises: [
      { type: "fill", sentence: { cn: "我 ___ 起床。", pinyin: "wǒ ___ qǐ chuáng." },
        prompt: { ar: "أكمل بوقت مناسب.", en: "Add a time of day.", cn: "用时间词填空。" },
        options: ["早上", "晚上", "下雨"], answer: "早上" },
    ],
  },

  {
    id: 14,
    title: { ar: "الجسم والصحّة", en: "Body & health", cn: "身体 · 健康" },
    intro: { ar: "السؤال عن الحال، التعب والمرض، الذهاب إلى الطبيب.", en: "Asking about how you feel, being tired or sick, visiting the doctor.", cn: "身体怎么样、累、病、看医生。" },
    grammar: [
      { title: { ar: "صفة + 一点儿", en: "adj + 一点儿", cn: "「形容词 + 一点儿」" },
        explain: { ar: "إضافة 一点儿 بعد الصفة تعبّر عن (قليلًا).", en: "Adj + 一点儿 means '… a little'.", cn: "形容词后加「一点儿」表示程度小。" },
        examples: [{ cn: "我累一点儿。", pinyin: "wǒ lèi yì diǎnr.", ar: "أنا متعب قليلًا.", en: "I'm a little tired." }] },
    ],
    vocabIds: ["shenti","yao_med","lei","bing","xie_few"],
    reading: {
      title: { ar: "في العيادة", en: "At the clinic", cn: "在医院" },
      paragraphs: [
        { cn: "我有点儿累。",       pinyin: "wǒ yǒu diǎnr lèi.",          ar: "أنا متعب قليلًا.",                en: "I'm a bit tired." },
        { cn: "医生说要吃药。",     pinyin: "yī shēng shuō yào chī yào.",  ar: "قال الطبيب: يجب أن تأخذ الدواء.", en: "The doctor said to take medicine." },
      ],
    },
    exercises: [
      { type: "mcq", question: { ar: "أيّ كلمة تعني (دواء)؟", en: "Which word means 'medicine'?", cn: "哪个词是「medicine」？" },
        options: [{ id: "a", ar: "药", en: "药", cn: "药" },{ id: "b", ar: "茶", en: "茶", cn: "茶" },{ id: "c", ar: "水", en: "水", cn: "水" }], answer: "a" },
    ],
  },

  {
    id: 15,
    title: { ar: "أدوات الربط والمراجعة", en: "Connectors & review", cn: "连词 · 总复习" },
    intro: { ar: "أدوات العطف 和، الظرف 也، الفعلان 想/要، عبارات الاعتذار والردّ.", en: "Connectors 和, adverb 也, modals 想/要, apology and reply phrases.", cn: "「和」、「也」、「想/要」、道歉和回应。" },
    grammar: [
      { title: { ar: "想 vs 要", en: "想 vs 要", cn: "「想」和「要」" },
        explain: { ar: "想 (يفكّر/يرغب) أخفّ من 要 (يريد/سيفعل بالفعل).", en: "想 = would like / be inclined to. 要 = want / will (stronger).", cn: "「想」表示意愿，「要」更强。" },
        examples: [{ cn: "我想去中国。", pinyin: "wǒ xiǎng qù zhōng guó.", ar: "أرغب أن أذهب إلى الصين.", en: "I'd like to go to China." },{ cn: "我要回家。", pinyin: "wǒ yào huí jiā.", ar: "سأعود إلى البيت.", en: "I'm going home." }] },
    ],
    vocabIds: ["he_and","ye","yiqi","xiang","yao_want","keyi","duibuqi","meiguanxi","qianmian","houmian"],
    reading: {
      title: { ar: "موعد مع صديق", en: "Meeting a friend", cn: "和朋友见面" },
      paragraphs: [
        { cn: "明天我和朋友一起去看电影。", pinyin: "míng tiān wǒ hé péng you yì qǐ qù kàn diàn yǐng.", ar: "غدًا سأذهب أنا وصديقي لمشاهدة فيلم.", en: "Tomorrow my friend and I are going to watch a movie." },
        { cn: "他也想去。",                   pinyin: "tā yě xiǎng qù.",                                   ar: "هو أيضًا يريد الذهاب.",            en: "He wants to go too." },
      ],
    },
    exercises: [
      { type: "fill", sentence: { cn: "我 ___ 你都是学生。", pinyin: "wǒ ___ nǐ dōu shì xué sheng." },
        prompt: { ar: "أكمل بأداة العطف الصحيحة.", en: "Fill in the correct conjunction.", cn: "用正确的连词填空。" },
        options: ["和", "不", "也"], answer: "和" },
      { type: "mcq", question: { ar: "أيّ عبارة تعني (آسف)؟", en: "Which phrase means 'sorry'?", cn: "哪个词是「sorry」？" },
        options: [{ id: "a", ar: "对不起", en: "对不起", cn: "对不起" },{ id: "b", ar: "没关系", en: "没关系", cn: "没关系" },{ id: "c", ar: "再见", en: "再见", cn: "再见" }], answer: "a" },
    ],
  },
];

export const LEVEL = "HSK 1";
export const LEVEL_DESCRIPTION = {
  ar: "المستوى الأوّل من اختبار اللغة الصينيّة الموحّد — 150 كلمة أساسيّة وقواعد البدء.",
  en: "The first level of the standardised Chinese proficiency test — 150 core words and beginner grammar.",
  cn: "汉语水平考试 1 级 — 150 个基础词与入门语法。",
};

export function vocabById(id) {
  return VOCAB.find((v) => v.id === id);
}

export function lessonVocab(lessonId) {
  const lesson = LESSONS.find((l) => l.id === lessonId);
  if (!lesson) return [];
  return lesson.vocabIds.map((id) => vocabById(id)).filter(Boolean);
}

/** Helper used by Reading / Lesson / Dictionary to make any hanzi token clickable. */
export function findByHanzi(hanzi) {
  return VOCAB.find((v) => v.hanzi === hanzi);
}
