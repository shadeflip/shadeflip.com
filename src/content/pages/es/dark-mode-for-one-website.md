---
title: Modo oscuro en un solo sitio web en Chrome, Firefox y Edge
metaTitle: 'Modo oscuro en un solo sitio: Chrome, Firefox y Edge · Shadeflip'
description: Cómo activar el modo oscuro en un sitio web concreto, o solo en algunos, en Chrome, Firefox y Edge, y cómo dejar unos pocos sitios fuera del modo oscuro.
updated: 2026-12-27
---

Chrome, Firefox y Edge pueden pedir a todos los sitios web su tema oscuro. En un ordenador, ninguno tiene un ajuste de modo oscuro para un solo sitio. Para eso hay que usar el interruptor del propio sitio o una extensión.
{.lede}

<figure>
<img src="/img/one-dark-site.jpg" width="1200" height="750" alt="Un sitio de ejemplo está oscuro. Los sitios de detrás están claros.">
</figure>

## ¿Cómo activo el modo oscuro en un sitio web concreto en Chrome? {#chrome}

Primero busca un tema oscuro en el menú o los ajustes del sitio. YouTube, GitHub, Wikipedia y Reddit lo tienen.

Si el sitio no tiene interruptor, los ajustes de Chrome no pueden oscurecer un solo sitio. El ajuste Aspecto de Chrome pide oscuro a todos los sitios a la vez, y el flag de chrome://flags para forzar el modo oscuro oscurece todas las páginas sin lista de sitios. Los dos se explican en [modo oscuro en Chrome y Firefox](/es/dark-mode-chrome-firefox.html).

Con Shadeflip:

1. Instala Shadeflip desde [Chrome Web Store](https://chromewebstore.google.com/detail/shadeflip/nbdfmpknchaboakjefemnlkfffjohkjk?hl=es) o [Firefox Add-ons](https://addons.mozilla.org/firefox/addon/shadeflip/).
2. Abre el sitio web que quieres ver en oscuro.
3. Haz clic en el botón de Shadeflip de la barra de herramientas y elige Oscuro. O pulsa <span class="alt-key"><kbd>Alt</kbd>+<kbd>Shift</kbd>+<kbd>D</kbd></span> hasta que el icono muestre Oscuro.

Shadeflip guarda la elección para ese sitio. El sitio se abre oscuro en tu próxima visita, y los demás sitios conservan sus colores de siempre. Un ajuste vale para una dirección exacta, así que example.com y mail.example.com se ajustan por separado.

## ¿Cómo uso el modo oscuro en sitios concretos en Firefox? {#firefox}

Firefox tiene un ajuste para todos los sitios web: Ajustes, luego General, luego Apariencia del sitio web. No tiene lista de sitios. Los sitios con su propio interruptor de modo oscuro siguen funcionando como siempre.

Shadeflip funciona igual en Firefox que en Chrome. Instálala desde [Firefox Add-ons](https://addons.mozilla.org/firefox/addon/shadeflip/), abre el sitio y elige Oscuro en el menú. El complemento también está disponible para Firefox para Android.

## Edge, Brave y otros navegadores Chromium {#edge}

Edge y Brave tienen los mismos ajustes para todos los sitios que Chrome, incluido el flag para forzar el modo oscuro en edge://flags y brave://flags. Shadeflip se instala en los dos desde [Chrome Web Store](https://chromewebstore.google.com/detail/shadeflip/nbdfmpknchaboakjefemnlkfffjohkjk?hl=es). Edge te pide una vez que permitas extensiones de otras tiendas.

## ¿Cómo excluyo un sitio web del modo oscuro? {#exclude-a-website}

Si quieres la mayoría de los sitios oscuros y unos pocos sin tocar, pon el ajuste global en oscuro. Haz clic en el botón de Shadeflip, abre Ajustes y elige Oscuro en Ajuste global. Luego abre un sitio que quieras dejar como es y elige Desactivado en el menú.

Un sitio que es oscuro por diseño se puede poner en Claro de la misma forma. Consulta [forzar el modo claro en un sitio web oscuro](/es/light-mode.html).

## Qué le pasa a la página

Si el sitio web tiene su propio tema oscuro, Shadeflip lo activa, así que ves la página oscura que hicieron los diseñadores del sitio. Si no lo tiene, Shadeflip invierte los colores de la página y mantiene las fotos y los vídeos con sus colores reales. Los detalles están en [cómo funciona](/es/how-it-works.html).
