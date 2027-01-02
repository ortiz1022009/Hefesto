## 1.1 — Rediseño, seguridad y Ágora ampliado *(2 de enero de 2027)*

**Descargar:** [Hefesto-v1.1.apk](https://github.com/ortiz1022009/Hefesto/releases/download/v1.1/Hefesto-v1.1.apk) · 132,3 MB · Android 8.0+ · 64 bits  
**SHA-256:** `a7c6a0411b6c9ac9faadfe97a919aaaa6e2455f840aca26b897308955aa5cc96`

> [!WARNING]
> **Aviso importante antes de actualizar a 1.1:** Por una reestructuración de seguridad y el cambio de versión de **Ubuntu**, algunos datos privados se eliminarán, determinadas sesiones activas (como las de **Antigravity**) se cerrarán y es posible que tengas que volver a instalar tus **agentes y herramientas de Ágora**. **Tus proyectos no se eliminarán**, aunque algunos pueden necesitar ajustes tras actualizar.

### Nuevo

- **Disponible también en Uptodown:** además de GitHub Releases, Hefesto cuenta con canal oficial opcional en [hefesto.uptodown.com](https://hefesto.uptodown.com).
- **Sistema de reportes rediseñado:** reconstruido desde cero y conectado con **Supabase** para ofrecer mayor fiabilidad y mejor seguimiento.
- **Versiones y actualizaciones en Ágora:** sistema de versiones para herramientas y actualizaciones integradas en las piezas compatibles.
- **Nuevas opciones de accesibilidad** para mejorar la lectura y la navegación en toda la aplicación.
- **Pestañas reordenables en proyectos:** mantén pulsada una pestaña (*Chat*, *Archivos*, *Vista*, etc.) y arrástrala para cambiar su orden, con **gestos horizontales** para una navegación más cómoda y accesible.
- **Nueva apariencia clara («Azul tinta»):** interfaz más limpia, legible y equilibrada, manteniendo el tema oscuro de forja.
- **GitHub Copilot oficial en el chat:** acceso por navegador, modelos anunciados por la cuenta, permisos nativos, cuota visible y una sesión independiente por chat con bóveda cifrada.
- **Acceso sin terminal:** conecta Copilot o un proveedor compatible de OpenCode desde su ficha, con navegador y confirmación del programa oficial.
- **Motores con su logotipo oficial:** OpenCode y Antigravity muestran su logo de marca en la lista de motores y en el chat.
- **Vista dividida en proyectos:** combina editor con chat o vista previa, o dos archivos, conservando los borradores y ajustando el tamaño de los paneles.
- **Revisión de secretos:** aviso local antes de compartir o subir, con ruta, línea y tipo, sin mostrar los valores y con cancelación explícita.
- **Visores de SVG y diagramas Mermaid integrados**, sin cargas de red externas.
- **Accesos directos Android:** fija un proyecto y su sección en el inicio, o vuelve a proyectos recientes manteniendo pulsado el icono de Hefesto.
- **Favoritos de modelos:** marca modelos con la estrella y encuéntralos juntos agrupados por agente.
- **Borrado reversible** para deshacer eliminaciones accidentales y formularios interactivos para preguntas de agentes ACP.
- **API de respaldo opcional** ante errores compatibles y **botón de ideas (bombillo) en la pantalla principal** para enviar sugerencias directamente a GitHub Discussions.
- **Reorganización de Ajustes** con el nuevo apartado **Preferencias**: conservar teclado al enviar, recordar pestaña, seguir respuestas, borradores por chat y abrir el último proyecto.
- **Catálogo de Ágora ampliado** con nuevas piezas: KiCad, LibreOffice, Gitea, Octave, Neovim, bat, eza, zoxide, Git Delta, hyperfine, Micro, qpdf, MediaInfo, SQLite tools, Ninja, jadx, actionlint, Git LFS, ShellCheck, pre-commit, mypy, Pyright, git-filter-repo, esbuild, Biome, Vitest, Prettier, shfmt, goimports, gopls, golangci-lint y dotnet-ef (según entorno y arquitectura).
- **Y otras nuevas funciones y utilidades** repartidas por toda la app.

### Mejoras

- **Rediseño y reestructuración desde cero:** renovados **Hefesto API**, el **chat**, la **vista previa**, el apartado de **descargas de Ágora**, la **terminal** y la experiencia de usuario dentro de los **proyectos**. Si prefieres la apariencia anterior, puedes volver a ella desde *Ajustes › Apariencia*.
- **Entorno Linux actualizado y menos consumo de tokens:** actualización de la versión de **Ubuntu**, reestructuración interna de **Ágora**, mejoras generales de rendimiento y optimizaciones para reducir el consumo excesivo de tokens.
- **Modo lite y arranque escalonado:** un interruptor apaga de una vez efectos, degradado, movimiento y el Gradle residente; al abrir un proyecto no se levanta OpenCode ni la voz hasta que los usas.
- **Imágenes y PDF para modelos compatibles:** preparación visual más clara y aviso cuando un modelo no admite adjuntos visuales.
- **Gestión de cuentas de Antigravity**, agrupación de variantes de razonamiento anunciadas y notas de actualización copiables en las fichas de agentes.
- **Selector de idioma y gestos entre pestañas más estables**, además de cambio rápido de AAPT2 entre Ubuntu y Termux desde Ágora.
- **Protección en la firma y exportación de APK**, mejoras en perfiles API, terminal, vista previa, actividad y proyectos web.
- **Miniaturas 3D más estables**, mantenimiento y versiones visibles en Ágora, y descargas más rápidas (sin llamada extra a `curl` en el preludio).
- **Y muchas otras mejoras generales** de rendimiento, pulido y experiencia de usuario.

### Corregido

- Múltiples correcciones de traducción en los **14 idiomas** y resolución de errores y cierres inesperados.
- El tema ya no se deshace solo al cambiar la apariencia dentro de un proyecto, salir o cerrar la app.
- Sin tope de pasos ni de tiempo en el agente: un turno sigue trabajando lo que haga falta y solo se detiene al pulsar el botón rojo.
- OpenCode suelta los modelos desconectados o no disponibles en tu país y continúa con el predeterminado sin muros de registro, además de recuperar sesiones tras rechazos MCP.
- Los nombres de agentes y modelos ya no se cortan a la mitad, y el modelo en uso aparece primero en la lista.
- Respuestas interrumpidas: un único reintento sin transmisión en directo si no empezó ninguna herramienta; los fragmentos incompletos no se ejecutan.
- Archivos en su sitio: si el agente escribe una ruta larga como `/projects/PROYECTO/carpeta/nota.md`, va a la carpeta correcta sin duplicar `projects/`.
- El aviso de espera ya no regaña («Lleva 15 min…»): solo muestra qué hace el agente y cuánto tiempo lleva.
- Selecciones antiguas: si un proyecto usaba un agente retirado, vuelve a Hefesto sin borrar sus chats.
- Agentes y terminal: se distingue un CLI independiente en Linux de un motor integrado en el chat, y los registros de instalación ya no se duplican.
- Mejor visibilidad y recuperación en agentes ACP, protección de `MEMORIA.md` y medición del espacio en Linux.
- **Y múltiples correcciones adicionales** de estabilidad y comportamiento.

## 1.0.9 — PDF comprimido, idioma estable y Ágora traducida

**Descargar:** [Hefesto-v1.0.9.apk](https://github.com/ortiz1022009/Hefesto/releases/download/v1.0.9/Hefesto-v1.0.9.apk) · 126,0 MB · Android 8.0+ · 64 bits

### Nuevo

- **Comprimir PDF en Ágora:** un escaneo de 40 MB cabe ya en un correo sin volverse ilegible, el texto se sigue buscando y copiando, y varios PDF se unen en uno

### Corregido

- **El agente ya no cambia de idioma:** si le escribes en inglés contesta en inglés, también con el modelo pequeño y con la memoria justa
- **Instalar un agente lleva a Agentes:** el aviso abre la pantalla donde ves si avanza y dónde se para, en vez de dejarte en la tienda de Ágora
- **Ágora en trece idiomas:** las descripciones largas de las herramientas y los textos de sus fichas dejan de salir en español cuando la app está en otro idioma.
- **La Biblioteca traduce la ficha:** antes la descripción de cada resultado se quedaba siempre en español, pasara lo que pasara.
- **Campana y catálogo traducidos:** los avisos y los enlaces del catálogo se traducen como el resto de la app.
- **Los últimos nombres de herramientas:** ya se traducen AAPT2, Android SDK, ZIP, Assimp, JDK, PDF y Gradle.
- **El título «Hefesto» ya no se parte:** la letra encoge lo justo cuando el botón de Donar ocupa más, como pasaba en ruso y en francés.
- **Errores de ZIP en tu idioma:** al extraer un ZIP, el fallo se cuenta como el resto en vez de aparecer siempre en español.

## 1.0.8 — Ágora honesta, Leer PDF, ruff y «Donar» con su palabra

**Descargar:** [Hefesto-v1.0.8.apk](https://github.com/ortiz1022009/Hefesto/releases/download/v1.0.8/Hefesto-v1.0.8.apk) · 125,0 MB · Android 8.0+ · 64 bits

### Nuevo

- **Leer PDF en Ágora:** saca el texto de un PDF, cuenta sus páginas o pasa una a imagen, sin abrir otro programa.
- **ruff en Ágora:** revisa el Python del proyecto y corrige solo lo que son tonterías, antes de que lo veas tú.

### Corregido

- **Ágora deja de mentir:** si un programa se cae a mitad, ya no pone «terminó bien». Explica si fue la descarga o si el programa no arranca en tu teléfono, y dice si merece la pena reintentar.
- **Chromium:** dejaba de estar «instalado» sin tener el navegador dentro, y al pulsar no pasaba nada. Ahora solo cuenta como instalado cuando el navegador está de verdad.
- **La app gasta menos batería en segundo plano:** un registro interno despertaba cuatro veces por segundo aunque no hubiera nada que apuntar.
- **Espacio:** si una pieza no cabe en el teléfono, la app lo dice antes de empezar a bajarla y te lleva a liberar espacio, en vez de dejar una descarga que se muere a medias sin explicar nada.
- **Descargas:** el panel enseña cada herramienta con su icono, como en Ágora, en vez del mismo dibujo de nube para todas.
- **Los iconos de Leer PDF y de ruff:** ahora cada una tiene el suyo, distinto del resto.
- **Chromium ya se instala:** el instalador moría con un error de sintaxis en el guion antes de bajar nada, y cuando la descarga fallaba lo tapaba. Ahora si falla dice por qué y cómo arreglarlo.
- **ruff ya se instala:** decía que la descarga no cuadraba con su huella cuando el problema era que la app no la había rellenado. Tu descarga estaba bien.
- **Donar:** fuera «invitar un café» (nadie que no conozca Ko-fi entiende qué es) y fuera el botón escondido de la barra. Ahora está en el menú ⋮ con su palabra, y en Ajustes › Apoyar el proyecto, con las formas de ayudar que no cuestan nada.
- **Logo de Ko-fi:** era una imitación con un corazón pegado. Ahora es el de verdad, con su naranja #FF5A16.
- **Después de un trabajo largo:** si sale bien, un renglón pregunta si quieres donar. Una vez cada quince días, y «Ahora no» lo apaga para siempre.
- **El botón de donar:** dice «Donar» con su palabra en la barra, y los botones de GitHub ya no salen cortados («Dale una»).

## 1.0.7 — tu idioma, tu modelo propio y Ágora que avisa

**Descargar:** [Hefesto-v1.0.7.apk](https://github.com/ortiz1022009/Hefesto/releases/download/v1.0.7/Hefesto-v1.0.7.apk) · 125,0 MB · Android 8.0+ · 64 bits

### Nuevo

- **Idioma con ficha propia:** en Ajustes tiene su sitio, ya no está escondido dentro de Apariencia, y se busca como los demás ajustes.
- **glTF-Transform en Ágora:** mira qué lleva dentro un modelo 3D, límpialo y aligéralo sin abrir otro programa.
- **Foto de perfil de GitHub:** tu tarjeta de la cuenta enseña tu foto; si no hay foto o no hay conexión, queda la inicial de siempre.
- **Modelo propio (.gguf):** ahora con su apartado, debajo del catálogo, y «Borrar caché» en Ajustes › Almacenamiento.
- **Contar un problema con fotos y vídeos:** se puede enseñar lo que pasó. Hasta 3 archivos, con el correo opcional para poder responderte.

### Mejoras

- **Hefesto habla tu idioma:** los agentes contestan en el idioma en que les escribes, aunque la app esté en otro.
- **Ajustes se encuentra solo:** el buscador entiende palabras a medias («notif» encuentra las notificaciones) y pone primero lo que más encaja.
- **Todo a mano mientras el agente trabaja:** enviar, aprobar un plan, deshacer cambios, instalar una pieza o pedir correcciones ya no se bloquean.
- **La interfaz se queda quieta:** los nombres largos del chat se cortan con puntos suspensivos y la cola de mensajes ocupa un solo renglón.
- **El avance de una descarga ya no se queda en 0 %:** sale de lo que dicen las herramientas y es la misma cifra en la ficha y en el aviso.
- **Piezas con nombre propio:** glTF-Transform, Node.js, pandoc, FFmpeg… con lo que hacen debajo; «no cabe» pasa a «no va en este teléfono», con su explicación.
- **Actualizaciones con nombre propio:** la ficha dice «Actualizable» con su peso y la descarga se llama «Actualizando…». El catálogo tiene su filtro.
- **Archivos abre antes:** la lista primero y los recuentos después. Apariencia, ordenada en cuatro grupos.
- **Ágora avisa desde lejos:** el punto del icono late mientras algo baja o espera en la cola, y Ágora enseña lo que baja, lo que espera, lo que se puede actualizar y lo último que falló.
- **Cambiar de agente sin salir de donde estás:** «Usar» elige el motor y te deja en la misma pantalla; para ir al chat está su botón.
- **Instalar ya no se queda a medias:** el botón dice «Instalando…» y no acepta un segundo toque mientras la pieza trabaja.

### Corregido

- **Nombres cortados:** el motor y el modelo ya no se quedan a medias en la barra del chat cuando el texto no cabe.
- **Voz y avisos:** al pausar o parar la lectura la app ya no se queda parada unos segundos, y los avisos de Git dicen qué falló.
- **APK externo sin permiso:** el aviso dice qué activar y trae «Abrir Ajustes», en vez de no pasar nada y tener que tocar dos veces.
- **Hefesto local se desinstala de verdad:** borra su servidor y lo cuenta paso a paso; antes avisaba y no quitaba nada, y la ficha seguía como si estuviera puesto.
- **Panel de descargas con tarjetas:** cada pieza con su icono y su estado, se puede abrir mientras baja o al terminar, y «Comprobar de nuevo» dice qué encontró.

## 1.0.6 — contexto local y correcciones de agentes

**Descargar:** [Hefesto-v1.0.6.apk](https://github.com/ortiz1022009/Hefesto/releases/download/v1.0.6/Hefesto-v1.0.6.apk) · 124,8 MB · Android 8.0+ · 64 bits

### Corregido

- **Contexto y rendimiento local:** Configura el contexto, los hilos y la caché comprimida desde la ficha de Hefesto local. Consulta el contexto efectivo del modelo y cuándo se aplican los cambios.
- **Peticiones locales más ajustadas:** El cálculo reserva espacio para las herramientas, además de las instrucciones y la conversación, para reducir errores por falta de contexto.
- **Avisos de contexto:** Se corrige la recomendación de un contexto insuficiente y se añade un acceso a su configuración desde el aviso.
- **Razonamiento de Antigravity:** Consulta los niveles compatibles y guarda la elección por modelo. Si no se pueden comprobar, permite usar el predeterminado sin ofrecer niveles sin confirmar.
- **Mantenimiento de agentes:** Actualiza OpenCode desde su ficha y consulta la cuota de Antigravity y sus renovaciones.
- **Conexiones e informes:** Las pruebas fallidas muestran detalles copiables con las claves tachadas. Ayuda permite consultar y preparar el informe de un cierre inesperado para enviarlo voluntariamente.

## 1.0.5 — gdtoolkit y más control sobre archivos y vistas

**Descargar:** [Hefesto-v1.0.5.apk](https://github.com/ortiz1022009/Hefesto/releases/download/v1.0.5/Hefesto-v1.0.5.apk) · 124,8 MB · Android 8.0+ · 64 bits

### Nuevo

- **Nueva pieza gdtoolkit:** Revisa y formatea GDScript sin sustituir las pruebas de Godot.
- **Guardar archivos:** Guarda un archivo en el destino que elijas, sin exportar todo el proyecto.
- **Código y resultado:** Alterna entre el código y su resultado en SVG, HTML, Markdown, JSON y CSV. HTML y SVG se muestran sin ejecutar scripts.

### Mejoras

- **Zoom y gestos:** Las imágenes se amplían sin tapar las barras. Pellizca, arrastra, toca dos veces o desliza sin zoom para pasar a otra imagen de la carpeta.
- **Hojas y secuencias:** Primero se muestra la imagen completa. Elige una hoja con su cuadrícula o una secuencia numerada; la rejilla señala el fotograma real y los controles son compactos.
- **Novedades con títulos:** Cada punto de esta versión tiene un título propio y una explicación completa, sin repetirla ni convertirla en un título recortado.
- **Caché de compilación:** Las nuevas plantillas Android permiten a Gradle reutilizar las tareas que no han cambiado.
- **Mensajes completos:** Los mensajes del usuario se muestran íntegros y permiten seleccionar y copiar su texto.
- **Documentos grandes:** Documentos por páginas y menos recorridos repetidos al abrir Archivos y detectar proyectos.
- **Chat más completo:** Listas anidadas, citas, tareas y tablas con desplazamiento propio. Lectura por partes, borradores y cola recuperable por conversación.
- **Colores de código:** Se amplía el resaltado y se prepara de forma incremental, sin recortar las líneas largas.
- **Taller compacto:** Taller más ordenado, acciones compactas y último destino recordado por proyecto.

### Corregido

- **Actividad de Antigravity:** Las herramientas avisan al empezar y terminar. La espera sin señales ya no se atribuye a saturación del modelo sin pruebas.
- **Visor SVG y carpetas:** El visor SVG mantiene los controles ante un fallo; las carpetas muestran su cantidad de elementos también cerradas, sin bloquear la interfaz.
- **Emuladores de 64 bits:** Ubuntu x86_64 incluido en el APK para preparar el entorno Linux en emuladores compatibles de 64 bits.
- **Salida de Vista:** Al salir desde Vista se libera el visor; al volver a la aplicación se abre Chat.
- **Archivos protegidos:** Protección de archivos grandes en Plan y Revisar, también al detener; se conservan los cambios aprobados.
- **Respuestas de OpenCode:** OpenCode deja de mostrar resúmenes internos como respuestas y evita recargas por simples consultas.
- **Entorno y diagnóstico:** Arquitectura real del dispositivo, preservación de la base Ubuntu anterior y botón para copiar el registro.
- **Reintentos y Godot:** Reintentar pide conservar lo hecho; Godot no recibe la orden de exportar si no lo pediste.

## 1.0.4 — El Ágora con cara nueva y avisos que llegan

- **Ágora más bonita:** Las portadas de la tienda se funden con la página, las cartas flotan con una sombra suave y cada pieza muestra su estado y su peso de un vistazo.
- **uv:** Nueva pieza que maneja las dependencias de Python en segundos, compatible con pip.
- **Avisos fuera de la app:** Si el agente te pide un permiso mientras estás en otra app, Hefesto te avisa con una notificación y puedes responder desde ahí, con confirmación de dos toques para que nada pase por accidente.
- **Terminal y teclado:** La terminal se adapta al teclado al escribir y no deja nada tapado.
- **PostgreSQL arreglado:** Vuelve a crear y arrancar su servidor en los teléfonos donde se quedaba a medias.
- **Se instala encima:** No se pierde nada.

## 1.0.3 — Ágora se instala bien y más formas de arreglarlo

- **Instalador más robusto:** Las herramientas del Ágora vuelven a instalar bien en los teléfonos donde fallaban con «código 100» (PHP, .NET, Godot, Chromium…). La pieza que faltaba (dbus) viene ahora de fábrica en el Linux de Hefesto, y si un paquete se queda a medias, el instalador lo reconfigura y reintenta solo.
- **Soporte y red:** Al contar un problema puedes dejar tu correo para recibir respuesta. Si tu red no deja bajar las herramientas grandes (Gradle, Node, Kotlin…), puedes importar el archivo oficial bajado en otro equipo: la ficha lo deja instalado y la tienda lo reconoce.
- **Se instala encima:** No se pierde nada.

## 1.0.2 — La terminal vuelve a funcionar

- **WebView compatible:** En teléfonos donde la terminal se quedaba en blanco por un WebView antiguo del sistema, ahora vuelve a funcionar en Android 8 y posteriores.
- **Errores visibles:** Si algo llega a fallar, la propia pantalla indica el motivo y cómo salir del paso — nunca otra pantalla muda.
- **Se instala encima:** No se pierde nada.

## 1.0.1 — Arreglo para proveedores compatibles con OpenAI

- **Servidor siempre visible:** Los proveedores personalizados compatibles con OpenAI (Zhipu GLM, OpenRouter, servidor propio...) ya tienen siempre visible el campo «Servidor» junto a la clave. Antes estaba oculto tras el modo desarrollador. Se instala encima de la 1.0, sin perder nada.

## 1.0 — la primera versión estable

La 1.0, con cara nueva. Esto es lo que hay dentro:

- Hefesto 1.0 está aquí: la primera versión estable. Pides con tus palabras y el agente crea páginas
  web, aplicaciones Android y videojuegos Godot 4: escribe, ejecuta, corrige y compila — el APK sale
  del teléfono.
- Dentro hay un taller: Ubuntu con terminal de pestañas, apt, Python, Node, Go, Rust y PHP. El Ágora
  instala herramientas con un toque (Godot, Blender, intérpretes) y el agente las usa si las necesita.
- El agente a tu manera: Antigravity y OpenCode con tu cuenta, o el agente de Hefesto con tu clave
  (OpenAI, Google, Anthropic, OpenRouter) o un modelo local en el teléfono. Revisar, Plan y Auto: tú
  decides cuánta rienda.
- El agente mira y corrige: ve la vista previa y el juego, y arregla lo que falla. Git y GitHub van
  dentro: clonar, ramas, pull requests y publicar tu web en Pages.
- Pensada para el día a día: biblioteca de material libre con visor 3D, catorce idiomas, apariencia a
  tu gusto, copias de seguridad cada pocos días — y muchas más mejoras de calidad de vida en cada
  rincón de la app.
