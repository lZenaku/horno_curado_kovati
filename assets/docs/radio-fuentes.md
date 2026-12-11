# KOVAX Radio

Página independiente: `radio.html`. No añade enlaces ni modifica el inicio, las semanas o el SCADA. La secuencia del easter egg se implementará por separado.

## Señales comprobadas el 11 de diciembre de 2026

Las cinco URLs HTTPS respondieron HTTP 200 con bytes de audio. Se conservan los endpoints estables, sin copiar las direcciones temporales de redirección de los CDN.

| Emisora | Fuente oficial del reproductor | Audio |
| --- | --- | --- |
| Radio Melodía 104.3 FM | https://radiomelodia.com.pe/ (js/main.js, señal FM) | https://stream.radiomelodia.com.pe:8000/radio.mp3 |
| Oxígeno 102.1 FM (Lima) | https://audioplayer.pe/oxigeno (configuración oficial audioArray, emisora 6) | https://mdstrm.com/audio/5fab0687bcd6c2389ee9480c/icecast.audio |
| La Ochentera (online) | https://www.laochentera.com/ enlaza a https://www.estacionesfm.com/peru/9/la-ochentera | https://servistreampro.info:8340/; |
| Mágica 88.3 FM (Lima) | https://www.radiomagica.pe/radioenvivo/ (identificador del reproductor oficial 6839e28eb3fdc597ac2e2e43) | https://mdstrm.com/audio/6839e28eb3fdc597ac2e2e43/icecast.audio |
| RPP Noticias 89.7 FM (Lima, señal nacional) | https://rpp.pe/audio (configuración oficial audioArray, emisora 1) | https://mdstrm.com/audio/5fab3416b5f9ef165cfab6e9/icecast.audio |

El enlace HTTP de Melodía proporcionado por el usuario funciona también con HTTPS y conserva el puerto 8000 y la ruta /radio.mp3. La reproducción no requiere proxy ni backend. La disponibilidad futura depende de cada emisora.

## Imágenes

- Melodía: archivo original adjuntado por el usuario, copiado sin alterar.
- Oxígeno: https://soxigeno.radio-grpp.io/static/img/logo_oxigeno_color.svg
- La Ochentera: https://laochentera.com/img/logos/laochentera_radio.png
- Mágica: https://mmo.aiircdn.com/766/64637f9984614.png
- RPP: https://eaudioplayer.radio-grpp.io/static/dist/img/logo_rpp.png

Los logotipos y las señales pertenecen a sus respectivas emisoras. El reproductor reproduce el audio desde sus servidores; no lo graba ni almacena. No incluye servicios analíticos ni scripts publicitarios. Las fuentes tipográficas se solicitan a Google Fonts, con fuentes de sistema de respaldo.

## Mantenimiento

Añadir emisoras en la constante STATIONS de assets/js/radio.js tras comprobar su origen y transmisión HTTPS. La interfaz genera automáticamente la lista, búsqueda, favoritas y navegación anterior/siguiente. Los datos de volumen, emisora y favoritas se guardan localmente con la clave kovax-radio-v1; no se inicia audio automáticamente al abrir.

La pausa libera la conexión; al reanudar se vuelve a la señal en directo. Detener libera el audio y cancela el temporizador. Los cambios de emisora liberan el audio anterior y descartan eventos asíncronos de conexiones anteriores. El temporizador usa una fecha límite y la revalida al recuperar visibilidad; los navegadores pueden suspender las páginas en segundo plano. Los dispositivos iOS gestionan el volumen con sus botones físicos, manteniendo disponible el silencio en la web. Media Session integra los controles del dispositivo cuando el navegador lo permite.

La página tiene noindex y nofollow y no aparece en la navegación principal. Su URL pública continúa siendo accesible directamente.

## Ampliación del catálogo — 11 de diciembre de 2026

Se incorporaron diez emisoras y filtros por región. El catálogo contiene país, región y ciudad para añadir otros países en una futura ampliación. Los conteos se calculan desde el catálogo; búsqueda, región y favoritas pueden combinarse.

