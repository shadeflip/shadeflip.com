---
title: Como funciona e por que é segura
metaTitle: Como funciona e por que é segura · Shadeflip
description: Como o Shadeflip deixa um site escuro ou claro, o que ele guarda, para que serve cada permissão e por que não consegue rastrear você. Código aberto que você pode ler inteiro.
updated: 2026-12-27
---

O código do Shadeflip é aberto e você pode lê-lo inteiro. Esta página descreve o que ele muda em um site, o que ele salva e para que usa cada permissão do navegador.
{.lede}

<figure>
<img src="/img/button.jpg" width="1200" height="750" alt="O botão da extensão com o ícone escuro, na frente de um site de notícias de exemplo no modo escuro.">
</figure>

## Resumo

- **Tamanho:** cerca de 80 KB de código, mais uns 27 KB de ícones, uma fonte de 25 KB e uns 240 KB de traduções. O código é JavaScript, CSS e HTML puros, sem bibliotecas e sem etapa de build, então o que você instala é o código-fonte como foi escrito.
- **Rede:** o Shadeflip nunca contata um servidor. Ele não tem analytics nem anúncios, não procura atualizações por conta própria e não carrega código de nenhum outro lugar. Seu navegador cuida das atualizações pela loja.
- **Rastreamento:** o Shadeflip não guarda histórico. Ele também não deixa uma marca fixa nas páginas, então um site não consegue usá-lo para reconhecer ou seguir você.
- **Licença:** o código completo está no [GitHub](https://github.com/shadeflip/shadeflip) sob a licença BSD de 3 cláusulas.

## O que acontece quando você configura um site

1. Você clica no botão da barra de ferramentas e escolhe claro, escuro ou desativado no menu, ou pressiona <span class="alt-key"><kbd>Alt</kbd>+<kbd>Shift</kbd>+<kbd>D</kbd></span> para passar pelos três. O ícone do botão mostra qual está definido para o site.
2. O Shadeflip olha o fundo da página como um todo para saber se ela já parece escura ou clara. Um banner, um player de vídeo ou um rodapé escuros não contam. A verificação roda no seu dispositivo e lê só cores. Ela não lê o texto da página.
3. Se a página precisa mudar, o Shadeflip tenta primeiro o tema do próprio site. Ele diz às regras de estilo da página que você prefere escuro ou claro e tenta as configurações que os sites usam para temas, como um atributo `data-theme` ou uma classe `dark`. Depois de cada tentativa ele olha a página de novo e mantém a mudança só se a página ficou com a aparência que você pediu e o texto está legível.
4. Se o site não tem um tema que funcione, o Shadeflip adiciona um único filtro CSS que inverte as cores da página e depois inverte de novo fotos, vídeos e conteúdo incorporado, para que mantenham as cores reais.
5. O Shadeflip salva sua escolha para aquele endereço exato, como example.com, e a aplica na próxima vez que o site carregar, antes de a página aparecer. A configuração não vale para outros endereços, nem para mail.example.com.

Se você pede escuro e o site já é escuro, o Shadeflip não faz nada. Se você usa o botão claro/escuro do próprio site e isso afasta a página da sua configuração do Shadeflip, o Shadeflip põe esse site em desativado e o deixa em paz. Desativado devolve a página exatamente como o site a entrega.

## Como ele inverte as cores de um site {#invert-colors}

A etapa de inversão é uma linha de CSS no elemento raiz da página: `filter: invert(1) hue-rotate(180deg)`. `invert(1)` troca claro e escuro, então um fundo branco vira preto e o texto preto vira branco. Sozinho ele também transformaria azul em laranja, então `hue-rotate(180deg)` traz as cores de volta para perto do que eram. Atenuado e Suave usam `invert(.94)` e `invert(.88)`, que transformam o branco em cinza-escuro e não em preto.

Fotos, vídeos, canvas e páginas incorporadas recebem o mesmo filtro uma segunda vez. Duas inversões se anulam, então eles aparecem com as cores reais na página invertida.

## O que ele guarda

O Shadeflip guarda sua configuração global e uma lista dos sites que você definiu, marcados como escuro, claro ou desativado. Também guarda o quanto você quer que o Escuro escureça, se o Shadeflip está ativado e se as páginas têm o menu do botão direito. Para cada site dessa lista ele também anota o que funcionou da última vez, por exemplo qual das configurações de tema do site ele usou, para que a cor certa apareça enquanto a página carrega. Um site que você passa para desativado sai da lista, a não ser que a sua configuração global seja Escuro ou Claro. O Shadeflip não salva sites que você visita mas não definiu.

Seu navegador mantém suas configurações no armazenamento de extensões. Se você usa a sincronização do navegador, ele pode copiá-las para seus outros dispositivos; o Shadeflip nunca as envia para lugar nenhum. Em uma janela privativa, um site que você define fica assim até você fechar a aba, e o Shadeflip não salva nada.

## Por que os sites não conseguem rastrear você por ele

Para inverter uma página, o Shadeflip a marca com um atributo. O nome do atributo é aleatório: o Shadeflip inventa um novo a cada carregamento de página e nunca o guarda. O Shadeflip também adiciona suas regras CSS só às páginas que inverte. Por isso um site não tem um nome conhecido para procurar, e como nada do que o Shadeflip adiciona é igual em dois sites ou em duas visitas, nenhum site consegue usá-lo para relacionar uma visita sua com outra.

Quando o Shadeflip usa o tema do próprio site, ele muda as mesmas configurações que o botão do site muda. Um site que procure por isso poderia notar que seu tema foi trocado de fora. Isso não diz nada ao site sobre quem você é e não dá a ele nada para seguir você.

## Para que serve cada permissão

- **Acesso a todos os sites.** Para aplicar sua escolha enquanto a página carrega, antes de você vê-la, em qualquer site que você escolher, sem pedir permissão site por site. O Shadeflip lê só o endereço da página, suas cores e suas regras de estilo. Ele não lê o texto da página.
- **Armazenamento.** Para salvar suas configurações.
- **Aba ativa e scripting.** Para mudar uma aba que já estava aberta quando você instalou o Shadeflip e para adicionar as regras de inversão a uma página que precisa delas.
- **Menus de contexto.** Para colocar Claro, Escuro, Desativado e Escuridão no menu do botão direito, no botão da barra e nas páginas. O das páginas pode ser desligado nas configurações.

Ele não pede seu histórico, sua lista de abas, seus downloads, seus cookies nem seu tráfego de rede.

## Confira você mesmo

A extensão inteira são 13 arquivos pequenos, seus ícones, uma fonte e uma pasta de traduções. O `content.js` muda as páginas e o `background.js` cuida do atalho e do menu do botão direito. O resto é o menu, a página de configurações e seus estilos. Leia-os no [GitHub](https://github.com/shadeflip/shadeflip) ou compare com os arquivos que seu navegador instalou. Se encontrar um problema, [abra uma issue](https://github.com/shadeflip/shadeflip/issues). Veja também a [política de privacidade](/pt-br/privacy.html).

## Para ler mais

Também escrevemos sobre por que o Shadeflip existe e como ele [se compara com o Dark Reader](https://expiredqueues.com/shadeflip-dark-reader-firefox-chrome-extension/), e listamos outras formas de ter modo escuro em [Shadeflip alternatives](https://expiredqueues.com/dark-mode-extensions-chrome-firefox/) (em inglês).
