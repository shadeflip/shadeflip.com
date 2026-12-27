---
title: Cómo funciona y por qué es segura
metaTitle: Cómo funciona y por qué es segura · Shadeflip
description: Cómo pone Shadeflip un sitio en oscuro o en claro, qué guarda, para qué sirve cada permiso y por qué no puede rastrearte. Código abierto que puedes leer entero.
updated: 2026-12-27
---

El código de Shadeflip es abierto y puedes leerlo entero. Esta página describe qué cambia en un sitio, qué guarda y para qué usa cada permiso del navegador.
{.lede}

<figure>
<img src="/img/button.jpg" width="1200" height="750" alt="El botón de la extensión con su icono oscuro, delante de un sitio de noticias de ejemplo en modo oscuro.">
</figure>

## Resumen

- **Tamaño:** unos 80 KB de código, más unos 27 KB de iconos, una fuente de 25 KB y unos 240 KB de traducciones. El código es JavaScript, CSS y HTML sin bibliotecas y sin paso de compilación, así que lo que instalas es el código fuente tal como está escrito.
- **Red:** Shadeflip nunca contacta con un servidor. No tiene analíticas ni anuncios, no busca actualizaciones por su cuenta y no carga código de ningún otro lugar. Tu navegador gestiona las actualizaciones a través de la tienda.
- **Rastreo:** Shadeflip no guarda historial. Tampoco deja una marca fija en las páginas, así que un sitio web no puede usarla para reconocerte ni seguirte.
- **Licencia:** el código completo está en [GitHub](https://github.com/shadeflip/shadeflip) bajo la licencia BSD de 3 cláusulas.

## Qué pasa cuando ajustas un sitio

1. Haces clic en el botón de la barra de herramientas y eliges claro, oscuro o desactivado en el menú, o pulsas <span class="alt-key"><kbd>Alt</kbd>+<kbd>Shift</kbd>+<kbd>D</kbd></span> para pasar por los tres. El icono del botón muestra cuál tiene el sitio.
2. Shadeflip mira el fondo de la página en conjunto para saber si ya se ve oscura o clara. Un banner, un reproductor de vídeo o un pie de página oscuros no cuentan. La comprobación se hace en tu dispositivo y solo lee colores. No lee el texto de la página.
3. Si la página tiene que cambiar, Shadeflip prueba primero el tema del propio sitio. Les dice a las reglas de estilo de la página que prefieres oscuro o claro, y prueba los ajustes que los sitios usan para sus temas, como un atributo `data-theme` o una clase `dark`. Después de cada intento vuelve a mirar la página y conserva el cambio solo si la página tiene el aspecto que pediste y el texto se lee.
4. Si el sitio no tiene un tema que funcione, Shadeflip añade un único filtro CSS que invierte los colores de la página y luego invierte otra vez las fotos, los vídeos y el contenido incrustado para que conserven sus colores reales.
5. Shadeflip guarda tu elección para esa dirección exacta, por ejemplo example.com, y la aplica la próxima vez que cargue el sitio, antes de que aparezca la página. El ajuste no vale para otras direcciones, tampoco para mail.example.com.

Si pides oscuro y el sitio ya es oscuro, Shadeflip no hace nada. Si usas el interruptor claro/oscuro del propio sitio y eso aleja la página de tu ajuste de Shadeflip, Shadeflip pone ese sitio en desactivado y lo deja en paz. Desactivado deja la página exactamente como la sirve el sitio.

## Cómo invierte los colores de un sitio web {#invert-colors}

El paso de inversión es una línea de CSS en el elemento raíz de la página: `filter: invert(1) hue-rotate(180deg)`. `invert(1)` intercambia claro y oscuro, así que un fondo blanco pasa a negro y el texto negro pasa a blanco. Por sí solo también convertiría el azul en naranja, así que `hue-rotate(180deg)` vuelve a acercar los colores a lo que eran. Tenue y Suave usan `invert(.94)` e `invert(.88)`, que convierten el blanco en gris oscuro y no en negro.

Las fotos, los vídeos, los lienzos y las páginas incrustadas reciben el mismo filtro una segunda vez. Dos inversiones se anulan, así que se ven con sus colores reales en la página invertida.

## Qué guarda

Shadeflip guarda tu ajuste global y una lista de los sitios que has ajustado, marcados como oscuro, claro o desactivado. También guarda cómo de oscuro quieres Oscuro, si Shadeflip está activado y si las páginas tienen el menú del clic derecho. Para cada sitio de esa lista anota también qué funcionó la última vez, por ejemplo qué ajuste de tema del sitio usó, para que se vea el color correcto mientras carga la página. Un sitio que pasas a desactivado sale de la lista, salvo que tu ajuste global sea Oscuro o Claro. Shadeflip no guarda los sitios que visitas pero no has ajustado.

Tu navegador guarda tus ajustes en su almacenamiento de extensiones. Si usas la sincronización del navegador, puede que el navegador los copie a tus otros dispositivos; Shadeflip nunca los envía a ninguna parte. En una ventana privada, un sitio que ajustas se queda así hasta que cierras la pestaña, y Shadeflip no guarda nada.

## Por qué los sitios web no pueden rastrearte con ella

Para invertir una página, Shadeflip la marca con un atributo. El nombre del atributo es aleatorio: Shadeflip inventa uno nuevo en cada carga de página y nunca lo guarda. Además, Shadeflip añade sus reglas CSS solo a las páginas que invierte. Por eso un sitio no tiene un nombre conocido que buscar, y como nada de lo que Shadeflip añade es igual en dos sitios o en dos visitas, ningún sitio puede usarlo para relacionar tus visitas.

Cuando Shadeflip usa el tema del propio sitio, cambia los mismos ajustes que cambia el interruptor del sitio. Un sitio que lo busque podría notar que su tema se cambió desde fuera. Eso no le dice nada sobre quién eres ni le da nada con que seguirte.

## Para qué sirve cada permiso

- **Acceso a todos los sitios web.** Para aplicar tu elección mientras carga la página, antes de que la veas, en cualquier sitio que elijas, sin pedir permiso sitio por sitio. Shadeflip solo lee la dirección de la página, sus colores y sus reglas de estilo. No lee el texto de la página.
- **Almacenamiento.** Para guardar tus ajustes.
- **Pestaña activa y scripting.** Para cambiar una pestaña que ya estaba abierta cuando instalaste Shadeflip y para añadir las reglas de inversión a una página que las necesita.
- **Menús contextuales.** Para poner Claro, Oscuro, Desactivado y Oscuridad en el menú del clic derecho, en el botón de la barra y en las páginas. El de las páginas se puede quitar en los ajustes.

No pide tu historial, tu lista de pestañas, tus descargas, tus cookies ni tu tráfico de red.

## Compruébalo por tu cuenta

Toda la extensión son 13 archivos pequeños, sus iconos, una fuente y una carpeta de traducciones. `content.js` cambia las páginas y `background.js` se ocupa del atajo y del menú del clic derecho. El resto es el menú, la página de ajustes y sus estilos. Léelos en [GitHub](https://github.com/shadeflip/shadeflip) o compáralos con los archivos que instaló tu navegador. Si encuentras un problema, [abre una incidencia](https://github.com/shadeflip/shadeflip/issues). Consulta también la [política de privacidad](/es/privacy.html).

## Más para leer

También escribimos sobre por qué existe Shadeflip y cómo [se compara con Dark Reader](https://expiredqueues.com/shadeflip-dark-reader-firefox-chrome-extension/), y reunimos otras formas de tener modo oscuro en [Shadeflip alternatives](https://expiredqueues.com/dark-mode-extensions-chrome-firefox/) (en inglés).
