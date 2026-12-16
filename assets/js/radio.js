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
  const CATALOG = window.KOVAX_MUSIC_CATALOG || { genres: [], tracks: [] };
  const TRACKS = CATALOG.tracks;
  const GTA_CATALOG = window.KOVAX_GTA_CATALOG || { games: [], stations: [] };
  const GTA_STATIONS = GTA_CATALOG.stations;
  const $ = id => document.getElementById(id);
  const ui = {
    list: $('station-list'), search: $('station-search'), empty: $('empty-list'), player: $('reproductor'),
    title: $('station-title'), location: $('station-location'), frequency: $('station-frequency'), description: $('station-description'),
    tags: $('station-tags'), cover: $('station-cover'), caption: $('cover-caption'), counter: $('player-counter'), favorite: $('favorite-current'),
    play: $('play-button'), playIcon: $('play-icon'), stop: $('stop-button'), status: $('playback-status'),
    format: $('audio-format'), official: $('official-link'), mute: $('mute-button'), volumeIcon: $('volume-icon'),
    volume: $('volume-slider'), volumeValue: $('volume-value'), error: $('stream-error'), errorText: $('stream-error-text'),
    timer: $('sleep-timer'), countdown: $('sleep-countdown'), musicList: $('music-list'), musicSearch: $('music-search'),
    seek: $('music-seek'), elapsed: $('music-elapsed'), duration: $('music-duration')
  };
  const library = $('audio-library');
  const libraryToggle = $('library-toggle');
  const libraryClose = $('library-close');
  const mobileLibrary = window.matchMedia('(max-width: 760px), (max-width: 950px) and (max-height: 500px) and (pointer: coarse)');
  const libraryLabels = { radio: 'emisoras', music: 'mi colección', gta: 'el dial GTA' };
  let libraryPageScroll = 0;
  const storageKey = 'kovax-radio-v1';
  let stored = {};
  try { stored = JSON.parse(localStorage.getItem(storageKey) || '{}') || {}; } catch { /* Storage is optional. */ }
  const knownIds = (saved, items) => new Set(Array.isArray(saved) ? saved.filter(id => items.some(item => item.id === id)) : []);
  const favorites = knownIds(stored.favorites, STATIONS);
  const musicFavorites = knownIds(stored.musicFavorites, TRACKS);
  const gtaFavorites = knownIds(stored.gtaFavorites, GTA_STATIONS);
  let volume = Number.isFinite(stored.volume) ? Math.min(100, Math.max(0, stored.volume)) : 70;
  let current = STATIONS.find(s => s.id === stored.station) || STATIONS[0];
  let track = TRACKS.find(t => t.id === stored.musicTrack) || TRACKS[0];
  let gtaCurrent = GTA_STATIONS.find(s => s.id === stored.gtaStation) || GTA_STATIONS[0];
  let gtaGame = gtaCurrent?.game || 'vc', gtaFilter = 'all';
  let mode = stored.mode === 'music' && track ? 'music' : stored.mode === 'gta' && gtaCurrent ? 'gta' : 'radio';
  let muted = false, filter = 'all', region = '', musicFilter = 'all', genre = '';
  let state = 'idle', audio = $('radio-audio'), request = 0, playIntent = false;
  let driveFrame = null;
  let loadTimeout, sleepTimeout, sleepDeadline = 0;
  let shuffle = stored.shuffle === true;
  let repeat = ['off', 'all', 'one'].includes(stored.repeat) ? stored.repeat : 'off';
  let shuffleBag = [], history = [];
  const positions = new Map();
  const durations = new Map();
  if (track && Number.isFinite(stored.musicPosition) && stored.musicPosition >= 0 && stored.musicPosition < 86400) positions.set(track.id, stored.musicPosition);
  const isIOS = /iPad|iPhone|iPod/.test(navigator.userAgent) || (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1);
  const isMusic = () => mode === 'music';
  const isDrive = () => isMusic() && track?.provider === 'google-drive';
  const isGTA = () => mode === 'gta';
  const signal = () => isGTA() ? gtaCurrent : current;
  const item = () => isMusic() ? track : signal();
  const itemName = () => isMusic() ? track?.title || 'Mi música' : signal()?.name || 'GTA Radio';
  const gameName = id => GTA_CATALOG.games.find(g => g.id === id)?.name || 'GTA Radio';
  const gameLabel = id => ['iii', 'iv', 'v', 'vi'].includes(id) ? gameName(id) : gameName(id).replace(/^GTA /, '');
  const gameUnit = id => GTA_CATALOG.games.find(g => g.id === id)?.unit || 'emisoras';
  const genreName = id => CATALOG.genres.find(g => g.id === id)?.name || 'Mi música';
  const normalize = text => text.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase();
  function savePreferences() {
    try { localStorage.setItem(storageKey, JSON.stringify({ favorites: [...favorites], station: current.id, volume, mode,
      musicTrack: track?.id, musicPosition: positions.get(track?.id) || 0, musicFavorites: [...musicFavorites], shuffle, repeat,
      gtaStation: gtaCurrent?.id, gtaFavorites: [...gtaFavorites] })); } catch { /* Playback does not depend on storage. */ }
  }
  function icon(name) {
    const svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg'); svg.classList.add('icon'); svg.setAttribute('aria-hidden', 'true');
    const use = document.createElementNS('http://www.w3.org/2000/svg', 'use'); use.setAttribute('href', '#i-' + name); svg.append(use); return svg;
  }
  function restoreListFocus(root, active) {
    const key = ['station', 'favorite', 'track', 'musicFavorite', 'gtaStation', 'gtaFavorite'].find(key => active?.dataset?.[key]);
    if (!key) return;
    [...root.querySelectorAll('button')].find(button => button.dataset[key] === active.dataset[key])?.focus({ preventScroll: true });
  }
  function renderList() {
    const active = document.activeElement, query = normalize(ui.search.value.trim());
    const stations = STATIONS.filter(s => (filter !== 'favorites' || favorites.has(s.id)) && (!region || s.region === region) && normalize([s.name, s.location, s.city, s.region, s.country, s.frequency, ...s.tags].join(' ')).includes(query));
    $('station-results').textContent = stations.length === STATIONS.length ? `${STATIONS.length} emisoras para escuchar` : `${stations.length} de ${STATIONS.length} emisoras`;
    ui.list.replaceChildren(...stations.map(s => {
      const row = document.createElement('div'); row.className = 'station-row' + (current.id === s.id ? ' selected' : '');
      const choose = document.createElement('button'); choose.type = 'button'; choose.className = 'station-choice'; choose.dataset.station = s.id;
      choose.setAttribute('aria-label', 'Escuchar ' + s.name); choose.setAttribute('aria-pressed', String(current.id === s.id));
      const img = document.createElement('img'); img.src = s.image; img.alt = ''; img.width = 46; img.height = 46; img.className = 'station-art'; img.dataset.logo = s.id; img.style.setProperty('--art-bg', s.background);
      const label = document.createElement('span'); label.className = 'station-label';
      const name = document.createElement('strong'); name.textContent = s.name;
      const detail = document.createElement('small'); detail.textContent = `${s.frequency}${s.band ? ' ' + s.band : ''} · ${s.city}`;
      label.append(name, detail); choose.append(img, label);
      const favorite = document.createElement('button'); favorite.type = 'button'; favorite.className = 'station-favorite'; favorite.dataset.favorite = s.id;
      favorite.setAttribute('aria-label', `${favorites.has(s.id) ? 'Quitar' : 'Guardar'} ${s.name} ${favorites.has(s.id) ? 'de' : 'en'} favoritas`);
      favorite.setAttribute('aria-pressed', String(favorites.has(s.id))); favorite.append(icon('heart')); row.append(choose, favorite); return row;
    }));
    ui.empty.hidden = stations.length > 0;
    ui.empty.textContent = query || region ? 'No hay emisoras con estos filtros. Prueba otra búsqueda o región.' : 'Tu lista empieza con un corazón. Guarda tus emisoras favoritas.';
    restoreListFocus(ui.list, active);
  }
  function renderMusicList() {
    const active = document.activeElement, query = normalize(ui.musicSearch.value.trim());
    const visible = TRACKS.filter(t => (musicFilter !== 'favorites' || musicFavorites.has(t.id)) && (!genre || t.genre === genre) && normalize([t.title, t.subtitle, genreName(t.genre)].join(' ')).includes(query));
    $('music-results').textContent = visible.length === TRACKS.length ? `${TRACKS.length} pistas para escuchar` : `${visible.length} de ${TRACKS.length} pistas`;
    ui.musicList.replaceChildren(...visible.map(t => {
      const row = document.createElement('div'); row.className = 'station-row' + (track?.id === t.id ? ' selected' : '');
      const choose = document.createElement('button'); choose.type = 'button'; choose.className = 'station-choice'; choose.dataset.track = t.id;
      choose.setAttribute('aria-label', 'Escuchar pista: ' + t.title); choose.setAttribute('aria-pressed', String(track?.id === t.id));
      const number = document.createElement('span'); number.className = 'track-number'; number.textContent = String(TRACKS.indexOf(t) + 1).padStart(2, '0');
      if (t.artwork.includes('/music-covers/')) {
        const img = document.createElement('img'); img.src = t.artwork; img.alt = ''; img.width = 42; img.height = 42; img.loading = 'lazy'; img.decoding = 'async';
        img.addEventListener('error', () => { number.classList.remove('has-cover'); number.textContent = String(TRACKS.indexOf(t) + 1).padStart(2, '0'); }, { once: true });
        number.classList.add('has-cover'); number.replaceChildren(img);
      }
      const label = document.createElement('span'); label.className = 'station-label';
      const title = document.createElement('strong'); title.textContent = t.title;
      const subtitle = document.createElement('small'); subtitle.textContent = t.subtitle;
      label.append(title, subtitle); choose.append(number, label);
      const favorite = document.createElement('button'); favorite.type = 'button'; favorite.className = 'station-favorite'; favorite.dataset.musicFavorite = t.id;
      favorite.setAttribute('aria-label', `${musicFavorites.has(t.id) ? 'Quitar' : 'Guardar'} pista ${t.title} ${musicFavorites.has(t.id) ? 'de' : 'en'} favoritos`);
      favorite.setAttribute('aria-pressed', String(musicFavorites.has(t.id))); favorite.append(icon('heart')); row.append(choose, favorite); return row;
    }));
    $('empty-music').hidden = visible.length > 0;
    $('empty-music').textContent = query || genre ? 'No hay pistas con estos filtros. Prueba otra búsqueda.' : 'Guarda tus pistas con el corazón para encontrarlas aquí.';
    restoreListFocus(ui.musicList, active);
  }
  function renderGTAList() {
    const root = $('gta-list'), active = document.activeElement, query = normalize($('gta-search').value.trim());
    const gameStations = GTA_STATIONS.filter(s => s.game === gtaGame);
    const visible = gameStations.filter(s => (gtaFilter !== 'favorites' || gtaFavorites.has(s.id)) && normalize([s.name, s.genre, s.description, gameName(s.game)].join(' ')).includes(query));
    $('gta-results').textContent = visible.length === gameStations.length ? `${gameStations.length} ${gameUnit(gtaGame)} de ${gameName(gtaGame)}` : `${visible.length} de ${gameStations.length} ${gameUnit(gtaGame)}`;
    root.replaceChildren(...visible.map(s => {
      const row = document.createElement('div'); row.className = 'station-row' + (gtaCurrent?.id === s.id ? ' selected' : '');
      const choose = document.createElement('button'); choose.type = 'button'; choose.className = 'station-choice'; choose.dataset.gtaStation = s.id;
      choose.setAttribute('aria-label', 'Escuchar GTA: ' + s.name); choose.setAttribute('aria-pressed', String(gtaCurrent?.id === s.id));
      const img = document.createElement('img'); img.src = s.image; img.alt = ''; img.width = 46; img.height = 46; img.className = 'station-art'; img.style.setProperty('--art-bg', s.background);
      const label = document.createElement('span'); label.className = 'station-label';
      const name = document.createElement('strong'); name.textContent = s.name;
      const detail = document.createElement('small'); detail.textContent = s.genre;
      label.append(name, detail); choose.append(img, label);
      const favorite = document.createElement('button'); favorite.type = 'button'; favorite.className = 'station-favorite'; favorite.dataset.gtaFavorite = s.id;
      const saved = gtaFavorites.has(s.id);
      favorite.setAttribute('aria-label', `${saved ? 'Quitar' : 'Guardar'} GTA ${s.name} ${saved ? 'de' : 'en'} favoritas`);
      favorite.setAttribute('aria-pressed', String(saved)); favorite.append(icon('heart')); row.append(choose, favorite); return row;
    }));
    $('empty-gta').hidden = visible.length > 0;
    $('empty-gta').textContent = query ? 'No hay emisoras con esa búsqueda.' : 'Guarda tus emisoras GTA con el corazón para encontrarlas aquí.';
    restoreListFocus(root, active);
  }
  function renderFavorite() {
    const selected = isMusic() ? musicFavorites.has(track?.id) : isGTA() ? gtaFavorites.has(gtaCurrent?.id) : favorites.has(current.id);
    ui.favorite.setAttribute('aria-pressed', String(selected));
    ui.favorite.querySelector('span').textContent = selected ? 'Guardado en favoritos' : 'Guardar en favoritos';
  }
  function renderSelection() {
    const music = isMusic(), gta = isGTA(), selected = item(), station = signal(); if (!selected) return;
    ui.player.dataset.content = mode;
    const vinyl = $('vinyl-record-image');
    if ((music || gta) && !vinyl.getAttribute('src')) vinyl.src = 'assets/images/radio/vinyl-record.webp';
    ui.title.replaceChildren();
    const headings = music ? [track.title] : station.title;
    headings.forEach((part, i) => { if (i) ui.title.append(document.createTextNode(' '), document.createElement('br')); ui.title.append(document.createTextNode(part)); });
    ui.location.textContent = music ? genreName(track.genre).toUpperCase() + ' · TU COLECCIÓN' : gta ? gameName(station.game).toUpperCase() + ' · GTA RADIO' : station.location.toUpperCase();
    ui.frequency.replaceChildren(document.createTextNode(music ? genreName(track.genre) : gta ? station.genre : station.frequency + ' '));
    if (!music && !gta) { const band = document.createElement('span'); band.textContent = station.band; ui.frequency.append(band); }
    ui.description.textContent = music ? track.subtitle : station.description;
    ui.tags.replaceChildren(...(music ? ['MP3', track.kind === 'song' ? 'Canción' : 'Mix completo'] : station.tags).map(text => { const span = document.createElement('span'); span.textContent = text; return span; }));
    ui.cover.onerror = music ? () => { ui.cover.onerror = null; ui.cover.src = 'assets/images/radio/icons/kovax-radios-512.png'; ui.cover.alt = 'KOVAX Radios · Mi música'; } : null;
    ui.cover.src = music ? track.artwork : station.image; ui.cover.alt = music ? (track.artwork.includes('/music-covers/') ? 'Portada de ' + track.title : 'KOVAX Radios · Mi música') : 'Logo de ' + station.name;
    ui.cover.dataset.logo = music ? 'music' : gta ? 'gta' : station.id; ui.cover.style.setProperty('--cover-bg', music ? '#101214' : station.background);
    ui.caption.textContent = music ? 'TU COLECCIÓN. A TU RITMO.' : station.caption;
    ui.format.textContent = isDrive() ? 'GOOGLE DRIVE' : music ? 'MP3 · ARCHIVO' : station.format + (station.recording ? ' · RADIO VIRTUAL' : ' · LIVE');
    $('player-kind').textContent = music ? 'MI MÚSICA' : gta ? station.recording ? 'GTA RADIO · EMISORA VIRTUAL' : 'GTA RADIO · EN DIRECTO' : 'RADIO EN DIRECTO';
    const list = music ? TRACKS : gta ? GTA_STATIONS.filter(s => s.game === gtaGame) : STATIONS;
    ui.counter.textContent = `${String(list.indexOf(selected) + 1).padStart(2, '0')} / ${String(list.length).padStart(2, '0')}`;
    ui.official.href = music ? track.website || track.url : station.website;
    $('source-link-text').textContent = isDrive() ? 'Ver en Google Drive' : music ? 'Abrir MP3' : gta ? 'Fuente: ' + (station.provider || 'gtaradio.net') : 'Web de la emisora';
    ui.official.setAttribute('aria-label', isDrive() ? 'Abrir mix en Google Drive' : music ? 'Abrir archivo MP3 en otra pestaña' : gta ? 'Abrir ' + gameName(station.game) + ' en ' + (station.provider || 'gtaradio.net') : 'Abrir web oficial de ' + station.name + ' en otra pestaña');
    $('previous-station').setAttribute('aria-label', music ? 'Pista anterior' : 'Emisora anterior');
    $('next-station').setAttribute('aria-label', music ? 'Pista siguiente' : 'Emisora siguiente');
    $('previous-station').title = music ? 'Pista anterior' : 'Emisora anterior'; $('next-station').title = music ? 'Pista siguiente' : 'Emisora siguiente';
    ui.stop.setAttribute('aria-label', music ? 'Detener música' : 'Detener transmisión');
    ui.stop.title = music ? 'Detener música' : 'Detener transmisión';
    ui.player.dataset.provider = isDrive() ? 'google-drive' : 'native';
    $('drive-player').hidden = !isDrive(); ui.play.hidden = isDrive();
    $('volume-control').hidden = isDrive();
    $('music-progress').hidden = !music || isDrive(); $('music-options').hidden = !music || isDrive();
    $('keyboard-tip').hidden = isDrive();
    renderFavorite(); renderList(); renderMusicList(); renderGTAList(); updateProgress();
  }
  function setState(next, message) {
    state = next; ui.player.dataset.state = next;
    const playing = next === 'playing', loading = next === 'loading';
    ui.playIcon.setAttribute('href', playing ? '#i-pause' : loading ? '#i-stop' : '#i-play');
    ui.play.setAttribute('aria-label', playing ? 'Pausar ' + itemName() : loading ? 'Cancelar conexión' : 'Reproducir ' + itemName());
    ui.stop.disabled = isDrive() ? !driveFrame : !['playing', 'loading', 'paused'].includes(next);
    if (message) ui.status.textContent = message;
    if ('mediaSession' in navigator) { try { navigator.mediaSession.playbackState = playing ? 'playing' : next === 'paused' ? 'paused' : 'none'; } catch { /* Optional integration. */ } }
  }
  function rememberPosition() {
    if (audio.dataset.trackId && audio.readyState >= 1 && Number.isFinite(audio.currentTime) && !audio.ended) positions.set(audio.dataset.trackId, audio.currentTime);
  }
  function releaseAudio(remember = true) {
    if (remember) rememberPosition();
    request++; playIntent = false; clearTimeout(loadTimeout);
    unloadDrive();
    audio.pause(); audio.removeAttribute('src'); delete audio.dataset.trackId; audio.load();
  }
  function unloadDrive() {
    driveFrame?.remove(); driveFrame = null;
    $('drive-frame-host').replaceChildren(); $('drive-open').hidden = false;
  }
  function loadDrive() {
    if (!isDrive() || driveFrame) return;
    releaseAudio(); ui.error.hidden = true;
    const frame = document.createElement('iframe');
    frame.title = 'Reproductor de Google Drive: ' + track.title;
    frame.src = track.preview; frame.setAttribute('allow', 'autoplay');
    frame.referrerPolicy = 'strict-origin-when-cross-origin';
    driveFrame = frame; $('drive-frame-host').replaceChildren(frame); $('drive-open').hidden = true;
    setState('embedded', 'Usa los controles del reproductor de Google Drive.'); mediaMetadata(); savePreferences();
  }
  function clearSleep() { sleepDeadline = 0; clearTimeout(sleepTimeout); ui.timer.value = '0'; ui.countdown.textContent = ''; }
  function stop(message) {
    releaseAudio(false); if (isMusic() && track) positions.set(track.id, 0);
    clearSleep(); ui.error.hidden = true; setState('idle', message || (isMusic() ? 'Pista detenida. Puedes empezar de nuevo.' : 'Transmisión detenida. Tú decides cuándo volver.'));
    updateProgress(); savePreferences();
  }
  function pause() {
    if (isDrive()) { stop('Reproductor detenido. Vuelve a cargarlo para escuchar.'); return; }
    if (isMusic()) { playIntent = false; clearTimeout(loadTimeout); audio.pause(); rememberPosition(); }
    else releaseAudio();
    ui.error.hidden = true; setState('paused', isMusic() ? 'En pausa. Continúa donde lo dejaste.' : isGTA() && gtaCurrent.recording ? 'En pausa. Al volver, sintonizarás el punto actual de la radio virtual.' : 'En pausa. Al volver, escucharás la señal en directo.'); savePreferences();
  }
  function fail(message) {
    releaseAudio(); ui.errorText.textContent = message; ui.error.hidden = false;
    setState('error', isMusic() ? 'No se pudo cargar el MP3.' : 'No se pudo conectar con la emisora.'); updateProgress();
  }
  function armTimeout(token) {
    clearTimeout(loadTimeout);
    loadTimeout = setTimeout(() => { if (token === request && playIntent) fail(isMusic() ? 'El MP3 está tardando en responder. Revisa tu conexión o vuelve a intentarlo.' : 'La emisora está tardando en responder. Revisa tu conexión o vuelve a intentarlo.'); }, 25000);
  }
  function formatTime(value) {
    if (!Number.isFinite(value) || value < 0) return '--:--';
    const seconds = Math.floor(value), hours = Math.floor(seconds / 3600), minutes = Math.floor(seconds / 60) % 60;
    return (hours ? hours + ':' + String(minutes).padStart(2, '0') : String(minutes)) + ':' + String(seconds % 60).padStart(2, '0');
  }
  function positionState() {
    if (!('mediaSession' in navigator) || !navigator.mediaSession.setPositionState) return;
    try {
      if (isMusic() && Number.isFinite(audio.duration) && audio.duration > 0 && audio.getAttribute('src')) navigator.mediaSession.setPositionState({ duration: audio.duration, playbackRate: audio.playbackRate, position: Math.min(audio.currentTime, audio.duration) });
      else navigator.mediaSession.setPositionState();
    } catch { /* Some browsers expose only part of Media Session. */ }
  }
  function updateProgress() {
    if (!isMusic() || !track) return;
    const loaded = audio.dataset.trackId === track.id && audio.getAttribute('src');
    const duration = loaded && Number.isFinite(audio.duration) && audio.duration > 0 ? audio.duration : durations.get(track.id);
    if (loaded && Number.isFinite(audio.duration) && audio.duration > 0) durations.set(track.id, audio.duration);
    const position = loaded ? audio.currentTime : positions.get(track.id) || 0;
    ui.seek.disabled = !(loaded && Number.isFinite(duration) && duration > 0 && audio.readyState >= 1);
    ui.seek.max = String(duration || 1); ui.seek.value = String(Math.min(position, duration || position));
    ui.seek.style.setProperty('--progress', (duration ? Math.min(100, position / duration * 100) : 0) + '%');
    ui.elapsed.textContent = formatTime(position); ui.duration.textContent = formatTime(duration);
    ui.seek.setAttribute('aria-valuetext', `${formatTime(position)} de ${formatTime(duration)}`); positionState();
  }
  function seekTo(seconds) {
    if (!isMusic() || !Number.isFinite(audio.duration) || audio.duration <= 0 || !audio.getAttribute('src')) return;
    try { audio.currentTime = Math.max(0, Math.min(seconds, audio.duration)); rememberPosition(); updateProgress(); } catch { /* An unavailable range leaves playback untouched. */ }
  }
  function mediaMetadata() {
    if (!('mediaSession' in navigator)) return;
    if (isDrive()) {
      try { navigator.mediaSession.metadata = null; navigator.mediaSession.playbackState = 'none';
        for (const action of ['play','pause','stop','previoustrack','nexttrack','seekto','seekbackward','seekforward']) { try { navigator.mediaSession.setActionHandler(action, null); } catch { /* Optional action. */ } }
        navigator.mediaSession.setPositionState?.();
      } catch { /* Google Drive manages its own frame controls. */ }
      return;
    }
    try {
      for (const [action, handler] of Object.entries({ play, pause, stop: () => stop(), previoustrack: () => stepSelection(-1), nexttrack: () => stepSelection(1) })) { try { navigator.mediaSession.setActionHandler(action, handler); } catch { /* Optional action. */ } }
      const music = isMusic(), station = signal(), src = music ? track.artwork : station.image;
      if ('MediaMetadata' in window) navigator.mediaSession.metadata = new MediaMetadata({ title: music ? track.title : station.name + (station.recording ? ' · GTA Radio' : ' · En directo'), artist: music ? track.subtitle : isGTA() ? gameName(station.game) + ' · ' + station.genre : station.frequency + ' ' + station.band + ' · ' + station.location, album: music ? 'KOVAX · Mi música' : isGTA() ? 'KOVAX · GTA Radio' : 'KOVAX Radio', artwork: [{ src: new URL(src, document.baseURI).href, type: /\.jpe?g$/i.test(src) ? 'image/jpeg' : src.endsWith('.svg') ? 'image/svg+xml' : src.endsWith('.webp') ? 'image/webp' : 'image/png' }] });
      for (const [action, handler] of Object.entries({ seekto: data => seekTo(data.seekTime), seekbackward: data => seekTo(audio.currentTime - (data.seekOffset || 10)), seekforward: data => seekTo(audio.currentTime + (data.seekOffset || 10)) })) {
        try { navigator.mediaSession.setActionHandler(action, music ? handler : null); } catch { /* Unsupported action. */ }
      }
      positionState();
    } catch { /* Artwork support cannot block audio. */ }
  }
  function requestPlay(a, token) {
    playIntent = true; ui.error.hidden = true;
    setState('loading', isMusic() ? 'Cargando tu música…' : 'Conectando con ' + signal().name + '…'); armTimeout(token); mediaMetadata();
    a.play().catch(error => {
      if (token !== request || audio !== a || !playIntent) return;
      fail(error.name === 'NotAllowedError' ? 'El navegador necesita que pulses reproducir para iniciar el audio.' : isMusic() ? 'No pudimos abrir este MP3. Reintenta o comprueba el enlace de la fuente.' : 'No pudimos reproducir esta señal. Revisa tu conexión y vuelve a intentar.');
    });
  }
  function play() {
    if (!item()) return;
    if (isDrive()) { loadDrive(); return; }
    if (!navigator.onLine) { fail('Estás sin conexión. Conéctate a Internet y vuelve a intentar.'); return; }
    if (isMusic() && audio.dataset.trackId === track.id && audio.getAttribute('src') && !audio.error && !audio.ended) { requestPlay(audio, request); return; }
    releaseAudio(); ui.error.hidden = true;
    const replacement = document.createElement('audio'); replacement.id = 'radio-audio'; replacement.preload = 'none'; replacement.setAttribute('playsinline', '');
    audio.replaceWith(replacement); audio = replacement;
    const a = audio, token = request, music = isMusic(), selectedTrack = track, selectedSignal = signal();
    a.loop = isGTA() && signal().recording === true;
    if (music) a.dataset.trackId = track.id;
    try { a.volume = volume / 100; } catch { /* iOS uses hardware volume. */ }
    a.muted = muted || volume === 0;
    const active = () => token === request && audio === a;
    let broadcastSynchronized = false;
    const synchronizeBroadcast = () => {
      if (!active() || !a.loop || broadcastSynchronized || !Number.isFinite(a.duration) || a.duration <= 0) return;
      const cycle = Number.isFinite(selectedSignal.broadcastDuration) && selectedSignal.broadcastDuration > 0 ? selectedSignal.broadcastDuration : a.duration;
      const position = Math.min(Math.floor((Date.now() / 1000) % cycle), Math.max(0, a.duration - 0.25));
      try { a.currentTime = position; broadcastSynchronized = true; } catch { /* Retry when the duration becomes available. */ }
    };
    a.addEventListener('loadedmetadata', () => {
      if (!active()) return;
      if (a.loop) { synchronizeBroadcast(); return; }
      if (!music) return;
      const saved = positions.get(selectedTrack.id) || 0;
      if (saved > 0 && Number.isFinite(a.duration) && saved < a.duration - 1) { try { a.currentTime = saved; } catch { /* Resume is best effort. */ } }
      else if (saved) positions.set(selectedTrack.id, 0);
      updateProgress();
    });
    a.addEventListener('durationchange', () => { synchronizeBroadcast(); if (active() && music) updateProgress(); });
    a.addEventListener('timeupdate', () => { if (active() && music) updateProgress(); });
    a.addEventListener('playing', () => { if (!active() || !playIntent) return; clearTimeout(loadTimeout); setState('playing', music ? 'Tu música está sonando.' : a.loop ? 'Escuchando radio virtual.' : 'Escuchando en directo.'); updateProgress(); });
    a.addEventListener('waiting', () => { if (!active() || !playIntent) return; setState('loading', music ? 'Cargando audio…' : 'Recuperando la señal…'); armTimeout(token); });
    a.addEventListener('error', () => { if (!active()) return; fail(music ? 'Este MP3 no está disponible. Reintenta o abre el enlace de la fuente.' : 'La señal no está disponible en este momento. Prueba de nuevo o abre la web de la emisora.'); });
    a.addEventListener('ended', () => { if (!active()) return; if (music) handleMusicEnded(); else fail('La transmisión terminó. Pulsa volver a intentar para conectar otra vez.'); });
    a.addEventListener('pause', () => { if (active() && playIntent && !a.ended) { playIntent = false; clearTimeout(loadTimeout); rememberPosition(); setState('paused', 'Reproducción pausada.'); } });
    a.src = music ? track.url : signal().stream; requestPlay(a, token);
  }
  function togglePlayback() {
    if (state === 'playing') pause();
    else if (state === 'loading') { releaseAudio(); ui.error.hidden = true; setState('paused', 'Carga cancelada. Pulsa reproducir para continuar.'); updateProgress(); savePreferences(); }
    else play();
  }
  function labelLibraryToggle(open) {
    libraryToggle.setAttribute('aria-label', `KOVAX, ${open ? 'cerrar' : 'abrir'} ${libraryLabels[mode]}`);
  }

  function setLibraryOpen(open) {
    const root = document.documentElement;
    const wasOpen = root.classList.contains('library-drawer-open');
    open = open && mobileLibrary.matches;
    if (open && !wasOpen) {
      libraryPageScroll = window.scrollY;
      root.style.setProperty('--library-scroll-offset', `${-libraryPageScroll}px`);
    }
    libraryToggle.setAttribute('aria-expanded', String(open));
    labelLibraryToggle(open);
    root.classList.toggle('library-drawer-open', open);
    library.inert = mobileLibrary.matches && !open;
    document.querySelector('.listening-room').inert = open;
    document.querySelector('.back-link').inert = open;
    document.querySelector('.skip-link').inert = open;
    if (open) libraryClose.focus({ preventScroll: true });
    else if (wasOpen) {
      root.style.removeProperty('--library-scroll-offset');
      window.scrollTo({ top: libraryPageScroll, behavior: 'instant' });
      const focusTarget = mobileLibrary.matches ? libraryToggle : document.querySelector('.topbar a.radio-brand');
      focusTarget.focus({ preventScroll: true });
    }
    return wasOpen;
  }

  function revealPlayer(reveal) {
    if (!reveal || !mobileLibrary.matches) return;
    if (setLibraryOpen(false) && !ui.play.hidden) ui.play.focus({ preventScroll: true });
    ui.player.scrollIntoView({ block: 'start', behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth' });
  }
  function selectStation(id, reveal = false) {
    const selected = STATIONS.find(s => s.id === id); if (!selected) return;
    releaseAudio(); current = selected; renderSelection(); savePreferences(); play(); revealPlayer(reveal);
  }
  function selectGTAStation(id, reveal = false) {
    const selected = GTA_STATIONS.find(s => s.id === id && s.game === gtaGame); if (!selected) return;
    releaseAudio(); gtaCurrent = selected; renderSelection(); savePreferences(); play(); revealPlayer(reveal);
  }
  function selectGTAGame(id) {
    const first = GTA_STATIONS.find(s => s.game === id); if (!first || gtaGame === id) return;
    releaseAudio(); gtaGame = id; gtaCurrent = first; ui.error.hidden = true;
    renderMode(); setState('idle', 'Elige una emisora y dale play.'); mediaMetadata(); savePreferences();
  }
  function toggleGTAFavorite(id) {
    if (gtaFavorites.has(id)) gtaFavorites.delete(id); else gtaFavorites.add(id);
    savePreferences(); renderFavorite(); renderGTAList();
  }
  function shuffledOthers() {
    const ids = TRACKS.filter(t => t.id !== track?.id).map(t => t.id);
    for (let i = ids.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [ids[i], ids[j]] = [ids[j], ids[i]]; }
    return ids;
  }
  function selectTrack(id, reveal = false, navigation = false) {
    const selected = TRACKS.find(t => t.id === id); if (!selected) return;
    releaseAudio(); track = selected;
    if (!navigation) { shuffleBag = shuffledOthers(); history = []; }
    renderMode(); savePreferences(); play(); revealPlayer(reveal);
  }
  function nextTrack(automatic = false) {
    if (!track || !TRACKS.length) return;
    let selected;
    if (automatic && repeat === 'one') selected = track.id;
    else if (shuffle) {
      if (!shuffleBag.length) { if (automatic && repeat === 'off') { stop('Lista terminada. Puedes volver a escucharla.'); return; } shuffleBag = shuffledOthers(); }
      selected = shuffleBag.shift() || (repeat === 'all' ? track.id : undefined);
    } else {
      const index = TRACKS.indexOf(track) + 1;
      if (automatic && index === TRACKS.length && repeat === 'off') { stop('Lista terminada. Puedes volver a escucharla.'); return; }
      selected = TRACKS[index % TRACKS.length].id;
    }
    if (!selected) { stop('Lista terminada. Puedes volver a escucharla.'); return; }
    history.push(track.id); selectTrack(selected, false, true);
  }
  function previousTrack() {
    if (shuffle) { const id = history.pop(); if (id) { if (!shuffleBag.includes(track.id)) shuffleBag.unshift(track.id); selectTrack(id, false, true); return; } }
    selectTrack(TRACKS[(TRACKS.indexOf(track) - 1 + TRACKS.length) % TRACKS.length].id, false, true);
  }
  function handleMusicEnded() { positions.set(track.id, 0); nextTrack(true); }
  function stepSelection(direction) {
    if (isDrive()) selectTrack(TRACKS[(TRACKS.indexOf(track) + direction + TRACKS.length) % TRACKS.length].id, false, true);
    else if (isMusic()) { if (direction < 0) previousTrack(); else nextTrack(); }
    else if (isGTA()) {
      const stations = GTA_STATIONS.filter(s => s.game === gtaGame);
      if (stations.length) selectGTAStation(stations[(stations.indexOf(gtaCurrent) + direction + stations.length) % stations.length].id);
    } else selectStation(STATIONS[(STATIONS.indexOf(current) + direction + STATIONS.length) % STATIONS.length].id);
  }
  function toggleFavorite(id, music = false) {
    const collection = music ? musicFavorites : favorites; if (collection.has(id)) collection.delete(id); else collection.add(id);
    savePreferences(); renderFavorite(); renderList(); renderMusicList();
  }
  function renderOptions() {
    $('shuffle-button').setAttribute('aria-pressed', String(shuffle));
    const text = { off: 'No repetir', all: 'Repetir lista', one: 'Repetir pista' }[repeat];
    $('repeat-text').textContent = text; $('repeat-button').setAttribute('aria-label', text); $('repeat-button').classList.toggle('active', repeat !== 'off');
  }
  function renderMode() {
    const music = isMusic(), gta = isGTA(); document.body.dataset.mode = mode;
    document.body.dataset.gtaGame = gta ? gtaGame : '';
    $('radio-library').hidden = music || gta; $('music-library').hidden = !music; $('gta-library').hidden = !gta;
    $('music-progress').hidden = !music; $('music-options').hidden = !music;
    document.querySelectorAll('[data-mode]').forEach(button => { if (button.tagName === 'BUTTON') button.setAttribute('aria-pressed', String(button.dataset.mode === mode)); });
    $('brand-mode').textContent = music ? 'MÚSICA' : gta ? 'GTA RADIO' : 'RADIO';
    labelLibraryToggle(libraryToggle.getAttribute('aria-expanded') === 'true');
    $('welcome-eyebrow').textContent = music ? 'TU COLECCIÓN, TU MOMENTO' : gta ? 'OTRA CIUDAD, OTRA FRECUENCIA' : 'PONLE SONIDO A TU DÍA';
    $('welcome-title').replaceChildren(document.createTextNode(music ? 'Escucha a tu ' : gta ? 'Vuelve a ' : 'Encuentra tu '));
    const emphasis = document.createElement('em'); emphasis.textContent = music ? 'ritmo.' : gta ? gameLabel(gtaGame) + '.' : 'frecuencia.'; $('welcome-title').append(emphasis);
    $('welcome-description').textContent = music ? `${TRACKS.length} pistas entre canciones y mixes. Tú eliges el ritmo.` : gta ? gtaGame === 'vi' ? '30 selecciones de gtamusic.fun: emisoras, mix y pódcasts.' : `${GTA_STATIONS.filter(s => s.game === gtaGame).length} emisoras. El dial de siempre, a un play de distancia.` : 'Música, noticias y compañía. Tú eliges qué suena.';
    $('mode-note').textContent = isDrive() ? 'Pausa, avance y volumen en Drive. El cambio de pista o de modo detiene el audio.' : music ? 'Tu música. Pausa, avanza y vuelve a tus momentos.' : gta ? gtaCurrent.recording ? 'Radio virtual del catálogo no oficial de gtamusic.fun. Sincronizada con la hora y en bucle.' : 'Señal continua de gtaradio.net. Al volver, sintonizas lo que está sonando.' : 'Una señal en vivo, sin adelantar ni retroceder.';
    $('gta-game').value = gtaGame;
    $('gta-count').textContent = String(GTA_STATIONS.filter(s => s.game === gtaGame).length).padStart(2, '0');
    $('gta-game-name').textContent = gameLabel(gtaGame);
    $('gta-source').href = gtaCurrent?.website || 'https://gtaradio.net/en';
    $('gta-source').textContent = (gtaCurrent?.provider || 'gtaradio.net') + ' ↗';
    renderSelection(); renderOptions(); renderVolume();
  }
  function changeMode(next) {
    if (next === mode || !['radio', 'music', 'gta'].includes(next) || (next === 'music' && !TRACKS.length) || (next === 'gta' && !GTA_STATIONS.length)) return;
    releaseAudio(); mode = next; ui.error.hidden = true; renderMode();
    library.scrollTop = 0;
    setState('idle', isMusic() ? 'Elige una pista y dale play.' : 'Elige una emisora y dale play.'); mediaMetadata(); savePreferences();
    if (isDrive()) loadDrive();
  }
  function renderVolume() {
    const silent = muted || volume === 0;
    ui.volume.value = String(volume); ui.volumeValue.textContent = silent ? '0%' : isIOS ? 'iOS' : Math.round(volume) + '%';
    ui.volume.style.background = `linear-gradient(to right, var(--accent) 0% ${silent ? 0 : volume}%, #454a4c ${silent ? 0 : volume}% 100%)`;
    ui.volumeIcon.setAttribute('href', silent ? '#i-mute' : '#i-volume'); ui.mute.setAttribute('aria-pressed', String(silent)); ui.mute.setAttribute('aria-label', silent ? 'Activar sonido' : 'Silenciar');
    try { audio.volume = volume / 100; } catch { /* iOS uses hardware volume. */ } audio.muted = silent;
  }
  function checkSleep() {
    if (!sleepDeadline) return; const remaining = Math.ceil((sleepDeadline - Date.now()) / 1000);
    if (remaining <= 0) { stop('Temporizador finalizado. Que tengas un buen descanso.'); return; }
    ui.countdown.textContent = Math.floor(remaining / 60) + ':' + String(remaining % 60).padStart(2, '0');
  }
  function updateClock() { const now = new Date(); $('local-clock').textContent = new Intl.DateTimeFormat('es-PE', { timeZone: 'America/Lima', hour: '2-digit', minute: '2-digit', hour12: false }).format(now); $('local-clock').dateTime = now.toISOString(); }
  document.documentElement.classList.add('library-drawer-enabled');
  setLibraryOpen(false);
  libraryToggle.addEventListener('click', () => setLibraryOpen(libraryToggle.getAttribute('aria-expanded') !== 'true'));
  libraryClose.addEventListener('click', () => setLibraryOpen(false));
  $('library-backdrop').addEventListener('click', () => setLibraryOpen(false));
  mobileLibrary.addEventListener('change', () => setLibraryOpen(false));
  document.addEventListener('keydown', event => {
    if (event.key === 'Escape' && !event.defaultPrevented && libraryToggle.getAttribute('aria-expanded') === 'true') {
      event.preventDefault();
      setLibraryOpen(false);
    }
  });
  ui.list.addEventListener('click', event => { const favorite = event.target.closest('[data-favorite]'), selected = event.target.closest('[data-station]'); if (favorite) toggleFavorite(favorite.dataset.favorite); else if (selected) selectStation(selected.dataset.station, true); });
  ui.musicList.addEventListener('click', event => { const favorite = event.target.closest('[data-music-favorite]'), selected = event.target.closest('[data-track]'); if (favorite) toggleFavorite(favorite.dataset.musicFavorite, true); else if (selected) selectTrack(selected.dataset.track, true); });
  $('gta-list').addEventListener('click', event => { const favorite = event.target.closest('[data-gta-favorite]'), selected = event.target.closest('[data-gta-station]'); if (favorite) toggleGTAFavorite(favorite.dataset.gtaFavorite); else if (selected) selectGTAStation(selected.dataset.gtaStation, true); });
  $('gta-search').addEventListener('input', renderGTAList);
  $('gta-game').addEventListener('change', event => selectGTAGame(event.target.value));
  ui.search.addEventListener('input', renderList); ui.musicSearch.addEventListener('input', renderMusicList);
  $('station-region').addEventListener('change', event => { region = event.target.value; renderList(); });
  $('music-genre').addEventListener('change', event => { genre = event.target.value; renderMusicList(); });
  document.querySelectorAll('[data-filter]').forEach(button => button.addEventListener('click', () => { filter = button.dataset.filter; document.querySelectorAll('[data-filter]').forEach(b => { b.classList.toggle('active', b === button); b.setAttribute('aria-pressed', String(b === button)); }); renderList(); }));
  document.querySelectorAll('[data-music-filter]').forEach(button => button.addEventListener('click', () => { musicFilter = button.dataset.musicFilter; document.querySelectorAll('[data-music-filter]').forEach(b => { b.classList.toggle('active', b === button); b.setAttribute('aria-pressed', String(b === button)); }); renderMusicList(); }));
  document.querySelectorAll('[data-gta-filter]').forEach(button => button.addEventListener('click', () => { gtaFilter = button.dataset.gtaFilter; document.querySelectorAll('[data-gta-filter]').forEach(b => { b.classList.toggle('active', b === button); b.setAttribute('aria-pressed', String(b === button)); }); renderGTAList(); }));
  document.querySelectorAll('button[data-mode]').forEach(button => button.addEventListener('click', () => changeMode(button.dataset.mode)));
  ui.favorite.addEventListener('click', () => isGTA() ? toggleGTAFavorite(gtaCurrent.id) : toggleFavorite(item().id, isMusic()));
  ui.play.addEventListener('click', togglePlayback); ui.stop.addEventListener('click', () => stop()); $('retry-button').addEventListener('click', play);
  $('drive-open').addEventListener('click', loadDrive);
  $('previous-station').addEventListener('click', () => stepSelection(-1)); $('next-station').addEventListener('click', () => stepSelection(1));
  ui.seek.addEventListener('input', () => seekTo(Number(ui.seek.value)));
  $('shuffle-button').addEventListener('click', () => { shuffle = !shuffle; shuffleBag = shuffledOthers(); history = []; renderOptions(); savePreferences(); });
  $('repeat-button').addEventListener('click', () => { repeat = { off: 'all', all: 'one', one: 'off' }[repeat]; renderOptions(); savePreferences(); });
  ui.volume.addEventListener('input', () => { volume = Number(ui.volume.value); muted = false; renderVolume(); savePreferences(); });
  ui.mute.addEventListener('click', () => { if (volume === 0) { volume = 70; muted = false; } else muted = !muted; renderVolume(); });
  ui.timer.addEventListener('change', () => { clearTimeout(sleepTimeout); const minutes = Number(ui.timer.value); sleepDeadline = minutes ? Date.now() + minutes * 60000 : 0; if (minutes) sleepTimeout = setTimeout(checkSleep, minutes * 60000); else ui.countdown.textContent = ''; checkSleep(); });
  document.addEventListener('visibilitychange', () => { checkSleep(); updateClock(); });
  document.addEventListener('keydown', event => { if (libraryToggle.getAttribute('aria-expanded') === 'true' || isDrive() || event.code !== 'Space' || event.repeat || event.altKey || event.ctrlKey || event.metaKey || event.shiftKey || event.target.closest('button, a, input, select, textarea, summary, [contenteditable]')) return; event.preventDefault(); togglePlayback(); });
  window.addEventListener('offline', () => { if (state === 'playing' || state === 'loading') fail('Se perdió la conexión a Internet. Al recuperarla, pulsa volver a intentar.'); });
  window.addEventListener('pagehide', () => { releaseAudio(); clearSleep(); savePreferences(); setState('idle', 'Todo listo. Dale play.'); });
  if ('mediaSession' in navigator) {
    for (const [action, handler] of Object.entries({ play, pause, stop: () => stop(), previoustrack: () => stepSelection(-1), nexttrack: () => stepSelection(1) })) { try { navigator.mediaSession.setActionHandler(action, handler); } catch { /* Optional action. */ } }
  }
  if (isIOS) { ui.volume.disabled = true; $('mobile-volume-note').hidden = false; }
  $('station-count').textContent = String(STATIONS.length).padStart(2, '0'); $('music-count').textContent = String(TRACKS.length).padStart(2, '0');
  [...new Set(STATIONS.map(s => s.region).filter(Boolean))].sort((a, b) => a.localeCompare(b, 'es')).forEach(name => { const option = document.createElement('option'); option.value = name; option.textContent = name; $('station-region').append(option); });
  for (const category of CATALOG.genres) { const count = TRACKS.filter(t => t.genre === category.id).length; const option = document.createElement('option'); option.value = category.id; option.textContent = `${category.name} · ${count || 'Próximamente'}`; option.disabled = !count; $('music-genre').append(option); }
  for (const game of GTA_CATALOG.games) { const count = GTA_STATIONS.filter(s => s.game === game.id).length; const option = document.createElement('option'); option.value = game.id; option.textContent = `${game.name} · ${count ? count + ' ' + gameUnit(game.id) : 'Próximamente'}`; option.disabled = !count; $('gta-game').append(option); }
  shuffleBag = shuffledOthers(); renderMode(); renderVolume(); updateClock(); setState('idle', 'Todo listo. Dale play.');
  if (isDrive()) loadDrive();
  setInterval(() => { checkSleep(); updateClock(); }, 1000);
})();
