import type { Metadata } from "next";
import Link from "next/link";
import Header from "@/components/landing/Header";
import Footer from "@/components/landing/Footer";
import { SHOW_PRO_PLUS } from "@/lib/appSpec";

export const metadata: Metadata = {
  title: "プライバシーポリシー",
  description: "旅レートカメラのプライバシーポリシーです。",
};

/**
 * Pro+（買い物マップ・旅行の予定）の記述は、アプリが初回公開でPro+を提供する（appSpec.SHOW_PRO_PLUS = true）ときだけ載せる。
 * false のときは、Pro+ の記述を含まない従来の本文・従来の最終改定日（2026年10月21日）に戻る。
 * 節の番号は、Pro+ の節（位置情報・カレンダー）が入る分だけ後ろがずれる。
 *
 * 書いてよいこと（アプリの実装事実のみ）：位置情報は「現在地」「現在地を入れる」を押した時だけ・アプリ使用中のみ取得し、
 * 座標は場所として端末内に保存して当方のサーバーへは送らない。地図の表示はAppleの地図（MapKit）。
 * 経路はApple/Googleのマップ、予定はiOSのカレンダー追加画面またはGoogleカレンダーのWeb画面へ、利用者の操作で渡す。
 * AI翻訳・AI中継は初回公開では提供しない（本番の翻訳エンジンが未接続）ので、一切書かない。
 */
const plus = SHOW_PRO_PLUS;
const REVISED = plus ? "2026年12月2日" : "2026年10月21日";
const N = plus
  ? { billing: 7, external: 8, deletion: 9, change: 10, contact: 11 }
  : { billing: 5, external: 6, deletion: 7, change: 8, contact: 9 };

