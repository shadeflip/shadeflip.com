---
title: 選んだサイトだけをダークモードやライトモードに
metaTitle: Shadeflip - Firefox と Chrome 向けのダークモードとライトモード
description: Chrome と Firefox 向けの無料のダークモード・ライトモード拡張機能。サイトごとに 1 クリックでダーク、ライト、オフを設定できます。サイト自身のダークテーマを優先して使います。
updated: 2026-12-27
---

Shadeflip は、Firefox と Chromium 系ブラウザ向けの無料で小さなダークモード・ライトモード拡張機能です。拡張機能のボタン <img src="/favicon.png" alt="Shadeflip のボタン" width="24" height="24"> をクリックするとメニューが開き、開いているサイトをライト、ダーク、オフから選べます。
{.lede}

そのサイトの設定を保存するので、次に開いたときも同じ見た目になります。ほかのサイトは元の色のままです。

<div class="flip" aria-hidden="true">
<div class="l"><b>example.com</b>変更前: サイトの通常の色。</div>
<div class="d"><b>example.com</b>ダークを選んだ後。次に開いたときもこのままです。</div>
</div>

## 入手する

<p class="stores">
<a href="https://chromewebstore.google.com/detail/shadeflip/nbdfmpknchaboakjefemnlkfffjohkjk?hl=ja" rel="noopener noreferrer">
<picture>
<source srcset="/chrome-web-store-dark.png" media="not all" data-dark>
<img src="/chrome-web-store.png" width="192" height="58" alt="Chrome ウェブストアで入手">
</picture>
</a>
<a href="https://addons.mozilla.org/firefox/addon/shadeflip/" rel="noopener noreferrer">
<img src="/firefox-addons.svg" width="166" height="58" alt="Firefox 向けアドオンを入手">
</a>
</p>

Chrome、Edge、Brave などの Chromium 系ブラウザは Chrome ウェブストアから、Firefox は Firefox Add-ons から入手できます。

## 仕組み

- Shadeflip のボタンはブラウザのツールバーにあります。クリックするとメニューが開き、今見ているサイトをライト、ダーク、オフから選べます。
- メニューを開かずに切り替えるには <span class="alt-key"><kbd>Alt/Opt</kbd>+<kbd>Shift</kbd>+<kbd>D</kbd></span> を押します。サイトがライト、ダーク、オフの順に切り替わります。ボタンのアイコンが現在の設定を示します。
- サイトに独自のダークテーマやライトテーマがあれば、Shadeflip はそのテーマに切り替えます。サイトにテーマがないときだけ、Shadeflip が色を変えます。
- 何かを変える前に、拡張機能はページを確認します。ダークを選んでいて、サイトがすでに暗い場合は、ページをそのままにします。
- ほとんどのサイトをダークにしたい場合は、設定ページの「全体の設定」をダークにします。そのうえで、ライトのほうが見やすい少数のサイトだけライトにしてください。

## ページを暗くする仕組み

多くのサイトにはすでにダークテーマとライトテーマがあります。そうしたサイトでは、Shadeflip が選ばれたテーマに切り替えるので、ページはデザイナーが作ったとおりの見た目になります。

見た目が 1 種類しかないサイトでは、Shadeflip はページの色を反転し、写真と動画をもう一度反転して本来の色に戻します。この方法は速く、ほぼどのサイトでも動きます。その代わり、ブランドの青やオレンジなど、一部の色が少し違って見えることがあります。こうしたページの暗さは、ブラック、暗め、ソフトから選べます。

サイト自身のライト/ダーク切り替えを使った場合、Shadeflip はそのサイトをオフにして、手を加えません。

<figure>
<img src="/screenshot.png" width="1200" height="460" loading="lazy" alt="example.com の同じ記事を 2 つ並べた画像。片方は通常の明るい色、もう片方は Shadeflip でダークにしたもの。写真はどちらも本来の色のままで、ツールバーのアイコンは片方がライト、もう片方がダークを示している。">
<figcaption>同じ記事の Shadeflip 適用前と適用後。</figcaption>
</figure>

## よくある質問

### 一部のサイトだけダークモードにできますか？

はい。Shadeflip はそのための拡張機能です。暗くしたいサイトをダークに設定すれば、ほかのサイトは元の色のままです。

### 1 つのサイトだけダークモードをオフにするには？

そのサイトを開き、Shadeflip のボタンをクリックしてオフを選びます。「全体の設定」がダークの場合でも、そのサイトだけは元のままになります。

### 暗いサイトを明るくできますか？

はい。サイトをライトに設定してください。サイトにライトテーマがあればそれを使い、なければページを反転します。[ライトモードについて詳しく](/ja/light-mode.html)。

### Edge や Brave などのブラウザでも使えますか？

はい。Chrome、Edge、Brave などの Chromium 系ブラウザでは Chrome ウェブストアから、Firefox では Firefox Add-ons からインストールしてください。

### Dark Reader との違いは？

Dark Reader は独自のカラーエンジンですべてのサイトを暗くし、明るさ、コントラスト、フォントの調整項目が多数あります。Shadeflip はサイト自身のダークテーマやライトテーマがあればそれを使い、サイトごとに動作し、暗さは 3 段階だけです。[詳しい比較を見る](/ja/dark-reader-alternative.html)。

### ナイトモードの拡張機能ですか？

はい。ナイトモードとダークモードは、どちらも暗い背景に明るい文字のページを指す名前で、Shadeflip は選んだサイトをその表示にします。画面を暗くしたり、夜に色を暖かくしたりはしません。それはお使いのシステムの夜間モードの役割です。

### 無料ですか？

はい。コードは BSD 3 条項ライセンスのオープンソースです。広告も有料版もアカウントもありません。

## プライバシー

アカウントは不要で、拡張機能は利用状況を収集せず、通信も行いません。設定はブラウザの中に保存されます。

- 拡張機能の中身は、オープンソースの小さなコードファイル 13 個と、アイコン、フォント、翻訳です。ライブラリは使わず、外部からコードを読み込むこともありません。
- 保存するのは設定したサイトだけで、プライベートウィンドウでは何も保存しません。
- ページに固定の目印を残さないので、ウェブサイトがそれを使って利用者を識別したり、サイトをまたいで追跡したりすることはできません。

詳しくは、[仕組みと安全な理由](/ja/how-it-works.html)と[プライバシーポリシー](/ja/privacy.html)をご覧ください。
