# KOVAX · Mi música

## Google Drive

Los cuatro mixes se reproducen con el visor público oficial de Drive incrustado en radio.html. Se usan las URL https://drive.google.com/file/d/FILE_ID/preview y los enlaces /view compartidos por el usuario. No se guardan enlaces firmados temporales, tokens ni contraseñas. No se copian archivos MP3 al repositorio ni se crea un proxy.

Se comprobaron los cuatro visores en el navegador: Salsa romántica (24:32), Salsa de los 80 (1:13:05), Salsa romántica de los 80 y 90 (1:16:12) y Viejitas pero bonitas (1:51:48). Inicialmente, los enlaces de descarga respondieron 206 con audio/mpeg a solicitudes de fragmentos, pero la carga directa del navegador fue rechazada con 403. La implementación final utiliza únicamente el reproductor oficial, que sí reprodujo los cuatro archivos dentro de KOVAX.

Drive controla reproducir, pausa, avance, volumen y la visualización de tiempo. La página padre no puede consultar ni manejar el audio de un iframe de otro origen. Por ello, los controles nativos de KOVAX de reproducción, volumen, progreso, aleatorio y repetición se ocultan para pistas de Drive. No se simulan estados de reproducción, duración ni sincronización. Anterior y siguiente recorren la colección en orden y cargan el visor del mix elegido; el siguiente mix se elige manualmente. El enlace «Ver en Google Drive» permanece disponible.

Al cambiar de mix o modo, detener, salir de la página o finalizar el temporizador, KOVAX elimina el iframe y corta su audio. Solo hay un visor activo. Cargarlo requiere pulsar reproducir dentro del visor para escuchar; no se solicita reproducción automática. Tras detener, «Cargar reproductor de Drive» permite volver a abrirlo.

El volumen y la posición dentro de Drive son responsabilidad de su reproductor. KOVAX no puede guardar ni restaurar esa posición o controlar el volumen del iframe. Los favoritos y la selección del mix se conservan porque se mantuvieron los cuatro ids anteriores. Las preferencias previas de Radio y GTA no cambian. Drive puede aplicar cuotas de tráfico o dejar de servir archivos si cambian los permisos; no se promete disponibilidad ilimitada.

## Catálogo

Editar assets/js/music-catalog.js. Cada género tiene id y name. Las pistas tienen id único, title, subtitle, genre, order y artwork. Para Drive, añadir provider: "google-drive", source: "Google Drive", preview con la URL /preview y website con la URL pública /view; url coincide con preview. No usar enlaces de descarga temporales. Los géneros vacíos siguen marcados como Próximamente y se habilitan al añadir pistas.

Los cuatro ids de archivo, en orden, son 1KL3IPaRWqxqXgG1X1ogWTXa_bnFP_25l, 1Wm6RghAa6LmUJ-PGQItfhTNdNdkOqUAe, 1m8ZVH6J-nzKyMoBqWA2D_VsDwTdfMpH- y 1c6XqTctuS96ZH3Gs1KeiMMp2xB56Zi8g.

## Audio nativo y radios

Las futuras pistas con una URL MP3 directa sin provider de Drive mantienen el reproductor nativo: pausa y posición, avance, aleatorio, repetición y Media Session. Las emisoras peruanas y GTA siguen usando un solo elemento audio y sus controles habituales. Cambiar a Drive libera primero esa conexión; salir de Drive elimina el visor antes de volver a la radio. Los temas y catálogos de radio y GTA se conservan.

El temporizador de KOVAX funciona también con Drive porque detiene el visor eliminándolo. Si el sistema suspende la página, se comprueba la fecha límite al recuperar visibilidad, igual que con el audio nativo.

## Al compás de mi caballo · Variados

Se añade la categoría Variados y una quinta pista, id al-compas-de-mi-caballo, con el título compartido por el usuario. No se atribuye artista ni género específico sin información de la fuente. La pista usa kind:song, el logo KOVAX existente y reproducción HTMLAudio nativa desde el enlace MP3 de Padlet aportado por el usuario, conservando su parámetro de acceso. No se descarga ni se vuelve a alojar el audio; website permite abrir la misma fuente.