export default function PrivacyPage() {
  return (
    <main className="min-h-screen flex flex-col">
      <Header />

      <div className="flex-1 bg-white px-4 pb-20 pt-20">
        <div className="max-w-3xl mx-auto">
          <h1 className="text-2xl sm:text-3xl font-bold text-text mb-2">
            プライバシーポリシー
          </h1>
          <p className="text-faint text-sm mb-10">{`制定日：2026年7月7日　最終改定日：${REVISED}`}</p>

          <div className="space-y-10 text-body leading-relaxed text-[15px]">
            <p>
              「旅レートカメラ」（以下「本アプリ」）は、お客様のプライバシーを尊重します。本ポリシーでは、本アプリが扱う情報とその取り扱いについて説明します。
            </p>

            <section>
              <h2 className="text-lg font-bold text-text mb-3">
                1. アカウント登録・課金・広告について
              </h2>
              <ul className="list-disc list-inside space-y-1">
                <li>本アプリはアカウント登録なしでご利用いただけます。</li>
                <li>
                  {plus
                    ? "本アプリは無料でご利用いただけます。一部の機能を利用できる有料プラン「Pro」「Pro+」（自動更新サブスクリプション）をアプリ内課金として提供しています。Pro+ は Pro のすべての機能を含みます。"
                    : "本アプリは無料でご利用いただけます。一部の機能を利用できる有料プラン「Pro」（自動更新サブスクリプション）をアプリ内課金として提供しています。"}
                </li>
                <li>本アプリは広告を表示しません。</li>
              </ul>
            </section>

            <section>
              <h2 className="text-lg font-bold text-text mb-3">
                2. 端末内に保存する情報
              </h2>
              <p className="mb-3">
                本アプリは、ご利用にあたり以下の情報を扱います。
              </p>
              <ul className="list-disc list-inside space-y-1 mb-3">
                <li>旅行名・基準通貨・為替レート・予算・期間</li>
                <li>撮影または入力した金額・買い物の記録（保存履歴・メモ・カテゴリー）</li>
                <li>撮影した値札や商品などの写真</li>
                <li>翻訳ページの読み上げ音声の設定</li>
                {plus && (
                  <>
                    <li>Pro+ の買い物マップに登録した場所（名前・位置の座標・メモなど）と、場所に紐付けた買い物の記録</li>
                    <li>Pro+ の旅行の予定（タイトル・日時・場所・メモ）</li>
                  </>
                )}
              </ul>
              <p>
                これらの情報は、<strong className="text-text">お使いの端末内にのみ保存</strong>され、当方が運営するサーバーやクラウドへ送信することはありません。
                {plus
                  ? "氏名・メールアドレスを本アプリが取得することはありません。位置情報は、Pro+ の買い物マップでお客様が操作したときに限り、後述の「位置情報・地図について」のとおり取得します。"
                  : "氏名・メールアドレス・位置情報を本アプリが取得することはありません。"}
              </p>
            </section>

            <section>
              <h2 className="text-lg font-bold text-text mb-3">
                3. カメラ・写真・OCR（文字認識）・翻訳について
              </h2>
              <p className="mb-3">
                本アプリは、値札などの価格を撮影して読み取るため、また、メニューや看板などの文字を翻訳するためにカメラを使用します。写真ライブラリは、商品の写真を記録に添付するときと、写真の文章を翻訳するときに使用します。カメラおよび写真ライブラリへのアクセスは、お客様が許可した場合にのみ行われます。
              </p>
              <p className="mb-3">
                撮影した写真の文字認識（OCR）は、Apple社が提供する端末上の機能を用いてお使いの端末上で行われ、写真や認識結果を当方のサーバーへ送信することはありません。カメラの利用を許可しない場合でも、金額の手入力により本アプリの主要な機能をご利用いただけます。
              </p>
              <p className="mb-3">
                カメラを向けている間に文字を読み取る機能（カメラにかざして翻訳・円換算を表示する機能、およびカメラでのリアルタイム翻訳）では、カメラの映像を端末上で一時的に処理します。映像を保存したり、当方のサーバーへ送信したりすることはありません。写真の文章の翻訳に使用した画像も、記録として保存しません。
              </p>
              <p>
                翻訳機能は、Apple社が提供する端末上の翻訳機能を用いて処理します。翻訳に必要な言語データが端末に無い場合、Apple社からのダウンロードが行われることがあります。
              </p>
            </section>

            <section>
              <h2 className="text-lg font-bold text-text mb-3">
                4. 音声入力（音声認識）について
              </h2>
              <p className="mb-3">
                翻訳ページの音声入力は、Apple社が提供する音声認識機能を使用します。マイクおよび音声認識へのアクセスは、お客様が許可した場合にのみ行われ、音声入力を開始してから停止するまでの間だけマイクを使用します。
              </p>
              <p>
                音声認識は端末上での処理を優先しますが、端末上で処理できない言語や環境では、音声データがApple社のサーバーへ送信されて処理されることがあります。この場合の音声データの取り扱いは、Apple社のプライバシーポリシーに従います。本アプリが音声データを保存したり、当方のサーバーへ送信したりすることはありません。
              </p>
            </section>

            {plus && (
              <>
                <section>
                  <h2 className="text-lg font-bold text-text mb-3">
                    5. 位置情報・地図について（Pro+ の買い物マップ）
                  </h2>
                  <ul className="list-disc list-inside space-y-1">
                    <li>買い物マップでお客様が「現在地」または「現在地を入れる」のボタンを押したときだけ、iOSの許可を得て現在地を取得します（アプリの使用中のみ）。</li>
                    <li>取得した座標は、場所として<strong className="text-text">お使いの端末内に保存</strong>します。当方のサーバーへ送信することはありません。</li>
                    <li>地図の表示にはApple社の地図（MapKit）を使うため、地図の表示に必要な情報がApple社に送られる場合があります。この場合の取り扱いは、Apple社のプライバシーポリシーに従います。</li>
                    <li>登録した場所までの経路を開くと、選んだ場所の座標が、Apple社のマップまたはGoogleマップ（アプリまたはWeb）へ渡されます。この場合の取り扱いは、各社のプライバシーポリシーに従います。</li>
                  </ul>
                </section>

                <section>
                  <h2 className="text-lg font-bold text-text mb-3">
                    6. カレンダーについて（Pro+ の旅行の予定）
                  </h2>
                  <ul className="list-disc list-inside space-y-1">
                    <li>旅行の予定は、お使いの端末内に保存します。当方のサーバーへ送信することはありません。</li>
                    <li>お客様が「カレンダーに追加」を選んだときだけ、iOSのカレンダーの追加画面を開き、予定のタイトル・日時・場所・メモを、お客様が選んだカレンダーへ追加します。</li>
                    <li>Googleカレンダーへの追加は、GoogleカレンダーのWeb画面を開き、予定の内容をURLで渡します。保存は、お客様がGoogle側で行います。この場合の取り扱いは、Google社のプライバシーポリシーに従います。</li>
                  </ul>
                </section>
              </>
            )}

            <section>
              <h2 className="text-lg font-bold text-text mb-3">
                {`${N.billing}. ${plus ? "アプリ内課金（Pro・Pro+）" : "アプリ内課金（Pro）"}と第三者サービスについて`}
              </h2>
              <p className="mb-3">
                {plus
                  ? "Pro・Pro+の購入・復元・契約状態の確認には、Apple社のApp Store決済と、購入管理サービス「RevenueCat」（RevenueCat, Inc.）を利用しています。"
                  : "Proの購入・復元・契約状態の確認には、Apple社のApp Store決済と、購入管理サービス「RevenueCat」（RevenueCat, Inc.）を利用しています。"}
              </p>
              <ul className="list-disc list-inside space-y-1 mb-3">
                <li>お支払いはApple IDに対して行われ、本アプリがクレジットカード情報などの決済情報を取得することはありません。</li>
                <li>購入状態を管理するため、RevenueCatはApp Storeの購入情報（購入日・契約状態・商品の識別子など）と、本アプリが端末ごとに発行する匿名の識別子を処理します。この識別子はお客様の氏名やメールアドレスとは結びつきません。</li>
                <li>RevenueCatにおけるデータの取り扱いは、同社のプライバシーポリシーに従います。</li>
              </ul>
              <p>
                これ以外の目的でお客様のデータを第三者に提供することはありません。
              </p>
            </section>

            <section>
              <h2 className="text-lg font-bold text-text mb-3">
                {`${N.external}. 外部への送信・解析について`}
              </h2>
              <ul className="list-disc list-inside space-y-1">
                <li>本アプリは、旅行・記録・写真などお客様の保存データを、当方が運営するサーバーやクラウドへ送信しません。</li>
                <li>
                  {plus
                    ? "外部と通信するのは、上記のアプリ内課金（App Store・RevenueCat）と、Apple社の音声認識・翻訳機能、Pro+ の買い物マップのApple社の地図に限られます。このほか、お客様が経路を開く・カレンダーへ追加する操作をしたときに限り、その操作に必要な情報（場所の座標・予定の内容）が、Apple社のマップ・Googleマップ・Googleカレンダーへ渡されます。"
                    : "外部と通信するのは、上記のアプリ内課金（App Store・RevenueCat）と、Apple社の音声認識・翻訳機能に限られます。"}
                </li>
                <li>アクセス解析・広告目的のトラッキング・クラッシュレポートの収集は行っていません。</li>
              </ul>
            </section>

            <section>
              <h2 className="text-lg font-bold text-text mb-3">
                {`${N.deletion}. データの削除について`}
              </h2>
              <p>
                {plus
                  ? "旅行・記録・写真と、Pro+ の買い物マップの場所・旅行の予定はすべて端末内に保存されているため、本アプリをアンインストール（削除）すると、これらのデータは失われる場合があります。記録の削除は、アプリ内の操作でいつでも行えます。ProやPro+の契約状態はApple IDに紐づくため、アプリを削除しても契約は継続します。解約はiOSの設定（サブスクリプション）から行ってください。"
                  : "旅行・記録・写真はすべて端末内に保存されているため、本アプリをアンインストール（削除）すると、これらのデータは失われる場合があります。記録の削除は、アプリ内の操作でいつでも行えます。Proの契約状態はApple IDに紐づくため、アプリを削除しても契約は継続します。解約はiOSの設定（サブスクリプション）から行ってください。"}
              </p>
            </section>

            <section>
              <h2 className="text-lg font-bold text-text mb-3">
                {`${N.change}. 本ポリシーの変更について`}
              </h2>
              <p>
                今後の機能追加や仕様変更に伴い、本ポリシーの内容が変わる場合があります。重要な変更がある場合は、アプリ内またはこのページでお知らせします。
              </p>
            </section>

            <section>
              <h2 className="text-lg font-bold text-text mb-3">
                {`${N.contact}. お問い合わせ`}
              </h2>
              <p>
                本ポリシーに関するお問い合わせは、以下までお願いします。
              </p>
              <p className="mt-2">
                <a
                  href="mailto:support@e-nexus.shop"
                  className="text-brand hover:text-brand-dark font-medium"
                >
                  support@e-nexus.shop
                </a>
              </p>
            </section>
          </div>

          <div className="mt-16">
            <Link href="/" className="text-brand hover:text-brand-dark text-sm font-medium">
              ← トップページに戻る
            </Link>
          </div>
        </div>
      </div>

      <Footer />
    </main>
  );
}
