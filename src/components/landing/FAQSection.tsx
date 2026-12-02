import { SectionHeading } from "@/components/ui/Section";
import {
  FREE_LIMITS,
  LINKS,
  PRICING,
  PRO_PLUS_PRICE_NOTE,
  PRO_PLUS_PRICING,
  SHOW_PRO_PLUS,
} from "@/lib/appSpec";

/**
 * よくある質問。
 *
 * 回答は本体アプリの実装事実に一致させる。
 * 未実装機能（自動為替取得など）を「できる」と書かない。**できないことは、できないと書く。**
 * FAQで終わらせず、末尾に問い合わせ導線と最終CTAへの橋渡しを置く。
 *
 * ■ V2（2026-09）の見た目
 * 罫で区切る一覧から、白いカードを縦に並べる形にして質問／回答の階層をはっきりさせる。
 * 最初の1問だけ開いた状態にして「開くと回答が出る」ことを示す。
 *
 * desktop（lg以上）も質問カードの間に呼吸できる余白を取り、回答は900pxの広い幅で読ませる。
 * 枠線があるので影は付けない（2026-10-21：13枚の枠＋影が並ぶと線が多く見えるため）。
 *
 * ■ Pro+（2026-12-02・appSpec.SHOW_PRO_PLUS）
 * Pro+ の質問4つを加え、Proの回答がPro+と食い違わないよう1文ずつ足す（地図・予定はProではなくPro+）。
 * SHOW_PRO_PLUS が false のときは、従来の13問・従来の回答に戻る。
 * **Pro+ の金額は書かない**（PRO_PLUS_PRICING が null の間は PRO_PLUS_PRICE_NOTE の文だけ）。
 * **AI翻訳は書かない**（本番の翻訳エンジンが未接続で、初回公開で提供できるか未定）。
 * Pro から Pro+ への切り替えの返金・日割りなど、App Storeが決める細部は書かない（App Storeの表示が正）。
 */
const plus = SHOW_PRO_PLUS;

