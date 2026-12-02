import { SectionHeading } from "@/components/ui/Section";
import {
  COMPARE_ROWS,
  FREE_LIMITS,
  PRICING,
  PRO_PLUS_FEATURES,
  PRO_PLUS_PRICE_NOTE,
  PRO_PLUS_PRICING,
  SHOW_PRO_PLUS,
} from "@/lib/appSpec";

/**
 * 料金セクション。
 *
 * ■ 構造をアプリに合わせている理由
 * 本体アプリの `src/app/pro-features.tsx` は「機能 / 無料 / Pro」の3列比較表を出す。
 * LPも同じ形にすることで、（1）ダウンロード後に見る画面と印象が一致し、
 * （2）「何が違うのか」を一覧で比べられる ＝ 選びやすさが上がる。
 *
 * ■ 掲載してよいもの
 * appSpec.ts の COMPARE_ROWS（＝実装済み）のみ。
 * 自動為替取得・クラウドOCR・PDF出力などの将来候補を「Proでできること」として書かない。
 * 価格はHuman確定値（月額¥500／年額¥4,000）。数値はすべて appSpec.PRICING / FREE_LIMITS から出す。
 *
 * ■ V2（2026-09）の見た目
 * 無料版（薄いグレー）とPro版（濃いティール・白文字）の差をはっきり付ける。
 * 比較表はヘッダーを黒系にして、Proで変わる行の値だけ coral-text で示す
 * （行の位置と太字も併用し、色だけに頼らない）。
 *
 * ■ desktop（lg以上）の幅と並び
 * コンテナは 1000px（他セクションの 1160px より狭い。右の箱に余白を戻した分、940pxから広げて表の幅を保つ）。
 * 比較表をコンテナ幅いっぱいに広げると「機能」列が実際のラベル幅（最長で約180px）の
 * 3〜4倍空くので、表は約540pxの自前の幅にし、右に「Proが要るのは」boxを並べる。
 * ¥0 / ¥500 の価格表示と本文は縮めない。
 * 2026-10-21：Proの価値は比較表で伝わるので、右の箱は短い3項目＋2行の注記に絞り、カード・表の余白を戻した。
 * （md以下は従来どおり、表の下に box を積む）
 *
 * ■ Pro+（2026-12-02・appSpec.SHOW_PRO_PLUS）
 * 3プラン（無料／Pro／Pro+）を載せる。Pro+ のカードは暗い面（ground-card-dark）に金のバッジで、
 * 無料（薄いグレー）・Pro（濃いティール）と見分ける。**Pro+ の価格は未確定なので金額は書かない**
 * （PRO_PLUS_PRICING が null の間は PRO_PLUS_PRICE_NOTE の文だけを出す）。
 * 比較表は4列（機能／無料／Pro／Pro+）になるので、モバイルでは値の列を 60px に詰めて横スクロールなしで収める。
 * SHOW_PRO_PLUS が false のときは、従来の2プラン（カード2枚・表3列）と同じ出力に戻る。
 */
