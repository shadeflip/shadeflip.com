---
title: Chrome、Firefox、Edge で 1 つのサイトだけダークモードにする
metaTitle: Chrome、Firefox、Edge で 1 つのサイトだけダークモードにする · Shadeflip
description: Chrome、Firefox、Edge で、特定のウェブサイトだけ、または一部のサイトだけをダークモードにする方法と、いくつかのサイトをダークモードから除外する方法。
updated: 2026-12-27
---

Chrome、Firefox、Edge は、すべてのウェブサイトにダークテーマを求めることができます。しかしパソコンでは、どのブラウザにも 1 つのサイトだけをダークにする設定はありません。そのためには、サイト自身の切り替えか拡張機能を使います。
{.lede}

<figure>
<img src="/img/one-dark-site.jpg" width="1200" height="750" alt="サイトの例がひとつだけダークで、後ろのサイトはライト。">
</figure>

## Chrome で特定のウェブサイトだけダークモードにするには? {#chrome}

まず、サイトのメニューや設定にダークテーマがないか確認します。YouTube、GitHub、Wikipedia、Reddit にはあります。

サイトに切り替えがない場合、Chrome 自身の設定では 1 つのサイトだけを暗くできません。Chrome の「デザイン」の設定はすべてのウェブサイトに一度にダークを求め、chrome://flags の強制ダークのフラグは、サイトを選べず、すべてのページを暗くします。どちらも [Chrome と Firefox のダークモード](/ja/dark-mode-chrome-firefox.html)で説明しています。

Shadeflip を使う場合:

1. [Chrome ウェブストア](https://chromewebstore.google.com/detail/shadeflip/nbdfmpknchaboakjefemnlkfffjohkjk?hl=ja)または [Firefox Add-ons](https://addons.mozilla.org/firefox/addon/shadeflip/) から Shadeflip をインストールします。
2. ダークにしたいウェブサイトを開きます。
3. ツールバーの Shadeflip ボタンをクリックしてダークを選びます。または、アイコンがダークになるまで <span class="alt-key"><kbd>Alt</kbd>+<kbd>Shift</kbd>+<kbd>D</kbd></span> を押します。

Shadeflip はその選択をそのサイトに対して保存します。次に訪問したときもダークで開き、ほかのサイトはいつもの色のままです。設定は 1 つのアドレスにだけ適用されるので、example.com と mail.example.com は別々に設定します。

## Firefox で特定のウェブサイトだけダークモードにするには? {#firefox}

Firefox の設定はすべてのウェブサイトに共通で、「設定」「一般」「ウェブサイトの外観」の順に開きます。サイトの一覧はありません。独自のダーク切り替えがあるサイトでは、その切り替えをこれまでどおり使えます。

Shadeflip は Firefox でも Chrome と同じように動きます。[Firefox Add-ons](https://addons.mozilla.org/firefox/addon/shadeflip/) からインストールし、サイトを開いて、メニューでダークを選びます。このアドオンは Android 版 Firefox 向けにも公開されています。

## Edge、Brave、ほかの Chromium ブラウザ {#edge}

Edge と Brave には、Chrome と同じ全サイト共通の設定があり、強制ダークのフラグも edge://flags と brave://flags にあります。Shadeflip はどちらにも [Chrome ウェブストア](https://chromewebstore.google.com/detail/shadeflip/nbdfmpknchaboakjefemnlkfffjohkjk?hl=ja)からインストールできます。Edge では、ほかのストアの拡張機能を許可するかどうかを一度だけ聞かれます。

## ウェブサイトをダークモードから除外するには? {#exclude-a-website}

ほとんどのサイトをダークにして、いくつかだけそのままにしたい場合は、「全体の設定」をダークにします。Shadeflip のボタンをクリックして「設定」を開き、「全体の設定」でダークを選びます。次に、そのままにしたいサイトを開き、メニューでオフを選びます。

もともと暗いデザインのサイトも、同じ方法でライトにできます。[暗いサイトを強制的にライトモードにする](/ja/light-mode.html)をご覧ください。

## ページに起きること

ウェブサイトに独自のダークテーマがあれば、Shadeflip はそれをオンにするので、サイトのデザイナーが作ったダークのページが表示されます。なければ、Shadeflip はページの色を反転し、写真と動画は本来の色のままにします。詳しくは[仕組み](/ja/how-it-works.html)をご覧ください。
