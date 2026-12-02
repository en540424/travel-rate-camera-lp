/**
 * LP掲載仕様の単一ソース。
 *
 * ここの値は本体アプリ（travel-rate-camera-app）の実装を正とする：
 *   - 無料上限      : src/config/limits.ts の FREE_LIMITS（trips: 1 / saves: 10）
 *   - Free/Pro差分  : src/app/pro-features.tsx の ROWS（比較表）／src/app/pro.tsx（訴求文）
 *                     ／src/app/purchase-confirm.tsx の INCLUDED（Pro 5項目）
 *   - 旅行の境界    : src/config/limits.ts の canRestoreTrip / canSwitchTrip / isTripReadOnly
 *                     （Freeは記録中の旅行1件まで。終了した旅行は残り、記録の編集・削除は可・再開と新しい記録は不可）
 *   - 翻訳          : src/app/(tabs)/translation.tsx（テキスト・音声／写真／カメラ）・SmartCameraLayer（メインカメラ）
 *                     Apple Translation を使うため **iOS 18以降**（アプリの最低OSは16.4）
 *   - Product ID    : src/config/revenuecat.ts
 *   - 下タブ構成    : src/app/(tabs)/_layout.tsx
 *   - 通貨          : src/constants/currencies.ts
 *   - カテゴリー    : src/config/categories.ts
 *   - 価格          : Human確定値（月額¥500／年額¥4,000）。Pro+ は未確定（PRO_PLUS_PRICING = null）
 *   - Pro+          : src/components/proplus/plan-compare.tsx（3プラン比較）／src/lib/proplus/proplus-purchase-core.ts
 *                     （買い物マップ・旅行の予定）。AI翻訳は初回公開で提供できるか未定のため LP には書かない
 *
 * ルール：
 *   1. **未実装の機能をここへ書かない。** 将来候補は FUTURE_CANDIDATES に隔離し、
 *      LP本文（Free/Pro/Pro+の表）からは参照しない
 *   2. 各セクションのコピーはこのファイルを読む。コンポーネント側に数値を直書きしない
 *   3. アプリ側の仕様が変わったら、まずここを直す
 *   4. `travel-rate-camera-app/ss_*.png`（2026-06・旧青テーマ・4タブ）と
 *      `design/*-v4.png`（¥480/¥3,800仮・高性能OCR等の将来候補を含む）は**古い**。
 *      価格・上限・機能の値をそれらから写さない
 */

/** 無料版の上限（アプリの FREE_LIMITS と一致させること） */
export const FREE_LIMITS = {
  /** 記録中にできる旅行の件数。終了した旅行は件数に含まず、残って閲覧できる（今の旅行を終了すれば新しい旅行を始められる） */
  trips: 1,
  /** 1つの旅行につき保存できる件数 */
  savesPerTrip: 10,
} as const;

/** 価格（Human確定・2026-09） */
export const PRICING = {
  monthlyYen: 500,
  annualYen: 4000,
  /** 年額を12で割った月あたり実質額（表示用・端数切り捨て） */
  get annualPerMonthYen() {
    return Math.floor(this.annualYen / 12);
  },
  /** 年額にした場合の割引率（%・表示用・端数切り捨て） */
  get annualDiscountPercent() {
    return Math.floor((1 - this.annualYen / (this.monthlyYen * 12)) * 100);
  },
} as const;

/** 無料版でできること（すべて実装済み） */
export const FREE_FEATURES: readonly string[] = [
  "カメラで値札を読み取って円換算（OCR）",
  "スマートカメラ（かざすだけで商品名の翻訳と円の目安）",
  "通貨換算（換算タブ）",
  "翻訳（テキスト）",
  "リアルタイム翻訳（カメラにかざした文字の近くに訳を表示）",
  "写真翻訳（撮影・カメラロールの画像の文章を翻訳）",
  "音声入力（読み上げた言葉を文字に）",
  "読み上げ（翻訳文を音声で再生）",
  "商品写真を記録に添付",
  "買い物カレンダー",
  "期間ごとの分析（購入済みの合計・件数と縦棒グラフ）",
  "カテゴリーを選んで保存",
  "終了した旅行の記録の閲覧・編集・削除",
  `1つの旅行につき${FREE_LIMITS.savesPerTrip}件まで保存`,
  `記録中の旅行は${FREE_LIMITS.trips}件まで`,
];

