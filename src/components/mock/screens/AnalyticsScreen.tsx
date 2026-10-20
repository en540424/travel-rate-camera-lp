import { StatusBar, TabBar } from "../chrome";
import { CATEGORY_ANALYSIS, DAILY_CHART, DAILY_PURCHASED, DEMO_TODAY, TOTALS } from "../demoData";

/**
 * 分析画面のモック。
 *
 * 本体アプリ `src/app/(tabs)/analytics.tsx`（2026-10再設計後）の実装に一致させている：
 *   - 期間切替（今日 / 月 / 年）が一番上
 *   - 黒いまとめカード（AnalysisSummaryCard）：期間ナビ（‹ 2026年9月 ›）・「購入済みの合計」を大きく・
 *     購入済み件数・候補合計・保存件数 ＝ **無料版でも使える**
 *   - 「日別の購入済み金額」（SpendBarChart）：読み取り欄（この月でいちばん多い日）・上端/半分/0の3本の目盛り・
 *     日付＋曜日（土＝青・日＝赤）・今日は緑の丸 ＝ **無料版でも使える**（Proと同じもの）
 *   - 「9月のカテゴリー別」（CategorySpendCard）＝ **Proのみ**。1カテゴリー2行（名前・件数・金額／横棒・%）。
 *     ここではPro加入時の状態を描く（アプリの無料版は実データを出さず、最下部にPro導線だけを置く。
 *     Proであることはセクションのキャプションと料金表で伝える）
 *   - 棒の色は tokens.ts の chartBar（#7F8FC4）。横棒は primary（#0E9488）で、長さは全体に対する割合
 * 数字はすべて demoData.ts から計算（購入済みの合計＝棒の合計＝カテゴリー別の合計）。
 */

/** 棒グラフの描画高さ（px）。アプリは148。端末枠に収めるため少し詰める */
const CHART_H = 96;

