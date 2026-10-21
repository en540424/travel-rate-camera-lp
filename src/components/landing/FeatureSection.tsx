import { SectionHeading } from "@/components/ui/Section";
import { CATEGORIES } from "@/lib/appSpec";

/**
 * 機能紹介。
 *
 * 掲載するのは**実装済みの機能のみ**。
 * 将来候補（自動為替取得・クラウドOCR・PDF等）は appSpec.ts の FUTURE_CANDIDATES に隔離してあり、
 * ここから参照しない。
 *
 * 同じ大きさのカードを6枚並べると平板になるので、
 * 主役（カメラで円換算・手入力レート）だけ面積を取る bento 型のグリッドにしている。
 * 主役は白の大カード、レートは濃色カードで、淡ティールの地の上に強い明暗差を作る。
 * col-span はブレークポイントで切り替える（auto-fit + span 2 は1列に潰れたとき横にはみ出す）。
 *
 * ■ desktop（lg以上）の上段比率
 * 2:1 だと濃色カード側の本文が5行に折れて高さを決め、白カードの下に大きな空白が出る。
 * 1.6:1 にして濃色カードの本文を4行・見出しを1行に収め、2枚の高さを内容で揃える
 * （equal height を維持したまま、片方だけ空く状態をなくす）。
 * 下段は lg で3列（小カード6枚を3×2）にし、カテゴリーは全幅の1段にする。
 * 以前は4列にして2段に収めていたが、1カードの幅が狭く本文が3〜4行に折れて
 * 細かい文章が密集して見えたため、2026-10-21 に3列へ戻した（縦には伸びる）。
 * 小カードの本文は「何ができるか」が1文で伝わる長さにし、細かい仕様はFAQに任せる。
 */
/* 2026-10：翻訳の3つの入力方法（アプリの翻訳タブ：テキスト・音声／写真／カメラ）を反映。
   商品写真は「候補と購入済み」に統合した。翻訳はiOS 18以降（下の注記で明記） */
const SMALL_FEATURES = [
  {
    title: "リアルタイム翻訳",
    desc: "メニューや看板にカメラをかざすと、その場で訳を重ねて表示。",
  },
  {
    title: "写真翻訳",
    desc: "撮った写真やカメラロールの画像から、文章をまとめて翻訳。",
  },
  {
    title: "話して翻訳・読み上げ",
    desc: "話した言葉やテキストを翻訳して、訳文を音声で読み上げ。",
  },
  {
    title: "買い物カレンダー",
    desc: "日ごとの買い物と合計を、カレンダーで振り返り。",
  },
  {
    title: "候補と購入済み",
    desc: "迷ったら候補、買ったら購入済み。写真とメモも残せます。",
  },
  {
    title: "期間ごとの分析",
    desc: "今日・月・年の購入済みの合計を、棒グラフで確認。",
  },
];

