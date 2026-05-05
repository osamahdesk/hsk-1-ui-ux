import React, { useMemo, useState } from "react";
import PageShell, { PageHeader } from "@/components/PageShell";
import { useContent, useLang } from "@/lib/i18n";
import { shuffle } from "@/lib/utils";

/**
 * Picture quiz — uses real photos from Wikimedia Commons (CC / public-domain
 * thumbnails fetched from the Wikipedia summary API). Each round shows one
 * image and four hanzi options; the user picks the matching word.
 */
const ITEMS = [
  { id: "ren",      hanzi: "人",   pinyin: "rén",      img: "/images/quiz/ren.jpg",      ar: "شخص",    en: "person" },
  { id: "shu",      hanzi: "书",   pinyin: "shū",      img: "/images/quiz/shu.jpg",      ar: "كتاب",   en: "book" },
  { id: "feiji",    hanzi: "飞机", pinyin: "fēi jī",   img: "/images/quiz/feiji.jpg",    ar: "طائرة",  en: "airplane" },
  { id: "shui",     hanzi: "水",   pinyin: "shuǐ",     img: "/images/quiz/shui.jpg",     ar: "ماء",    en: "water" },
  { id: "cha",      hanzi: "茶",   pinyin: "chá",      img: "/images/quiz/cha.jpg",      ar: "شاي",    en: "tea" },
  { id: "pingguo",  hanzi: "苹果", pinyin: "píng guǒ", img: "/images/quiz/pingguo.jpg",  ar: "تفاحة",  en: "apple" },
  { id: "diannao",  hanzi: "电脑", pinyin: "diàn nǎo", img: "/images/quiz/diannao.jpg",  ar: "حاسوب",  en: "computer" },
  { id: "dianhua",  hanzi: "电话", pinyin: "diàn huà", img: "/images/quiz/dianhua.jpg",  ar: "هاتف",   en: "phone" },
  { id: "dianshi",  hanzi: "电视", pinyin: "diàn shì", img: "/images/quiz/dianshi.jpg",  ar: "تلفاز",  en: "television" },
  { id: "dianying", hanzi: "电影", pinyin: "diàn yǐng", img: "/images/quiz/dianying.jpg", ar: "فيلم",   en: "movie" },
  { id: "yifu",     hanzi: "衣服", pinyin: "yī fu",    img: "/images/quiz/yifu.jpg",     ar: "ملابس",  en: "clothes" },
  { id: "tianqi",   hanzi: "天气", pinyin: "tiān qì",  img: "/images/quiz/tianqi.jpg",   ar: "طقس",    en: "weather" },
  { id: "yiyuan",   hanzi: "医院", pinyin: "yī yuàn",  img: "/images/quiz/yiyuan.jpg",   ar: "مستشفى", en: "hospital" },
  { id: "xuexiao",  hanzi: "学校", pinyin: "xué xiào", img: "/images/quiz/xuexiao.jpg",  ar: "مدرسة",  en: "school" },
  { id: "fandian",  hanzi: "饭店", pinyin: "fàn diàn", img: "/images/quiz/fandian.jpg",  ar: "مطعم",   en: "restaurant" },
];

export default function ImageQuiz() {
  const c = useContent();
  const { lang } = useLang();
  const [seed, setSeed] = useState(Date.now());
  const [picked, setPicked] = useState(null);
  const [score, setScore] = useState({ correct: 0, total: 0 });
  const [revealed, setRevealed] = useState(false);

  const round = useMemo(() => {
    const target = shuffle(ITEMS, seed)[0];
    const decoys = shuffle(ITEMS.filter((i) => i.id !== target.id), seed + 1).slice(0, 3);
    const options = shuffle([target, ...decoys], seed + 2);
    return { target, options };
  }, [seed]);

  const onPick = (id) => {
    if (revealed) return;
    const isCorrect = id === round.target.id;
    setPicked(id);
    setRevealed(true);
    setScore((s) => ({ correct: s.correct + (isCorrect ? 1 : 0), total: s.total + 1 }));
  };

  const onNext = () => {
    setPicked(null);
    setRevealed(false);
    setSeed(Date.now());
  };

  const showLabel = (o) => (lang === "ar" ? o.ar : lang === "en" ? o.en : o.hanzi);

  return (
    <PageShell tone="light">
      <PageHeader
        eyebrow={c.imageQuiz.eyebrow}
        title={c.imageQuiz.title}
        subtitle={c.imageQuiz.subtitle}
        right={
          <div className="font-mono text-[12px] tracking-widest uppercase opacity-70">
            {score.correct} / {score.total}
          </div>
        }
      />
      <section>
        <div className="max-w-[900px] mx-auto px-5 md:px-10 py-12">
          <div className="rounded-3xl border border-ink-9/10 overflow-hidden bg-ink-9 relative">
            <img
              src={round.target.img}
              alt=""
              className="w-full h-[320px] md:h-[440px] object-cover"
              loading="lazy"
            />
            <div className="absolute inset-0 pointer-events-none bg-gradient-to-t from-ink-9/60 via-transparent to-transparent" />
            <div className="absolute bottom-3 left-4 right-4 flex items-center justify-between font-mono text-[10px] uppercase tracking-widest text-ink-2">
              <span>img · wikimedia</span>
              <span>HSK 1</span>
            </div>
          </div>

          <div className="mt-7 grid grid-cols-2 gap-3">
            {round.options.map((o) => {
              const correct = revealed && o.id === round.target.id;
              const wrong = revealed && picked === o.id && o.id !== round.target.id;
              return (
                <button
                  key={o.id}
                  onClick={() => onPick(o.id)}
                  className={`px-4 py-5 rounded-2xl border text-center transition-colors ${
                    correct ? "border-accent bg-accent/15" :
                    wrong   ? "border-brick bg-brick/15" :
                              "border-ink-9/15 hover:bg-ink-1"
                  }`}
                >
                  <div className="font-han text-3xl">{o.hanzi}</div>
                  <div className="font-mono text-[12px] tracking-widest opacity-60 mt-1">{o.pinyin}</div>
                  <div className="text-[13.5px] mt-1 opacity-80">{showLabel(o)}</div>
                </button>
              );
            })}
          </div>

          <div className="mt-7 flex items-center justify-between gap-3">
            <span className="font-mono text-[11px] tracking-widest uppercase">
              {revealed ? (picked === round.target.id ? c.exercises.correct : c.exercises.wrong) : "·"}
            </span>
            <button onClick={onNext} className="btn-pill btn-dark">
              {c.imageQuiz.next} →
            </button>
          </div>
        </div>
      </section>
    </PageShell>
  );
}