| Emisora | Fuente oficial de la señal | URL HTTPS |
| --- | --- | --- |
| Exitosa (Lima) | https://player.radioexitosa.pe/ | https://neptuno-2-audio.mediaserver.digital/79525baf-b0f5-4013-a8bd-3c5c293c6561 |
| Panamericana (Lima) | https://www.radiopanamericana.com/radio/ | https://mdstrm.com/audio/6598b62dded1380470f4e539/icecast.audio |
| Studio 92 (Lima) | https://audioplayer.pe/studio92 | https://mdstrm.com/audio/5fada553978fe1080e3ac5ea/icecast.audio |
| MegaMix (Lima) | https://audioplayer.pe/megamix | https://mdstrm.com/audio/5fada56fe4e09508207a7951/icecast.audio |
| Felicidad (Lima) | https://audioplayer.pe/felicidad | https://mdstrm.com/audio/5fad731fcf097a068af3c8f7/icecast.audio |
| Corazón (Lima) | https://audioplayer.pe/corazon | https://mdstrm.com/audio/5fada514fc16c006bd63370f/icecast.audio |
| La Inolvidable (Lima) | https://www.lainolvidable.pe/radioenvivo/ | https://mdstrm.com/audio/6839e24cf4eacd81ada4e6b4/icecast.audio |
| Pachamama Radio (Puno) | https://pachamamaradio.org/ | https://stream.zeno.fm/egolngoeycjuv |
| Radio Onda Azul (Puno) | https://radioondaazul.com/radio-online/ | https://stream.zeno.fm/z4xkhcavfu4uv |
| La Primera de Espinar (Espinar) | https://laprimeradeespinar.com/ | https://s7.reliastream.com/proxy/macanud2?mp=/stream |

Las diez señales respondieron HTTP 200 y entregaron bytes de audio durante la comprobación. Studio 92, MegaMix, Felicidad y Corazón utilizan los identificadores del audioArray publicado por AudioPlayer; La Inolvidable utiliza el identificador del reproductor de Oigo. Panamericana conserva un enlace antiguo a streaming.gometri.com que devuelve 404: se utiliza el identificador 6598b62dded1380470f4e539 del reproductor actual de su página /radio/. Pachamama utiliza el atributo data-stream-am de su web y Onda Azul el enlace Zeno de su sección /radio-online/. La Primera utiliza el enlace publicado en custom.js de su tema oficial. Se conservan los endpoints estables, sin almacenar las redirecciones temporales.

Logotipos originales descargados de las webs y reproductores oficiales:
- exitosa.png: https://statics.exitosanoticias.pe/exitosa/img/global/favicon.png
- panamericana.png: https://www.radiopanamericana.com/wp-content/themes/panamericana2/assets/images/logo/logo.png
- studio92.svg: https://f.rpp-noticias.io/cutter/2026/06/03/1780516533.svg
- megamix.svg: https://f.rpp-noticias.io/cutter/2026/06/03/1780516596.svg
- felicidad.svg: https://f.rpp-noticias.io/cutter/2026/06/03/1780516300.svg
- corazon.svg: https://f.rpp-noticias.io/cutter/2026/06/03/1780516189.svg
- inolvidable.png: https://mmo.aiircdn.com/766/63ffa4c0068e5.png
- pachamama.png: https://pachamamaradio.org/wp-content/uploads/2026/05/logo-verde.png
- ondaazul.png: https://radioondaazul.com/wp-content/uploads/2019/05/logo_radio_onda_azul@2x.png
- primera.png: https://laprimeradeespinar.com/wp-content/uploads/2026/02/logo-la-primera-2026.png

## Radio Planeta y actualización de Exitosa — 11 de diciembre de 2026

Se añadió Radio Planeta 107.7 FM (Lima) como emisora 16. Señal comprobada con respuesta HTTP 200 y bytes AAC: https://mdstrm.com/audio/6839e274f40e6b9832e37633/icecast.audio. Identificador obtenido del reproductor oficial https://www.planeta.pe/radioenvivo/, que redirige a https://www.oigo.com/planeta/radioenvivo/. Las imágenes de Planeta (edición navideña) y Exitosa 95.5 FM fueron proporcionadas por el usuario y se incorporaron sin alterarlas. La imagen nueva de Exitosa tiene una ruta distinta para evitar reutilizar la imagen anterior en caché. No se modificaron los controles de reproducción.
