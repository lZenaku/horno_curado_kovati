(() => {
  'use strict';

  // Add a station here after checking its official source and HTTPS audio stream.
  const STATIONS = [
    {
      "id": "melodia",
      "name": "Radio Melodía",
      "title": [
        "Radio",
        "Melodía"
      ],
      "frequency": "104.3",
      "band": "FM",
      "location": "Arequipa · Perú",
      "description": "La radio que te acompaña desde Arequipa.",
      "tags": [
        "Variedad",
        "Noticias"
      ],
      "caption": "DESDE AREQUIPA, PARA TI.",
      "image": "assets/images/radio/melodia.png",
      "background": "#24265e",
      "stream": "https://stream.radiomelodia.com.pe:8000/radio.mp3",
      "format": "MP3",
      "website": "https://radiomelodia.com.pe/",
      "region": "Arequipa",
      "city": "Arequipa",
      "country": "Perú"
    },
    {
      "id": "oxigeno",
      "name": "Oxígeno",
      "title": [
        "Oxígeno"
      ],
      "frequency": "102.1",
      "band": "FM",
      "location": "Lima · Perú",
      "description": "Rock y pop para volver a tus mejores momentos.",
      "tags": [
        "Rock",
        "Pop"
      ],
      "caption": "CLÁSICOS QUE SE QUEDAN CONTIGO.",
      "image": "assets/images/radio/oxigeno.svg",
      "background": "#f0e7ff",
      "stream": "https://mdstrm.com/audio/5fab0687bcd6c2389ee9480c/icecast.audio",
      "format": "AAC",
      "website": "https://audioplayer.pe/oxigeno",
      "region": "Lima",
      "city": "Lima",
      "country": "Perú"
    },
    {
      "id": "ochentera",
      "name": "La Ochentera",
      "title": [
        "La",
        "Ochentera"
      ],
      "frequency": "ONLINE",
      "band": "",
      "location": "Perú · Radio online",
      "description": "Un viaje al rock de los ochenta y más.",
      "tags": [
        "Rock",
        "80s"
      ],
      "caption": "DALE PLAY A LOS RECUERDOS.",
      "image": "assets/images/radio/ochentera.png",
      "background": "#111111",
      "stream": "https://servistreampro.info:8340/;",
      "format": "AAC",
      "website": "https://www.laochentera.com/",
      "region": "",
      "city": "Perú",
      "country": "Perú"
    },
    {
      "id": "magica",
      "name": "Mágica",
      "title": [
        "Mágica"
      ],
      "frequency": "88.3",
      "band": "FM",
      "location": "Lima · Perú",
      "description": "La música del recuerdo en inglés.",
      "tags": [
        "Clásicos",
        "En inglés"
      ],
      "caption": "LOS BUENOS CLÁSICOS NO PASAN.",
      "image": "assets/images/radio/magica.png",
      "background": "#065d96",
      "stream": "https://mdstrm.com/audio/6839e28eb3fdc597ac2e2e43/icecast.audio",
      "format": "AAC",
      "website": "https://www.radiomagica.pe/radioenvivo/",
      "region": "Lima",
      "city": "Lima",
      "country": "Perú"
    },
    {
      "id": "rpp",
      "name": "RPP Noticias",
      "title": [
        "RPP",
        "Noticias"
      ],
      "frequency": "89.7",
      "band": "FM",
      "location": "Lima · Señal nacional",
      "description": "Información y actualidad para seguir conectado.",
      "tags": [
        "Noticias",
        "Actualidad"
      ],
      "caption": "PARA SABER QUÉ ESTÁ PASANDO.",
      "image": "assets/images/radio/rpp.png",
      "background": "#ffdf00",
      "stream": "https://mdstrm.com/audio/5fab3416b5f9ef165cfab6e9/icecast.audio",
      "format": "AAC",
      "website": "https://rpp.pe/audio",
      "region": "Lima",
      "city": "Lima",
      "country": "Perú"
    },
    {
      "id": "exitosa",
      "name": "Exitosa",
      "title": [
        "Radio",
        "Exitosa"
      ],
      "frequency": "95.5",
      "band": "FM",
      "country": "Perú",
      "region": "Lima",
      "city": "Lima",
      "location": "Lima · Perú",
      "description": "Noticias, entrevistas y actualidad desde Lima.",
      "tags": [
        "Noticias",
        "Actualidad"
      ],
      "caption": "LA ACTUALIDAD, MÁS CERCA DE TI.",
      "image": "assets/images/radio/exitosa955.png",
      "background": "#ffffff",
      "stream": "https://neptuno-2-audio.mediaserver.digital/79525baf-b0f5-4013-a8bd-3c5c293c6561",
      "format": "AAC",
      "website": "https://player.radioexitosa.pe/"
    },
    {
      "id": "panamericana",
      "name": "Panamericana",
      "title": [
        "Radio",
        "Panamericana"
      ],
      "frequency": "101.1",
      "band": "FM",
      "country": "Perú",
      "region": "Lima",
      "city": "Lima",
      "location": "Lima · Perú",
      "description": "Salsa y música para acompañar tu día.",
      "tags": [
        "Salsa",
        "Música"
      ],
      "caption": "EL RITMO QUE TE ACOMPAÑA.",
      "image": "assets/images/radio/panamericana.png",
      "background": "#ffffff",
      "stream": "https://mdstrm.com/audio/6598b62dded1380470f4e539/icecast.audio",
      "format": "AAC",
      "website": "https://www.radiopanamericana.com/radio/"
    },
    {
      "id": "studio92",
      "name": "Studio 92",
      "title": [
        "Studio",
        "92"
      ],
      "frequency": "92.5",
      "band": "FM",
      "country": "Perú",
      "region": "Lima",
      "city": "Lima",
      "location": "Lima · Perú",
      "description": "Pop, éxitos y entretenimiento en directo.",
      "tags": [
        "Pop",
        "Éxitos"
      ],
      "caption": "DALE MÁS MÚSICA A TU DÍA.",
      "image": "assets/images/radio/studio92.svg",
      "background": "#181b24",
      "stream": "https://mdstrm.com/audio/5fada553978fe1080e3ac5ea/icecast.audio",
      "format": "AAC",
      "website": "https://audioplayer.pe/studio92"
    },
    {
      "id": "megamix",
      "name": "MegaMix",
      "title": [
        "MegaMix"
      ],
      "frequency": "96.7",
      "band": "FM",
      "country": "Perú",
      "region": "Lima",
      "city": "Lima",
      "location": "Lima · Perú",
      "description": "Una mezcla de cumbia, salsa, pop y rock.",
      "tags": [
        "Variedad",
        "Cumbia"
      ],
      "caption": "UNA MEZCLA PARA CADA MOMENTO.",
      "image": "assets/images/radio/megamix.svg",
      "background": "#181b24",
      "stream": "https://mdstrm.com/audio/5fada56fe4e09508207a7951/icecast.audio",
      "format": "AAC",
      "website": "https://audioplayer.pe/megamix"
    },
    {
      "id": "felicidad",
      "name": "Felicidad",
      "title": [
        "Radio",
        "Felicidad"
      ],
      "frequency": "88.9",
      "band": "FM",
      "country": "Perú",
      "region": "Lima",
      "city": "Lima",
      "location": "Lima · Perú",
      "description": "Baladas, recuerdos y música criolla.",
      "tags": [
        "Recuerdos",
        "Criolla"
      ],
      "caption": "CANCIONES QUE TE HACEN SENTIR BIEN.",
      "image": "assets/images/radio/felicidad.svg",
      "background": "#181b24",
      "stream": "https://mdstrm.com/audio/5fad731fcf097a068af3c8f7/icecast.audio",
      "format": "AAC",
      "website": "https://audioplayer.pe/felicidad"
    },
    {
      "id": "corazon",
      "name": "Corazón",
      "title": [
        "Radio",
        "Corazón"
      ],
      "frequency": "94.3",
      "band": "FM",
      "country": "Perú",
      "region": "Lima",
      "city": "Lima",
      "location": "Lima · Perú",
      "description": "Música y compañía para tus momentos del día.",
      "tags": [
        "Pop",
        "Baladas"
      ],
      "caption": "PONLE CORAZÓN A LO QUE ESCUCHAS.",
      "image": "assets/images/radio/corazon.svg",
      "background": "#181b24",
      "stream": "https://mdstrm.com/audio/5fada514fc16c006bd63370f/icecast.audio",
      "format": "AAC",
      "website": "https://audioplayer.pe/corazon"
    },
    {
      "id": "inolvidable",
      "name": "La Inolvidable",
      "title": [
        "La",
        "Inolvidable"
      ],
      "frequency": "93.7",
      "band": "FM",
      "country": "Perú",
      "region": "Lima",
      "city": "Lima",
      "location": "Lima · Perú",
      "description": "Música del recuerdo para volver a cantar.",
      "tags": [
        "Recuerdos",
        "Baladas"
      ],
      "caption": "HAY CANCIONES QUE NUNCA SE OLVIDAN.",
      "image": "assets/images/radio/inolvidable.png",
      "background": "#ffffff",
      "stream": "https://mdstrm.com/audio/6839e24cf4eacd81ada4e6b4/icecast.audio",
      "format": "AAC",
      "website": "https://www.lainolvidable.pe/radioenvivo/"
    },
    {
      "id": "pachamama",
      "name": "Pachamama Radio",
      "title": [
        "Pachamama",
        "Radio"
      ],
      "frequency": "850",
      "band": "AM",
      "country": "Perú",
      "region": "Puno",
      "city": "Puno",
      "location": "Puno · Perú",
      "description": "Información regional y voces del sur andino.",
      "tags": [
        "Noticias",
        "Regional"
      ],
      "caption": "EL SUR ANDINO TAMBIÉN SE ESCUCHA.",
      "image": "assets/images/radio/pachamama.png",
      "background": "#ffffff",
      "stream": "https://stream.zeno.fm/egolngoeycjuv",
      "format": "AAC",
      "website": "https://pachamamaradio.org/"
    },
    {
      "id": "ondaazul",
      "name": "Radio Onda Azul",
      "title": [
        "Onda",
        "Azul"
      ],
      "frequency": "95.7",
      "band": "FM",
      "country": "Perú",
      "region": "Puno",
      "city": "Puno",
      "location": "Puno · Perú",
      "description": "Información, cultura y comunidad desde Puno.",
      "tags": [
        "Noticias",
        "Cultura"
      ],
      "caption": "LAS VOCES DE PUNO, EN DIRECTO.",
      "image": "assets/images/radio/ondaazul.png",
      "background": "#ffffff",
      "stream": "https://stream.zeno.fm/z4xkhcavfu4uv",
      "format": "AAC",
      "website": "https://radioondaazul.com/radio-online/"
    },
    {
      "id": "primera",
      "name": "La Primera de Espinar",
      "title": [
        "La Primera",
        "de Espinar"
      ],
      "frequency": "104.7",
      "band": "FM",
      "country": "Perú",
      "region": "Cusco",
      "city": "Espinar",
      "location": "Espinar · Cusco · Perú",
      "description": "Noticias y música desde Espinar, Cusco.",
      "tags": [
        "Regional",
        "Variedad"
      ],
      "caption": "ESPINAR TIENE SU PROPIA FRECUENCIA.",
      "image": "assets/images/radio/primera.png",
      "background": "#ffffff",
      "stream": "https://s7.reliastream.com/proxy/macanud2?mp=/stream",
      "format": "MP3",
      "website": "https://laprimeradeespinar.com/"
    },
    {
      "id": "planeta",
      "name": "Radio Planeta",
      "title": [
        "Radio",
        "Planeta"
      ],
      "frequency": "107.7",
      "band": "FM",
      "country": "Perú",
      "region": "Lima",
      "city": "Lima",
      "location": "Lima · Perú",
      "description": "Pop y rock en inglés para acompañar tu día.",
      "tags": [
        "Pop",
        "En inglés"
      ],
      "caption": "TU MÚSICA EN INGLÉS.",
      "image": "assets/images/radio/planeta.png",
      "background": "#000000",
      "stream": "https://mdstrm.com/audio/6839e274f40e6b9832e37633/icecast.audio",
      "format": "AAC",
      "website": "https://www.planeta.pe/radioenvivo/"
    }
  ];
  const $ = id => document.getElementById(id);
  const ui = {
    list: $('station-list'), search: $('station-search'), empty: $('empty-list'), player: $('reproductor'),
    title: $('station-title'), location: $('station-location'), frequency: $('station-frequency'),
    description: $('station-description'), tags: $('station-tags'), cover: $('station-cover'),
    caption: $('cover-caption'), counter: $('player-counter'), favorite: $('favorite-current'),
    play: $('play-button'), playIcon: $('play-icon'), playText: $('play-text'), stop: $('stop-button'),
    status: $('playback-status'), format: $('audio-format'), official: $('official-link'),
    mute: $('mute-button'), volumeIcon: $('volume-icon'), volume: $('volume-slider'), volumeValue: $('volume-value'),
    error: $('stream-error'), errorText: $('stream-error-text'), timer: $('sleep-timer'), countdown: $('sleep-countdown')
  };
  const storageKey = 'kovax-radio-v1';
  let stored = {};
  try { stored = JSON.parse(localStorage.getItem(storageKey) || '{}') || {}; } catch { /* Private browsing may disable storage. */ }
  let favorites = new Set(Array.isArray(stored.favorites) ? stored.favorites.filter(id => STATIONS.some(s => s.id === id)) : []);
  let volume = typeof stored.volume === 'number' && Number.isFinite(stored.volume) ? Math.min(100, Math.max(0, stored.volume)) : 70;
  let current = STATIONS.find(s => s.id === stored.station) || STATIONS[0];
  let muted = false;
  let filter = 'all';
  let region = '';
  let state = 'idle';
  let audio = $('radio-audio');
  let request = 0;
  let loadTimeout;
  let sleepDeadline = 0;
  let sleepTimeout;
  const isIOS = /iPad|iPhone|iPod/.test(navigator.userAgent) || (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1);

  function savePreferences() {
    try { localStorage.setItem(storageKey, JSON.stringify({ favorites: [...favorites], station: current.id, volume })); } catch { /* Playback also works without storage. */ }
  }
  function icon(name) {
    const svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
    svg.classList.add('icon'); svg.setAttribute('aria-hidden', 'true');
    const use = document.createElementNS('http://www.w3.org/2000/svg', 'use');
    use.setAttribute('href', '#i-' + name); svg.append(use); return svg;
  }
  function normalize(text) { return text.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase(); }
  function renderList() {
    const focused = document.activeElement;
    const focusId = focused?.dataset?.station || focused?.dataset?.favorite;
    const focusType = focused?.dataset?.favorite ? 'favorite' : 'station';
    const query = normalize(ui.search.value.trim());
    const stations = STATIONS.filter(s => (filter !== 'favorites' || favorites.has(s.id)) && (!region || s.region === region) && normalize([s.name, s.location, s.city, s.region, s.country, s.frequency, ...s.tags].join(' ')).includes(query));
    $('station-results').textContent = stations.length === STATIONS.length ? `${STATIONS.length} emisoras para escuchar` : `${stations.length} de ${STATIONS.length} emisoras`;
    const nodes = stations.map(s => {
      const row = document.createElement('div'); row.className = 'station-row' + (current.id === s.id ? ' selected' : '');
      const choose = document.createElement('button'); choose.type = 'button'; choose.className = 'station-choice'; choose.dataset.station = s.id;
      choose.setAttribute('aria-label', 'Escuchar ' + s.name); choose.setAttribute('aria-pressed', String(current.id === s.id));
      const img = document.createElement('img'); img.src = s.image; img.alt = ''; img.width = 46; img.height = 46; img.className = 'station-art'; img.dataset.logo = s.id; img.style.setProperty('--art-bg', s.background);
      const label = document.createElement('span'); label.className = 'station-label';
      const name = document.createElement('strong'); name.textContent = s.name;
      const detail = document.createElement('small'); detail.textContent = s.frequency + (s.band ? ' ' + s.band : '') + ' · ' + s.city;
      label.append(name, detail); choose.append(img, label);
      const favorite = document.createElement('button'); favorite.type = 'button'; favorite.className = 'station-favorite'; favorite.dataset.favorite = s.id;
      favorite.setAttribute('aria-label', (favorites.has(s.id) ? 'Quitar ' : 'Guardar ') + s.name + (favorites.has(s.id) ? ' de favoritas' : ' en favoritas'));
      favorite.setAttribute('aria-pressed', String(favorites.has(s.id))); favorite.append(icon('heart'));
      row.append(choose, favorite); return row;
    });
    ui.list.replaceChildren(...nodes); ui.empty.hidden = stations.length > 0;
    ui.empty.textContent = query || region ? 'No hay emisoras con estos filtros. Prueba otra búsqueda o región.' : 'Tu lista empieza con un corazón. Guarda tus emisoras favoritas.';
    if (focusId) ui.list.querySelector(`[data-${focusType}="${focusId}"]`)?.focus({ preventScroll: true });
  }
  function renderFavorite() {
    const selected = favorites.has(current.id);
    ui.favorite.setAttribute('aria-pressed', String(selected));
    ui.favorite.querySelector('span').textContent = selected ? 'Guardada en favoritas' : 'Guardar en favoritas';
  }
  function renderStation() {
    ui.title.replaceChildren();
    current.title.forEach((part, i) => { if (i) ui.title.append(document.createTextNode(' '), document.createElement('br')); ui.title.append(document.createTextNode(part)); });
    ui.location.textContent = current.location.toUpperCase();
    ui.frequency.textContent = current.frequency + ' ';
    const band = document.createElement('span'); band.textContent = current.band; ui.frequency.append(band);
    ui.description.textContent = current.description;
    ui.tags.replaceChildren(...current.tags.map(tag => { const span = document.createElement('span'); span.textContent = tag; return span; }));
    ui.cover.src = current.image; ui.cover.alt = 'Logo de ' + current.name; ui.cover.dataset.logo = current.id;
    ui.cover.style.setProperty('--cover-bg', current.background);
    ui.caption.textContent = current.caption; ui.format.textContent = current.format + ' · LIVE';
    ui.counter.textContent = String(STATIONS.indexOf(current) + 1).padStart(2, '0') + ' / ' + String(STATIONS.length).padStart(2, '0');
    ui.official.href = current.website;
    ui.official.setAttribute('aria-label', 'Abrir web oficial de ' + current.name + ' en otra pestaña');
    renderFavorite(); renderList();
  }
  function setState(next, message) {
    state = next; ui.player.dataset.state = next;
    const playing = next === 'playing'; const loading = next === 'loading';
    ui.playIcon.setAttribute('href', playing ? '#i-pause' : loading ? '#i-stop' : '#i-play');
    ui.playText.textContent = playing ? 'Pausar' : loading ? 'Cancelar' : 'Reproducir';
    ui.play.setAttribute('aria-label', playing ? 'Pausar ' + current.name : loading ? 'Cancelar conexión' : 'Reproducir ' + current.name);
    ui.stop.disabled = !['playing', 'loading', 'paused'].includes(next);
    ui.status.textContent = message;
    if ('mediaSession' in navigator) navigator.mediaSession.playbackState = playing ? 'playing' : next === 'paused' ? 'paused' : 'none';
  }
  function releaseAudio() {
    request++; clearTimeout(loadTimeout);
    audio.pause(); audio.removeAttribute('src'); audio.load();
  }
  function clearSleep() {
    sleepDeadline = 0; clearTimeout(sleepTimeout); ui.timer.value = '0'; ui.countdown.textContent = '';
  }
  function stop(message = 'Transmisión detenida. Tú decides cuándo volver.') {
    releaseAudio(); clearSleep(); ui.error.hidden = true; setState('idle', message);
  }
  function pause() {
    releaseAudio(); ui.error.hidden = true;
    setState('paused', 'En pausa. Al volver, escucharás la señal en directo.');
  }
  function fail(message) {
    releaseAudio(); ui.errorText.textContent = message; ui.error.hidden = false;
    setState('error', 'No se pudo conectar con la emisora.');
  }
  function armTimeout(token) {
    clearTimeout(loadTimeout);
    loadTimeout = setTimeout(() => {
      if (token === request) fail('La emisora está tardando en responder. Revisa tu conexión o vuelve a intentarlo.');
    }, 20000);
  }
  function mediaMetadata() {
    if (!('mediaSession' in navigator) || !('MediaMetadata' in window)) return;
    try {
      navigator.mediaSession.metadata = new MediaMetadata({ title: current.name + ' · En directo', artist: current.frequency + ' ' + current.band + ' · ' + current.location, album: 'KOVAX Radio', artwork: [{ src: new URL(current.image, document.baseURI).href, type: current.image.endsWith('.svg') ? 'image/svg+xml' : 'image/png' }] });
    } catch { /* Unsupported artwork must not prevent playback. */ }
  }
  function play() {
    releaseAudio(); ui.error.hidden = true;
    if (!navigator.onLine) { fail('Estás sin conexión. Conéctate a Internet y vuelve a intentar.'); return; }
    const replacement = document.createElement('audio'); replacement.id = 'radio-audio'; replacement.preload = 'none'; replacement.setAttribute('playsinline', '');
    audio.replaceWith(replacement); audio = replacement;
    const a = audio; const token = request;
    try { a.volume = volume / 100; } catch { /* iOS uses hardware volume. */ }
    a.muted = muted || volume === 0;
    const active = () => token === request && audio === a;
    a.addEventListener('playing', () => { if (!active()) return; clearTimeout(loadTimeout); setState('playing', 'Escuchando en directo.'); });
    a.addEventListener('waiting', () => { if (!active()) return; setState('loading', 'Recuperando la señal…'); armTimeout(token); });
    a.addEventListener('error', () => { if (!active()) return; fail('La señal no está disponible en este momento. Prueba de nuevo o abre la web de la emisora.'); });
    a.addEventListener('ended', () => { if (active()) fail('La transmisión terminó. Pulsa volver a intentar para conectar otra vez.'); });
    a.addEventListener('pause', () => { if (active() && state === 'playing') { clearTimeout(loadTimeout); setState('paused', 'Reproducción pausada.'); } });
    setState('loading', 'Conectando con ' + current.name + '…'); mediaMetadata(); armTimeout(token);
    a.src = current.stream;
    a.play().catch(error => {
      if (!active()) return;
      fail(error.name === 'NotAllowedError' ? 'El navegador necesita que pulses reproducir para iniciar el audio.' : 'No pudimos reproducir esta señal. Revisa tu conexión y vuelve a intentar.');
    });
  }
  function togglePlayback() { if (state === 'playing') pause(); else if (state === 'loading') stop(); else play(); }
  function selectStation(id, reveal = false) {
    const station = STATIONS.find(s => s.id === id); if (!station) return;
    current = station; renderStation(); savePreferences(); play();
    if (reveal && window.matchMedia('(max-width: 760px)').matches) ui.player.scrollIntoView({ block: 'start', behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth' });
  }
  function stepStation(direction) { selectStation(STATIONS[(STATIONS.indexOf(current) + direction + STATIONS.length) % STATIONS.length].id); }
  function toggleFavorite(id) {
    if (favorites.has(id)) favorites.delete(id); else favorites.add(id);
    savePreferences(); renderFavorite(); renderList();
  }
  function renderVolume() {
    const silent = muted || volume === 0;
    ui.volume.value = String(volume); ui.volumeValue.textContent = silent ? '0%' : isIOS ? 'iOS' : Math.round(volume) + '%';
    ui.volume.style.background = `linear-gradient(to right, var(--accent) 0% ${silent ? 0 : volume}%, #454a4c ${silent ? 0 : volume}% 100%)`;
    ui.volumeIcon.setAttribute('href', silent ? '#i-mute' : '#i-volume'); ui.mute.setAttribute('aria-pressed', String(silent));
    ui.mute.setAttribute('aria-label', silent ? 'Activar sonido' : 'Silenciar');
    try { audio.volume = volume / 100; } catch { /* iOS uses hardware volume. */ }
    audio.muted = silent;
  }
  function checkSleep() {
    if (!sleepDeadline) return;
    const remaining = Math.ceil((sleepDeadline - Date.now()) / 1000);
    if (remaining <= 0) { stop('Temporizador finalizado. Que tengas un buen descanso.'); return; }
    ui.countdown.textContent = Math.floor(remaining / 60) + ':' + String(remaining % 60).padStart(2, '0');
  }
  function updateClock() {
    $('local-clock').textContent = new Intl.DateTimeFormat('es-PE', { timeZone: 'America/Lima', hour: '2-digit', minute: '2-digit', hour12: false }).format(new Date());
    $('local-clock').dateTime = new Date().toISOString();
  }
  ui.list.addEventListener('click', event => {
    const favorite = event.target.closest('[data-favorite]');
    const station = event.target.closest('[data-station]');
    if (favorite) toggleFavorite(favorite.dataset.favorite); else if (station) selectStation(station.dataset.station, true);
  });
  ui.search.addEventListener('input', renderList);
  $('station-region').addEventListener('change', event => { region = event.target.value; renderList(); });
  document.querySelectorAll('[data-filter]').forEach(button => button.addEventListener('click', () => {
    filter = button.dataset.filter;
    document.querySelectorAll('[data-filter]').forEach(b => { const active = b === button; b.classList.toggle('active', active); b.setAttribute('aria-pressed', String(active)); });
    renderList();
  }));
  ui.favorite.addEventListener('click', () => toggleFavorite(current.id));
  ui.play.addEventListener('click', togglePlayback); ui.stop.addEventListener('click', () => stop());
  $('retry-button').addEventListener('click', play);
  $('previous-station').addEventListener('click', () => stepStation(-1)); $('next-station').addEventListener('click', () => stepStation(1));
  ui.volume.addEventListener('input', () => { volume = Number(ui.volume.value); muted = false; renderVolume(); savePreferences(); });
  ui.mute.addEventListener('click', () => { if (volume === 0) { volume = 70; muted = false; } else muted = !muted; renderVolume(); });
  ui.timer.addEventListener('change', () => {
    clearTimeout(sleepTimeout);
    const minutes = Number(ui.timer.value);
    sleepDeadline = minutes ? Date.now() + minutes * 60000 : 0;
    if (minutes) sleepTimeout = setTimeout(checkSleep, minutes * 60000); else ui.countdown.textContent = '';
    checkSleep();
  });
  document.addEventListener('visibilitychange', () => { checkSleep(); updateClock(); });
  document.addEventListener('keydown', event => {
    if (event.code !== 'Space' || event.repeat || event.altKey || event.ctrlKey || event.metaKey || event.shiftKey || event.target.closest('button, a, input, select, textarea, summary, [contenteditable]')) return;
    event.preventDefault(); togglePlayback();
  });
  window.addEventListener('offline', () => { if (state === 'playing' || state === 'loading') fail('Se perdió la conexión a Internet. Al recuperarla, pulsa volver a intentar.'); });
  window.addEventListener('pagehide', () => { releaseAudio(); clearSleep(); setState('idle', 'Todo listo. Dale play.'); });
  if ('mediaSession' in navigator) {
    const handlers = { play, pause, stop: () => stop(), previoustrack: () => stepStation(-1), nexttrack: () => stepStation(1) };
    Object.entries(handlers).forEach(([action, handler]) => { try { navigator.mediaSession.setActionHandler(action, handler); } catch { /* Browser support varies. */ } });
  }
  if (isIOS) { ui.volume.disabled = true; $('mobile-volume-note').hidden = false; }
  $('station-count').textContent = String(STATIONS.length).padStart(2, '0');
  [...new Set(STATIONS.map(s => s.region).filter(Boolean))].sort((a, b) => a.localeCompare(b, 'es')).forEach(name => {
    const option = document.createElement('option'); option.value = name; option.textContent = name; $('station-region').append(option);
  });
  renderStation(); renderVolume(); updateClock();
  setInterval(() => { checkSleep(); updateClock(); }, 1000);
})();
