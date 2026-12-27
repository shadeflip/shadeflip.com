---
title: Dark Reader の代替としての Shadeflip
metaTitle: サイトごとに使える Dark Reader の代替 · Shadeflip
description: 'Shadeflip と Dark Reader の違い: サイトのテーマか塗り替えか、サイトごとかすべてのサイトか、どちらが合うか。'
updated: 2026-12-27
---

どちらも Chrome と Firefox 向けの無料でオープンソースのダークモード拡張機能です。動作の仕方が違います。
{.lede}

## Shadeflip が向いている人

あるサイトはダークモード、別のサイトはライトモードにしたい人、塗り替えたページよりサイト自身のダークテーマを見たい人、設定の少ない小さなメニューがよい人。

## Dark Reader が向いている人

すべてのサイトを暗くして、明るさ、コントラスト、セピア、フォントで見た目を調整したい人。

<figure>
<img src="/img/own-theme.jpg" width="1200" height="750" alt="ダークモードのサイトの例が2つ。上がショップ、下がブログ。">
<figcaption class="note">ショップには自前のダークテーマがあるので、Shadeflip はそれをオンにします。ブログにはないので、色を反転し、写真は元のままにします。</figcaption>
</figure>

<div class="scroll">
<table>
<thead><tr><td></td><th scope="col">Shadeflip</th><th scope="col">Dark Reader</th></tr></thead>
<tbody>
<tr><th scope="row">ページを暗くする仕組み</th><td>サイト自身のダークテーマに切り替え、テーマがないときだけ色を反転する</td><td>独自のエンジンでページを塗り替え、すでに暗いサイトは対象外にできる</td></tr>
<tr><th scope="row">対象のサイト</th><td>設定したサイトだけ。すべてダークまたはすべてライトを選んだ場合を除く</td><td>すべてのサイト。除外するサイトの一覧、または適用するサイトの一覧を使える</td></tr>
<tr><th scope="row">暗いサイトのライトモード</th><td>あり。サイトごと</td><td>あり。設定として</td></tr>
<tr><th scope="row">明るさ、コントラスト、フォントの調整</th><td>暗さの 3 段階のみ (ブラック、暗め、ソフト)</td><td>あり</td></tr>
<tr><th scope="row">ポップアップ</th><td>あり。小さなメニューと、開かずに使えるショートカット</td><td>あり</td></tr>
<tr><th scope="row">ダウンロードサイズ</th><td>約 160 KB</td><td>約 830 KB</td></tr>
<tr><th scope="row">ライセンス</th><td>BSD 3 条項</td><td>MIT</td></tr>
</tbody>
</table>
</div>

Dark Reader の情報は、2026 年 12 月時点のストアの掲載内容とヘルプページによるものです。
{.note}

## 両方を使う場合

両方を同時に動かすと、同じページを取り合います。片方を試す前に、もう片方をオフにしてください。既定のショートカット <span class="alt-key"><kbd>Alt</kbd>+<kbd>Shift</kbd>+<kbd>D</kbd></span> も同じです。変更方法は[ショートカットのページ](/ja/shortcut.html) にあります。

どちらも合わない場合は、Enqueue Magazine の記事 [Shadeflip alternatives](https://expiredqueues.com/dark-mode-extensions-chrome-firefox/) (英語) で、Night Eye、Midnight Lizard、Stylus、ブラウザ自身の設定を紹介しています。
