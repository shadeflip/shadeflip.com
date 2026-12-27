---
title: 'Modo escuro no Chrome e no Firefox: as opções'
metaTitle: 'Modo escuro no Chrome e no Firefox: as opções · Shadeflip'
description: 'Cinco formas de ter sites escuros no Chrome e no Firefox: o sistema, as configurações do navegador, chrome://flags, o seletor do site e as extensões.'
updated: 2026-12-23
---

Há cinco formas de ter sites escuros no Chrome e no Firefox. Cada uma cobre sites diferentes, então vale saber o que cada uma faz antes de adicionar uma extensão.
{.lede}

## Qual usar

<div class="scroll">

| Você quer | Use |
|---|---|
| Escuro nos sites que têm tema escuro, sem configurar nada | O modo escuro do seu sistema |
| Um sistema claro com sites escuros, ou o contrário | A configuração Aparência de sites do Firefox, ou a configuração Aparência do Chrome |
| Todos os sites escuros, ajustados ao seu gosto | Dark Reader |
| Escuro em alguns sites e claro em outros | Shadeflip. Veja [modo escuro em um só site](/pt-br/dark-mode-for-one-website.html) |
| Um site escuro em modo claro | Shadeflip. Veja [modo claro para sites escuros](/pt-br/light-mode.html) |

</div>

## 1. O modo escuro do seu sistema

Windows, macOS, Android e a maioria dos desktops Linux têm uma configuração escura. O Chrome e o Firefox a seguem por padrão. A barra de ferramentas e os menus do navegador ficam escuros, e o navegador avisa aos sites que você prefere escuro.

Um site só muda se quem o fez criou um tema escuro que atende a essa preferência. Muitos criaram. Outros continuam brancos, e alguns só oferecem tema escuro pelo seletor do próprio site.

## 2. A configuração do próprio navegador

**Chrome:** abra uma nova guia, clique em Personalizar o Chrome no canto inferior direito e, em Aparência, escolha Claro, Escuro ou Dispositivo. A página de ajuda do Google diz que isso escurece a página inicial, a barra de ferramentas, as configurações e algumas outras páginas. Os sites que seguem a sua preferência também mudam.

**Firefox:** abra Configurações, vá em Geral e procure Aparência de sites em Idioma e aparência. Escolha Sistema (antes Automático), Claro ou Escuro. Assim você mantém um Firefox claro e pede escuro aos sites, ou o contrário.

As duas configurações valem para todos os sites de uma vez, e não fazem nada em um site que não tem tema escuro.

## 3. A flag do Chrome para forçar o modo escuro (chrome://flags) {#chrome-flags-dark-mode}

O Chrome tem uma configuração experimental que escurece todas as páginas. Digite chrome://flags na barra de endereços, procure "dark" e defina Auto Dark Mode for Web Contents como Enabled. Para ir direto, cole chrome://flags/#enable-force-dark na barra de endereços. O Chrome pede para reiniciar antes de a mudança valer.

O menu da flag tem várias opções Enabled que escurecem as páginas de formas diferentes. Se um site ficar estranho, escolha outra no mesmo menu. O Edge e o Brave têm a mesma flag em edge://flags/#enable-force-dark e brave://flags/#enable-force-dark.

### Qual opção da flag devo escolher? {#chrome-flags-dark-mode-best-option}

Comece com Enabled. Se fotos ou logotipos ficarem estranhos, tente "Enabled with selective inversion of non-image elements", que escurece a página e deixa as imagens como estão.

### Como desativo a flag de modo escuro do Chrome? {#chrome-flags-dark-mode-off}

Abra chrome://flags/#enable-force-dark, defina Auto Dark Mode for Web Contents como Default e reinicie o Chrome. Os sites voltam às próprias cores.

### O que a flag não faz

Ela funciona em sites que não têm tema escuro. No computador ela vale para todos os sites, sem uma lista de sites para deixar de fora, e algumas páginas saem com cores estranhas. Flags são experimentos, então o Google pode mudar ou remover esta em qualquer atualização.

## 4. O seletor do próprio site

YouTube, GitHub, Wikipedia, Reddit e muitos outros têm um seletor de claro e escuro nas configurações ou no menu. Costuma ser o que fica melhor, porque o tema foi feito pelos designers do site. Você precisa achar o seletor em cada site, e alguns o deixam atrás de uma conta.

<figure>
<img src="/img/site-switches.jpg" width="1200" height="750" loading="lazy" alt="Um site de e-mail de exemplo com a escolha de tema aberta nas configurações de aparência.">
</figure>

## 5. Uma extensão

As extensões cobrem os sites que não têm tema escuro e dão controle site por site.

- O **Dark Reader** recolore todos os sites por padrão com seu próprio motor de cores e tem controles de brilho, contraste e fontes. Serve para quem quer tudo escuro e quer ajustar.
- O **Shadeflip** funciona um site por vez. Ele muda o site para o tema escuro ou claro próprio quando existe, e inverte as cores quando não existe. Serve para quem quer alguns sites escuros, outros claros e o resto como está.

Os dois são comparados em detalhe em [Shadeflip e Dark Reader](/pt-br/dark-reader-alternative.html). Para mais extensões, como Night Eye, Midnight Lizard e Stylus, veja nosso artigo [Shadeflip alternatives](https://expiredqueues.com/dark-mode-extensions-chrome-firefox/) na Enqueue Magazine (em inglês).

## Como desativo o modo escuro no Firefox? {#firefox-turn-off-dark-mode}

O Firefox avisa aos sites se você prefere escuro, e os sites com tema escuro seguem. Para deixá-los claros, abra Configurações, vá em Geral, procure Aparência de sites e escolha Claro. Os sites que têm tema claro mudam para ele.

Se você escolheu Sistema, o Firefox segue o seu computador, então desativar o modo escuro no Windows ou no macOS também deixa os sites claros.

A barra de ferramentas e os menus do Firefox seguem o tema dele. Se quiser que fiquem claros também, abra Extensões e temas, vá em Temas e ative Claro.

No Firefox para Android, toque no menu de três pontos, depois em Configurações e em Personalizar. Em Tema escolha Claro, ou Acompanhar tema do dispositivo se o celular estiver em claro.

Se um site continuar escuro depois disso, ele não tem tema claro. O Shadeflip pode definir esse site como Claro. Veja [modo claro para sites escuros](/pt-br/light-mode.html).

Os nomes dos menus vêm das páginas de ajuda do Google e da Mozilla em dezembro de 2026 e podem mudar entre versões do navegador.
{.note}
