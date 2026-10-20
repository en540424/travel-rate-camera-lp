/**
 * 端末モック全画面で共有するデモデータ。
 *
 * ■ なぜ1ファイルに集めるか
 * 以前、モック2画面の「残り予算」がずれる不整合が起きた（commit 1c5809c）。
 * 画面ごとに数字を直書きすると必ず再発するので、**モックの数字はここだけで持つ**。
 *
 * ■ 計算が合っていること
 *   残り予算 = 予算 − 購入済み合計（候補は差し引かない ＝ アプリの集計と同じ）
 *   合計値は下の ITEMS から計算しているので、記録を足し引きしても画面間でずれない
 *   円換算 = 外貨額 × レート（保存時レート固定・アプリの handleSaveCandidate と同じ考え方）
 *   42,900 × 0.11 = 4,719
 *
 * ■ 掲載してよい値かどうか
 * ここはあくまで**表示例**であり、料金・上限などの仕様値ではない。
 * 仕様値（価格・FREE_LIMITS・Free/Pro差分）は `@/lib/appSpec` を使う。
 */

/** デモの旅行。通貨・レート表記はアプリの formatRate と同形 */
export const TRIP = {
  name: "ソウル旅行",
  flag: "🇰🇷",
  currency: "KRW",
  symbol: "₩",
  /** 1 KRW あたりの円（手入力レート） */
  rate: 0.11,
  /** formatRate(0.11, 'KRW') と同じ文字列 */
  rateLabel: "1 KRW = ¥0.11",
  budgetJpy: 30000,
} as const;

export type DemoItem = {
  /** メモ（アプリは memo をリストのタイトルに使う。無ければ「（メモなし）」） */
  memo: string;
  foreign: string;
  jpy: string;
  jpyNumber: number;
  category: string;
  purchased: boolean;
  /** 記録の日（カレンダー用・当月の日） */
  day: number;
};

/** 保存済みの記録。表示順はアプリの履歴（新しい順）に合わせる */
export const ITEMS: readonly DemoItem[] = [
  {
    memo: "HERA BLACK CUSHION",
    foreign: "₩42,900",
    jpy: "¥4,719",
    jpyNumber: 4719,
    category: "その他",
    purchased: false,
    day: 14,
  },
  {
    memo: "スニーカー",
    foreign: "₩89,000",
    jpy: "¥9,790",
    jpyNumber: 9790,
    category: "衣類",
    purchased: true,
    day: 13,
  },
  {
    memo: "お土産のお菓子",
    foreign: "₩12,000",
    jpy: "¥1,320",
    jpyNumber: 1320,
    category: "お土産",
    purchased: true,
    day: 12,
  },
  {
    memo: "参鶏湯（ランチ）",
    foreign: "₩15,000",
    jpy: "¥1,650",
    jpyNumber: 1650,
    category: "食事",
    purchased: true,
    day: 12,
  },
];

const sum = (predicate: (item: DemoItem) => boolean) =>
  ITEMS.filter(predicate).reduce((total, item) => total + item.jpyNumber, 0);

const purchasedTotal = sum((i) => i.purchased);
const candidateTotal = sum((i) => !i.purchased);

const yen = (n: number) => `¥${n.toLocaleString("ja-JP")}`;

/** 集計値。画面側で足し算せず、必ずここを読む */
export const TOTALS = {
  purchasedJpy: yen(purchasedTotal),
  candidateJpy: yen(candidateTotal),
  /** 残り予算 = 予算 − 購入済み合計 */
  remainingJpy: yen(TRIP.budgetJpy - purchasedTotal),
  budgetJpy: yen(TRIP.budgetJpy),
  savedCount: ITEMS.length,
  purchasedCount: ITEMS.filter((i) => i.purchased).length,
  candidateCount: ITEMS.filter((i) => !i.purchased).length,
} as const;

/**
 * 最大剰余法で整数%に丸め、合計をちょうど100にする（アプリの analytics-core.ts toDisplayPercents と同じ考え方）。
 */
function toDisplayPercents(values: readonly number[]): number[] {
  const total = values.reduce((a, b) => a + b, 0);
  if (total <= 0) return values.map(() => 0);
  const raw = values.map((v) => (v / total) * 100);
  const floors = raw.map(Math.floor);
  let rest = 100 - floors.reduce((a, b) => a + b, 0);
  const order = raw
    .map((r, i) => ({ i, frac: r - Math.floor(r) }))
    .sort((a, b) => b.frac - a.frac);
  for (const { i } of order) {
    if (rest <= 0) break;
    floors[i] += 1;
    rest -= 1;
  }
  return floors;
}