/** Proで解放されること（すべて実装済み・アプリの purchase-confirm.tsx の INCLUDED と同じ項目・同じ順） */
export const PRO_FEATURES: readonly string[] = [
  "保存無制限",
  "複数の旅行を同時に管理（切り替え・終了した旅行の再開）",
  "カテゴリーで絞り込み",
  "カテゴリー別の分析（横棒グラフで金額・件数・構成比）",
  "CSVエクスポート",
];

/**
 * LPにPro+（Free/Pro/Pro+の3プラン）を載せるかどうか。
 *
 * **アプリの初回公開でPro+を提供するかどうか（Human判断）と必ず一致させる。**
 * false にすると、Pro+のカード・比較表の列と行・Pro+の紹介セクション・Pro+のFAQ・
 * プライバシーポリシーと利用規約のPro+の記述がすべて消え、従来の2プランのLPに戻る。
 * 型を boolean に広げているのは、false 側の分岐も型検査の対象に残すため（リテラル型だと分岐が到達不能になる）。
 */
export const SHOW_PRO_PLUS: boolean = true;

/**
 * Pro+ の価格。**未確定のため null。** null の間は、LPのどこにも金額を書かず、
 * PRO_PLUS_PRICE_NOTE の文だけを出す。App Storeの価格が確定してから数値を入れる
 */
export const PRO_PLUS_PRICING: { monthlyYen: number; annualYen: number } | null = null;

/** Pro+ の価格が未確定の間に出す文（PRO_PLUS_PRICING が null のとき） */
export const PRO_PLUS_PRICE_NOTE = "価格は公開時に App Store でお知らせします";

/**
 * Pro+ で使えること（アプリの初回公開で提供予定）。Pro のすべての機能に、次の2つが加わる。
 * AI翻訳（AIテキスト翻訳・AI音声翻訳）は本番の翻訳エンジンが未接続で、初回公開で提供できるか未定のため、ここへ書かない。
 */
export const PRO_PLUS_FEATURES: readonly string[] = [
  "Proのすべての機能",
  "買い物マップ（店を地図に登録）",
  "旅行の予定（カレンダーへ追加）",
];

/**
 * 無料版とProの比較表。
 * 本体アプリ `src/app/pro-features.tsx` の ROWS と同じ切り分け・同じ順序を保つ。
 * 「カテゴリーの保存は無料でもできる／絞り込みと分析はPro」という区別を崩さない。
 * 先頭の「同じ」行（翻訳・分析など）はLPだけの補足。旅行の行はアプリと同じ「記録中の旅行」で書き、
 * 「同時に管理できる旅行」「旅行作成数」とは書かない（Freeでも終了した旅行は何件でも残るため）。
 */