export default function PricingSection() {
  const plus = SHOW_PRO_PLUS;
  const rows = COMPARE_ROWS.filter((row) => plus || !row.proPlusOnly);
  const proItems = [
    `1つの旅行で${FREE_LIMITS.savesPerTrip}件を超えて保存したい`,
    "複数の旅行を管理したい・終了した旅行を再開したい",
    "カテゴリーで絞り込み・分析、CSVで書き出したい",
  ];
  /* Pro+ だけの項目。Proの3項目と同じ型の文で並べる */
  const plusItem = "買った店を地図に残したい・旅行の予定をカレンダーへ追加したい（Pro+）";

  return (
    <section id="pricing" className="section-pad scroll-mt-20 bg-white">
      <div className="container-lp max-w-[1040px] lg:max-w-[1000px]">
        <SectionHeading
          layout="split"
          size="compact"
          eyebrow="料金"
          title={
            <>
              まずは無料で。
              <br />
              足りなくなったらPro。
            </>
          }
          lead={
            plus
              ? "円換算と翻訳は、無料版でも回数の制限なし。Proは残せる件数と旅行の数を広げ、Pro+ は地図と旅行の予定が加わります。"
              : "円換算と翻訳は、無料版でも回数の制限なし。違うのは、残せる件数と旅行の数です。"
          }
        />

        {/* 価格 */}
        <div
          className={`mt-[clamp(40px,5vw,52px)] grid gap-[clamp(18px,2.2vw,28px)] sm:grid-cols-2 ${
            plus ? "lg:grid-cols-3 " : ""
          }lg:mt-10 lg:gap-6`}
        >
          <div className="rounded-card-xl border-[1.5px] border-[#DDE5E2] bg-screen p-[clamp(26px,3vw,30px)] lg:px-7 lg:py-6">
            <h3 className="text-[17px] font-extrabold tracking-[0.02em] text-body-strong lg:text-[15.5px]">無料版</h3>
            <p className="mt-[18px] text-[clamp(48px,6vw,66px)] font-extrabold leading-none tracking-[-0.04em] text-text tabular lg:mt-2 lg:text-[36px]">
              ¥0
            </p>
            <p className="mt-5 lp-card text-body-strong lg:mt-2">
              {plus
                ? "換算・翻訳・記録など、旅行の買い物の基本機能は、はじめから使えます。"
                : "旅行の買い物に必要な機能は、はじめから全部入っています。"}
            </p>
          </div>

          <div className="ground-pro relative rounded-card-xl p-[clamp(26px,3vw,30px)] shadow-[0_30px_60px_-34px_rgba(10,118,110,0.9)] lg:px-7 lg:py-6">
            <span className="gradient-pro absolute -top-[15px] left-[clamp(26px,3vw,30px)] rounded-full px-4 py-[7px] text-[12.5px] font-extrabold text-[#3B2807] shadow-[0_10px_20px_-10px_rgba(0,0,0,0.5)] lg:left-7 lg:py-1.5 lg:px-3.5 lg:text-[12px]">
              Pro
            </span>
            <h3 className="text-[17px] font-extrabold tracking-[0.02em] text-[#BFEDE5] lg:text-[15.5px]">Pro版</h3>
            <div className="mt-[18px] flex items-baseline gap-2.5 lg:mt-2">
              <span className="text-[clamp(48px,6vw,66px)] font-extrabold leading-none tracking-[-0.04em] text-white tabular lg:text-[36px]">
                ¥{PRICING.monthlyYen.toLocaleString("ja-JP")}
              </span>
              <span className="text-[17px] font-extrabold text-[#9FE8DD] lg:text-[15px]">/ 月</span>
            </div>
            <p className="mt-5 text-[17px] font-extrabold text-white tabular lg:mt-2 lg:text-[15.5px]">
              年額 ¥{PRICING.annualYen.toLocaleString("ja-JP")}
              <span className="mt-1.5 block text-[15px] font-semibold leading-[1.7] text-white/[0.9] lg:mt-1 lg:text-[14.5px] lg:leading-[1.6]">
                {/* 改行は「・」の位置だけにする（語の途中で折り返さない） */}
                <span className="inline-block">（月あたり約 ¥{PRICING.annualPerMonthYen.toLocaleString("ja-JP")}・</span>
                <span className="inline-block">月額より約{PRICING.annualDiscountPercent}%おトク）</span>
              </span>
            </p>
          </div>

          {/* Pro+（暗い面＋金のバッジ）。価格は未確定なので金額は書かない */}
          {plus && (
            <div
              data-plan="pro-plus"
              className="ground-card-dark relative rounded-card-xl border border-pro-gold-b/50 p-[clamp(26px,3vw,30px)] shadow-[0_30px_60px_-34px_rgba(0,0,0,0.85)] sm:col-span-2 lg:col-span-1 lg:px-7 lg:py-6"
            >
              <span className="gradient-pro absolute -top-[15px] left-[clamp(26px,3vw,30px)] rounded-full px-4 py-[7px] text-[12.5px] font-extrabold text-[#3B2807] shadow-[0_10px_20px_-10px_rgba(0,0,0,0.5)] lg:left-7 lg:py-1.5 lg:px-3.5 lg:text-[12px]">
                Pro+
              </span>
              <h3 className="text-[17px] font-extrabold tracking-[0.02em] text-pro-gold-a lg:text-[15.5px]">Pro+版</h3>
              {PRO_PLUS_PRICING ? (
                <>
                  <div className="mt-[18px] flex items-baseline gap-2.5 lg:mt-2">
                    <span className="text-[clamp(48px,6vw,66px)] font-extrabold leading-none tracking-[-0.04em] text-white tabular lg:text-[36px]">
                      ¥{PRO_PLUS_PRICING.monthlyYen.toLocaleString("ja-JP")}
                    </span>
                    <span className="text-[17px] font-extrabold text-pro-gold-a lg:text-[15px]">/ 月</span>
                  </div>
                  <p className="mt-5 text-[17px] font-extrabold text-white tabular lg:mt-2 lg:text-[15.5px]">
                    年額 ¥{PRO_PLUS_PRICING.annualYen.toLocaleString("ja-JP")}
                  </p>
                </>
              ) : (
                <p className="mt-[18px] text-[clamp(18px,2vw,19px)] font-extrabold leading-[1.5] text-white [word-break:auto-phrase] lg:mt-3 lg:text-[16.5px]">
                  {PRO_PLUS_PRICE_NOTE}
                </p>
              )}
              <ul className="mt-5 grid gap-y-2.5 lg:mt-3 lg:gap-y-2">
                {PRO_PLUS_FEATURES.map((item) => (
                  <li key={item} className="flex gap-2.5 lp-sub text-white/[0.92] lg:gap-2 lg:text-[14.5px] lg:leading-[1.6]">
                    <span aria-hidden className="mt-0.5 shrink-0 font-extrabold text-pro-gold-a">
                      ✓
                    </span>
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>

        <div className="lg:mt-6 lg:grid lg:grid-cols-[minmax(0,1fr)_360px] lg:items-start lg:gap-6">
          {/* 比較表（アプリの pro-features.tsx と同じ切り分け）。
              390px幅でも Pro列が画面外に隠れないよう、モバイルでは列幅と文字を詰めて横スクロールなしで収める */}
          <div className="mt-[clamp(24px,3vw,34px)] overflow-hidden rounded-3xl border border-line-card shadow-[0_20px_44px_-34px_rgba(16,60,54,0.45)] lg:mt-0 lg:self-start lg:rounded-[20px]">
            <div className="overflow-x-auto">
              <table className="w-full border-collapse bg-white text-left">
                <caption className="sr-only">
                  {plus ? "無料版・Pro版・Pro+版でできることの比較" : "無料版とPro版でできることの比較"}
                </caption>
                <thead>
                  <tr className="bg-text">
                    <th
                      scope="col"
                      className="px-4 py-[18px] text-[13px] font-extrabold tracking-[0.08em] text-ink-sub sm:px-[22px] sm:text-[14px] lg:py-2 lg:text-[13px]"
                    >
                      機能
                    </th>
                    <th
                      scope="col"
                      className={`${plus ? "w-[60px] px-0.5" : "w-[68px] px-1"} py-[18px] text-center text-[13px] font-extrabold tracking-[0.08em] text-ink-sub sm:w-[104px] sm:px-2 sm:text-[14px] ${
                        plus ? "lg:w-[84px]" : "lg:w-[104px]"
                      } lg:py-2 lg:text-[13px]`}
                    >
                      無料
                    </th>
                    <th
                      scope="col"
                      className={`${plus ? "w-[60px] px-0.5" : "w-[68px] px-1"} py-[18px] text-center text-[13px] font-extrabold tracking-[0.08em] text-brand-accent sm:w-[104px] sm:px-2 sm:text-[14px] ${
                        plus ? "lg:w-[84px]" : "lg:w-[104px]"
                      } lg:py-2 lg:text-[13px]`}
                    >
                      Pro
                    </th>
                    {plus && (
                      <th
                        scope="col"
                        className="w-[60px] px-0.5 py-[18px] text-center text-[13px] font-extrabold tracking-[0.08em] text-pro-gold-a sm:w-[104px] sm:px-2 sm:text-[14px] lg:w-[84px] lg:py-2 lg:text-[13px]"
                      >
                        Pro+
                      </th>
                    )}
                  </tr>
                </thead>
                <tbody>
                  {rows.map((row) => (
                    <tr key={row.label} className="border-b border-line2 last:border-b-0">
                      <th
                        scope="row"
                        className={`${plus ? "px-3" : "px-4"} py-[15px] ${
                          plus ? "text-[14px]" : "text-[14.5px]"
                        } font-bold leading-[1.5] text-text sm:px-[22px] sm:py-[17px] sm:text-[16px] lg:py-[11px] lg:text-[15px]`}
                      >
                        {row.label}
                        {row.sub && (
                          <span className="mt-0.5 block text-[12px] font-semibold leading-[1.4] text-muted-strong sm:text-[13px] lg:text-[12.5px]">
                            {row.sub}
                          </span>
                        )}
                      </th>
                      <td
                        className={`${plus ? "px-0.5" : "px-1"} py-[15px] text-center text-[14.5px] font-bold tabular sm:px-2 sm:py-[17px] sm:text-[16px] lg:py-[11px] lg:text-[16px] ${
                          row.free === "—" ? "text-faint2" : "text-body-strong"
                        }`}
                      >
                        {row.free}
                      </td>
                      <td
                        className={`bg-brand-soft2 ${plus ? "px-0.5" : "px-1"} py-[15px] text-center text-[14.5px] font-extrabold tabular sm:px-2 sm:py-[17px] sm:text-[16px] lg:py-[11px] lg:text-[16px] ${
                          row.pro === "—" ? "text-faint2" : row.same ? "text-body-strong" : "text-coral-text"
                        }`}
                      >
                        {row.pro}
                      </td>
                      {plus && (
                        <td
                          className={`bg-brand-soft px-0.5 py-[15px] text-center text-[14.5px] font-extrabold tabular sm:px-2 sm:py-[17px] sm:text-[16px] lg:py-[11px] lg:text-[16px] ${
                            row.same ? "text-body-strong" : "text-coral-text"
                          }`}
                        >
                          {row.proPlus}
                        </td>
                      )}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          {/* Proが必要になる瞬間を、売り込まずに説明する。lg では表の右に、上端を揃えて置く */}
          <div className="mt-[clamp(24px,3vw,34px)] rounded-3xl border border-sand-border bg-sand p-[clamp(26px,3vw,30px)] lg:mt-0 lg:rounded-[20px] lg:px-6 lg:py-6">
            <h3 className="text-[19px] font-extrabold text-text lg:text-[17px]">
              {plus ? "ProやPro+が要るのは、こんなときだけ" : "Proが要るのは、こんなときだけ"}
            </h3>
            <ul
              className={`mt-5 grid gap-x-[26px] gap-y-3.5 ${
                plus ? "sm:grid-cols-2" : "sm:grid-cols-3"
              } lg:mt-4 lg:grid-cols-1 lg:gap-y-3`}
            >
              {(plus ? [...proItems, plusItem] : proItems).map((item) => (
                <li key={item} className="flex gap-2.5 lp-card text-body-strong lg:gap-2">
                  <span aria-hidden className="mt-0.5 shrink-0 font-extrabold text-brand">
                    ✓
                  </span>
                  {item}
                </li>
              ))}
            </ul>
            {/* 購入・解約の手順はFAQ（解約はどこからできますか？）に任せる */}
            <p className="mt-6 border-t border-sand-line pt-[18px] lp-note text-muted-strong lg:mt-5 lg:pt-4">
              {plus
                ? "上限に達しても、ProやPro+を解約しても、記録は消えません。終了した旅行も無料版で見返し・編集できます。Pro+ の地図の場所と旅行の予定も端末に残り、見られます（編集・追加はPro+が必要）。価格はApp Storeの表示が正です。"
                : "上限に達しても、Proを解約しても、記録は消えません。終了した旅行も無料版で見返し・編集できます。価格はApp Storeの表示が正です。"}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