La fuente respondió HTTP 206, audio/mpeg, con cabecera ID3 y 4 934 145 bytes totales. El registro de lectura parcial es work/caballo-audio-check.json. La disponibilidad depende de Padlet y de que el enlace compartido siga vigente.

Los textos de la biblioteca se actualizan a «pistas» para incluir canciones y mixes. Los MP3 directos muestran la etiqueta Canción, barra de avance, pausa, volumen, repetición y aleatorio. Los cuatro mixes previos mantienen sus ids, géneros y enlaces de Drive. Al cambiar de proveedor, selectTrack vuelve a renderizar el modo para actualizar los controles, las notas y el volumen; se elimina el iframe o se libera el audio anterior antes de reproducir la nueva pista. No cambia la sincronización de GTA VI ni los catálogos de radio y GTA.

## David Guetta y Linkin Park

Se añaden siete canciones desde los enlaces MP3 de Padlet compartidos por el usuario, conservando sus parámetros. Se habilita Rock en inglés con tres canciones de Linkin Park y se crea Electrónica con cuatro selecciones de David Guetta. Los títulos y artistas se normalizan a partir de los nombres de archivo. La colaboración de Bad se contrastó con el [vídeo del canal oficial de David Guetta](https://www.youtube.com/watch?v=oC-GflRB0y4). No se inventan álbumes ni ediciones.

| Canción | Artistas | Categoría |
| --- | --- | --- |
| One Love | David Guetta · Estelle | Electrónica |
| The World Is Mine | David Guetta | Electrónica |
| Play Hard | David Guetta · Ne-Yo · Akon | Electrónica |
| Faint | Linkin Park | Rock en inglés |
| Given Up | Linkin Park | Rock en inglés |
| What I've Done | Linkin Park | Rock en inglés |
| Bad | David Guetta · Showtek · VASSY | Electrónica |

Las siete fuentes respondieron HTTP 206 y audio/mpeg, con una lectura parcial cancelada tras comprobar la cabecera. El registro local es work/guetta-linkin-audio-checks.json. Se reproducen directamente desde Padlet, sin copiar archivos MP3 al repositorio. Se mantienen las cinco pistas anteriores, sus ids, enlaces y favoritos, además del reproductor de Drive y los catálogos de Radio y GTA. La biblioteca pasa a 12 pistas; el motor ya calcula los contadores, filtros, avance y controles de forma dinámica.

## Clásicos: America, Toto, Blondie, Alphaville y NENA

Se añaden cinco pistas desde los enlaces MP3 de Padlet compartidos por el usuario. A Horse with No Name y Africa se agrupan en Rock en inglés. Atomic, Big in Japan y 99 Luftballons se agrupan en la nueva categoría Pop / New wave, que admite distintos idiomas. Las ediciones remasterizadas se indican según los nombres de archivo. Se conservan las doce pistas anteriores, sus ids, enlaces, favoritos y categorías, y no se modifica el motor de audio ni GTA. La biblioteca pasa a 17 pistas.

| Canción | Artista / edición | Categoría |
| --- | --- | --- |
| A Horse with No Name | America | Rock en inglés |
| Africa | Toto | Rock en inglés |
| Atomic | Blondie · Remaster 2001 | Pop / New wave |
| Big in Japan | Alphaville · Remaster | Pop / New wave |
| 99 Luftballons | NENA | Pop / New wave |

La atribución se contrasta con los metadatos ID3 de los archivos y con fuentes de los artistas: [America](https://www.youtube.com/watch?v=Tq4iM4aQcWs), [Blondie](https://www.youtube.com/watch?v=O_WLw_0DFQQ), [Alphaville / Rhino](https://www.youtube.com/watch?v=oBKaw8Tlgv4) y [NENA](https://www.nena.de/alben-ansicht/nena). Se leyeron únicamente fragmentos iniciales para validar audio y metadatos; no se alojan MP3 en el repositorio. El registro local es work/classics-five-audio-checks.json.
