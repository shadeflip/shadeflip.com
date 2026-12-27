---
title: Ajuda
metaTitle: Ajuda e suporte · Shadeflip - Modo escuro e modo claro
description: Conserte um site que ficou estranho, mude o atalho, encontre as configurações ou relate um problema com o Shadeflip, a extensão de modo escuro e claro.
updated: 2026-12-27
---

Soluções para os problemas mais comuns.
{.lede}

## Um site ficou estranho

Clique no botão do Shadeflip e escolha Desativado. Isso deixa o site como era. Também serve para manter um site como ele é quando a sua configuração global é Escuro ou Claro.

## O botão de modo escuro do próprio site parou o Shadeflip

É de propósito. Quando você usa o botão claro/escuro do próprio site, o Shadeflip põe esse site em desativado para os dois não brigarem. Escolha Claro ou Escuro no menu do Shadeflip para configurar o site de novo.

## O atalho não funciona

Outra extensão pode estar usando <span class="alt-key"><kbd>Alt</kbd>+<kbd>Shift</kbd>+<kbd>D</kbd></span>; o Dark Reader também usa. Mude o atalho no Chrome em chrome://extensions/shortcuts, ou no Firefox pela página de extensões: clique na engrenagem e depois em Gerenciar atalhos de extensões. A atualização da 1.1.0 para a 2.0.0 redefine o atalho uma vez, então talvez você precise defini-lo de novo.

## Nada acontece em algumas páginas

Os navegadores não deixam nenhuma extensão mudar as páginas deles, como as configurações, a página de nova aba ou as lojas de extensões. As abas que já estavam abertas quando você instalou o Shadeflip precisam ser recarregadas para aplicar suas escolhas salvas. Seu navegador também pode bloquear o Shadeflip em um site. Nesse caso o menu avisa e tem um botão Permitir.

## O menu

Clique no botão do Shadeflip na barra de ferramentas para abri-lo. Arraste a lua sobre o sol, ou escolha Claro, Escuro ou Desativado. Escuridão define o quanto uma página escurece quando o Shadeflip a inverte: Preto, Atenuado ou Suave. Essa escolha vale para todos os sites e fica cinza em um site que tem o próprio tema escuro.

<figure>
<img src="/menu.jpg" width="1200" height="566" loading="lazy" alt="O menu do Shadeflip três vezes, em Claro, Escuro e Desativado. Tem um sol e uma lua, as três opções, os níveis de escuridão e o atalho.">
<figcaption>O menu em Claro, Escuro e Desativado.</figcaption>
</figure>

## A página de configurações

Clique em Configurações no menu, ou clique com o botão direito no botão do Shadeflip e escolha Configurações do Shadeflip.

<figure>
<img src="/settings.png" width="1200" height="1712" class="framed" loading="lazy" alt="A página de configurações do Shadeflip: um botão liga/desliga, a configuração global, uma lista de três sites de example.com, três níveis de escuridão, o atalho e o menu do botão direito.">
<figcaption>A página de configurações com três sites na lista.</figcaption>
</figure>

- **O Shadeflip está ativado** é o botão para todos os sites. Se você o desligar, nenhum site muda. Sua lista fica guardada para quando você ligar de novo.
- **Configuração global** é Claro ou Escuro para todos os sites, ou Só os sites abaixo, que muda apenas os sites da sua lista. Os que já estão assim não são alterados.
- **Configurações por site** lista os sites que você definiu. Troque um entre Claro e Escuro, ou remova-o com o ×. Para adicionar um site sem visitá-lo, digite o endereço na caixa e clique em Adicionar. Um site desta lista sempre tem prioridade sobre a configuração global. Desativado só aparece aqui quando a configuração global é Claro ou Escuro.
- **Quão escuro é o Escuro?** é Preto, Atenuado ou Suave, para os sites que não têm um tema escuro próprio.
- **Atalho** mostra as teclas atuais. Alterar atalho abre a página de atalhos do seu navegador. Veja [o atalho de teclado](/pt-br/shortcut.html).
- **Menu do botão direito** liga ou desliga o Shadeflip no menu que aparece quando você clica com o botão direito em uma página.

## Por que as fotos ficam normais em uma página escura?

Se o site tem seu próprio tema escuro, o Shadeflip o usa, e o site decide como as fotos aparecem. Senão, o Shadeflip escurece a página invertendo as cores e depois inverte fotos e vídeos de volta, para que mantenham as cores reais.

## Uma configuração vale para um domínio inteiro?

Não. Cada endereço é definido separadamente, então mail.example.com e example.com podem ser diferentes.

## Relatar um problema

[Abra uma issue no GitHub](https://github.com/shadeflip/shadeflip/issues) com o endereço do site, seu navegador e a versão dele, e uma captura de tela se puder. Você precisa de uma conta gratuita do GitHub.
