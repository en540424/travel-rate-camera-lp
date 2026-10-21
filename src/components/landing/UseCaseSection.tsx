import { SectionHeading } from "@/components/ui/Section";

/**
 * 利用シーン。
 *
 * Design V2 にはこのセクションが無いが、既存の内容を残し、V2のトーンに合わせて再スタイリングしている。
 * 前（できること：淡ティール→白）と後（料金：白）が明るい面なので、
 * ここは薄いグレー（bg-screen）の帯にして白が3つ続かないようにする。
 * カードは「できること」の小カードと同じ型（白・radius 20・薄い影）で揃え、
 * 国旗を丸いタイルに置いて場面の違いを一目で分ける。
 * タグは coral-text（文字が絡む強調は暗いコーラルのみ・HANDOFF §4-2）。
 * 本文は場面が一目でわかる1文にする。768pxで3列にすると1行が8〜9字に細切れになるため、3列はlg以上だけ。グレーの地と白カードの明暗差で区切れるので、枠線は付けず影だけにする（2026-10-21）。
 */
const CASES = [
  {
    flag: "🇰🇷",
    place: "韓国・明洞",
    tag: "コスメのまとめ買い",
    body: "カゴに入れるたびに保存すれば、レジの前に合計がわかります。",
  },
  {
    flag: "🇹🇭",
    place: "タイ・バンコク",
    tag: "値札のない市場",
    body: "聞いた金額は手入力で記録。翻訳と読み上げで、やり取りも安心。",
  },
  {
    flag: "🇪🇺",
    place: "ヨーロッパ",
    tag: "予算を決めた旅",
    body: "購入済みの合計が予算から自動で引かれ、残りがいつでも見えます。",
  },
];

export default function UseCaseSection() {
  return (
    <section className="section-pad bg-screen">
      <div className="container-lp max-w-lp">
        <SectionHeading eyebrow="使う場面" title="旅先での、こんな場面で。" />

        <div className="mt-[clamp(36px,4vw,56px)] grid gap-[clamp(18px,2vw,26px)] lg:mt-10 lg:grid-cols-3 lg:gap-6">
          {CASES.map((useCase) => (
            <article
              key={useCase.place}
              className="rounded-[20px] bg-white px-6 py-[26px] shadow-[0_12px_28px_-22px_rgba(16,60,54,0.5)] lg:px-7 lg:py-6"
            >
              <div className="flex items-center gap-3">
                <span
                  aria-hidden
                  className="flex h-11 w-11 items-center justify-center rounded-full bg-screen text-[22px] lg:h-9 lg:w-9 lg:text-[19px]"
                >
                  {useCase.flag}
                </span>
                <div>
                  <p className="text-[17px] font-extrabold tracking-[-0.01em] text-text lg:text-[16px]">
                    {useCase.place}
                  </p>
                  <p className="mt-0.5 text-[13.5px] font-extrabold text-coral-text">{useCase.tag}</p>
                </div>
              </div>
              <p className="mt-4 lp-card text-body-strong">{useCase.body}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
