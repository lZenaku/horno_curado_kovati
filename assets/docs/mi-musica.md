# KOVAX · Mi música

## Estado actual

La biblioteca contiene 28 pistas: cuatro mixes de salsa y veinticuatro canciones. Todas utilizan el reproductor HTMLAudio nativo de KOVAX y los enlaces MP3 de Padlet compartidos por el usuario, conservando sus parámetros de acceso. No se descargan ni se alojan los archivos de audio en GitHub.

Los cuatro mixes que usaban Google Drive ahora se reproducen desde Padlet. El catálogo no contiene provider:google-drive ni URL de preview, por lo que no se crea un iframe de Drive ni se ocultan los controles nativos. El adaptador de compatibilidad permanece inactivo en el motor existente.

## Mixes de salsa reemplazados

| ID conservado | Título conservado | Archivo de Padlet |
| --- | --- | --- |
| salsa-romantica-trio | Salsa romántica | MIX_DE_SALSA_ROM_NTICA…Jerry_rivera___1_.mp3 |
| salsa-80 | Salsa de los 80 | Salsa_De_Los80_Mix__1_.mp3 |
| salsa-romantica-80-90 | Salsa romántica de los 80 y 90 | Salsa_Romantica_MIX_De_los_80_Y_90__v2.mp3 |
| viejitas-bonitas-2 | Viejitas pero bonitas | V_Viejitas_pero_bonitas…MIX_2.mp3 |

Se mantienen los cuatro ids, títulos, descripciones, categoría mix-salsas, orden y arte. Los favoritos y la última selección siguen asociados a los mismos ids. Solo se sustituyen las fuentes y se retiran provider y preview de esas cuatro entradas. Las otras veintidós pistas y los catálogos de Radio y GTA permanecen iguales.

Las nuevas fuentes respondieron HTTP 206 y audio/mpeg a una solicitud parcial, con cabecera ID3. Se canceló la conexión después de la muestra. El registro local es work/salsa-padlet-checks.json; las URL completas se mantienen únicamente en el catálogo. La disponibilidad depende de Padlet y de la vigencia del enlace compartido.

## Reproductor y preferencias

Canciones y mixes comparten pausa y reanudación, barra de avance, tiempo transcurrido y duración real, volumen y silencio, anterior/siguiente, favoritos, aleatorio, repetición de pista o lista, temporizador y Media Session. Se utiliza un único elemento audio. Cambiar de pista o modo libera primero la reproducción anterior. La reproducción comienza con una acción del usuario.

Las preferencias se guardan en kovax-radio-v1. Los ids conservados permiten mantener favoritos y selección. La posición del audio nativo se recuerda al pausar o guardar preferencias y se puede restaurar al volver; Google Drive no permitía consultar esa posición, por lo que un mix sin posición previa empieza desde el inicio. Anterior y siguiente recorren la colección; los filtros organizan la lista visible.

## Catálogo y categorías

Editar assets/js/music-catalog.js. Cada categoría tiene id y name. Cada pista tiene id único, title, subtitle, url MP3, genre, order, artwork, source y website. Las canciones llevan kind:song; los mixes muestran Mix completo. La categoría se habilita automáticamente al incorporar pistas; los géneros vacíos siguen como Próximamente.

| Categoría activa | Pistas |
| --- | ---: |
| Mix de salsas | 4 |
| Variados | 1 |
| Electrónica | 4 |
| Rock en inglés | 10 |
| Pop / New wave | 9 |

Los nombres y artistas de las canciones se comprobaron a partir de los archivos y metadatos ID3. Registros locales: caballo-audio-check.json, guetta-linkin-audio-checks.json y classics-five-audio-checks.json. La colaboración de Bad se contrastó con el [canal oficial de David Guetta](https://www.youtube.com/watch?v=oC-GflRB0y4); otras referencias de atribución incluyen [America](https://www.youtube.com/watch?v=Tq4iM4aQcWs), [Blondie](https://www.youtube.com/watch?v=O_WLw_0DFQQ), [Alphaville / Rhino](https://www.youtube.com/watch?v=oBKaw8Tlgv4) y [NENA](https://www.nena.de/alben-ansicht/nena).

## Canciones incorporadas desde el TXT

Se incorporan los nueve enlaces de Links a canciones.txt compartidos por el usuario. Los títulos y artistas se comprobaron con los metadatos ID3 de una muestra inicial de cada MP3. Los nueve servidores respondieron HTTP 206 y audio/mpeg. Registro local: work/txt-tracks-audio-checks.json. Se conservan las 17 pistas anteriores y los géneros existentes.

| Canción | Artista | Categoría |
| --- | --- | --- |
| Eye of the Tiger | Survivor | Rock en inglés |
| Wanna Be Startin’ Somethin’ | Michael Jackson | Pop / New wave |
| Billie Jean | Michael Jackson | Pop / New wave |
| Don’t You Want Me | The Human League | Pop / New wave |
| Japanese Boy | Aneka | Pop / New wave |
| The Final Countdown | Europe | Rock en inglés |
| Burning Heart | Survivor | Rock en inglés |
| Funkytown | Lipps, Inc. | Pop / New wave |
| Call Me | Blondie | Pop / New wave |

## Portadas incrustadas

Se revisaron las etiquetas ID3 de las 26 pistas mediante solicitudes parciales de lectura, sin descargar sus audios completos. Catorce contienen una imagen APIC: se extrae el frontal cuando existe y, en su defecto, la primera imagen. Las portadas originales se guardan en assets/images/radio/music-covers. Hay 13 imágenes únicas; Eye of the Tiger y Burning Heart incluyen la misma portada de Rocky IV en los archivos proporcionados. Se conserva esa imagen tal como está incrustada.

El campo artwork enlaza estas imágenes y se usa en el reproductor, las miniaturas de la biblioteca y Media Session. Los JPEG se declaran con su tipo correcto. Las pistas sin portada mantienen el logo de KOVAX en el reproductor y la numeración de la lista. Si una imagen falla, se restaura ese aspecto de reserva sin interrumpir el audio. No se cambian los enlaces MP3, ids, categorías, favoritos ni controles de reproducción. Registro local: work/music-cover-extraction.json.

## Vinilo animado

Mi música y GTA Radio muestran el vinilo proporcionado por el usuario detrás de la portada o del logo de la emisora. Se conserva la transparencia del PNG y se prepara una copia WebP de 640 × 640 px para la web, sin generar un diseño diferente. El disco sobresale por la derecha y la portada permanece fija. La composición escala con el reproductor y tiene un límite adaptado al móvil.

La animación CSS usa el data-state real del reproductor: solo gira en playing. En pausa, detención, carga o error queda congelada; al reanudar continúa desde ese ángulo. Cambiar a la radio peruana oculta el vinilo y mantiene el diseño previo. El archivo se solicita por primera vez al entrar a Mi música o GTA Radio. Se respeta prefers-reduced-motion, dejando el vinilo estático cuando corresponde. La imagen es decorativa y no intercepta controles ni aparece en el árbol de accesibilidad. No se modifican los catálogos ni el funcionamiento del audio.
