# GTA Radio en KOVAX

Tercer modo de radio.html. Incluye las nueve señales de [GTA Vice City](https://gtaradio.net/en/vc): Flash FM, V-Rock, Wave 103, Emotion 98.3, Fever 105, Wildstyle, Radio Espantoso, K-Chat y VCPR.

También incluye las once señales de [GTA San Andreas](https://gtaradio.net/en/sa): Radio Los Santos, Playback FM, K-Rose, K-DST, Bounce FM, SF-UR, Radio X, CSR 103.9, K-JAH West, Master Sounds 98.3 y WCTR. Se agrupan por juego en el selector existente. La identidad visual cambia automáticamente: rosa para Vice City; verde Grove Street con negro y detalles arena para San Andreas. La paleta de Radio y Mi música se conserva.

## Fuentes y verificación

Las direcciones se obtuvieron del reproductor público de gtaradio.net, que construye sus señales con https://audio.gtaradio.net/vc/ seguido del identificador de emisora. El catálogo y los logotipos provienen de sus módulos públicos live-stations-DSOyoN5l.js y vc-BL06xt0h.js, enlazados desde la página Vice City. El módulo audio-vdcnt1eq.js define el host de audio. Las nueve fuentes respondieron HTTP 200, Content-Type audio/mpeg y Access-Control-Allow-Origin: *. Se leyó una muestra y se canceló la conexión; los archivos de audio no se copian ni se sirven desde GitHub.

Los logotipos de las emisoras se guardan en assets/images/radio/gta-vc/; sus URL originales y los resultados de la comprobación se registran durante la preparación en work/gta-stream-checks.json. Los nombres y estilos musicales se contrastaron con [Grand Theft Wiki](https://www.grandtheftwiki.com/Radio_Stations_in_GTA_Vice_City). GTA y sus emisoras pertenecen a sus respectivos titulares. KOVAX enlaza a gtaradio.net como fuente independiente.

## Reproducción y preferencias

San Andreas utiliza el mismo host de audio con el prefijo /sa/ y los identificadores declarados en live-stations-DSOyoN5l.js. El módulo público sa-BlY-UwSJ.js, enlazado desde su página, contiene las URL originales de los once logotipos. Se guardan en assets/images/radio/gta-sa/. Las once fuentes respondieron HTTP 200, audio/mpeg y CORS *. Solo se leyó una muestra antes de cancelar; no se copió el audio al repositorio. El registro de verificación local es work/sa-stream-checks.json. Géneros y nombres se contrastaron con [Grand Theft Wiki](https://www.grandtheftwiki.com/Radio_Stations_in_GTA_San_Andreas).

data-gta-game en el body selecciona los estilos del juego solo mientras GTA Radio está activo. El nombre y el enlace de la fuente del pie de biblioteca también siguen al juego elegido. La selección de otro juego libera la conexión y requiere pulsar reproducir; anterior/siguiente recorre solamente las emisoras de ese juego. El juego se restaura a partir de la última emisora guardada.

Se reutiliza el único elemento de audio del reproductor. Radio, Mi música y GTA Radio liberan la fuente anterior al cambiar de modo. GTA funciona como señal continua, sin barra de avance ni duración inventada: pausa libera la conexión y reproducir sintoniza de nuevo. Cuenta con volumen, silencio, anterior/siguiente, temporizador, búsqueda por nombre o estilo, favoritos propios y Media Session. Los filtros cambian la lista visible; anterior y siguiente recorren las emisoras del juego seleccionado.

Se conserva la clave de preferencias kovax-radio-v1 y sus datos previos. gtaStation y gtaFavorites se añaden sin sustituir los favoritos de radio o de música. Abrir o recargar la página restaura la selección y el modo, sin reproducción automática. Los errores de red ofrecen reintento y un enlace al proveedor.

## Añadir otros juegos

GTA III y GTA IV se incorporan con las nueve y veintidós señales publicadas por [gtaradio.net/en/3](https://gtaradio.net/en/3) y [gtaradio.net/en/4](https://gtaradio.net/en/4). El catálogo de IV incluye Vice City FM, Ram Jam FM y Self Actualization FM, procedentes de Episodes from Liberty City. No se añaden emisoras locales de música personalizada como señales de Internet. Los nombres e identificadores se extrajeron del módulo público live-stations-DSOyoN5l.js; las imágenes, de 3-DDFsjGcw.js y 4-CHeCQxle.js. Las fuentes usan https://audio.gtaradio.net/3/ID y /4/ID, respectivamente. Las 31 respondieron HTTP 200, audio/mpeg, con una muestra legible antes de cancelar la conexión. No se copian archivos de audio al repositorio. El registro local se guarda en work/liberty-stream-checks.json.

Las imágenes originales se guardan en assets/images/radio/gta-iii/ y gta-iv/. Géneros contrastados con [Grand Theft Wiki, GTA III](https://www.grandtheftwiki.com/GTA_III_soundtrack) y [Grand Theft Wiki, GTA IV](https://www.grandtheftwiki.com/Radio_Stations_in_GTA_IV). Se conservan sin cambios las 20 entradas de Vice City y San Andreas y el catálogo de Google Drive. El motor compartido solo ajusta las etiquetas de los juegos con números romanos para mostrar «GTA III» y «GTA IV» completos en el encabezado y el pie. GTA III recibe acentos ámbar; GTA IV, gris acero sobre carbón. Las paletas existentes permanecen iguales y solo se activan los estilos del juego seleccionado.

Editar assets/js/gta-catalog.js: games contiene los juegos; stations contiene sus emisoras. Cada emisora lleva id único, game (id de games), name, title (array), genre, tags, description, caption, image, background, stream HTTPS, format y website. El selector habilita un juego cuando existe al menos una emisora en su catálogo. Vice City Stories y GTA V siguen como Próximamente.

Después de modificar el catálogo, incrementar la versión del script en radio.html. No es necesario modificar los controles ni el catálogo de emisoras peruanas o el de MP3. La disponibilidad de las señales depende del proveedor; no se añaden proxies para eludir restricciones.
