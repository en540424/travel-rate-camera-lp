import { SectionHeading } from "@/components/ui/Section";
import { PRO_PLUS_PRICE_NOTE, PRO_PLUS_PRICING } from "@/lib/appSpec";

/**
 * Pro+ の紹介（2026-12-02・appSpec.SHOW_PRO_PLUS が true のときだけ page.tsx から出す）。
 *
 * ■ 置き場所と地色
 * 直前の「できること」は見出しで「すべて無料版で使えます」と言い切っているので、Pro+ の2機能をその中には混ぜず、
 * 独立したセクションにしている。地色は暗面（ground-ink-alt）にして、無料の機能から有料プランへ切り替わることを
 * 地の明暗で示す（前：淡ティール→白、後：薄いグレー）。暗面は Hero・画面・最終CTAと同じ型。
 *
 * ■ 書いてよいこと
 * アプリの買い物マップ・旅行の予定（plan-compare.tsx の Pro+ の機能一覧・各画面）で実装済みのことだけ。
 * - **AI翻訳（AIテキスト翻訳・AI音声翻訳）は書かない。** 本番の翻訳エンジンが未接続で、初回公開で提供できるか未定。
 *   「AI」という語で Pro+ を宣伝しない。
 * - **Pro+ の価格は書かない。** 確定するまで PRO_PLUS_PRICE_NOTE の文だけを出す（appSpec.PRO_PLUS_PRICING）。
 * - 端末の画面を描いたモックは作らない（Pro+ の画面の絵を、実機の撮影なしに描かない）。文字とアイコンだけで説明する。
 *
 * ■ 位置情報・カレンダーの扱い（プライバシーポリシーと同じ内容）
 * 位置情報は買い物マップで「現在地」「現在地を入れる」を押したときだけ、iOS の許可を得て（アプリ使用中のみ）使う。
 * カレンダーは「カレンダーに追加」を選んだときだけ、追加の画面を開く。どちらも当方のサーバーへは送らない。
 */
const ICON_PROPS = {
  width: 26,
  height: 26,
  viewBox: "0 0 24 24",
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 2,
  strokeLinecap: "round",
  strokeLinejoin: "round",
  "aria-hidden": true,
} as const;

const FEATURES = [
  {
    title: "買い物マップ",
    lead: "買った店・気になった店を、地図に場所として残せます。",
    icon: (
      <svg {...ICON_PROPS}>
        <path d="M12 21s-6.5-5.6-6.5-11a6.5 6.5 0 0 1 13 0c0 5.4-6.5 11-6.5 11z" />
        <circle cx="12" cy="10" r="2.4" />
      </svg>
    ),
    points: [
      "地図の長押し、または「現在地を入れる」で場所を登録",
      "場所に買い物の記録を紐付けて、場所ごとに何を買ったか見られる",
      "登録した場所まで、Apple マップ・Google マップで経路を開ける",
    ],
    note: "地図は iOS の Apple の地図で表示します。現在地は、「現在地」または「現在地を入れる」を押したときだけ、許可を得て使います（アプリの使用中のみ）。",
  },
  {
    title: "旅行の予定",
    lead: "旅行ごとに、これからの予定をまとめて管理できます。",
    icon: (
      <svg {...ICON_PROPS}>
        <rect x="3.5" y="5" width="17" height="15.5" rx="2.5" />
        <path d="M3.5 10h17M8 3v4M16 3v4" />
        <path d="M8 14h3M8 17h6" />
      </svg>
    ),
    points: [
      "予定は日時・場所・メモを入れて作れる",
      "iPhone のカレンダーや Google カレンダーへ追加できる",
      "カレンダーへ追加するのは、「カレンダーに追加」を選んだときだけ",
    ],
    note: "無料の買い物カレンダーは、保存した買い物の記録を見るためのものです。旅行の予定には、これからの観光・移動・食事などの予定を入れます。",
  },
];

export default function ProPlusSection() {
  return (
    <section
      id="proplus"
      className="ground-ink-alt section-pad relative scroll-mt-20 overflow-hidden"
    >
      <div aria-hidden className="grid-overlay pointer-events-none absolute inset-0" />

      <div className="container-lp relative max-w-lp">
        <SectionHeading
          tone="dark"
          layout="split"
          eyebrow="Pro+"
          title={
            <>
              旅先の「どこで」「いつ」まで、
              <br className="hidden sm:block" />
              残したい人に。
            </>
          }
          lead="Proのすべての機能に、買い物マップと旅行の予定が加わる有料プランです。"
        />

        <div className="mt-[clamp(40px,5vw,56px)] grid gap-[clamp(18px,2.2vw,28px)] lg:mt-10 lg:grid-cols-2 lg:gap-6">
          {FEATURES.map((feature) => (
            <article
              key={feature.title}
              className="rounded-card-xl border border-white/[0.14] bg-white/[0.06] p-[clamp(26px,3vw,36px)] lg:p-8"
            >
              <div className="flex items-center gap-3.5">
                <span className="flex h-12 w-12 flex-none items-center justify-center rounded-2xl bg-brand text-white lg:h-11 lg:w-11">
                  {feature.icon}
                </span>
                <span className="gradient-pro rounded-full px-3 py-[5px] text-[12.5px] font-extrabold text-[#3B2807]">
                  Pro+
                </span>
              </div>

              <h3 className="mt-5 text-[clamp(22px,2.4vw,26px)] font-extrabold leading-snug tracking-[-0.025em] text-white lg:mt-4 lg:text-[23px]">
                {feature.title}
              </h3>
              <p className="mt-3 lp-body text-ink-bright lg:mt-2">{feature.lead}</p>

              <ul className="mt-5 grid gap-y-3 lg:mt-4 lg:gap-y-2.5">
                {feature.points.map((point) => (
                  <li key={point} className="flex gap-2.5 lp-card text-white/[0.92]">
                    <span aria-hidden className="mt-0.5 shrink-0 font-extrabold text-brand-accent">
                      ✓
                    </span>
                    {point}
                  </li>
                ))}
              </ul>

              <p className="mt-6 border-t border-white/[0.14] pt-4 lp-note text-ink-soft lg:mt-5">
                {feature.note}
              </p>
            </article>
          ))}
        </div>

        <div className="mt-[clamp(28px,3.4vw,40px)] max-w-[820px] lg:mt-8">
          <p className="lp-note text-ink-bright">
            Pro+ は、アプリの初回公開で提供する予定の有料プランです。
            {PRO_PLUS_PRICING ? "" : `${PRO_PLUS_PRICE_NOTE}。`}
            Pro+ の契約が終わったあとも、地図の場所と旅行の予定は端末に残り、見ることができます（編集・追加はPro+が必要）。
          </p>
          <a
            href="#pricing"
            className="mt-4 inline-flex items-center gap-2 text-[15px] font-extrabold text-brand-accent underline underline-offset-4 hover:text-white"
          >
            プランの違いを見る
            <span aria-hidden>→</span>
          </a>
        </div>
      </div>
    </section>
  );
}
