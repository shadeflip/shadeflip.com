---
title: ¿Es segura una extensión de modo oscuro?
metaTitle: ¿Es segura una extensión de modo oscuro? Qué revisar · Shadeflip
description: Las extensiones de modo oscuro necesitan acceso a todos los sitios que abres. Qué permite ese acceso, qué comprobar antes de instalar una y qué hace Shadeflip con él.
breadcrumb: ¿Es segura una extensión de modo oscuro?
updated: 2026-12-27
---

Una extensión de modo oscuro puede leer y cambiar todas las páginas que abres, porque así es como cambia los colores de una página. Que sea segura depende de quién la hace y de qué más hace con ese acceso. Esta página enumera qué comprobar y da nuestras respuestas para Shadeflip.
{.lede}

## ¿Por qué una extensión de modo oscuro necesita acceso a todos los sitios web? {#why-all-websites}

Para cambiar los colores de una página, una extensión tiene que ejecutarse en esa página. Para hacerlo en cualquier sitio, antes de que aparezca la página, necesita el permiso que las tiendas describen como leer y cambiar tus datos en todos los sitios web.

El mismo permiso dejaría a una extensión leer lo que hay en la página. El aviso de la tienda no puede decirte qué extensiones lo hacen. Tienes que comprobar la extensión.

## Qué comprobar antes de instalar {#what-to-check}

- **El editor.** Las extensiones populares se copian con nombres parecidos. Comprueba el nombre del editor y que la ficha enlaza al sitio web del propio proyecto.
- **Los demás permisos.** Una extensión de modo oscuro no necesita tu historial, tus cookies, tus descargas ni tu tráfico de red.
- **Lo que dice sobre los datos.** Chrome Web Store tiene una sección de privacidad en cada ficha, y Firefox Add-ons muestra los permisos y una política de privacidad. Léelos.
- **El código fuente.** Si el código es público, cualquiera puede leer lo que hace. Una extensión pequeña se lee en menos tiempo.
- **Las peticiones de red.** Una extensión que solo cambia colores puede funcionar sin contactar con un servidor.
- **Las actualizaciones y los dueños.** A veces las extensiones se venden, y un dueño nuevo puede cambiar lo que hace una actualización. Un registro de cambios y un repositorio público muestran qué cambió.

## ¿Es seguro Dark Reader? {#dark-reader}

Dark Reader es de código abierto bajo la licencia MIT, lo publica Dark Reader Ltd y tenía unos 7 millones de usuarios en Chrome en diciembre de 2026. Nosotros hacemos otra extensión, así que lee su propia política de privacidad y no te fíes solo de nuestra palabra.

El problema habitual son las copias. Varias fichas de las tiendas usan el nombre «Dark Reader» y no son de Dark Reader Ltd. Instálalo desde los enlaces de su propio sitio web.

## Qué hace Shadeflip con su acceso {#shadeflip}

- Lee la dirección de la página, sus colores y sus reglas de estilo. No lee el texto de la página.
- Nunca contacta con un servidor. No tiene analíticas, anuncios ni cuenta.
- Guarda tu valor predeterminado y la lista de sitios que ajustas, en el almacenamiento de extensiones del navegador. Los sitios que solo visitas no se guardan.
- Pide acceso a todos los sitios web, almacenamiento, la pestaña activa, scripting y el menú del clic derecho. No pide historial, cookies, descargas ni tráfico de red.
- Son 13 archivos pequeños de JavaScript, CSS y HTML sin bibliotecas, de código abierto bajo la licencia BSD de 3 cláusulas.

Cada punto se explica en [cómo funciona y por qué es segura](/es/how-it-works.html) y en la [política de privacidad](/es/privacy.html). El código está en [GitHub](https://github.com/shadeflip/shadeflip).

## Cómo comprobar una extensión que ya tienes {#check-yourself}

**Chrome, Edge y Brave:** abre la página de extensiones, haz clic en Detalles en la extensión y mira Permisos y Acceso a sitios. El acceso a sitios se puede cambiar de «En todos los sitios» a «En sitios específicos» o a «Al hacer clic».

**Firefox:** abre Extensiones y temas, haz clic en la extensión y abre la pestaña Permisos.

Si una extensión pide más de lo que necesita para su trabajo, quítala y elige otra.
