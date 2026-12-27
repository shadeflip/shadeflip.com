---
title: Modo escuro em um só site no Chrome, Firefox e Edge
metaTitle: Modo escuro em um só site no Chrome, Firefox e Edge · Shadeflip
description: Como ativar o modo escuro em um site específico, ou só em alguns sites, no Chrome, Firefox e Edge, e como deixar alguns sites fora do modo escuro.
updated: 2026-12-27
---

O Chrome, o Firefox e o Edge podem pedir a todos os sites o tema escuro deles. No computador, nenhum deles tem uma configuração de escuro para um só site. Para isso você usa o botão do próprio site ou uma extensão.
{.lede}

<figure>
<img src="/img/one-dark-site.jpg" width="1200" height="750" alt="Um site de exemplo está escuro. Os sites atrás dele estão claros.">
</figure>

## Como ativo o modo escuro em um site específico no Chrome? {#chrome}

Primeiro procure um tema escuro no menu ou nas configurações do site. YouTube, GitHub, Wikipedia e Reddit têm.

Se o site não tem botão, as configurações do Chrome não conseguem escurecer um só site. A configuração Aparência do Chrome pede escuro a todos os sites de uma vez, e a flag de chrome://flags para forçar o modo escuro escurece todas as páginas, sem lista de sites. As duas são explicadas em [modo escuro no Chrome e no Firefox](/pt-br/dark-mode-chrome-firefox.html).

Com o Shadeflip:

1. Instale o Shadeflip pela [Chrome Web Store](https://chromewebstore.google.com/detail/shadeflip/nbdfmpknchaboakjefemnlkfffjohkjk?hl=pt-BR) ou pelo [Firefox Add-ons](https://addons.mozilla.org/firefox/addon/shadeflip/).
2. Abra o site que você quer escuro.
3. Clique no botão do Shadeflip na barra de ferramentas e escolha Escuro. Ou pressione <span class="alt-key"><kbd>Alt</kbd>+<kbd>Shift</kbd>+<kbd>D</kbd></span> até o ícone mostrar Escuro.

O Shadeflip salva a escolha para aquele site. O site abre escuro na sua próxima visita, e todos os outros sites mantêm as cores de sempre. Uma configuração vale para um endereço exato, então example.com e mail.example.com são definidos separadamente.

## Como uso o modo escuro em sites específicos no Firefox? {#firefox}

O Firefox tem uma configuração para todos os sites: Configurações, depois Geral, depois Aparência de sites. Ela não tem lista de sites. Os sites que têm seu próprio botão de modo escuro continuam funcionando como sempre.

O Shadeflip funciona no Firefox do mesmo jeito que no Chrome. Instale pelo [Firefox Add-ons](https://addons.mozilla.org/firefox/addon/shadeflip/), abra o site e escolha Escuro no menu. A extensão também está disponível para o Firefox para Android.

## Edge, Brave e outros navegadores Chromium {#edge}

O Edge e o Brave têm as mesmas configurações para todos os sites que o Chrome, incluindo a flag para forçar o modo escuro em edge://flags e brave://flags. O Shadeflip é instalado nos dois pela [Chrome Web Store](https://chromewebstore.google.com/detail/shadeflip/nbdfmpknchaboakjefemnlkfffjohkjk?hl=pt-BR). O Edge pede uma vez que você permita extensões de outras lojas.

## Como deixo um site fora do modo escuro? {#exclude-a-website}

Se você quer a maioria dos sites escuros e alguns sem mexer, ponha a configuração global em escuro. Clique no botão do Shadeflip, abra Configurações e escolha Escuro em Configuração global. Depois abra um site que você quer manter como é e escolha Desativado no menu.

Um site que é escuro por design pode ser posto em Claro do mesmo jeito. Veja [forçar o modo claro em um site escuro](/pt-br/light-mode.html).

## O que acontece com a página

Se o site tem seu próprio tema escuro, o Shadeflip o ativa, então você vê a página escura que os designers do site fizeram. Se não tem, o Shadeflip inverte as cores da página e mantém fotos e vídeos com as cores reais. Os detalhes estão em [como funciona](/pt-br/how-it-works.html).
