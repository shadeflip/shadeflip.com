---
title: Ayuda
metaTitle: Ayuda y soporte · Shadeflip - Modo oscuro y modo claro
description: Arregla un sitio que se ve mal, cambia el atajo, encuentra los ajustes o informa de un problema con Shadeflip, la extensión de modo oscuro y claro.
updated: 2026-12-27
---

Soluciones para los problemas más comunes.
{.lede}

## Un sitio se ve mal

Haz clic en el botón de Shadeflip y elige Desactivado. Eso deja el sitio como estaba. También sirve para dejar un sitio tal como es cuando tu ajuste global es Oscuro o Claro.

## El interruptor de modo oscuro del propio sitio detuvo a Shadeflip

Es a propósito. Cuando usas el interruptor claro/oscuro del propio sitio, Shadeflip pone ese sitio en desactivado para que los dos no se peleen. Elige Claro u Oscuro en el menú de Shadeflip para ajustar el sitio otra vez.

## El atajo no funciona

Puede que otra extensión esté usando <span class="alt-key"><kbd>Alt</kbd>+<kbd>Shift</kbd>+<kbd>D</kbd></span>; Dark Reader también lo usa. Cambia el atajo en Chrome desde chrome://extensions/shortcuts, o en Firefox desde la página de complementos: haz clic en el engranaje y luego en Administrar atajos de extensiones. La actualización de la 1.1.0 a la 2.0.0 restablece el atajo una vez, así que puede que tengas que ponerlo de nuevo.

## No pasa nada en algunas páginas

Los navegadores no dejan que ninguna extensión cambie sus propias páginas, como la configuración, la página de nueva pestaña o las tiendas de extensiones. Las pestañas que ya estaban abiertas cuando instalaste Shadeflip necesitan recargarse para aplicar tus elecciones guardadas. Tu navegador también puede bloquear Shadeflip en un sitio. Entonces el menú lo dice y tiene un botón Permitir.

## El menú

Haz clic en el botón de Shadeflip de la barra de herramientas para abrirlo. Arrastra la luna sobre el sol, o elige Claro, Oscuro o Desactivado. Oscuridad decide cómo de oscura queda una página cuando Shadeflip la invierte: Negro, Tenue o Suave. Esa elección vale para todos los sitios y aparece en gris en un sitio que tiene su propio tema oscuro.

<figure>
<img src="/menu.jpg" width="1200" height="566" loading="lazy" alt="El menú de Shadeflip tres veces, en Claro, Oscuro y Desactivado. Tiene un sol y una luna, las tres opciones, los niveles de oscuridad y el atajo.">
<figcaption>El menú en Claro, Oscuro y Desactivado.</figcaption>
</figure>

## La página de ajustes

Haz clic en Ajustes en el menú, o haz clic derecho en el botón de Shadeflip y elige Ajustes de Shadeflip.

<figure>
<img src="/settings.png" width="1200" height="1712" class="framed" loading="lazy" alt="La página de ajustes de Shadeflip: un interruptor general, el ajuste global, una lista de tres sitios de example.com, tres niveles de oscuridad, el atajo y el menú del clic derecho.">
<figcaption>La página de ajustes con tres sitios configurados.</figcaption>
</figure>

- **Shadeflip está activado** es el interruptor para todos los sitios. Si lo apagas, no se cambia ningún sitio. Tu lista se conserva para cuando lo vuelvas a encender.
- **Ajuste global** es Claro u Oscuro para todos los sitios web, o Solo los de abajo, que cambia únicamente los sitios de tu lista. Los que ya coinciden se quedan como están.
- **Ajustes por sitio** muestra los sitios que has ajustado. Cambia uno entre Claro y Oscuro, o quítalo con la ×. Para añadir un sitio sin visitarlo, escribe su dirección en el cuadro y haz clic en Añadir. Un sitio de esta lista siempre tiene prioridad sobre el ajuste global. Desactivado aparece aquí solo cuando el ajuste global es Claro u Oscuro.
- **¿Cómo de oscuro es Oscuro?** es Negro, Tenue o Suave, para los sitios que no tienen un tema oscuro propio.
- **Atajo** muestra las teclas actuales. «Cambiar atajo» abre la página de atajos de tu navegador. Consulta [el atajo de teclado](/es/shortcut.html).
- **Menú del clic derecho** es el interruptor de Shadeflip en el menú que sale al hacer clic derecho en una página.

## ¿Por qué las fotos se ven normales en una página oscura?

Si el sitio tiene su propio tema oscuro, Shadeflip lo usa, y el sitio decide cómo se ven las fotos. Si no, Shadeflip oscurece la página invirtiendo sus colores y luego vuelve a invertir las fotos y los vídeos para que conserven sus colores reales.

## ¿Un ajuste vale para todo un dominio?

No. Cada dirección se ajusta por separado, así que mail.example.com y example.com pueden ser distintos.

## Informar de un problema

[Abre una incidencia en GitHub](https://github.com/shadeflip/shadeflip/issues) con la dirección del sitio, tu navegador y su versión, y una captura de pantalla si puedes. Necesitas una cuenta gratuita de GitHub.