export default function AnalyticsScreen() {
  return (
    <>
      <StatusBar time="20:11" />

      {/* text-left：ScreensSection の列は text-center なので、アプリと同じ左揃えに戻す */}
      <div className="relative flex flex-1 flex-col gap-[12px] overflow-hidden px-[15px] pt-[8px] text-left">
        <span className="text-[20px] font-bold tracking-[-0.3px] text-text">分析</span>

        {/* 期間切替 */}
        <div className="flex flex-none gap-[4px] rounded-full border border-line bg-card p-[3px] shadow-[0_1px_2px_rgba(16,33,31,0.04)]">
          {[
            { label: "今日", active: false },
            { label: "月", active: true },
            { label: "年", active: false },
          ].map((period) => (
            <div
              key={period.label}
              className={`flex-1 rounded-full py-[7px] text-center text-[14px] ${
                period.active ? "bg-brand font-bold text-white" : "font-semibold text-body"
              }`}
            >
              {period.label}
            </div>
          ))}
        </div>

        {/* まとめ（黒いカード・無料版でも使える） */}
        <div className="flex flex-none flex-col rounded-card-lg bg-ink px-[16px] pb-[12px] pt-[10px] shadow-[0_1px_2px_rgba(16,33,31,0.04)]">
          <div className="flex items-center justify-between">
            <span className="flex h-[30px] w-[30px] items-center justify-center rounded-full bg-white/[0.08] text-[22px] leading-none text-brand-accent">
              ‹
            </span>
            <span className="text-[14px] font-bold text-white tabular">
              {DEMO_TODAY.year}年{DEMO_TODAY.month}月
            </span>
            <span className="flex h-[30px] w-[30px] items-center justify-center rounded-full bg-white/[0.08] text-[22px] leading-none text-brand-accent">
              ›
            </span>
          </div>
          <div className="mt-[6px] flex flex-col items-center gap-[1px]">
            <span className="text-[11px] font-bold text-brand-accent">購入済みの合計</span>
            <span className="text-[32px] font-bold leading-[38px] tracking-[-0.6px] text-white tabular">
              {TOTALS.purchasedJpy}
            </span>
            <span className="text-[11px] font-semibold text-ink-sub tabular">
              購入済み {TOTALS.purchasedCount}件
            </span>
          </div>
          <div className="mt-[10px] flex items-stretch border-t border-white/[0.14] pt-[9px]">
            <div className="flex flex-1 flex-col items-center gap-[2px]">
              <span className="flex items-center gap-[5px] text-[10.5px] font-semibold text-ink-muted">
                <span aria-hidden className="h-[7px] w-[7px] rounded-full bg-candidate" />
                候補合計
              </span>
              <span className="text-[15px] font-bold text-candidate tabular">{TOTALS.candidateJpy}</span>
            </div>
            <div className="w-px bg-white/[0.14]" />
            <div className="flex flex-1 flex-col items-center gap-[2px]">
              <span className="text-[10.5px] font-semibold text-ink-muted">保存件数</span>
              <span className="text-[15px] font-bold text-white tabular">{TOTALS.savedCount}件</span>
            </div>
          </div>
        </div>

        {/* 日別の購入済み金額（縦棒グラフ・無料版でも使える） */}
        <div className="flex flex-none flex-col rounded-card-lg border border-line bg-card px-[14px] pb-[10px] pt-[12px] shadow-[0_1px_2px_rgba(16,33,31,0.04)]">
          <span className="text-[14px] font-bold text-text">日別の購入済み金額</span>

          {/* 読み取り欄（未選択時は「この月でいちばん多い日」） */}
          <div className="mt-[8px] flex items-end justify-between gap-[10px]">
            <div className="flex flex-col">
              <span className="text-[10px] font-semibold text-muted">この月でいちばん多い日</span>
              <span className="text-[13px] font-bold text-text tabular">{DAILY_CHART.peakLabel}</span>
            </div>
            <span className="text-[20px] font-bold leading-[26px] text-text tabular">
              {DAILY_CHART.peakAmount}
            </span>
          </div>

          {/* 棒＋右端の目盛り */}
          <div className="mt-[10px] flex gap-[6px]">
            <div className="relative flex-1">
              {/* 目盛り線：上端・半分（細線）と0（1px） */}
              <div aria-hidden className="absolute inset-x-0 top-0 border-t border-input-border/80" />
              <div
                aria-hidden
                className="absolute inset-x-0 border-t border-input-border/80"
                style={{ top: CHART_H / 2 }}
              />
              <div
                aria-hidden
                className="absolute inset-x-0 border-t border-input-border"
                style={{ top: CHART_H }}
              />

              <div className="relative flex items-end" style={{ height: CHART_H }}>
                {DAILY_PURCHASED.map((d) => {
                  const h =
                    d.amount > 0 && DAILY_CHART.axisMax > 0
                      ? Math.max(4, Math.round((d.amount / DAILY_CHART.axisMax) * CHART_H))
                      : 0;
                  return (
                    <div key={d.day} className="flex flex-1 justify-center">
                      {h > 0 && (
                        <div
                          className="w-[62%] rounded-b-[2px] rounded-t-[5px] bg-chart-bar"
                          style={{ height: h }}
                        />
                      )}
                    </div>
                  );
                })}
              </div>

              {/* 日付＋曜日（土＝青・日＝赤）。今日は緑の丸 */}
              <div className="mt-[5px] flex">
                {DAILY_PURCHASED.map((d) => (
                  <div key={d.day} className="flex flex-1 flex-col items-center gap-[1px]">
                    <span
                      className={`min-w-[19px] rounded-full px-[2px] text-center text-[10px] leading-[15px] tabular ${
                        d.isToday ? "bg-brand font-extrabold text-white" : "font-semibold text-body"
                      }`}
                    >
                      {d.day}
                    </span>
                    <span
                      className={`text-[8.5px] font-semibold leading-[11px] ${
                        d.weekdayIndex === 6
                          ? "text-[#3B6FD1]"
                          : d.weekdayIndex === 0
                            ? "text-[#D04A3A]"
                            : "text-muted"
                      }`}
                    >
                      {d.weekday}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            {/* 右端の目盛り（上端・半分・0） */}
            <div className="relative w-[44px] flex-none" style={{ height: CHART_H }}>
              {[
                { label: DAILY_CHART.axisLabels.top, top: 0 },
                { label: DAILY_CHART.axisLabels.half, top: CHART_H / 2 },
                { label: DAILY_CHART.axisLabels.zero, top: CHART_H },
              ].map((tick) => (
                <span
                  key={tick.label}
                  className="absolute right-0 -translate-y-1/2 text-[8.5px] font-semibold text-muted tabular"
                  style={{ top: tick.top }}
                >
                  {tick.label}
                </span>
              ))}
            </div>
          </div>

          <span className="mt-[8px] text-[9.5px] font-medium text-muted">
            左右にスワイプで1日〜月末、棒をタップで金額を表示
          </span>
        </div>

        {/* 9月のカテゴリー別（Pro・横棒グラフ） */}
        <div className="flex flex-none flex-col rounded-card-lg border border-line bg-card px-[14px] pb-[12px] pt-[12px] shadow-[0_1px_2px_rgba(16,33,31,0.04)]">
          <span className="text-[14px] font-bold text-text">{DEMO_TODAY.month}月のカテゴリー別</span>
          <span className="mt-[2px] text-[10.5px] font-medium text-muted tabular">
            購入済み {TOTALS.purchasedJpy} の内訳
          </span>
          <div className="mt-[10px] flex flex-col gap-[10px]">
            {CATEGORY_ANALYSIS.map((category) => (
              <div key={category.label} className="flex flex-col gap-[5px]">
                <div className="flex items-baseline gap-[6px]">
                  <span className="text-[13px] font-bold text-text">{category.label}</span>
                  <span className="text-[10.5px] font-semibold text-muted tabular">
                    {category.count}件
                  </span>
                  <span className="flex-1" />
                  <span className="text-[13.5px] font-bold text-text tabular">{category.total}</span>
                </div>
                <div className="flex items-center gap-[8px]">
                  <div className="h-[8px] flex-1 overflow-hidden rounded-full bg-line3">
                    <div
                      className="h-full min-w-[4px] rounded-full bg-brand"
                      style={{ width: `${category.share}%` }}
                    />
                  </div>
                  <span className="w-[30px] text-right text-[11px] font-semibold text-muted tabular">
                    {category.share}%
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* 下にまだ続くことを示すフェード（実装上この画面はScrollView） */}
        <div
          aria-hidden
          className="pointer-events-none absolute bottom-0 left-0 right-0 h-[26px] bg-gradient-to-t from-screen to-transparent"
        />
      </div>

      <TabBar active="分析" />
    </>
  );
}
