import React, { useMemo, useState } from "react";
import PageShell, { PageHeader } from "@/components/PageShell";
import { VOCAB } from "@/data/hsk1";
import { useContent, useLang } from "@/lib/i18n";

/**
 * Approximate stroke counts for the simplified-Chinese characters appearing
 * in HSK 1. These are factual reference values used to display "how many
 * strokes" alongside each character. If a character is missing, we fall back
 * to a sensible default of 0 (rendered as "—").
 */
const STROKE_MAP = {
  "你": 7, "好": 6, "我": 7, "他": 5, "她": 6, "们": 5, "呢": 8, "吗": 6, "再": 6, "见": 4,
  "请": 10, "谢": 12, "不": 4, "是": 9, "什": 4, "么": 3, "人": 2, "中": 4, "国": 8, "美": 9,
  "叫": 5, "名": 6, "字": 6, "谁": 10, "的": 8, "汉": 5, "语": 9, "爸": 8, "妈": 6, "儿": 2,
  "子": 3, "女": 3, "弟": 7, "妹": 8, "哥": 10, "姐": 8, "有": 6, "没": 7, "很": 9, "个": 3,
  "一": 1, "二": 2, "三": 3, "四": 5, "五": 4, "六": 4, "七": 2, "八": 2, "九": 2, "十": 2,
  "零": 13, "块": 7, "多": 6, "少": 4, "钱": 10, "岁": 6, "年": 6, "月": 4, "日": 4, "号": 5,
  "星": 9, "期": 12, "今": 4, "天": 4, "明": 8, "昨": 9, "现": 8, "在": 6, "点": 9, "分": 4,
  "钟": 9, "时": 7, "候": 10, "学": 8, "生": 5, "老": 6, "师": 6, "同": 6, "朋": 8, "友": 4,
  "习": 3, "工": 3, "作": 7, "医": 7, "院": 9, "校": 10, "书": 4, "本": 5, "会": 6, "能": 10,
  "去": 5, "来": 7, "哪": 9, "那": 6, "这": 7, "上": 3, "下": 3, "前": 9, "后": 6, "里": 7,
  "饭": 7, "店": 8, "商": 11, "飞": 3, "机": 6, "出": 5, "租": 10, "车": 4, "吃": 6, "喝": 12,
  "水": 4, "果": 8, "苹": 8, "茶": 9, "菜": 11, "米": 6, "喜": 12, "欢": 6, "爱": 10, "大": 3,
  "小": 3, "冷": 7, "热": 10, "高": 10, "兴": 6, "漂": 14, "亮": 9, "太": 4, "都": 10, "看": 9,
  "听": 7, "说": 9, "读": 10, "写": 5, "做": 11, "买": 6, "开": 4, "坐": 7, "回": 6, "认": 4,
  "识": 7, "电": 5, "话": 8, "视": 8, "脑": 10, "影": 15, "几": 2, "怎": 9, "样": 10, "为": 4,
  "因": 6, "气": 4, "雨": 8, "了": 2, "已": 3, "经": 8, "午": 4, "晚": 11, "早": 6, "半": 5,
  "起": 10, "床": 7, "睡": 13, "觉": 9, "衣": 6, "服": 8, "身": 7, "体": 7, "药": 9, "累": 11,
  "病": 10, "些": 8, "和": 8, "也": 3, "想": 13, "要": 9, "可": 5, "以": 4, "对": 5, "对不起": 0,
  "没关系": 0,
};

export default function Writing() {
  const c = useContent();
  const { lang } = useLang();
  const cards = useMemo(() => {
    const seen = new Set();
    const list = [];
    VOCAB.forEach((v) => {
      Array.from(v.hanzi).forEach((ch) => {
        if (!/[\u4E00-\u9FFF]/.test(ch)) return;
        if (seen.has(ch)) return;
        seen.add(ch);
        list.push({ ch, parent: v });
      });
    });
    return list;
  }, []);

  const [idx, setIdx] = useState(0);
  const card = cards[idx];
  const stroke = STROKE_MAP[card.ch] ?? 0;

  return (
    <PageShell tone="light">
      <PageHeader eyebrow={c.writing.eyebrow} title={c.writing.title} subtitle={c.writing.subtitle} />
      <section>
        <div className="max-w-[800px] mx-auto px-5 md:px-10 py-10">
          <button
            onClick={() => setIdx((i) => (i + 1) % cards.length)}
            className="block w-full rounded-2xl border border-ink-9/10 bg-ink-1/40 hover:bg-ink-1 transition-colors p-10 text-center"
          >
            <div className="font-mono text-[11px] uppercase tracking-widest opacity-60 mb-2">
              {idx + 1} / {cards.length}
            </div>
            <div className="font-han text-[140px] md:text-[200px] leading-none">{card.ch}</div>
            <div className="mt-4 font-mono text-sm tracking-widest opacity-80">{card.parent.pinyin}</div>
            <div className="mt-1 opacity-80">
              {lang === "ar" ? card.parent.ar : lang === "en" ? card.parent.en : card.parent.hanzi}
            </div>
            <div className="mt-5 inline-flex items-center gap-2 px-4 py-2 rounded-full bg-ink-9 text-ink-0 font-mono text-[11px] uppercase tracking-widest">
              <span className="brush-dot inline-block w-2 h-2 bg-accent rounded-full" />
              {c.writing.strokesLabel}: {stroke || "—"}
            </div>
          </button>
          <p className="mt-4 text-center font-mono text-[11px] uppercase tracking-widest opacity-60">{c.writing.hint}</p>
        </div>
      </section>
    </PageShell>
  );
}
