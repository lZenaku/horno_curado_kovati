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