export default function FeatureSection() {
  return (
    <section id="features" className="ground-mint section-pad scroll-mt-20">
      <div className="container-lp max-w-lp">
        <SectionHeading
          layout="split"
          eyebrow="できること"
          title={
            <>
              ここにあるものは、
              <br className="hidden sm:block" />
              すべて無料版で使えます。
            </>
          }
          lead="換算・翻訳・記録まで、旅の買い物に必要なものはそろっています。"
        />

        <div className="mt-[clamp(40px,5vw,64px)] grid gap-[clamp(18px,2vw,26px)] lg:grid-cols-[1.6fr_1fr] lg:mt-10 lg:gap-6">
          {/* 主役1：カメラで円換算 */}
          <article className="min-w-0 rounded-card-xl border border-[#CFE8E1] bg-white p-[clamp(26px,3vw,42px)] shadow-[0_26px_50px_-34px_rgba(16,60,54,0.4)] lg:p-8">
            <span className="text-[12.5px] font-extrabold tracking-[0.16em] text-brand-dark">
              主役
            </span>
            <h3 className="mt-3.5 [word-break:auto-phrase] text-[clamp(24px,2.8vw,28px)] font-extrabold leading-snug tracking-[-0.03em] text-text lg:mt-2 lg:text-[22px]">
              カメラで、値札を日本円に。
            </h3>
            <p className="mt-3.5 max-w-[620px] lp-body text-body-strong lg:mt-3">
              値札の数字を読み取り、日本円の目安をその場で表示。シャッター前でも、かざすだけで商品名の訳と円の目安が出ます。
            </p>

            {/* 換算の見え方をそのまま示す帯。元の価格に打ち消し線は引かない（値引きに見える） */}
            <div className="mt-[clamp(22px,2.4vw,32px)] flex flex-wrap items-center gap-x-6 gap-y-4 rounded-[20px] border border-brand-border bg-brand-soft2 p-[clamp(20px,2.4vw,28px)] lg:mt-6 lg:gap-x-5 lg:gap-y-2 lg:px-6 lg:py-4">
              <span className="text-[clamp(24px,2.6vw,30px)] font-bold text-muted tabular lg:text-[24px]">
                ₩42,900
              </span>
              <span aria-hidden className="text-[22px] text-brand">
                →
              </span>
              <span>
                <span className="block text-[12.5px] font-extrabold text-brand-dark">
                  日本円で
                </span>
                <span className="block text-[clamp(34px,4vw,46px)] font-extrabold leading-[1.1] tracking-[-0.03em] text-text tabular lg:text-[34px]">
                  ¥4,719
                </span>
              </span>
              <span className="text-[14.5px] font-semibold text-body-strong tabular lg:text-[14.5px]">
                1 KRW = ¥0.11（自分で入力したレート）
              </span>
            </div>
          </article>

          {/* 主役2：手入力レート */}
          <article className="ground-card-dark flex min-w-0 flex-col rounded-card-xl p-[clamp(26px,3vw,38px)] shadow-[0_26px_50px_-30px_rgba(10,20,19,0.7)] lg:p-8">
            <span className="text-[12.5px] font-extrabold tracking-[0.16em] text-brand-accent">
              レート
            </span>
            <h3 className="mt-3.5 text-[clamp(21px,2.2vw,24px)] font-extrabold leading-[1.4] tracking-[-0.025em] text-white lg:mt-2 lg:text-[21px]">
              自分が使うレートで、
              <br className="lg:hidden" />
              判断できる。
            </h3>
            <p className="mt-3.5 lp-body text-ink-bright lg:mt-3">
              両替所やカード請求のレートを自分で入力。換算は端末内で完結するので、電波が弱い場所でも使えます。
            </p>
            <p className="mt-auto pt-[22px] lg:pt-6">
              <span className="block rounded-[14px] [word-break:auto-phrase] border border-white/[0.16] bg-white/[0.09] px-4 py-3.5 text-[15px] font-bold leading-[1.7] text-white lg:py-2.5 lg:text-[14.5px]">
                記録は、保存した時のレートで固定されます
              </span>
            </p>
          </article>
        </div>

        {/* 小さめの機能 */}
        <div className="mt-[clamp(18px,2vw,26px)] grid gap-[clamp(18px,2vw,26px)] sm:grid-cols-2 lg:grid-cols-3 lg:mt-6 lg:gap-6">
          {SMALL_FEATURES.map((feature) => (
            <article
              key={feature.title}
              className="rounded-[20px] border border-line-strong bg-white px-6 py-[26px] transition-colors hover:border-brand-border lg:px-7 lg:py-6"
            >
              <h3 className="text-[18px] font-extrabold tracking-[-0.01em] text-text lg:text-[17px]">
                {feature.title}
              </h3>
              <p className="mt-3 lp-card text-body-strong lg:mt-2">{feature.desc}</p>
            </article>
          ))}

          {/* カテゴリー：一覧を出して具体性を持たせる。candidate（アンバー）は「候補として保存」の文脈なのでここに残す。
              sm/md では2列分、lg では3列分の全幅の段にし、説明を左・カテゴリー一覧を右に並べる */}
          <article className="grid items-center gap-x-8 gap-y-5 rounded-[22px] border border-sand-border bg-sand p-[clamp(24px,2.8vw,36px)] sm:col-span-2 md:grid-cols-2 lg:col-span-3 lg:grid-cols-[1fr_auto] lg:px-7 lg:py-6">
            <div>
              <h3 className="text-[19px] font-extrabold text-text lg:text-[17px]">カテゴリーを選んで保存</h3>
              <p className="mt-3 lp-card text-body-strong lg:mt-2">
                保存時のカテゴリー選択は無料。絞り込みとカテゴリー別の分析はPro。
              </p>
            </div>
            <ul className="flex flex-wrap gap-2.5">
              {CATEGORIES.map((category) => (
                <li
                  key={category}
                  className="rounded-full border border-sand-line bg-white px-[18px] py-2.5 text-[14.5px] font-bold text-candidate-text lg:px-4 lg:py-1.5 lg:text-[14px]"
                >
                  {category}
                </li>
              ))}
            </ul>
          </article>
        </div>

        {/* 無料版の上限は料金セクションにまとめ、ここには翻訳の対応OSだけを残す */}
        <p className="mt-[clamp(28px,3vw,40px)] lp-note text-muted-strong lg:mt-6">
          翻訳機能（音声入力・読み上げ、カメラにかざしたときの翻訳表示を含む）はiOS 18以降で使えます。
        </p>
      </div>
    </section>
  );
}