const purchasedByCategory = ITEMS.filter((i) => i.purchased).reduce<
  Record<string, { total: number; count: number }>
>((acc, item) => {
  const entry = acc[item.category] ?? { total: 0, count: 0 };
  entry.total += item.jpyNumber;
  entry.count += 1;
  acc[item.category] = entry;
  return acc;
}, {});

const categoryRows = Object.entries(purchasedByCategory).sort((a, b) => b[1].total - a[1].total);
const categoryShares = toDisplayPercents(categoryRows.map(([, v]) => v.total));

/**
 * カテゴリー別分析（Pro）。アプリの集計は**購入済みのみ**が対象。金額の降順。
 * 構成比は購入済み合計に対する割合で、横棒の長さも同じ割合（アプリの CategorySpendCard と同じ）。
 */
export const CATEGORY_ANALYSIS = categoryRows.map(([label, v], index) => ({
  label,
  total: yen(v.total),
  count: v.count,
  share: categoryShares[index],
}));

/** デモの「今日」。ITEMS の最新の記録日（候補を保存した日）に合わせる */
export const DEMO_TODAY = { year: 2026, month: 9, day: 14 } as const;

const WEEKDAYS_JA = ["日", "月", "火", "水", "木", "金", "土"] as const;

/**
 * 分析の縦棒グラフ（日別の購入済み金額）。ITEMS の購入済みから日ごとに足しているので、
 * 棒の合計＝まとめの「購入済みの合計」＝カテゴリー別の合計 が必ず一致する（アプリの不変条件と同じ）。
 * 月表示は横スクロールで約10日分が見える。今月は今日が見える位置から始まるので、今日までの10日分を出す。
 */
export const DAILY_PURCHASED = Array.from({ length: 10 }, (_, i) => {
  const day = DEMO_TODAY.day - 9 + i;
  const weekday = new Date(Date.UTC(DEMO_TODAY.year, DEMO_TODAY.month - 1, day)).getUTCDay();
  return {
    day,
    weekday: WEEKDAYS_JA[weekday],
    weekdayIndex: weekday,
    amount: sum((item) => item.purchased && item.day === day),
    isToday: day === DEMO_TODAY.day,
  };
});

const peakDay = DAILY_PURCHASED.reduce((best, d) => (d.amount > best.amount ? d : best));

/**
 * 縦棒グラフの目盛り。上端は 1 / 1.5 / 2 / 3 / 4 / 5 / 6 / 8 ×10^n のきりのいい金額
 * （アプリの niceAxisMax と同じ刻み）。10万円未満は「¥10,000 / ¥5,000 / ¥0」のように円で出す。
 */
const axisMax = (() => {
  const max = peakDay.amount;
  if (max <= 0) return 0;
  const base = 10 ** Math.floor(Math.log10(max));
  for (const step of [1, 1.5, 2, 3, 4, 5, 6, 8, 10]) if (step * base >= max) return step * base;
  return 10 * base;
})();

export const DAILY_CHART = {
  axisMax,
  axisLabels: { top: yen(axisMax), half: yen(axisMax / 2), zero: "¥0" },
  /** 未選択時の読み取り欄＝「この月でいちばん多い日」 */
  peakLabel: `${DEMO_TODAY.month}月${peakDay.day}日（${peakDay.weekday}）`,
  peakAmount: yen(peakDay.amount),
} as const;

/**
 * いまOCRで読み取って保存しようとしている1件 ＝ ITEMS の先頭（候補として保存前）。
 * OCR結果画面・カメラ画面・機能紹介の換算例は、すべてここを見る。
 * **画面側で金額を直書きしない**（1c5809cのずれを繰り返さないため）。
 */
export const OCR_SUBJECT = ITEMS[0];

/** 金額入力欄の表示。アプリは通貨記号を数値と別に描くので、記号を外した桁だけ渡す */
export const OCR_SUBJECT_DIGITS = OCR_SUBJECT.foreign.replace(TRIP.symbol, "");

/** OCRで読み取れた価格候補（先頭が選択中）。値札に複数の数字が写った状態 */
export const PRICE_CANDIDATES = [OCR_SUBJECT.foreign, "₩38,000"] as const;

/** OCRで読み取れたメモ候補。1件目は実際にメモへ入れた文言 */
export const MEMO_CANDIDATES = [{ text: OCR_SUBJECT.memo, added: false }] as const;

/** 翻訳画面のデモ会話 */
export const TRANSLATION_DEMO = {
  sourceLabel: "日本語",
  targetLabel: "韓国語",
  source: "これのいちばん小さいサイズはありますか？",
  target: "이것의 가장 작은 사이즈가 있나요?",
} as const;
