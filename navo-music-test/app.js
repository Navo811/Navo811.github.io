(() => {
  "use strict";
  const TRACKS = Array.isArray(window.NAVO_TRACKS) ? window.NAVO_TRACKS : [];
  const TRACK_BY_ID = Object.fromEntries(TRACKS.map(t => [t.id, t]));
  const TRACK_BY_SLUG = Object.fromEntries(TRACKS.map(t => [t.slug, t]));

  const PRESETS = [
  { id: 1, icon: "☕", name: "Кофейня", mix: [["lofi", 35], ["acoustic-guitar", 25], ["piano-solo", 20], ["ambient", 20]] },
  { id: 2, icon: "🥐", name: "Кафе и бистро", mix: [["jazz", 35], ["bossa-nova", 25], ["acoustic-guitar", 20], ["lounge", 20]] },
  { id: 3, icon: "🥖", name: "Пекарня и кондитерская", mix: [["acoustic-guitar", 30], ["bossa-nova", 25], ["piano-solo", 25], ["indie-pop", 20]] },
  { id: 4, icon: "🍽️", name: "Ресторан (дневной)", mix: [["jazz", 35], ["lounge", 30], ["bossa-nova", 20], ["neoclassical", 15]] },
  { id: 5, icon: "🍷", name: "Ресторан (вечерний)", mix: [["deep-house", 35], ["lounge", 30], ["downtempo", 20], ["jazz", 15]] },
  { id: 6, icon: "🍸", name: "Бар и паб", mix: [["soul-funk", 30], ["deep-house", 25], ["chillhop", 25], ["synthwave", 20]] },
  { id: 7, icon: "💨", name: "Кальянная и лаунж-бар", mix: [["downtempo", 35], ["deep-house", 30], ["chillout", 20], ["lounge", 15]] },
  { id: 8, icon: "🍔", name: "Фастфуд и фуд-корт", mix: [["indie-pop", 35], ["tropical-house", 30], ["soul-funk", 20], ["chillhop", 15]] },
  { id: 9, icon: "🍲", name: "Столовая и кулинария", mix: [["acoustic-guitar", 35], ["indie-pop", 25], ["tropical-house", 20], ["bossa-nova", 20]] },
  { id: 10, icon: "🛒", name: "Продуктовый магазин и супермаркет", mix: [["tropical-house", 35], ["indie-pop", 30], ["bossa-nova", 20], ["chillout", 15]] },
  { id: 11, icon: "👟", name: "Магазин одежды и обуви", mix: [["deep-house", 35], ["progressive-house", 25], ["indie-pop", 20], ["tech-house", 20]] },
  { id: 12, icon: "💎", name: "Бутик и ювелирный магазин", mix: [["neoclassical", 35], ["lounge", 30], ["chillout", 20], ["piano-solo", 15]] },
  { id: 13, icon: "✨", name: "Магазин косметики и парфюмерии", mix: [["chillout", 30], ["tropical-house", 30], ["lounge", 25], ["neoclassical", 15]] },
  { id: 14, icon: "🏬", name: "Торговый центр", mix: [["tropical-house", 30], ["lounge", 25], ["indie-pop", 25], ["chillout", 20]] },
  { id: 15, icon: "💐", name: "Цветочный магазин и шоурум", mix: [["acoustic-guitar", 30], ["neoclassical", 25], ["piano-solo", 25], ["chillout", 20]] },
  { id: 16, icon: "💇‍♀️", name: "Салон красоты", mix: [["lounge", 30], ["chillout", 30], ["deep-house", 20], ["tropical-house", 20]] },
  { id: 17, icon: "💈", name: "Барбершоп", mix: [["chillhop", 30], ["tech-house", 25], ["soul-funk", 25], ["synthwave", 20]] },
  { id: 18, icon: "💅", name: "Студия маникюра и бровей", mix: [["lofi", 30], ["chillout", 30], ["tropical-house", 20], ["lounge", 20]] },
  { id: 19, icon: "🧖‍♀️", name: "СПА-салон и массажная студия", mix: [["ambient", 45], ["piano-solo", 25], ["chillout", 20], ["neoclassical", 10]] },
  { id: 20, icon: "🏋️", name: "Фитнес-клуб и тренажёрный зал", mix: [["tech-house", 35], ["progressive-house", 30], ["deep-house", 20], ["synthwave", 15]] },
  { id: 21, icon: "🧘", name: "Студия йоги и пилатеса", mix: [["ambient", 40], ["piano-solo", 25], ["neoclassical", 20], ["chillout", 15]] },
  { id: 22, icon: "🏊", name: "Бассейн и термы", mix: [["ambient", 35], ["chillout", 30], ["downtempo", 20], ["tropical-house", 15]] },
  { id: 23, icon: "🩺", name: "Клиника и стоматология", mix: [["piano-solo", 35], ["ambient", 30], ["neoclassical", 20], ["acoustic-guitar", 15]] },
  { id: 24, icon: "💊", name: "Аптека и оптика", mix: [["chillout", 35], ["piano-solo", 25], ["acoustic-guitar", 20], ["lounge", 20]] },
  { id: 25, icon: "🏨", name: "Отель (лобби и ресепшн)", mix: [["lounge", 35], ["neoclassical", 25], ["jazz", 20], ["chillout", 20]] },
  { id: 26, icon: "💻", name: "Офис и коворкинг", mix: [["lofi", 35], ["chillhop", 25], ["ambient", 20], ["downtempo", 20]] },
  { id: 27, icon: "🏦", name: "Банк и клиентский офис", mix: [["neoclassical", 30], ["lounge", 30], ["piano-solo", 25], ["jazz", 15]] },
  { id: 28, icon: "🚗", name: "Автосалон и автосервис (зона ожидания)", mix: [["synthwave", 30], ["deep-house", 30], ["lounge", 25], ["progressive-house", 15]] },
  { id: 29, icon: "⛽", name: "АЗС (магазин и кафе при заправке)", mix: [["indie-pop", 30], ["synthwave", 25], ["tropical-house", 25], ["chillhop", 20]] },
  { id: 30, icon: "🧸", name: "Детский центр и игровая комната", mix: [["indie-pop", 35], ["acoustic-guitar", 25], ["tropical-house", 25], ["bossa-nova", 15]] }
  ];

  const SHORT_GENRE = {
    "lofi": "Лоу-фай", "lounge": "Лаунж", "chillout": "Чиллаут", "deep-house": "Дип-хаус",
    "tropical-house": "Тропикал-хаус", "tech-house": "Тех-хаус", "progressive-house": "Прогрессив",
    "downtempo": "Даунтемпо", "ambient": "Эмбиент", "jazz": "Джаз", "bossa-nova": "Босса-нова",
    "chillhop": "Чиллхоп", "soul-funk": "Соул / Фанк", "neoclassical": "Неоклассика",
    "piano-solo": "Пиано-соло", "acoustic-guitar": "Акустика", "indie-pop": "Инди-поп", "synthwave": "Синтвейв"
  };

  const COVER_GRADIENTS = [
    "linear-gradient(135deg,#D6F25C,#7C5CFF)",
    "linear-gradient(135deg,#7C5CFF,#38BDF8)",
    "linear-gradient(135deg,#F472B6,#7C5CFF)",
    "linear-gradient(135deg,#D6F25C,#22D3EE)",
    "linear-gradient(135deg,#FBBF24,#F472B6)",
    "linear-gradient(135deg,#34D399,#38BDF8)"
  ];
  const COVER_CONIC = [
    "conic-gradient(from 210deg,#D6F25C,#7C5CFF,#38BDF8,#D6F25C)",
    "conic-gradient(from 210deg,#7C5CFF,#38BDF8,#F472B6,#7C5CFF)",
    "conic-gradient(from 210deg,#F472B6,#7C5CFF,#D6F25C,#F472B6)",
    "conic-gradient(from 210deg,#D6F25C,#22D3EE,#7C5CFF,#D6F25C)",
    "conic-gradient(from 210deg,#FBBF24,#F472B6,#7C5CFF,#FBBF24)",
    "conic-gradient(from 210deg,#34D399,#38BDF8,#D6F25C,#34D399)"
  ];

  // Треки лежат в репозитории navo-music-test. На превью (Navo811.github.io/navo-music-test/)
  // папки tracks/ нет, поэтому сначала пробуем CDN jsDelivr (отдаёт CORS *), затем raw, затем локальный путь.
  const CDN_BASE = "https://cdn.jsdelivr.net/gh/Navo811/navo-music-test@main/tracks/";
  const RAW_BASE = "https://raw.githubusercontent.com/Navo811/navo-music-test/main/tracks/";
  function trackFile(track) {
    const rel = track.relative_path || "";
    return rel.split("/").pop() || (String(track.num).padStart(2, "0") + "_" + track.slug + ".mp3");
  }
  function trackSources(track) {
    return [CDN_BASE + trackFile(track), RAW_BASE + trackFile(track), track.relative_path];
  }

  // ===================== Хранилище =====================
  function loadJSON(key, fallback) {
    try { const v = JSON.parse(localStorage.getItem(key)); return v == null ? fallback : v; } catch (e) { return fallback; }
  }
  function saveJSON(key, val) { try { localStorage.setItem(key, JSON.stringify(val)); } catch (e) {} }

  let venueId = localStorage.getItem("navo_venue_id") || "NAVO-POINT-01";
  let logs = loadJSON("navo_playback_logs", []);
  if (!Array.isArray(logs)) logs = [];
  let likes = new Set(loadJSON("navo_likes", []));
  let dislikes = new Set(loadJSON("navo_dislikes", []));
  let lastPresetId = Number(localStorage.getItem("navo_last_preset") || 1) || 1;
  let sessionCount = 0;

  // ===================== Состояние плеера =====================
  let queue = [];            // массив id треков
  let currentIndex = -1;
  let source = null;         // { type: 'preset'|'genre'|'all'|'favorites', id, name }
  let shuffle = localStorage.getItem("navo_shuffle") === "1";
  let repeat = localStorage.getItem("navo_repeat") || "all"; // off | all | one
  let volume = Number(localStorage.getItem("navo_volume") ?? 0.85);
  if (!Number.isFinite(volume)) volume = 0.85;
  let muted = false;
  let sourceIdx = 0;         // индекс источника URL текущего трека
  let hasStarted = false;

  const $ = (id) => document.getElementById(id);
  const audio = $("audioEl");
  audio.crossOrigin = "anonymous";

  const currentTrack = () => (currentIndex >= 0 && queue[currentIndex]) ? TRACK_BY_ID[queue[currentIndex]] : null;
  const isDisliked = (id) => dislikes.has(id);

  // ===================== Web Audio: EQ + компрессор + громкость/фейды =====================
  const EQ_FREQS = [60, 230, 910, 3600, 14000];
  const EQ_LABELS = ["60 Гц", "230 Гц", "910 Гц", "3,6 кГц", "14 кГц"];
  const EQ_PRESETS = {
    balance: { name: "Баланс (Кафе)", gains: [1.5, 0.5, 0, -1, -1.5], comp: true },
    lounge:  { name: "Тёплый лаунж", gains: [2, 2, 1, -2, -4], comp: true },
    bass:    { name: "Глубокий бас", gains: [5.5, 3, -1, 0.5, 1], comp: true },
    soft:    { name: "Мягкий фон", gains: [-2, 0, -1, -3, -5], comp: true },
    fitness: { name: "Фитнес / Чёткий", gains: [3, -1.5, 1, 3, 2.5], comp: true },
    flat:    { name: "Без обработки (Flat)", gains: [0, 0, 0, 0, 0], comp: false }
  };
  let eq = loadJSON("navo_eq", null);
  if (!eq || !Array.isArray(eq.gains) || eq.gains.length !== 5) {
    eq = { preset: "balance", gains: EQ_PRESETS.balance.gains.slice(), comp: true };
  }
  let fadeEnabled = localStorage.getItem("navo_fade") !== "0";
  const saveEq = () => saveJSON("navo_eq", eq);

  const FADE_IN = 0.8;
  const FADE_OUT = 3.0;

  let audioCtx = null, mediaSrc = null, filters = [], compressor = null, masterGain = null;
  let webAudioOK = false, webAudioFailed = false;
  let fadeLevel = 1;          // 0..1 — огибающая фейда
  let fadeTimer = null, fadeOutActive = false, advancing = false;
  let fallbackFadeRAF = null;

  function effectiveVolume() { return muted ? 0 : Math.max(0, Math.min(1, volume)); }

  function initWebAudio() {
    if (webAudioOK || webAudioFailed) return;
    const Ctx = window.AudioContext || window.webkitAudioContext;
    if (!Ctx) { webAudioFailed = true; return; }
    try {
      audioCtx = new Ctx();
      mediaSrc = audioCtx.createMediaElementSource(audio);
      filters = EQ_FREQS.map((f, i) => {
        const bq = audioCtx.createBiquadFilter();
        bq.type = i === 0 ? "lowshelf" : (i === EQ_FREQS.length - 1 ? "highshelf" : "peaking");
        bq.frequency.value = f;
        if (bq.type === "peaking") bq.Q.value = 1.0;
        bq.gain.value = eq.gains[i];
        return bq;
      });
      compressor = audioCtx.createDynamicsCompressor();
      masterGain = audioCtx.createGain();
      let node = mediaSrc;
      filters.forEach(f => { node.connect(f); node = f; });
      node.connect(compressor);
      compressor.connect(masterGain);
      masterGain.connect(audioCtx.destination);
      webAudioOK = true;
      applyEq();
      applyOutputGain(true);
    } catch (e) {
      console.warn("Web Audio недоступен, fallback:", e);
      webAudioFailed = true;
      webAudioOK = false;
    }
  }

  function resumeCtx() {
    if (!audioCtx && !webAudioFailed) initWebAudio();
    if (audioCtx && audioCtx.state !== "running") {
      try { audioCtx.resume().catch(() => {}); } catch (e) {}
    }
  }

  function applyEq() {
    if (webAudioOK) {
      const t = audioCtx.currentTime;
      filters.forEach((f, i) => { try { f.gain.setTargetAtTime(eq.gains[i], t, 0.03); } catch (e) { f.gain.value = eq.gains[i]; } });
      // Компрессор выключен: ratio 1 и порог 0 дБ — сигнал проходит без сжатия
      const set = (p, v) => { try { compressor[p].setTargetAtTime(v, t, 0.05); } catch (e) { compressor[p].value = v; } };
      if (eq.comp) {
        set("threshold", -20); set("knee", 24); set("ratio", 3.5); set("attack", 0.006); set("release", 0.28);
      } else {
        set("threshold", 0); set("knee", 0); set("ratio", 1); set("attack", 0.003); set("release", 0.25);
      }
    }
    renderEq();
  }

  // Итоговая громкость = пользовательская громкость × огибающая фейда
  function applyOutputGain(immediate) {
    const target = effectiveVolume() * fadeLevel;
    if (webAudioOK && masterGain) {
      const t = audioCtx.currentTime;
      try {
        masterGain.gain.cancelScheduledValues(t);
        if (immediate) masterGain.gain.setValueAtTime(target, t);
        else { masterGain.gain.setValueAtTime(masterGain.gain.value, t); masterGain.gain.linearRampToValueAtTime(target, t + 0.05); }
      } catch (e) { masterGain.gain.value = target; }
    } else {
      audio.volume = Math.max(0, Math.min(1, target));
    }
  }

  function setFadeLevel(v, rampSec) {
    fadeLevel = Math.max(0, Math.min(1, v));
    if (webAudioOK && masterGain && rampSec > 0) {
      const t = audioCtx.currentTime;
      const target = effectiveVolume() * fadeLevel;
      try {
        masterGain.gain.cancelScheduledValues(t);
        masterGain.gain.setValueAtTime(masterGain.gain.value, t);
        masterGain.gain.linearRampToValueAtTime(target, t + rampSec);
      } catch (e) { masterGain.gain.value = target; }
    } else if (!webAudioOK && rampSec > 0) {
      fallbackRamp(effectiveVolume() * fadeLevel, rampSec);
    } else {
      applyOutputGain(true);
    }
  }

  function fallbackRamp(target, sec) {
    if (fallbackFadeRAF) cancelAnimationFrame(fallbackFadeRAF);
    const start = audio.volume, t0 = performance.now(), dur = sec * 1000;
    const step = (now) => {
      const k = Math.min(1, (now - t0) / dur);
      audio.volume = Math.max(0, Math.min(1, start + (target - start) * k));
      if (k < 1) fallbackFadeRAF = requestAnimationFrame(step); else fallbackFadeRAF = null;
    };
    fallbackFadeRAF = requestAnimationFrame(step);
  }

  function startFadeIn() {
    fadeOutActive = false;
    if (!fadeEnabled) { setFadeLevel(1, 0); return; }
    setFadeLevel(0, 0);
    // следующий кадр — чтобы 0 успел примениться
    setTimeout(() => { if (!fadeOutActive) setFadeLevel(1, FADE_IN); }, 30);
  }

  function clearFadeTimer() { if (fadeTimer) { clearTimeout(fadeTimer); fadeTimer = null; } }

  // Вызывается на timeupdate: следит за концом трека, делает плавный fade-out
  // и переключает трек чуть раньше физического конца, чтобы не было щелчка/обрыва.
  function handleProgress() {
    const dur = audio.duration;
    if (!Number.isFinite(dur) || dur <= 0 || audio.paused) return;
    const remaining = dur - audio.currentTime;
    const hint = $("fadeHint");
    if (fadeEnabled && remaining <= FADE_OUT + 0.05 && remaining > 0.05) {
      if (!fadeOutActive) {
        fadeOutActive = true;
        setFadeLevel(0, Math.max(0.2, remaining - 0.05));
      }
      hint.textContent = "плавное завершение";
    } else if (fadeOutActive && remaining > FADE_OUT + 0.5) {
      // перемотали назад
      fadeOutActive = false;
      setFadeLevel(1, 0.3);
      hint.textContent = "";
    } else if (!fadeOutActive) {
      hint.textContent = "";
    }
    if (remaining <= 0.12 && !advancing) {
      advancing = true;
      onTrackFinished();
    }
  }

  // ===================== Очередь =====================
  function presetQueue(preset) {
    // Треки пресета по убыванию доли mix, без повторов — плейлист читается как обычный список
    return preset.mix.slice().sort((a, b) => b[1] - a[1])
      .map(([slug]) => TRACK_BY_SLUG[slug]).filter(Boolean).map(t => t.id);
  }

  function firstPlayableIndex(list, preferredId) {
    if (preferredId) {
      const i = list.indexOf(preferredId);
      if (i >= 0 && !isDisliked(preferredId)) return i;
    }
    for (let i = 0; i < list.length; i++) if (!isDisliked(list[i])) return i;
    return -1;
  }

  function startSource(src, list, preferredId, openPlayer) {
    let playable = list.filter(id => !isDisliked(id));
    if (!playable.length) {
      toast("Все треки этой подборки в дизлайках. Сбросить можно в «Документы».");
      return;
    }
    source = src;
    queue = list.slice();
    if (shuffle) queue = shuffled(queue, preferredId);
    let idx = firstPlayableIndex(queue, preferredId);
    if (idx < 0) idx = 0;
    if (src.type === "preset") { lastPresetId = src.id; localStorage.setItem("navo_last_preset", String(src.id)); }
    playIndex(idx);
    if (openPlayer !== false) showScreen("player");
  }

  function shuffled(list, keepFirstId) {
    const arr = list.slice();
    for (let i = arr.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [arr[i], arr[j]] = [arr[j], arr[i]]; }
    if (keepFirstId) { const k = arr.indexOf(keepFirstId); if (k > 0) { arr.splice(k, 1); arr.unshift(keepFirstId); } }
    return arr;
  }

  function startPreset(preset, openPlayer) {
    startSource({ type: "preset", id: preset.id, name: preset.name }, presetQueue(preset), null, openPlayer);
  }
  function startGenre(track, openPlayer) {
    // Жанр: выбранный трек, дальше — остальные жанры каталога
    const ids = [track.id].concat(TRACKS.filter(t => t.id !== track.id).map(t => t.id));
    startSource({ type: "genre", id: track.slug, name: "Жанр: " + (SHORT_GENRE[track.slug] || track.genre) }, ids, track.id, openPlayer);
  }
  function startFavorites(openPlayer) {
    const ids = TRACKS.filter(t => likes.has(t.id)).map(t => t.id);
    if (!ids.length) { toast("Пока нет любимых треков — поставьте ♥ в плеере"); return; }
    startSource({ type: "favorites", id: "fav", name: "Любимые треки" }, ids, null, openPlayer);
  }

  // ===================== Воспроизведение =====================
  function playIndex(idx, opts) {
    opts = opts || {};
    if (idx < 0 || idx >= queue.length) return;
    const track = TRACK_BY_ID[queue[idx]];
    if (!track) return;
    resumeCtx();
    currentIndex = idx;
    sourceIdx = 0;
    advancing = false;
    clearFadeTimer();
    hasStarted = true;
    const srcs = trackSources(track);
    audio.src = srcs[0];
    startFadeIn();
    const p = audio.play();
    if (p && p.catch) p.catch(() => {});
    if (!opts.noLog) recordPlayLog(track);
    renderAll();
  }

  function tryNextSource() {
    const track = currentTrack();
    if (!track) return;
    const srcs = trackSources(track);
    sourceIdx++;
    if (sourceIdx < srcs.length) {
      audio.src = srcs[sourceIdx];
      audio.play().catch(() => {});
    } else {
      toast("Не удалось загрузить трек. Проверьте интернет.");
    }
  }

  function ensureQueue() {
    if (queue.length) return true;
    const preset = PRESETS.find(p => p.id === lastPresetId) || PRESETS[0];
    source = { type: "preset", id: preset.id, name: preset.name };
    queue = presetQueue(preset);
    if (shuffle) queue = shuffled(queue);
    currentIndex = firstPlayableIndex(queue);
    return queue.length > 0;
  }

  function nextPlayable(from, dir) {
    const n = queue.length;
    if (!n) return -1;
    for (let step = 1; step <= n; step++) {
      const i = ((from + dir * step) % n + n) % n;
      if (!isDisliked(queue[i])) return i;
    }
    return -1;
  }

  function nextTrack(userAction) {
    if (!ensureQueue()) return;
    if (currentIndex < 0) { const i = firstPlayableIndex(queue); if (i >= 0) playIndex(i); return; }
    if (shuffle && queue.length > 1) {
      const candidates = queue.map((id, i) => i).filter(i => i !== currentIndex && !isDisliked(queue[i]));
      if (candidates.length) { playIndex(candidates[Math.floor(Math.random() * candidates.length)]); return; }
    }
    const n = queue.length;
    // конец плейлиста при repeat=off — останавливаемся (кроме ручного нажатия)
    if (!userAction && repeat === "off") {
      const rest = queue.slice(currentIndex + 1).some(id => !isDisliked(id));
      if (!rest) { audio.pause(); audio.currentTime = 0; setFadeLevel(1, 0); renderAll(); return; }
    }
    const i = nextPlayable(currentIndex, 1);
    if (i < 0) { toast("Все треки плейлиста в дизлайках"); return; }
    playIndex(i);
  }

  function prevTrack() {
    if (!ensureQueue()) return;
    if (audio.currentTime > 3) { audio.currentTime = 0; if (fadeOutActive) { fadeOutActive = false; setFadeLevel(1, 0.3); } return; }
    const i = nextPlayable(currentIndex < 0 ? 0 : currentIndex, -1);
    if (i >= 0) playIndex(i);
  }

  function onTrackFinished() {
    clearFadeTimer();
    if (repeat === "one" && currentTrack() && !isDisliked(currentTrack().id)) {
      audio.currentTime = 0;
      advancing = false;
      startFadeIn();
      audio.play().catch(() => {});
      recordPlayLog(currentTrack());
      return;
    }
    nextTrack(false);
  }

  function togglePlay() {
    resumeCtx();
    if (!currentTrack()) {
      if (!ensureQueue()) return;
      const i = currentIndex >= 0 && !isDisliked(queue[currentIndex]) ? currentIndex : firstPlayableIndex(queue);
      if (i >= 0) playIndex(i);
      return;
    }
    if (audio.paused) {
      if (audio.ended || (Number.isFinite(audio.duration) && audio.duration - audio.currentTime < 0.2)) audio.currentTime = 0;
      if (fadeOutActive || fadeLevel < 1) { fadeOutActive = false; setFadeLevel(1, 0.4); }
      audio.play().catch(() => {});
    } else {
      audio.pause();
    }
  }

  // ===================== Лайки / дизлайки =====================
  function persistRatings() { saveJSON("navo_likes", [...likes]); saveJSON("navo_dislikes", [...dislikes]); }

  function toggleLike(id) {
    if (!id) return;
    if (likes.has(id)) { likes.delete(id); toast("Убрано из любимых"); }
    else { likes.add(id); dislikes.delete(id); toast("Добавлено в любимые ♥"); }
    persistRatings();
    renderAll();
  }

  function toggleDislike(id) {
    if (!id) return;
    if (dislikes.has(id)) { dislikes.delete(id); persistRatings(); toast("Дизлайк снят"); renderAll(); return; }
    dislikes.add(id); likes.delete(id); persistRatings();
    const cur = currentTrack();
    toast("Трек скрыт из эфира");
    if (cur && cur.id === id) {
      const wasPlaying = !audio.paused;
      const i = nextPlayable(currentIndex, 1);
      if (i >= 0 && i !== currentIndex) {
        playIndex(i);
        if (!wasPlaying) audio.pause();
      } else {
        audio.pause();
      }
    }
    renderAll();
  }

  // ===================== Логи =====================
  function recordPlayLog(track) {
    const now = new Date();
    logs.unshift({
      date: now.toLocaleDateString("ru-RU"),
      time: now.toLocaleTimeString("ru-RU", { hour: "2-digit", minute: "2-digit", second: "2-digit" }),
      iso: now.toISOString(),
      trackId: track.id, title: track.title, genre: track.genre,
      preset: source ? source.name : "—", venueId
    });
    if (logs.length > 1000) logs = logs.slice(0, 1000);
    saveJSON("navo_playback_logs", logs);
    sessionCount++;
    renderLogs();
  }

  function exportLogs() {
    const rows = [["Дата", "Время", "ID трека", "Название", "Жанр", "Пресет", "ID точки"]];
    logs.forEach(l => rows.push([l.date, l.time, l.trackId, l.title, l.genre, l.preset, l.venueId]));
    const csv = "\uFEFF" + rows.map(r => r.map(v => '"' + String(v || "").replace(/"/g, '""') + '"').join(",")).join("\n");
    const blob = new Blob([csv], { type: "text/csv;charset=utf-8;" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url; a.download = "navo_playback_log_" + venueId + ".csv";
    document.body.appendChild(a); a.click(); a.remove();
    setTimeout(() => URL.revokeObjectURL(url), 2000);
  }

  // ===================== Тех. раздел: Логи | Документы =====================
  let techPane = localStorage.getItem("navo_tech_pane") === "docs" ? "docs" : "logs";
  function setTechPane(pane) {
    techPane = pane === "docs" ? "docs" : "logs";
    localStorage.setItem("navo_tech_pane", techPane);
    document.querySelectorAll("[data-tech]").forEach(b => b.classList.toggle("active", b.dataset.tech === techPane));
    $("techPaneLogs").classList.toggle("hidden", techPane !== "logs");
    $("techPaneDocs").classList.toggle("hidden", techPane !== "docs");
  }

  // ===================== Навигация =====================
  const SCREENS = { home: "Главная", catalog: "Каталог", player: "Плеер", eq: "Эквалайзер", tech: "Тех. раздел" };
  let activeScreen = "home";
  function showScreen(name) {
    if (name === "logs" || name === "docs") { setTechPane(name); name = "tech"; }
    if (!SCREENS[name]) name = "home";
    activeScreen = name;
    document.querySelectorAll(".screen").forEach(s => s.classList.toggle("active", s.dataset.screen === name));
    document.querySelectorAll(".nav-item").forEach(b => b.classList.toggle("active", b.dataset.tab === name));
    $("topbarScreen").textContent = SCREENS[name];
    try { history.replaceState(null, "", "#" + name); } catch (e) {}
    window.scrollTo(0, 0);
    updateMini();
  }

  let toastTimer = null;
  function toast(msg) {
    const t = $("toast");
    t.textContent = msg; t.classList.remove("hidden");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => t.classList.add("hidden"), 2200);
  }

  function fmtTime(sec) {
    if (!Number.isFinite(sec) || sec < 0) return "0:00";
    const m = Math.floor(sec / 60), s = Math.floor(sec % 60);
    return m + ":" + String(s).padStart(2, "0");
  }
  const esc = (s) => String(s == null ? "" : s).replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const genreShort = (t) => SHORT_GENRE[t.slug] || t.genre;
  const grad = (t) => COVER_GRADIENTS[(t.num - 1) % COVER_GRADIENTS.length];
  const presetById = (id) => PRESETS.find(p => p.id === id);
  const ICON_HEART = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"/></svg>';
  const ICON_DOWN = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M10 15v4a3 3 0 0 0 3 3l4-9V2H5.72a2 2 0 0 0-2 1.7l-1.38 9a2 2 0 0 0 2 2.3zm7-13h2.67A2.31 2.31 0 0 1 22 4v7a2.31 2.31 0 0 1-2.33 2H17"/></svg>';

  // ===================== Рендер =====================
  function renderAll() {
    renderHome(); renderCatalog(); renderPlayer(); renderLogs(); renderDocs(); updateMini();
  }

  function renderHome() {
    const cur = currentTrack();
    const lp = presetById(lastPresetId) || PRESETS[0];
    $("currentVenueIcon").textContent = lp.icon;
    $("currentVenueName").textContent = lp.name;
    if (cur) {
      $("heroTitle").textContent = (audio.paused ? "На паузе: " : "В эфире: ") + (source ? source.name : cur.title);
      $("heroDesc").textContent = cur.title + " · " + genreShort(cur) + " · точка " + venueId;
      $("quickStartLabel").textContent = audio.paused ? "Продолжить эфир" : "Открыть плеер";
    } else {
      $("heroTitle").textContent = "Добро пожаловать в Navo";
      $("heroDesc").textContent = "Выберите заведение — и эфир запустится сам, с плавными переходами между треками.";
      $("quickStartLabel").textContent = "Запустить эфир · " + lp.name;
    }
    const favIds = TRACKS.filter(t => likes.has(t.id));
    $("favBanner").classList.toggle("hidden", !favIds.length);
    $("favBannerCount").textContent = favIds.length + " " + plural(favIds.length, "трек", "трека", "треков");

    const popular = [1, 2, 5, 6, 11, 16, 20, 25];
    $("homeVenueGrid").innerHTML = popular.map(id => {
      const p = presetById(id);
      const active = source && source.type === "preset" && source.id === p.id;
      return '<button class="venue-card' + (active ? " active" : "") + '" data-preset="' + p.id + '">' +
        '<span class="vc-icon">' + p.icon + '</span><span class="vc-name">' + esc(p.name) + '</span>' +
        '<span class="vc-sub">' + p.mix.map(([s]) => SHORT_GENRE[s]).slice(0, 2).join(" · ") + '</span></button>';
    }).join("");

    $("homeGenreChips").innerHTML = TRACKS.map(t =>
      '<button class="chip" data-genre="' + esc(t.id) + '"><i style="background:' + grad(t) + '"></i>' + esc(genreShort(t)) + '</button>'
    ).join("");
  }

  function plural(n, a, b, c) {
    const n10 = n % 10, n100 = n % 100;
    if (n10 === 1 && n100 !== 11) return a;
    if (n10 >= 2 && n10 <= 4 && (n100 < 10 || n100 >= 20)) return b;
    return c;
  }

  let catalogSeg = "venues";
  let searchQuery = "";
  function renderCatalog() {
    document.querySelectorAll(".seg").forEach(s => s.classList.toggle("active", s.dataset.seg === catalogSeg));
    $("favSegCount").textContent = likes.size;
    const q = searchQuery.trim().toLowerCase();
    const match = (...parts) => !q || parts.join(" ").toLowerCase().includes(q);
    const list = $("catalogList");
    const cur = currentTrack();

    if (catalogSeg === "venues") {
      const items = PRESETS.filter(p => match(p.name, p.mix.map(([s]) => SHORT_GENRE[s]).join(" ")));
      list.innerHTML = items.length ? items.map(p => {
        const active = source && source.type === "preset" && source.id === p.id;
        return '<button class="row' + (active ? " active" : "") + '" data-preset="' + p.id + '">' +
          '<span class="row-art">' + p.icon + '</span>' +
          '<span class="row-main"><span class="row-title">' + esc(p.name) + (active && cur && !audio.paused ? ' <span class="now-bars"><i></i><i></i><i></i></span>' : "") + '</span>' +
          '<span class="row-sub">' + esc(p.mix.map(([s, w]) => SHORT_GENRE[s] + " " + w + "%").join(" · ")) + '</span></span>' +
          '<span class="row-side"><span class="row-play">▶</span></span></button>';
      }).join("") : '<div class="empty">Ничего не найдено</div>';
    } else if (catalogSeg === "genres") {
      const items = TRACKS.filter(t => match(t.genre, t.title, genreShort(t), t.id));
      list.innerHTML = items.length ? items.map(t => {
        const active = cur && cur.id === t.id;
        return '<div class="row' + (active ? " active" : "") + (isDisliked(t.id) ? " disliked" : "") + '">' +
          '<button class="row-art round" style="background:' + grad(t) + '" data-genre="' + t.id + '">' + String(t.num).padStart(2, "0") + '</button>' +
          '<button class="row-main" data-genre="' + t.id + '"><span class="row-title">' + esc(genreShort(t)) + (active && !audio.paused ? ' <span class="now-bars"><i></i><i></i><i></i></span>' : "") + (likes.has(t.id) ? ' <span style="color:var(--red)">♥</span>' : "") + '</span>' +
          '<span class="row-sub">' + esc(t.title) + " · " + fmtTime(t.duration_sec) + (isDisliked(t.id) ? " · в дизлайках" : "") + '</span></button>' +
          '<span class="row-side"><button class="mini-react' + (likes.has(t.id) ? " liked" : "") + '" data-like="' + t.id + '" aria-label="Лайк">' + ICON_HEART.replace("<svg ", '<svg ' + (likes.has(t.id) ? 'fill="currentColor" ' : "")) + '</button>' +
          '<button class="row-play" data-genre="' + t.id + '">▶</button></span></div>';
      }).join("") : '<div class="empty">Ничего не найдено</div>';
    } else {
      const items = TRACKS.filter(t => likes.has(t.id) && match(t.genre, t.title));
      let html = "";
      if (likes.size) {
        html += '<button class="btn-lime btn-block" data-fav-play="1" style="margin-bottom:6px">▶ Играть любимые (' + likes.size + ')</button>';
      }
      html += items.length ? items.map(t => {
        const active = cur && cur.id === t.id;
        return '<div class="row' + (active ? " active" : "") + '">' +
          '<span class="row-art round" style="background:' + grad(t) + '">' + String(t.num).padStart(2, "0") + '</span>' +
          '<button class="row-main" data-fav-track="' + t.id + '"><span class="row-title">' + esc(t.title) + '</span>' +
          '<span class="row-sub">' + esc(genreShort(t)) + " · " + fmtTime(t.duration_sec) + '</span></button>' +
          '<span class="row-side"><button class="mini-react liked" data-like="' + t.id + '" aria-label="Убрать лайк">' + ICON_HEART.replace("<svg ", '<svg fill="currentColor" ') + '</button></span></div>';
      }).join("") : '<div class="empty">' + (likes.size ? "Ничего не найдено" : "Пока пусто.<br>Нажмите ♥ в плеере или в списке жанров — трек появится здесь.") + '</div>';
      if (dislikes.size) {
        html += '<div class="section-head"><h2>Скрытые (дизлайк) <small>' + dislikes.size + '</small></h2><button class="link-btn" data-reset-dislikes="1">Сбросить</button></div>';
        html += TRACKS.filter(t => dislikes.has(t.id)).map(t =>
          '<div class="row disliked"><span class="row-art round" style="background:' + grad(t) + '">' + String(t.num).padStart(2, "0") + '</span>' +
          '<span class="row-main"><span class="row-title">' + esc(t.title) + '</span><span class="row-sub">' + esc(genreShort(t)) + ' · не попадает в эфир</span></span>' +
          '<span class="row-side"><button class="mini-react disliked" data-dislike="' + t.id + '" aria-label="Снять дизлайк">' + ICON_DOWN + '</button></span></div>'
        ).join("");
      }
      list.innerHTML = html;
    }
  }

  let seeking = false;
  function renderPlayer() {
    const cur = currentTrack();
    const playing = !audio.paused && !!cur;
    $("screen-player").classList.toggle("playing", playing);
    document.querySelector('.nav-item[data-tab="player"]').classList.toggle("spinning", playing);
    $("playIcon").classList.toggle("hidden", playing);
    $("pauseIcon").classList.toggle("hidden", !playing);
    document.querySelectorAll(".mini-play-icon").forEach(e => e.classList.toggle("hidden", playing));
    document.querySelectorAll(".mini-pause-icon").forEach(e => e.classList.toggle("hidden", !playing));

    if (cur) {
      $("nowTitle").textContent = cur.title;
      $("nowGenre").textContent = genreShort(cur);
      $("nowPreset").textContent = source ? source.name : "—";
      $("playerSource").textContent = source ? source.name : "—";
      const p = source && source.type === "preset" ? presetById(source.id) : null;
      $("coverEmoji").textContent = p ? p.icon : "🎵";
      $("playerCover").style.background = COVER_CONIC[(cur.num - 1) % COVER_CONIC.length];
      $("likeBtn").classList.toggle("liked", likes.has(cur.id));
      $("likeBtnLabel").textContent = likes.has(cur.id) ? "В любимых" : "Лайк";
      $("dislikeBtn").classList.toggle("disliked", dislikes.has(cur.id));
    } else {
      $("playerSource").textContent = "Эфир не запущен";
    }
    $("shuffleBtn").classList.toggle("active", shuffle);
    $("repeatBtn").classList.toggle("active", repeat !== "off");
    $("repeatOneBadge").classList.toggle("hidden", repeat !== "one");
    $("eqToolLabel").textContent = eq.preset && EQ_PRESETS[eq.preset] ? EQ_PRESETS[eq.preset].name : "Свой";
    renderQueue();
    updateProgress();
  }

  function renderQueue() {
    const list = $("queueList");
    $("queueName").textContent = source ? source.name : "";
    const visible = queue.length;
    $("queueCount").textContent = visible ? "· " + visible + " " + plural(visible, "трек", "трека", "треков") : "";
    if (!queue.length) {
      list.innerHTML = '<div class="empty">Плейлист пуст.<br>Выберите заведение или жанр в Каталоге.</div>';
      return;
    }
    const cur = currentTrack();
    // Показываем текущий и дальше по кругу — «что играет и что будет дальше»
    const order = [];
    const start = currentIndex >= 0 ? currentIndex : 0;
    for (let k = 0; k < queue.length; k++) order.push((start + k) % queue.length);
    list.innerHTML = order.map((qi, pos) => {
      const t = TRACK_BY_ID[queue[qi]];
      if (!t) return "";
      const isCur = qi === currentIndex;
      const dis = isDisliked(t.id);
      return '<div class="q-row' + (isCur ? " current" : "") + (dis ? " disliked" : "") + '">' +
        '<span class="q-num">' + (isCur ? (audio.paused ? "❚❚" : '<span class="now-bars"><i></i><i></i><i></i></span>') : (pos + 1)) + '</span>' +
        '<span class="q-art" style="background:' + grad(t) + '">' + String(t.num).padStart(2, "0") + '</span>' +
        '<button class="row-main" data-queue-index="' + qi + '"><span class="row-title">' + esc(t.title) + (likes.has(t.id) ? ' <span style="color:var(--red)">♥</span>' : "") + '</span>' +
        '<span class="row-sub">' + esc(genreShort(t)) + " · " + fmtTime(t.duration_sec) + (isCur ? " · сейчас" : "") + (dis ? " · скрыт" : "") + '</span></button>' +
        '<button class="mini-react' + (likes.has(t.id) ? " liked" : "") + '" data-like="' + t.id + '" aria-label="Лайк">' + ICON_HEART.replace("<svg ", '<svg ' + (likes.has(t.id) ? 'fill="currentColor" ' : "")) + '</button>' +
        '<button class="mini-react' + (dis ? " disliked" : "") + '" data-dislike="' + t.id + '" aria-label="Дизлайк">' + ICON_DOWN + '</button>' +
        '</div>';
    }).join("");
  }

  function updateProgress() {
    const dur = Number.isFinite(audio.duration) && audio.duration > 0 ? audio.duration : (currentTrack() ? currentTrack().duration_sec : 0);
    const ct = audio.currentTime || 0;
    const pct = dur ? Math.max(0, Math.min(100, ct / dur * 100)) : 0;
    $("progressFill").style.width = pct + "%";
    $("progressKnob").style.left = pct + "%";
    if (!seeking) $("seekRange").value = String(Math.round(pct * 10));
    $("timeCur").textContent = fmtTime(ct);
    $("timeDur").textContent = fmtTime(dur);
    $("miniProgressFill").style.width = pct + "%";
  }

  function updateMini() {
    const cur = currentTrack();
    const mini = $("miniPlayer");
    mini.classList.toggle("hidden", !cur || activeScreen === "player");
    if (!cur) return;
    $("miniTitle").textContent = cur.title;
    $("miniSub").textContent = genreShort(cur) + " · " + (source ? source.name : "");
    $("miniCover").style.background = grad(cur);
    $("miniLikeBtn").classList.toggle("liked", likes.has(cur.id));
  }

  function renderLogs() {
    $("logsVenueId").textContent = venueId;
    $("venueLabel").textContent = venueId;
    $("sessionCount").textContent = sessionCount;
    $("totalCount").textContent = logs.length;
    const list = $("logList");
    list.innerHTML = logs.length ? logs.map(l =>
      '<div class="log-item"><div class="log-time"><b>' + esc(l.time) + '</b>' + esc(l.date) + '</div>' +
      '<div class="log-main"><b>' + esc(l.trackId) + " · " + esc(l.title) + '</b><small>' + esc(l.genre) + " · " + esc(l.preset) + " · " + esc(l.venueId) + '</small></div></div>'
    ).join("") : '<div class="empty">Журнал пуст. Запустите эфир — треки запишутся автоматически.</div>';
  }

  function renderDocs() {
    $("registryList").innerHTML = TRACKS.map(t =>
      '<div class="reg-row"><code>' + esc(t.id) + '</code><span>' + esc(t.title) + ' — ' + esc(genreShort(t)) + '</span><small>' + fmtTime(t.duration_sec) + '</small></div>'
    ).join("");
    $("ratingsSummary").textContent = "Лайков: " + likes.size + " · Дизлайков: " + dislikes.size;
  }

  function renderEq() {
    $("eqPresets").innerHTML = Object.keys(EQ_PRESETS).map(k =>
      '<button class="eq-preset' + (eq.preset === k ? " active" : "") + '" data-eq-preset="' + k + '">' + esc(EQ_PRESETS[k].name) + '</button>'
    ).join("") + (eq.preset === "custom" ? '<button class="eq-preset active" data-eq-preset="custom">Свой</button>' : "");
    const bands = $("eqBands");
    if (!bands.children.length) {
      bands.innerHTML = EQ_FREQS.map((f, i) =>
        '<div class="eq-row"><span class="eq-freq">' + EQ_LABELS[i] + '</span>' +
        '<input type="range" min="-12" max="12" step="0.5" value="' + eq.gains[i] + '" data-band="' + i + '" aria-label="Полоса ' + EQ_LABELS[i] + '" />' +
        '<span class="eq-val" id="eqVal' + i + '">0</span></div>'
      ).join("");
    }
    EQ_FREQS.forEach((f, i) => {
      const inp = bands.querySelector('input[data-band="' + i + '"]');
      if (inp && Number(inp.value) !== eq.gains[i]) inp.value = eq.gains[i];
      const v = eq.gains[i];
      $("eqVal" + i).textContent = (v > 0 ? "+" : "") + (Math.round(v * 10) / 10) + " дБ";
    });
    $("compressorToggle").checked = !!eq.comp;
    $("fadeToggle").checked = !!fadeEnabled;
    $("eqEngineStatus").textContent = webAudioFailed
      ? "Этот браузер ограничил обработку звука — эквалайзер недоступен, громкость и плавные переходы работают."
      : (webAudioOK ? "Обработка звука: Web Audio · 5 полос + компрессор" : "Эквалайзер включится при первом запуске воспроизведения.");
    $("eqToolLabel").textContent = eq.preset && EQ_PRESETS[eq.preset] ? EQ_PRESETS[eq.preset].name : "Свой";
  }

  // ===================== События =====================
  // Разблокировка Web Audio на Android Chrome — при первом касании
  ["pointerdown", "touchend", "click", "keydown"].forEach(ev =>
    document.addEventListener(ev, () => { if (audioCtx && audioCtx.state !== "running") resumeCtx(); else if (!audioCtx && hasStarted) resumeCtx(); }, { passive: true, capture: true })
  );

  document.querySelectorAll(".nav-item").forEach(b => b.addEventListener("click", () => showScreen(b.dataset.tab)));
  document.querySelectorAll("[data-goto-catalog]").forEach(b => b.addEventListener("click", () => {
    catalogSeg = b.dataset.gotoCatalog; showScreen("catalog"); renderCatalog();
  }));

  $("quickStartBtn").addEventListener("click", () => {
    resumeCtx();
    if (currentTrack()) {
      if (audio.paused) togglePlay();
      showScreen("player");
    } else {
      startPreset(presetById(lastPresetId) || PRESETS[0]);
    }
  });
  $("venueSelectBtn").addEventListener("click", () => { catalogSeg = "venues"; showScreen("catalog"); renderCatalog(); });
  $("favBanner").addEventListener("click", () => startFavorites(true));

  // Делегирование кликов по карточкам
  document.addEventListener("click", (e) => {
    const likeEl = e.target.closest("[data-like]");
    if (likeEl) { e.stopPropagation(); toggleLike(likeEl.dataset.like); return; }
    const disEl = e.target.closest("[data-dislike]");
    if (disEl) { e.stopPropagation(); toggleDislike(disEl.dataset.dislike); return; }
    const presetEl = e.target.closest("[data-preset]");
    if (presetEl) { startPreset(presetById(Number(presetEl.dataset.preset))); return; }
    const genreEl = e.target.closest("[data-genre]");
    if (genreEl) { const t = TRACK_BY_ID[genreEl.dataset.genre]; if (t) startGenre(t); return; }
    const qiEl = e.target.closest("[data-queue-index]");
    if (qiEl) {
      const qi = Number(qiEl.dataset.queueIndex);
      if (qi === currentIndex) { togglePlay(); return; }
      if (isDisliked(queue[qi])) { toast("Трек в дизлайках — снимите дизлайк, чтобы включить"); return; }
      playIndex(qi); return;
    }
    if (e.target.closest("[data-fav-play]")) { startFavorites(true); return; }
    const ft = e.target.closest("[data-fav-track]");
    if (ft) {
      const ids = TRACKS.filter(t => likes.has(t.id)).map(t => t.id);
      startSource({ type: "favorites", id: "fav", name: "Любимые треки" }, ids, ft.dataset.favTrack, true);
      return;
    }
    if (e.target.closest("[data-reset-dislikes]")) { resetDislikes(); return; }
    const eqp = e.target.closest("[data-eq-preset]");
    if (eqp) {
      const k = eqp.dataset.eqPreset;
      if (EQ_PRESETS[k]) { eq = { preset: k, gains: EQ_PRESETS[k].gains.slice(), comp: EQ_PRESETS[k].comp }; saveEq(); applyEq(); }
    }
  });

  function resetDislikes() { dislikes.clear(); persistRatings(); toast("Дизлайки сброшены"); renderAll(); }

  document.querySelectorAll(".seg").forEach(s => s.addEventListener("click", () => { catalogSeg = s.dataset.seg; renderCatalog(); }));
  const searchInput = $("searchInput");
  searchInput.addEventListener("input", () => {
    searchQuery = searchInput.value;
    $("clearSearch").classList.toggle("hidden", !searchQuery);
    renderCatalog();
  });
  $("clearSearch").addEventListener("click", () => { searchInput.value = ""; searchQuery = ""; $("clearSearch").classList.add("hidden"); renderCatalog(); });

  // Транспорт
  $("playBtn").addEventListener("click", togglePlay);
  $("nextBtn").addEventListener("click", () => { resumeCtx(); nextTrack(true); });
  $("prevBtn").addEventListener("click", () => { resumeCtx(); prevTrack(); });
  $("shuffleBtn").addEventListener("click", () => {
    shuffle = !shuffle;
    localStorage.setItem("navo_shuffle", shuffle ? "1" : "0");
    if (shuffle && queue.length > 1) {
      const curId = currentTrack() ? currentTrack().id : null;
      queue = shuffled(queue, curId);
      currentIndex = curId ? queue.indexOf(curId) : currentIndex;
    }
    renderPlayer();
  });
  $("repeatBtn").addEventListener("click", () => {
    repeat = repeat === "all" ? "one" : (repeat === "one" ? "off" : "all");
    localStorage.setItem("navo_repeat", repeat);
    toast(repeat === "all" ? "Повтор плейлиста" : repeat === "one" ? "Повтор одного трека" : "Без повтора");
    renderPlayer();
  });
  $("likeBtn").addEventListener("click", () => { const c = currentTrack(); if (c) toggleLike(c.id); else toast("Сначала запустите трек"); });
  $("dislikeBtn").addEventListener("click", () => { const c = currentTrack(); if (c) toggleDislike(c.id); else toast("Сначала запустите трек"); });

  // Перемотка
  const seek = $("seekRange");
  seek.addEventListener("input", () => {
    seeking = true;
    const dur = audio.duration;
    if (Number.isFinite(dur) && dur > 0) {
      const pct = Number(seek.value) / 1000;
      $("progressFill").style.width = pct * 100 + "%";
      $("progressKnob").style.left = pct * 100 + "%";
      $("timeCur").textContent = fmtTime(pct * dur);
    }
  });
  seek.addEventListener("change", () => {
    const dur = audio.duration;
    if (Number.isFinite(dur) && dur > 0) audio.currentTime = Number(seek.value) / 1000 * dur;
    seeking = false;
    handleProgress();
    updateProgress();
  });

  // Громкость
  const volSlider = $("volumeSlider");
  volSlider.value = String(volume);
  volSlider.addEventListener("input", () => {
    volume = Number(volSlider.value); muted = false;
    localStorage.setItem("navo_volume", String(volume));
    $("muteBtn").classList.remove("muted");
    applyOutputGain(true);
  });
  $("muteBtn").addEventListener("click", () => {
    muted = !muted;
    $("muteBtn").classList.toggle("muted", muted);
    applyOutputGain(true);
  });

  // Эквалайзер — шторка
  $("eqOpenBtn").addEventListener("click", () => { resumeCtx(); renderEq(); showScreen("eq"); });
  $("eqBands").addEventListener("input", (e) => {
    const inp = e.target.closest("input[data-band]");
    if (!inp) return;
    eq.gains[Number(inp.dataset.band)] = Number(inp.value);
    eq.preset = "custom";
    saveEq(); applyEq();
  });
  $("compressorToggle").addEventListener("change", (e) => { eq.comp = e.target.checked; saveEq(); applyEq(); });
  $("fadeToggle").addEventListener("change", (e) => {
    fadeEnabled = e.target.checked;
    localStorage.setItem("navo_fade", fadeEnabled ? "1" : "0");
    if (!fadeEnabled && fadeOutActive) { fadeOutActive = false; setFadeLevel(1, 0.2); }
  });

  // Мини-плеер
  $("miniOpen").addEventListener("click", () => showScreen("player"));
  $("miniPlayBtn").addEventListener("click", togglePlay);
  $("miniLikeBtn").addEventListener("click", () => { const c = currentTrack(); if (c) toggleLike(c.id); });

  // Аудио-события
  audio.addEventListener("play", () => { resumeCtx(); renderPlayer(); renderHome(); renderCatalog(); updateMini(); });
  audio.addEventListener("pause", () => { renderPlayer(); renderHome(); renderCatalog(); updateMini(); });
  audio.addEventListener("playing", () => { if (audioCtx && audioCtx.state !== "running") resumeCtx(); });
  audio.addEventListener("timeupdate", () => { handleProgress(); updateProgress(); });
  audio.addEventListener("durationchange", updateProgress);
  audio.addEventListener("seeked", () => {
    const dur = audio.duration;
    if (fadeOutActive && Number.isFinite(dur) && dur - audio.currentTime > FADE_OUT + 0.5) { fadeOutActive = false; setFadeLevel(1, 0.3); }
  });
  audio.addEventListener("ended", () => { if (!advancing) { advancing = true; onTrackFinished(); } });
  audio.addEventListener("error", () => { if (audio.getAttribute("src")) tryNextSource(); });

  // Логи
  $("exportLogsBtn").addEventListener("click", exportLogs);
  $("docsExportLogs").addEventListener("click", exportLogs);
  $("clearLogsBtn").addEventListener("click", () => {
    if (!logs.length) return;
    logs = []; sessionCount = 0;
    localStorage.removeItem("navo_playback_logs");
    renderLogs(); toast("Журнал очищен");
  });
  $("resetDislikesBtn").addEventListener("click", resetDislikes);
  $("resetLikesBtn").addEventListener("click", () => { likes.clear(); persistRatings(); toast("Лайки сброшены"); renderAll(); });

  // ID точки
  const venueModal = $("venueModal");
  const venueInput = $("venueInput");
  function openVenue() { venueInput.value = venueId; venueModal.classList.remove("hidden"); setTimeout(() => venueInput.focus(), 50); }
  $("venueBtn").addEventListener("click", openVenue);
  $("logsVenueBtn").addEventListener("click", openVenue);
  $("venueCancel").addEventListener("click", () => venueModal.classList.add("hidden"));
  venueModal.addEventListener("click", (e) => { if (e.target === venueModal) venueModal.classList.add("hidden"); });
  $("venueSave").addEventListener("click", () => {
    const val = venueInput.value.trim();
    if (val) { venueId = val; localStorage.setItem("navo_venue_id", venueId); renderLogs(); renderHome(); }
    venueModal.classList.add("hidden");
  });

  // Старт
  applyOutputGain(true);
  renderEq();
  renderAll();
  setTechPane(techPane);
  document.querySelectorAll("[data-tech]").forEach(b => b.addEventListener("click", () => setTechPane(b.dataset.tech)));
  const hash = (location.hash || "").replace("#", "");
  showScreen(SCREENS[hash] ? hash : "home");
})();
