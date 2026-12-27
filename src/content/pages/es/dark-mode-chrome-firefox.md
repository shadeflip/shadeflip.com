---
title: 'Modo oscuro en Chrome y Firefox: las opciones'
metaTitle: 'Modo oscuro en Chrome y Firefox: las opciones · Shadeflip'
description: 'Cinco formas de tener sitios web oscuros en Chrome y Firefox: el sistema, los ajustes del navegador, chrome://flags, el interruptor del sitio y las extensiones.'
updated: 2026-12-23
---

Hay cinco formas de tener sitios web oscuros en Chrome y Firefox. Cada una cubre sitios distintos, así que conviene saber qué hace cada una antes de añadir una extensión.
{.lede}

## Cuál usar

<div class="scroll">

| Quieres | Usa |
|---|---|
| Oscuro en los sitios que lo admiten, sin configurar nada | El modo oscuro de tu sistema |
| Un sistema claro con sitios web oscuros, o al revés | El ajuste Apariencia del sitio web de Firefox, o el ajuste Aspecto de Chrome |
| Todos los sitios oscuros, ajustados a tu gusto | Dark Reader |
| Oscuro en unos sitios y claro en otros | Shadeflip. Consulta [modo oscuro en un solo sitio](/es/dark-mode-for-one-website.html) |
| Un sitio oscuro puesto en claro | Shadeflip. Consulta [modo claro para sitios oscuros](/es/light-mode.html) |

</div>

## 1. El modo oscuro de tu sistema

Windows, macOS, Android y la mayoría de los escritorios Linux tienen un ajuste de modo oscuro. Chrome y Firefox lo siguen de forma predeterminada. La barra de herramientas y los menús del navegador se oscurecen, y el navegador les dice a los sitios web que prefieres oscuro.

Un sitio web solo cambia si sus creadores hicieron un tema oscuro que atiende esa preferencia. Muchos lo han hecho. Otros siguen blancos, y unos pocos ofrecen un tema oscuro solo con su propio interruptor.

## 2. El ajuste del propio navegador

**Chrome:** abre una pestaña nueva, haz clic en Personalizar Chrome en la esquina inferior derecha y, en Aspecto, elige Claro, Oscuro o Dispositivo. La página de ayuda de Google dice que esto oscurece la página de inicio, la barra de herramientas, la configuración y algunas otras páginas. Los sitios web que siguen tu preferencia también cambian.

**Firefox:** abre Ajustes, ve a General y busca Apariencia del sitio web en Idioma y apariencia. Elige Sistema (antes Automático), Claro u Oscuro. Así puedes tener un Firefox claro y pedir oscuro a los sitios web, o al revés.

Los dos ajustes se aplican a todos los sitios a la vez, y no hacen nada en un sitio que no tiene tema oscuro.

## 3. El flag de Chrome para forzar el modo oscuro (chrome://flags) {#chrome-flags-dark-mode}

Chrome tiene un ajuste experimental que oscurece todas las páginas. Escribe chrome://flags en la barra de direcciones, busca "dark" y pon Auto Dark Mode for Web Contents en Enabled. Para ir directo, pega chrome://flags/#enable-force-dark en la barra de direcciones. Chrome te pide reiniciar antes de que tenga efecto.

El menú del flag tiene varias opciones Enabled que oscurecen las páginas de formas distintas. Si un sitio se ve mal, elige otra del mismo menú. Edge y Brave tienen el mismo flag en edge://flags/#enable-force-dark y brave://flags/#enable-force-dark.

### ¿Qué opción del flag debo elegir? {#chrome-flags-dark-mode-best-option}

Empieza con Enabled. Si las fotos o los logotipos se ven mal, prueba "Enabled with selective inversion of non-image elements", que oscurece la página y deja las imágenes como están.

### ¿Cómo desactivo el flag de modo oscuro de Chrome? {#chrome-flags-dark-mode-off}

Abre chrome://flags/#enable-force-dark, pon Auto Dark Mode for Web Contents en Default y reinicia Chrome. Los sitios web vuelven a sus propios colores.

### Lo que el flag no puede hacer

Funciona en sitios que no tienen tema oscuro. En un ordenador se aplica a todos los sitios, sin una lista de sitios que dejar fuera, y algunas páginas salen con colores raros. Los flags son experimentos, así que Google puede cambiar o quitar este en cualquier actualización.

## 4. El interruptor del propio sitio

YouTube, GitHub, Wikipedia, Reddit y muchos otros tienen un interruptor de claro y oscuro en sus ajustes o en su menú. Suele ser lo que mejor se ve, porque el tema lo hicieron los diseñadores del sitio. Tienes que encontrar el interruptor en cada sitio, y algunos lo reservan a quien tiene cuenta.

<figure>
<img src="/img/site-switches.jpg" width="1200" height="750" loading="lazy" alt="Un sitio de correo de ejemplo con la elección de tema abierta en los ajustes de apariencia.">
</figure>

## 5. Una extensión

Las extensiones cubren los sitios que no tienen tema oscuro y te dan control sitio por sitio.

- **Dark Reader** cambia los colores de todos los sitios de forma predeterminada con su propio motor de color y tiene controles de brillo, contraste y fuentes. Es para quien quiere todo oscuro y quiere ajustarlo.
- **Shadeflip** funciona sitio por sitio. Cambia un sitio a su propio tema oscuro o claro cuando lo tiene, e invierte los colores cuando no. Es para quien quiere unos sitios oscuros, otros claros y el resto sin tocar.

Los dos se comparan en detalle en [Shadeflip y Dark Reader](/es/dark-reader-alternative.html). Para más extensiones, entre ellas Night Eye, Midnight Lizard y Stylus, consulta nuestro artículo [Shadeflip alternatives](https://expiredqueues.com/dark-mode-extensions-chrome-firefox/) en Enqueue Magazine (en inglés).

## ¿Cómo quito el modo oscuro en Firefox? {#firefox-turn-off-dark-mode}

Firefox les dice a los sitios web si prefieres oscuro, y los sitios con tema oscuro lo siguen. Para que sean claros, abre Ajustes, ve a General, busca Apariencia del sitio web y elige Claro. Los sitios que tienen tema claro cambian a él.

Si has elegido Sistema, Firefox sigue a tu ordenador, así que quitar el modo oscuro en Windows o macOS también pone claros los sitios.

La barra de herramientas y los menús de Firefox siguen su tema. Si también los quieres claros, abre Extensiones y temas, ve a Temas y activa Claro.

En Firefox para Android, toca el menú de tres puntos, luego Ajustes y luego Personalizar. En Tema elige Claro, o Seguir tema del dispositivo si tu teléfono está en claro.

Si un sitio sigue oscuro después de esto, no tiene tema claro. Shadeflip puede poner ese sitio en Claro. Consulta [modo claro para sitios oscuros](/es/light-mode.html).

Los nombres de los menús vienen de las páginas de ayuda de Google y Mozilla a diciembre de 2026 y pueden cambiar entre versiones del navegador.
{.note}