export const COMPARE_ROWS: readonly {
  label: string;
  free: string;
  pro: string;
  /** Pro+ の列。Pro+ を載せない（SHOW_PRO_PLUS = false）ときは表示しない */
  proPlus: string;
  /** 無料版でも使えて、Proで変わらない行（表の強調を抑える） */
  same?: boolean;
  /** Pro+ だけの行。SHOW_PRO_PLUS = false のときは行ごと出さない */
  proPlusOnly?: boolean;
  /** ラベルの下に小さく添える補足（無料の「買い物カレンダー」との取り違えを避けるため） */
  sub?: string;
}[] = [
  { label: "カメラで円換算（OCR）", free: "○", pro: "○", proPlus: "○", same: true },
  { label: "翻訳（リアルタイム・写真・音声）", free: "○", pro: "○", proPlus: "○", same: true },
  { label: "カレンダー・期間ごとの分析", free: "○", pro: "○", proPlus: "○", same: true },
  { label: "保存件数（1旅行につき）", free: `${FREE_LIMITS.savesPerTrip}件`, pro: "無制限", proPlus: "無制限" },
  { label: "記録中の旅行", free: `${FREE_LIMITS.trips}件まで`, pro: "無制限", proPlus: "無制限" },
  { label: "終了した旅行の再開", free: "—", pro: "○", proPlus: "○" },
  { label: "カテゴリー保存", free: "○", pro: "○", proPlus: "○", same: true },
  { label: "カテゴリー絞り込み", free: "—", pro: "○", proPlus: "○" },
  { label: "カテゴリー分析", free: "—", pro: "○", proPlus: "○" },
  { label: "CSV書き出し", free: "—", pro: "○", proPlus: "○" },
  /* Pro+ だけの2行。アプリの plan-compare.tsx の行（買い物マップ・旅行の予定）と同じ。
     無料の「買い物カレンダー」とは別物なので、ラベルで「旅行の予定」と呼び分ける（アプリの項目名と同じ） */
  { label: "買い物マップ", sub: "店を地図に登録", free: "—", pro: "—", proPlus: "○", proPlusOnly: true },
  { label: "旅行の予定", sub: "カレンダーへ追加", free: "—", pro: "—", proPlus: "○", proPlusOnly: true },
];

/**
 * 将来候補。**現時点ではProの内容ではない。**
 * LPのFree/Pro/Pro+表・機能紹介・FAQの「Proでできること」からは絶対に参照しない。
 * 将来実装したらここから PRO_FEATURES（または PRO_PLUS_FEATURES）へ移す。
 * （「Pro+」は2026-12-02に、買い物マップ・旅行の予定として PRO_PLUS_FEATURES へ移した。
 *   「クラウドAI機能」にはPro+のAI翻訳を含む。初回公開で提供できるか未定のため、LPには書かない）
 */
export const FUTURE_CANDIDATES: readonly string[] = [
  "自動為替取得",
  "高性能クラウドOCR",
  "PDFエクスポート",
  "クラウドAI機能",
];

/** 公開URL（App Store提出時に必要。未確定のものは null のまま推測で埋めない） */
export const LINKS = {
  privacy: "/privacy",
  terms: "/terms",
  contact: "/contact",
  licenses: "/licenses",
  /** App Store公開URL。未公開のため null。確定するまで推測で埋めない */
  appStore: null as string | null,
} as const;

/** 対応通貨（アプリの src/constants/currencies.ts と一致させること） */
export const CURRENCIES: readonly {
  code: string;
  label: string;
  symbol: string;
  flag: string;
}[] = [
  { code: "USD", label: "米ドル", symbol: "$", flag: "🇺🇸" },
  { code: "KRW", label: "韓国ウォン", symbol: "₩", flag: "🇰🇷" },
  { code: "TWD", label: "台湾ドル", symbol: "NT$", flag: "🇹🇼" },
  { code: "THB", label: "タイバーツ", symbol: "฿", flag: "🇹🇭" },
  { code: "EUR", label: "ユーロ", symbol: "€", flag: "🇪🇺" },
  { code: "GBP", label: "英ポンド", symbol: "£", flag: "🇬🇧" },
];

/** 国内モード。旅先通貨ではないので CURRENCIES には含めない（アプリ側も JPY は別扱い） */
export const DOMESTIC_CURRENCY = {
  code: "JPY",
  label: "円（国内）",
  symbol: "¥",
  flag: "🇯🇵",
} as const;

/** 買い物カテゴリー（アプリの src/config/categories.ts と一致させること・表示順もこの順） */
export const CATEGORIES: readonly string[] = [
  "食事",
  "お土産",
  "衣類",
  "交通",
  "娯楽",
  "その他",
];

/**
 * 下タブ構成（アプリの src/app/(tabs)/_layout.tsx と一致させること）。
 * 「翻訳」はApple Translation依存のためiOS限定だが、本アプリはiOS向けなので7本すべて出す。
 * 端末モックのタブバーはこの配列を正とする。
 */
export const TABS: readonly string[] = [
  "カメラ",
  "翻訳",
  "換算",
  "履歴",
  "カレンダー",
  "分析",
  "設定",
];
