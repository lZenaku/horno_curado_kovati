# KOVAX · Mi música

La página radio.html comparte un único elemento de audio entre Radio y Mi música. El cambio de modo libera la conexión anterior; al volver a un mix se conserva su posición. La pausa de MP3 mantiene el audio cargado y su posición. Detener reinicia el mix y cancela el temporizador. Abrir o recargar nunca inicia reproducción sin una acción del usuario.

## Catálogo

Editar assets/js/music-catalog.js para añadir géneros y pistas. Cada género tiene id y name. Cada pista tiene id único, title, subtitle, genre (id existente), url HTTPS y artwork. No hace falta cambiar los controles para ampliar la colección. Los géneros vacíos aparecen como «Próximamente» y no se pueden seleccionar hasta que tengan pistas.

Colección inicial: Mix de salsas, con cuatro enlaces MP3 proporcionados por el usuario. Se usan directamente, sin copiar los archivos de audio al repositorio ni crear un proxy. Las URL pueden tener restricciones o cambiar; el reproductor presenta un error con opción de reintentar si dejan de estar disponibles. Para sustituir un enlace, editar solamente url en el catálogo e incrementar la versión del script en radio.html.

Antes de integrar, los cuatro enlaces respondieron HTTP 206 a una solicitud Range bytes=0-4095, con content-type audio/mpeg, Accept-Ranges bytes e identificación ID3. Los tamaños observados fueron 35 334 313, 70 169 770, 73 166 119 y 107 343 612 bytes, respectivamente. La duración se obtiene de los metadatos reales del audio; no se muestra una duración inventada ni se descarga el archivo completo para calcularla.

## Reproducción

Anterior/siguiente y avance automático recorren el catálogo de música; los filtros solo cambian la lista visible, igual que en el modo radio. Aleatorio usa una bolsa de pistas para evitar repetir un mix antes de recorrer el resto. Repetición alterna entre no repetir, repetir lista y repetir mix. Sin repetición, el final del último mix detiene la reproducción. La barra de progreso usa la duración real y la posición del audio y se deshabilita mientras no hay metadatos disponibles.

El almacenamiento local conserva las favoritas de radio existentes, las de música por separado, el volumen, la última selección, la posición del último mix, el modo, aleatorio y repetición. Media Session añade título, controles y posición cuando el navegador los permite. Los controles de avance de tiempo se activan solo en música. iOS conserva su control de volumen con los botones del dispositivo.

El temporizador existente funciona en ambos modos. No hay servicio en segundo plano: si el sistema suspende la página, se comprueba la fecha límite al recuperar visibilidad. La ausencia de permisos de almacenamiento no impide escuchar.

Las radios de GTA no forman parte de esta implementación.
