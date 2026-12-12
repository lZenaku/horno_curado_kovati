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

Editar assets/js/gta-catalog.js: games contiene los juegos; stations contiene sus emisoras. Cada emisora lleva id único, game (id de games), name, title (array), genre, tags, description, caption, image, background, stream HTTPS, format y website. El selector habilita un juego cuando existe al menos una emisora en su catálogo. Vice City Stories y GTA V también están disponibles (9 y 26 señales).

Después de modificar el catálogo, incrementar la versión del script en radio.html. No es necesario modificar los controles ni el catálogo de emisoras peruanas o el de MP3. La disponibilidad de las señales depende del proveedor; no se añaden proxies para eludir restricciones.

## Logotipos de GTA IV

Los 19 logotipos del juego base se sustituyen por los archivos originales enlazados en [Grand Theft Encyclopedia: Radios de Grand Theft Auto IV](https://gta.fandom.com/es/wiki/Radios_de_Grand_Theft_Auto_IV). Los tres de Episodes se obtienen de [Radios de Episodes from Liberty City](https://gta.fandom.com/es/wiki/Radios_de_Grand_Theft_Auto%3A_Episodes_From_Liberty_City). Se guardan los archivos servidos por Fandom en WebP y SVG en gta-iv/*-wiki, sin copiar audio ni cambiar las señales, los identificadores o los favoritos. Los logotipos pertenecen a sus respectivos titulares.

| Emisora | Archivo original |
| --- | --- |
| Vladivostok FM | [PNG](https://static.wikia.nocookie.net/esgta/images/f/f3/Vladivostok_FM.png/revision/latest?cb=20160708044833) |
| Public Liberty Radio | [PNG](https://static.wikia.nocookie.net/esgta/images/7/78/Public_Liberty_Radio_%28Charlas%29.png/revision/latest?cb=20090813211759) |
| San Juan Sounds | [PNG](https://static.wikia.nocookie.net/esgta/images/4/42/San_Juan_Sounds.png/revision/latest?cb=20090724054808) |
| Electro Choc | [PNG](https://static.wikia.nocookie.net/esgta/images/7/74/Electrochoc.png/revision/latest?cb=20230515085849) |
| The Classics 104.1 | [SVG](https://static.wikia.nocookie.net/esgta/images/3/38/The_Classics.svg/revision/latest?cb=20230515093209) |
| International Funk 99 | [PNG](https://static.wikia.nocookie.net/esgta/images/1/1b/If99.png/revision/latest?cb=20150701133142) |
| Tuff Gong Radio | [SVG](https://static.wikia.nocookie.net/esgta/images/2/2d/Tuff_Gong.svg/revision/latest?cb=20230515092407) |
| Integrity 2.0 | [PNG](https://static.wikia.nocookie.net/esgta/images/c/cd/Integrity_2.0.png/revision/latest?cb=20230515093538) |
| The Vibe 98.8 | [PNG](https://static.wikia.nocookie.net/esgta/images/6/6d/The-vibe.png/revision/latest?cb=20230515093648) |
| Liberty Rock Radio 97.8 | [PNG](https://static.wikia.nocookie.net/esgta/images/d/d5/Liberty_Rock.png/revision/latest?cb=20241228003800) |
| Jazz Nation Radio 108.5 | [SVG](https://static.wikia.nocookie.net/esgta/images/0/06/Jazz_Nation_Radio.svg/revision/latest?cb=20090321203732) |
| Massive B Soundsystem 96.9 | [PNG](https://static.wikia.nocookie.net/esgta/images/3/3e/Massive_B_Soundsystem.png/revision/latest?cb=20090321205001) |
| K109 The Studio | [PNG](https://static.wikia.nocookie.net/esgta/images/6/6f/K109.png/revision/latest?cb=20240123225310) |
| We Know The Truth | [PNG](https://static.wikia.nocookie.net/esgta/images/c/c2/WKTT.png/revision/latest?cb=20080521232803) |
| Liberty City Hardcore | [PNG](https://static.wikia.nocookie.net/esgta/images/e/e0/Lchc.png/revision/latest?cb=20080516185618) |
| The Journey | [PNG](https://static.wikia.nocookie.net/esgta/images/a/a5/The_Journey.png/revision/latest?cb=20230512181300) |
| Fusion FM | [PNG](https://static.wikia.nocookie.net/esgta/images/b/b2/FusionFM.png/revision/latest?cb=20240129024909) |
| The Beat 102.7 | [SVG](https://static.wikia.nocookie.net/esgta/images/c/c3/Beat_102.7.svg/revision/latest?cb=20230515092700) |
| Radio Broker | [PNG](https://static.wikia.nocookie.net/esgta/images/c/cf/Radio_Broker.png/revision/latest?cb=20230515094121) |
| Vice City FM | [PNG](https://static.wikia.nocookie.net/esgta/images/f/fc/Vice_City_FM.png/revision/latest?cb=20240624161145) |
| Ram Jam FM | [PNG](https://static.wikia.nocookie.net/esgta/images/1/1b/RamJam_FM.png/revision/latest?cb=20230515094347) |
| Self Actualization FM | [PNG](https://static.wikia.nocookie.net/esgta/images/f/fa/SelfActualizationFM.png/revision/latest?cb=20131226135854) |

## GTA V y Vice City Stories

Se incorporan las 26 señales que ofrece [gtaradio.net para GTA V](https://gtaradio.net/en/5), incluidas las de GTA Online, y las 9 de [Vice City Stories](https://gtaradio.net/en/vcs). Los nombres e identificadores de V proceden de los botones data-station de su reproductor público; 5-DPNFu9t7.js declara el host y la ruta /5/ID. VCS utiliza live-stations-DSOyoN5l.js y vcs-CcuVM3GD.js con /vcs/ID. Se comprobó HTTP 200 y audio/mpeg leyendo una muestra de cada señal y cancelando de inmediato; el audio no se almacena en GitHub. El registro local es work/v-vcs-stream-checks.json. Media Player es la señal que ofrece el proveedor para la selección de mixes de GTA Online; Self Radio no se incluye porque es música personalizada local, sin señal del proveedor.

Los logos de V provienen de los archivos originales enlazados en [Radios de Grand Theft Auto V, Grand Theft Encyclopedia](https://gta.fandom.com/es/wiki/Radios_de_Grand_Theft_Auto_V), guardados en SVG y WebP bajo gta-v/. Los de VCS se guardan desde los recursos públicos del proveedor bajo gta-vcs/. GTA y los logotipos pertenecen a sus respectivos titulares. V recibe verde Los Santos sobre carbón; VCS, turquesa y violeta de neón. Se conserva el motor de reproducción, los favoritos y las 51 emisoras GTA previas, además de las radios peruanas y Mi música.

### Archivos originales de los logos de GTA V

| Emisora | Fuente |
| --- | --- |
| Los Santos Rock Radio | [Logo original](https://static.wikia.nocookie.net/esgta/images/e/e3/Los_Santos_Rock_Radio_logo_GTA-V.svg/revision/latest?cb=20240710144025) |
| Non-Stop-Pop FM | [Logo original](https://static.wikia.nocookie.net/esgta/images/8/87/Non_Stop_Pop_FM_logo_GTA-V.svg/revision/latest?cb=20240710145314) |
| Radio Los Santos | [Logo original](https://static.wikia.nocookie.net/esgta/images/8/83/Radio_Los_Santos_logo_GTA-V.svg/revision/latest?cb=20240710111144) |
| Channel X | [Logo original](https://static.wikia.nocookie.net/esgta/images/5/5e/Radio_X_logo_GTA-V.svg/revision/latest?cb=20240710145842) |
| West Coast Talk Radio | [Logo original](https://static.wikia.nocookie.net/esgta/images/f/ff/WCTR_95.6_logo_GTA-V.svg/revision/latest?cb=20240710150534) |
| Rebel Radio | [Logo original](https://static.wikia.nocookie.net/esgta/images/d/da/Rebel_Radio_logo_GTA-V.svg/revision/latest?cb=20240710153056) |
| Soulwax FM | [Logo original](https://static.wikia.nocookie.net/esgta/images/0/06/Soulwax_FM_logo_GTA-V.svg/revision/latest?cb=20240710152319) |
| East Los FM | [Logo original](https://static.wikia.nocookie.net/esgta/images/d/d0/East_Los_FM_logo_GTA-V.svg/revision/latest?cb=20240710151923) |
| West Coast Classics | [Logo original](https://static.wikia.nocookie.net/esgta/images/8/88/West_Coast_Classics_logo_GTA-V.svg/revision/latest?cb=20240710111649) |
| Blaine County Radio | [Logo original](https://static.wikia.nocookie.net/esgta/images/0/05/Blaine_County_Talk_Radio_logo_GTA-V.svg/revision/latest?cb=20240710151140) |
| The Blue Ark | [Logo original](https://static.wikia.nocookie.net/esgta/images/2/2e/The_Blue_Ark_logo_GTA-V.svg/revision/latest?cb=20240710124932) |
| Worldwide FM | [Logo original](https://static.wikia.nocookie.net/esgta/images/2/25/Worldwide_FM_logo_GTA-V.svg/revision/latest?cb=20240710131318) |
| FlyLo FM | [Logo original](https://static.wikia.nocookie.net/esgta/images/3/3b/FlyLo_FM_logo_GTA-V.svg/revision/latest?cb=20240710131734) |
| The Lowdown 91.1 | [Logo original](https://static.wikia.nocookie.net/esgta/images/d/d1/The_Lowdown_91.1_logo_GTA-V.svg/revision/latest?cb=20240710123549) |
| Radio Mirror Park | [Logo original](https://static.wikia.nocookie.net/esgta/images/3/39/Radio_Mirror_Park_logo_GTA-V.svg/revision/latest?cb=20240710133042) |
| Space 103.2 | [Logo original](https://static.wikia.nocookie.net/esgta/images/a/a4/Space_103.2_logo_GTA-V.svg/revision/latest?cb=20240710133506) |
| Vinewood Boulevard Radio | [Logo original](https://static.wikia.nocookie.net/esgta/images/a/a6/Vinewood_Boulevard_Radio_logo_GTA-V.svg/revision/latest?cb=20240710143339) |
| The Lab | [Logo original](https://static.wikia.nocookie.net/esgta/images/5/53/The_Lab_logo_GTA-V.svg/revision/latest?cb=20240710153649) |
| blonded Los Santos 97.8 FM | [Logo original](https://static.wikia.nocookie.net/esgta/images/b/bf/Blonded_Los_Santos_97.8_FM_logo_GTA-V.svg/revision/latest?cb=20240710154246) |
| Los Santos Underground Radio | [Logo original](https://static.wikia.nocookie.net/esgta/images/7/76/LSUR_logo_GTA-O.svg/revision/latest?cb=20240710155951) |
| iFruit Radio | [Logo original](https://static.wikia.nocookie.net/esgta/images/b/b6/IFruitRadio-GTAO.png/revision/latest?cb=20191212032214) |
| Still Slipping Los Santos | [Logo original](https://static.wikia.nocookie.net/esgta/images/4/4c/Still_Slipping_Los_Santos_logo_GTA-O.svg/revision/latest?cb=20240710130324) |
| Kult FM | [Logo original](https://static.wikia.nocookie.net/esgta/images/f/f7/KultFM-GTAO-Logo2.png/revision/latest?cb=20230515101114) |
| Music Locker Radio | [Logo original](https://static.wikia.nocookie.net/esgta/images/6/63/MusicLockerRadio-Logo.png/revision/latest?cb=20201211035806) |
| Media Player | [Logo original](https://static.wikia.nocookie.net/esgta/images/e/ea/ReproductorLogoGTAO.png/revision/latest?cb=20210728195932) |
| MOTOMAMI Los Santos | [Logo original](https://static.wikia.nocookie.net/esgta/images/4/41/MOTOMAMI_Los_Santos_logo_GTA-O.svg/revision/latest?cb=20240710154510) |

## GTA VI: catálogo de gtamusic.fun

Se añaden las 30 selecciones publicadas en [GTA 6 Radio Stations, gtamusic.fun](https://gtamusic.fun/gta-6-radio-stations/): 24 emisoras, el mix The Sniper of La Perle y cinco pódcasts. El catálogo procede del objeto vi del módulo público index-CG3IUaCO.js. Su reproductor construye la fuente nativa con https://audio.gtamusic.fun/stations/ seguido del identificador yt y .m4a (funciones Do y Et). Las 30 fuentes respondieron HTTP 206, audio/mp4, con cabecera M4A válida. Solo se leyó una muestra y se canceló la conexión; no se copia el audio al repositorio. El registro local es work/vi-stream-checks.json. La disponibilidad depende del proveedor.

Las fuentes son grabaciones completas. Solo las nuevas entradas llevan recording:true; el elemento de audio se crea con loop para repetirlas, y se etiqueta como grabación, sin presentarlas como una señal en directo. Al pausar y reanudar se sintoniza el punto actual según la hora (ver sincronización abajo). Los demás juegos mantienen su comportamiento de señal continua. El proveedor y los enlaces del reproductor siguen a la selección actual; al salir de VI vuelven a gtaradio.net. Los pódcasts llevan su género y se pueden buscar por ese término. El selector muestra «30 selecciones» para incluir estos formatos.

Se usan los 10 logos disponibles en la tabla de [Radios de Grand Theft Auto VI, Grand Theft Encyclopedia](https://gta.fandom.com/es/wiki/Radios_de_Grand_Theft_Auto_VI). Para las otras 20 entradas se conserva la imagen del proveedor, cuya página de créditos indica que parte de su material es de fans. Todos se alojan localmente en gta-vi/. La wiki avisa que su artículo está en desarrollo y puede contener información especulativa; KOVAX identifica esta selección como catálogo no oficial de gtamusic.fun, sin afirmar confirmación por Rockstar. Los logotipos y audios pertenecen a sus respectivos titulares. La paleta de VI combina violeta con durazno, inspirada en el atardecer de Leonida.

Se conservan las 86 entradas anteriores, sus imágenes e identificadores, las radios peruanas y el catálogo de Google Drive. Favoritos, búsqueda, volumen, temporizador y Media Session se comparten con el reproductor existente.

### Fuentes de los logos de GTA VI

| Selección | Procedencia | Archivo original |
| --- | --- | --- |
| Flash FM | Grand Theft Encyclopedia | [Logo](https://static.wikia.nocookie.net/esgta/images/e/e9/Flash_FM_Logo_GTA-VI.png/revision/latest?cb=20261008201626) |
| Cocoteo FM | Grand Theft Encyclopedia | [Logo](https://static.wikia.nocookie.net/esgta/images/f/f6/Cocoteo_FM_Logo.png/revision/latest?cb=20261008182500) |
| Dirty South Classics | Grand Theft Encyclopedia | [Logo](https://static.wikia.nocookie.net/esgta/images/9/94/Dirty_South_Classics_Logo.png/revision/latest?cb=20261008181121) |
| Back Country Radio | Grand Theft Encyclopedia | [Logo](https://static.wikia.nocookie.net/esgta/images/6/6e/Back_Country_Radio_Logo.png/revision/latest?cb=20261008174929) |
| AfroBank FM | Grand Theft Encyclopedia | [Logo](https://static.wikia.nocookie.net/esgta/images/a/ab/AfroBank_FM_Logo.png/revision/latest?cb=20261008183355) |
| The Chamber 106.6 | Grand Theft Encyclopedia | [Logo](https://static.wikia.nocookie.net/esgta/images/f/ff/The_Chamber_106.6_Logo.png/revision/latest?cb=20261008175954) |
| Vice City FM | gtamusic.fun | [Logo](https://gtamusic.fun/logos/vi/vice-city-fm.webp) |
| V-Rock | Grand Theft Encyclopedia | [Logo](https://static.wikia.nocookie.net/esgta/images/4/4c/VROCKGTAVI.webp/revision/latest?cb=20261119183303) |
| Emotion 98.3 | gtamusic.fun | [Logo](https://gtamusic.fun/logos/vi/emotion-98-3.webp) |
| VCRR | gtamusic.fun | [Logo](https://gtamusic.fun/logos/vi/vcrr.webp) |
| Honey FM | Grand Theft Encyclopedia | [Logo](https://static.wikia.nocookie.net/esgta/images/9/9d/HoneyFM.webp/revision/latest?cb=20261129055518) |
| Stockyard FM | gtamusic.fun | [Logo](https://gtamusic.fun/logos/vi/stockyard-fm.webp) |
| Worldwide FM | gtamusic.fun | [Logo](https://gtamusic.fun/logos/vi/worldwide-fm.webp) |
| CircoLoco Records Radio | Grand Theft Encyclopedia | [Logo](https://static.wikia.nocookie.net/esgta/images/1/19/Circolocoradio.webp/revision/latest?cb=20261126162350) |
| Kaleidoscope FM | gtamusic.fun | [Logo](https://gtamusic.fun/logos/vi/kaleidoscope-fm.webp) |
| Radio La Ola | Grand Theft Encyclopedia | [Logo](https://static.wikia.nocookie.net/esgta/images/0/09/LaOla-GTAVI-Logo.webp/revision/latest?cb=20261123014724) |
| Radio On-U | gtamusic.fun | [Logo](https://gtamusic.fun/logos/vi/radio-on-u.webp) |
| Gloriana Blues Radio | gtamusic.fun | [Logo](https://gtamusic.fun/logos/vi/gloriana-blues-radio.webp) |
| Leonida Jazz Radio | gtamusic.fun | [Logo](https://gtamusic.fun/logos/vi/leonida-jazz-radio.webp) |
| Symphony FM | gtamusic.fun | [Logo](https://gtamusic.fun/logos/vi/symphony-fm.webp) |
| The Vault Radio | gtamusic.fun | [Logo](https://gtamusic.fun/logos/vi/the-vault-radio.webp) |
| Thrillbilly Mud Club Radio | gtamusic.fun | [Logo](https://gtamusic.fun/logos/vi/thrillbilly-mud-club-radio.webp) |
| WKTT | gtamusic.fun | [Logo](https://gtamusic.fun/logos/vi/wktt.webp) |
| The Wipe | gtamusic.fun | [Logo](https://gtamusic.fun/logos/vi/the-wipe.webp) |
| The Sniper of La Perle | gtamusic.fun | [Logo](https://gtamusic.fun/logos/vi/the-sniper-of-la-perle.webp) |
| Drunk Kings | gtamusic.fun | [Logo](https://gtamusic.fun/logos/vi/drunk-kings.webp) |
| Final Act | gtamusic.fun | [Logo](https://gtamusic.fun/logos/vi/final-act.webp) |
| Fuck, Marry, Murder | gtamusic.fun | [Logo](https://gtamusic.fun/logos/vi/fuck-marry-murder.webp) |
| The Safe Trap | gtamusic.fun | [Logo](https://gtamusic.fun/logos/vi/the-safe-trap.webp) |
| Vice City True Stories | gtamusic.fun | [Logo](https://gtamusic.fun/logos/vi/vice-city-true-stories.webp) |

## Sincronización de las radios virtuales de GTA VI

Al sintonizar una selección de GTA VI, el reproductor calcula el segundo de emisión con floor((Date.now() / 1000) % broadcastDuration), usando la duración de cada selección declarada por gtamusic.fun. Coincide con el cálculo de su función pública Oo para estas selecciones, que no declaran segmentos skip. Se aplica al recibir metadatos del audio, antes de empezar a escucharlo. La duración real del archivo limita el salto a una posición válida; si la duración del catálogo no está disponible, se usa la del propio archivo.

La hora Unix no depende del huso horario. Dos dispositivos con relojes correctos sintonizan aproximadamente el mismo punto, con las diferencias de carga y reloj de cada equipo. Recargar, volver a reproducir o cambiar de emisora recalcula la posición actual: la emisión virtual sigue avanzando durante la pausa. Cada grabación mantiene su bucle nativo. Se aplica solo a las selecciones recording:true; las señales de los otros juegos y Google Drive conservan su comportamiento. No se guarda una posición aleatoria ni se descarga audio al repositorio.