const FAQS = [
  {
    q: "無料で使えますか？",
    a: `はい。カメラでの円換算・通貨換算・翻訳（リアルタイム・写真・音声入力・読み上げ）・買い物カレンダー・期間ごとの分析は、無料版で回数の制限なくお使いいただけます。無料版で保存できるのは、記録中の旅行${FREE_LIMITS.trips}件・1つの旅行につき${FREE_LIMITS.savesPerTrip}件までです。`,
  },
  {
    q: "レートは自動で取得されますか？",
    a: "いいえ。両替やカード決済など、実際にご自身が使うレートを入力する方式です。旅行前に入力しておけば、現地ですぐ使えます。",
  },
  {
    q: "通貨記号は自動で判定されますか？",
    a: "いいえ。事前に「USD→JPY」「KRW→JPY」のように換算モードを選んでいただく方式です。そのぶん、数字の読み取りが速く安定します。",
  },
  {
    q: "電波がない場所でも使えますか？",
    a: "入力したレートでの円換算は端末内で計算するため、通信が不安定な場所でもそのままお使いいただけます。旅行前にレートを設定しておくと安心です。",
  },
  {
    q: "Proにすると何が変わりますか？",
    a: `保存が無制限になり、複数の旅行を同時に管理できます（記録中の旅行の切り替え、終了した旅行の再開）。あわせて、カテゴリーでの絞り込み・カテゴリー別の分析・CSVエクスポートが使えます。カメラ・翻訳・音声・カレンダーなどの基本機能は無料版と同じです。${
      plus ? "買い物マップと旅行の予定は、Proではなく Pro+ の機能です。" : ""
    }`,
  },
  {
    q: "カレンダーや分析は無料で使えますか？",
    a: `買い物カレンダーと期間ごとの分析（今日・月・年の購入済みの合計・件数、日別・月別の棒グラフ）は、無料版でお使いいただけます。カテゴリー別の分析（金額・件数・構成比）、カテゴリーでの絞り込み、CSV書き出しはPro版の機能です。${
      plus
        ? "買い物カレンダーは保存した買い物の記録を見るもので、これからの予定を入れる「旅行の予定」（iPhoneのカレンダーへ追加できる機能）はPro+の機能です。"
        : ""
    }`,
  },
  {
    q: "旅行を終了したら、記録は消えますか？",
    a: "消えません。終了した旅行の記録・写真は残り、いつでも見返せます。無料版でも、保存済みの記録の編集（金額・メモ・カテゴリー・候補と購入済みの切り替え・写真の差し替え）や削除ができます。終了した旅行の再開は、Pro版の機能です。",
  },
  {
    q: "Proの料金はいくらですか？",
    a: `月額 ¥${PRICING.monthlyYen.toLocaleString("ja-JP")}、年額 ¥${PRICING.annualYen.toLocaleString("ja-JP")} です。年額は月あたり約 ¥${PRICING.annualPerMonthYen.toLocaleString("ja-JP")} になります。最新の価格はApp Storeの表示をご確認ください。`,
  },
  ...(plus
    ? [
        {
          q: "Pro+ では何ができますか？",
          a: "Proのすべての機能に、買い物マップと旅行の予定が加わります。買い物マップでは、買った店・気になった店を地図に場所として登録し（地図の長押し、または「現在地を入れる」）、場所に買い物の記録を紐付けて、場所ごとに何を買ったか見られます。登録した場所まで、Apple マップまたは Google マップで経路を開けます。旅行の予定では、旅行ごとに予定（日時・場所・メモ）を作り、iPhone のカレンダーや Google カレンダーへ追加できます。",
        },
        {
          q: "Pro+ の料金は？",
          a: PRO_PLUS_PRICING
            ? `月額 ¥${PRO_PLUS_PRICING.monthlyYen.toLocaleString("ja-JP")}、年額 ¥${PRO_PLUS_PRICING.annualYen.toLocaleString("ja-JP")} です。最新の価格はApp Storeの表示をご確認ください。`
            : `${PRO_PLUS_PRICE_NOTE}。`,
        },
        {
          q: "Pro から Pro+ に変えられますか？",
          a: "はい。アプリ内のプラン画面から、Pro+ にアップグレードできます。切り替えはApp Storeの仕組みで行われ、購入するとすぐにPro+の機能が使えます。",
        },
        {
          q: "Pro+ をやめたら、地図や予定のデータはどうなりますか？",
          a: "消えません。買い物マップの場所と旅行の予定は、Pro+ の契約が終わったあとも端末に残り、見ることができます。場所や予定の編集・追加には、Pro+ の契約が必要です。保存した買い物の記録や旅行も、これまでどおり消えません。",
        },
      ]
    : []),
  {
    q: "保存したデータはどこにありますか？",
    a: plus
      ? "保存した買い物の記録は、お使いの端末内に保存されます。Pro+ の買い物マップの場所や旅行の予定も、端末内に保存されます。詳しくはプライバシーポリシーをご確認ください。"
      : "保存した買い物の記録は、お使いの端末内に保存されます。詳しくはプライバシーポリシーをご確認ください。",
  },
  {
    q: "Proを解約したら、保存したデータは消えますか？",
    a: "消えません。解約後も、それまでに保存した記録や旅行のデータは残ります。無料版に戻ると、新しい記録を追加できるのは使用中の旅行1件だけになり、上限を超えている分は新しく追加できなくなります。保存済みの記録の閲覧・編集・削除はこれまでどおりできます。",
  },
  {
    q: "解約はどこからできますか？",
    a: plus
      ? "App Storeの購読管理から、いつでも解約できます。解約後も、購読期間が終わるまではPro版・Pro+版（ご契約中のプラン）の機能をお使いいただけます。"
      : "App Storeの購読管理から、いつでも解約できます。解約後も、購読期間が終わるまではPro版の機能をお使いいただけます。",
  },
  {
    q: "翻訳はどのiPhoneで使えますか？",
    a: "翻訳タブ（テキスト・音声入力・読み上げ・写真翻訳・リアルタイム翻訳）と、カメラにかざしたときの翻訳表示は、iPhoneの翻訳機能を使うため iOS 18以降で利用できます。言語によっては、はじめに言語データのダウンロードが必要です。値札の円換算や記録・カレンダー・分析は、iOS 18より前でもお使いいただけます。",
  },
  {
    q: "日本円から外貨への換算もできますか？",
    a: "旅先の価格を日本円の目安に換算することに特化しています（例：₩42,900 → 約4,719円）。換算タブでは、日本円から旅先の通貨への向きも確認できます。",
  },
];

export default function FAQSection() {
  return (
    <section id="faq" className="ground-sand section-pad scroll-mt-20">
      <div className="container-lp max-w-[900px]">
        <SectionHeading tone="coral" eyebrow="FAQ" title="よくある質問" />

        <div className="mt-[clamp(32px,4vw,48px)] flex flex-col gap-3 lg:mt-10">
          {FAQS.map((faq, index) => (
            <details
              key={faq.q}
              open={index === 0}
              className="group rounded-[18px] border border-faq-border bg-white px-6 py-5 lg:px-7 lg:py-4"
            >
              <summary className="flex cursor-pointer list-none items-start justify-between gap-4 text-[17px] font-extrabold leading-[1.6] text-text marker:hidden sm:text-[17.5px] lg:text-[16.5px] lg:leading-[1.5]">
                <span className="[word-break:auto-phrase]">{faq.q}</span>
                <span
                  aria-hidden
                  className="mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-brand-soft text-[16px] font-extrabold text-brand-dark transition-transform group-open:rotate-45 lg:mt-0 lg:h-6 lg:w-6 lg:text-[14px]"
                >
                  ＋
                </span>
              </summary>
              <p className="mt-4 lp-body text-body-strong lg:mt-3 lg:pb-1">{faq.a}</p>
            </details>
          ))}
        </div>

        <p className="mt-[clamp(32px,4vw,44px)] text-center lp-card text-body-strong lg:mt-8">
          ほかに知りたいことがあれば、
          <a
            href={LINKS.contact}
            className="font-extrabold text-brand-dark underline underline-offset-4 hover:text-brand"
          >
            お問い合わせ
          </a>
          からお送りください。
        </p>
      </div>
    </section>
  );
}
