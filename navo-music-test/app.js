(() => {
  const TRACKS = Array.isArray(window.NAVO_TRACKS) ? window.NAVO_TRACKS : [];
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
    "lofi": "Лоу-фай",
    "lounge": "Лаунж",
    "chillout": "Чиллаут",
    "deep-house": "Дип-хаус",
    "tropical-house": "Тропикал-хаус",
    "tech-house": "Тех-хаус",
    "progressive-house": "Прогрессив",
    "downtempo": "Даунтемпо",
    "ambient": "Эмбиент",
    "jazz": "Джаз",
    "bossa-nova": "Босса-нова",
    "chillhop": "Чиллхоп",
    "soul-funk": "Соул / Фанк",
    "neoclassical": "Неоклассика",
    "piano-solo": "Пиано-соло",
    "acoustic-guitar": "Акустика",
    "indie-pop": "Инди-поп",
    "synthwave": "Синтвейв"
  };

  const COVER_GRADIENTS = [
    "linear-gradient(135deg,#D6F25C,#7C5CFF)",
    "linear-gradient(135deg,#7C5CFF,#38BDF8)",
    "linear-gradient(135deg,#F472B6,#7C5CFF)",
    "linear-gradient(135deg,#D6F25C,#22D3EE)",
    "linear-gradient(135deg,#FBBF24,#F472B6)",
    "linear-gradient(135deg,#34D399,#38BDF8)"
  ];

  // State
  let queue = [...TRACKS];
  let currentIndex = -1;
  let activePresetId = null;
  let activePresetName = "Каталог жанров";
  let shuffle = false;
  let searchQuery = "";
  let venueId = localStorage.getItem("navo_venue_id") || "NAVO-POINT-01";
  let logs = JSON.parse(localStorage.getItem("navo_playback_logs") || "[]");

  // Elements
  const audio = document.getElementById("audioEl");
  const playerBar = document.getElementById("playerBar");
  const playerTitle = document.getElementById("playerTitle");
  const playerSub = document.getElementById("playerSub");
  const playIcon = document.getElementById("playIcon");
  const pauseIcon = document.getElementById("pauseIcon");
  const progressFill = document.getElementById("progressFill");
  const progressWrap = document.getElementById("progressWrap");
  const timeDisplay = document.getElementById("timeDisplay");
  const volumeSlider = document.getElementById("volumeSlider");
  const shuffleBtn = document.getElementById("shuffleBtn");
  const searchInput = document.getElementById("searchInput");
  const clearSearch = document.getElementById("clearSearch");
  const presetsGrid = document.getElementById("presetsGrid");
  const genresList = document.getElementById("genresList");
  const logsTableBody = document.getElementById("logsTableBody");
  const registryTableBody = document.getElementById("registryTableBody");
  const logsCountBadge = document.getElementById("logsCountBadge");
  const logSummary = document.getElementById("logSummary");
  const venueLabel = document.getElementById("venueLabel");
  const heroTitle = document.getElementById("heroTitle");
  const heroDesc = document.getElementById("heroDesc");

  audio.volume = Number(volumeSlider.value);
  venueLabel.textContent = venueId;

  function fmtTime(sec) {
    if (!Number.isFinite(sec) || sec < 0) return "0:00";
    const m = Math.floor(sec / 60);
    const s = Math.floor(sec % 60);
    return m + ":" + String(s).padStart(2, "0");
  }

  function recordPlayLog(track, presetLabel) {
    const now = new Date();
    const date = now.toLocaleDateString("ru-RU");
    const time = now.toLocaleTimeString("ru-RU", { hour: "2-digit", minute: "2-digit", second: "2-digit" });
    const entry = {
      date,
      time,
      iso: now.toISOString(),
      trackId: track.id,
      title: track.title,
      genre: track.genre,
      preset: presetLabel,
      venueId
    };
    logs.unshift(entry);
    if (logs.length > 500) logs = logs.slice(0, 500);
    localStorage.setItem("navo_playback_logs", JSON.stringify(logs));
    renderLogs();
  }

  function playTrack(track, newQueue, presetId, presetName) {
    if (!track) return;
    if (newQueue) queue = newQueue;
    activePresetId = presetId;
    activePresetName = presetName;
    currentIndex = queue.findIndex(t => t.id === track.id);
    if (currentIndex < 0) {
      queue = [track];
      currentIndex = 0;
    }

    audio.src = track.relative_path;
    audio.play().catch(() => {});
    playerTitle.textContent = track.title;
    playerSub.textContent = track.genre + " • " + activePresetName;
    heroTitle.textContent = activePresetId ? "В эфире: " + activePresetName : "Играет: " + track.title;
    heroDesc.textContent = track.id + " — " + track.title + " (" + track.genre + "). Точка " + venueId + ", воспроизведение записано в журнал.";

    recordPlayLog(track, activePresetName);
    renderPresets();
    renderGenres();
  }

  function startPreset(preset) {
    const presetTracks = preset.mix
      .map(([slug]) => TRACK_BY_SLUG[slug])
      .filter(Boolean);
    if (!presetTracks.length) return;
    if (activePresetId === preset.id && !audio.paused) {
      audio.pause();
      return;
    }
    const first = shuffle
      ? presetTracks[Math.floor(Math.random() * presetTracks.length)]
      : presetTracks[0];
    playTrack(first, presetTracks, preset.id, preset.name);
  }

  function nextTrack() {
    if (!queue.length) return;
    let nextIdx;
    if (shuffle && queue.length > 1) {
      do { nextIdx = Math.floor(Math.random() * queue.length); } while (nextIdx === currentIndex);
    } else {
      nextIdx = (currentIndex + 1) % queue.length;
    }
    playTrack(queue[nextIdx], queue, activePresetId, activePresetName);
  }

  function prevTrack() {
    if (!queue.length) return;
    if (audio.currentTime > 3) {
      audio.currentTime = 0;
      return;
    }
    const prevIdx = (currentIndex - 1 + queue.length) % queue.length;
    playTrack(queue[prevIdx], queue, activePresetId, activePresetName);
  }

  function renderPresets() {
    const q = searchQuery.trim().toLowerCase();
    const filtered = PRESETS.filter(p => {
      if (!q) return true;
      if (p.name.toLowerCase().includes(q)) return true;
      return p.mix.some(([slug]) => {
        const g = TRACK_BY_SLUG[slug];
        return (SHORT_GENRE[slug] || "").toLowerCase().includes(q) || (g && g.genre.toLowerCase().includes(q));
      });
    });

    document.getElementById("presetsShown").textContent = filtered.length + " из 30 категорий";
    presetsGrid.innerHTML = filtered.map(p => {
      const isActive = activePresetId === p.id;
      const isPlaying = isActive && !audio.paused;
      const barHtml = p.mix.map(([, pct], i) =>
        '<div class="mix-seg-' + (i % 4) + '" style="width:' + pct + '%"></div>'
      ).join("");
      const chipsHtml = p.mix.map(([slug, pct]) =>
        '<span class="mix-chip">' + (SHORT_GENRE[slug] || slug) + ' <b>' + pct + '%</b></span>'
      ).join("");

      return (
        '<article class="preset-card' + (isActive ? ' playing' : '') + '" data-preset-id="' + p.id + '">' +
          '<div class="preset-top">' +
            '<div class="preset-icon">' + p.icon + '</div>' +
            '<div class="preset-info">' +
              '<div class="preset-num">Пресет #' + String(p.id).padStart(2, "0") + '</div>' +
              '<div class="preset-name">' + p.name + '</div>' +
            '</div>' +
            '<div class="preset-play-badge">' +
              (isPlaying
                ? '<svg viewBox="0 0 24 24" fill="currentColor" width="15" height="15"><path d="M6 19h4V5H6v14zm8-14v14h4V5h-4z"/></svg>'
                : '<svg viewBox="0 0 24 24" fill="currentColor" width="15" height="15"><path d="M8 5v14l11-7z"/></svg>') +
            '</div>' +
          '</div>' +
          '<div class="mix-bar">' + barHtml + '</div>' +
          '<div class="mix-chips">' + chipsHtml + '</div>' +
        '</article>'
      );
    }).join("");

    presetsGrid.querySelectorAll(".preset-card").forEach(el => {
      el.addEventListener("click", () => {
        const id = Number(el.dataset.presetId);
        const preset = PRESETS.find(x => x.id === id);
        if (preset) startPreset(preset);
      });
    });
  }

  function renderGenres() {
    const q = searchQuery.trim().toLowerCase();
    const filtered = TRACKS.filter(t =>
      !q || t.genre.toLowerCase().includes(q) || t.title.toLowerCase().includes(q) || t.id.toLowerCase().includes(q)
    );

    document.getElementById("genresShown").textContent = filtered.length + " из " + TRACKS.length + " треков";
    const currentTrack = queue[currentIndex];

    genresList.innerHTML = filtered.map((t, i) => {
      const isCurrent = currentTrack && currentTrack.id === t.id;
      const isPlaying = isCurrent && !audio.paused;
      const grad = COVER_GRADIENTS[i % COVER_GRADIENTS.length];
      return (
        '<div class="genre-row' + (isCurrent ? ' playing' : '') + '" data-track-id="' + t.id + '">' +
          '<div class="vinyl-cover" style="background:' + grad + '">' + String(t.num).padStart(2, "0") + '</div>' +
          '<div class="genre-meta">' +
            '<div class="genre-track-title">' + t.title + '</div>' +
            '<div class="genre-name">' + t.genre + '</div>' +
          '</div>' +
          '<div class="genre-right">' +
            '<span class="genre-dur">' + fmtTime(t.duration_sec) + '</span>' +
            '<div class="preset-play-badge">' +
              (isPlaying
                ? '<svg viewBox="0 0 24 24" fill="currentColor" width="14" height="14"><path d="M6 19h4V5H6v14zm8-14v14h4V5h-4z"/></svg>'
                : '<svg viewBox="0 0 24 24" fill="currentColor" width="14" height="14"><path d="M8 5v14l11-7z"/></svg>') +
            '</div>' +
          '</div>' +
        '</div>'
      );
    }).join("");

    genresList.querySelectorAll(".genre-row").forEach(el => {
      el.addEventListener("click", () => {
        const track = TRACKS.find(x => x.id === el.dataset.trackId);
        if (!track) return;
        const curr = queue[currentIndex];
        if (curr && curr.id === track.id && !audio.paused) {
          audio.pause();
          return;
        }
        playTrack(track, [...TRACKS], null, "Каталог жанров");
      });
    });
  }

  function renderLogs() {
    logsCountBadge.textContent = String(logs.length);
    logSummary.textContent = logs.length + " записей • Точка " + venueId;
    if (!logs.length) {
      logsTableBody.innerHTML = '<tr><td colspan="5" class="empty-cell">Запустите любой трек — здесь появится запись для отчёта.</td></tr>';
      return;
    }
    logsTableBody.innerHTML = logs.slice(0, 100).map(l =>
      '<tr>' +
        '<td class="mono">' + l.date + ' ' + l.time + '</td>' +
        '<td class="mono">' + l.trackId + '</td>' +
        '<td><strong>' + l.title + '</strong></td>' +
        '<td>' + l.genre + '</td>' +
        '<td>' + l.preset + ' <span class="muted">(' + l.venueId + ')</span></td>' +
      '</tr>'
    ).join("");
  }

  function renderRegistry() {
    registryTableBody.innerHTML = TRACKS.map(t =>
      '<tr>' +
        '<td class="mono">' + t.id + '</td>' +
        '<td><strong>' + t.title + '</strong></td>' +
        '<td>' + t.genre + '</td>' +
        '<td class="mono">' + fmtTime(t.duration_sec) + '</td>' +
        '<td class="mono">' + t.task_id + '</td>' +
      '</tr>'
    ).join("");
  }

  // Tabs
  document.querySelectorAll(".tab").forEach(btn => {
    btn.addEventListener("click", () => {
      document.querySelectorAll(".tab").forEach(b => {
        b.classList.remove("active");
        b.setAttribute("aria-selected", "false");
      });
      document.querySelectorAll(".tab-panel").forEach(p => p.classList.remove("active"));
      btn.classList.add("active");
      btn.setAttribute("aria-selected", "true");
      document.getElementById("tab-" + btn.dataset.tab).classList.add("active");
    });
  });

  // Search
  searchInput.addEventListener("input", () => {
    searchQuery = searchInput.value;
    clearSearch.classList.toggle("hidden", !searchQuery);
    renderPresets();
    renderGenres();
  });
  clearSearch.addEventListener("click", () => {
    searchInput.value = "";
    searchQuery = "";
    clearSearch.classList.add("hidden");
    renderPresets();
    renderGenres();
  });

  // Player controls
  document.getElementById("quickPlayBtn").addEventListener("click", () => {
    if (currentIndex >= 0 && !audio.paused) {
      audio.pause();
    } else if (currentIndex >= 0) {
      audio.play().catch(() => {});
    } else {
      startPreset(PRESETS[0]);
    }
  });

  document.getElementById("playPauseBtn").addEventListener("click", () => {
    if (currentIndex < 0) {
      startPreset(PRESETS[0]);
      return;
    }
    if (audio.paused) audio.play().catch(() => {});
    else audio.pause();
  });

  document.getElementById("nextBtn").addEventListener("click", nextTrack);
  document.getElementById("prevBtn").addEventListener("click", prevTrack);

  shuffleBtn.addEventListener("click", () => {
    shuffle = !shuffle;
    shuffleBtn.classList.toggle("active", shuffle);
  });

  progressWrap.addEventListener("click", e => {
    if (!audio.duration) return;
    const rect = progressWrap.getBoundingClientRect();
    const ratio = Math.max(0, Math.min(1, (e.clientX - rect.left) / rect.width));
    audio.currentTime = ratio * audio.duration;
  });

  volumeSlider.addEventListener("input", () => {
    audio.volume = Number(volumeSlider.value);
    audio.muted = audio.volume === 0;
  });

  document.getElementById("muteBtn").addEventListener("click", () => {
    audio.muted = !audio.muted;
    volumeSlider.value = audio.muted ? "0" : String(audio.volume || 0.85);
  });

  audio.addEventListener("play", () => {
    playerBar.classList.add("is-playing");
    playIcon.classList.add("hidden");
    pauseIcon.classList.remove("hidden");
    renderPresets();
    renderGenres();
  });

  audio.addEventListener("pause", () => {
    playerBar.classList.remove("is-playing");
    playIcon.classList.remove("hidden");
    pauseIcon.classList.add("hidden");
    renderPresets();
    renderGenres();
  });

  audio.addEventListener("timeupdate", () => {
    const cur = audio.currentTime || 0;
    const dur = audio.duration || 0;
    progressFill.style.width = dur ? ((cur / dur) * 100).toFixed(2) + "%" : "0%";
    timeDisplay.textContent = fmtTime(cur) + " / " + fmtTime(dur);
  });

  audio.addEventListener("ended", nextTrack);

  // Export logs CSV
  document.getElementById("exportLogsBtn").addEventListener("click", () => {
    const rows = [["Дата", "Время", "ID трека", "Название", "Жанр", "Пресет", "ID точки"]];
    logs.forEach(l => rows.push([l.date, l.time, l.trackId, l.title, l.genre, l.preset, l.venueId]));
    const csv = "\uFEFF" + rows.map(r => r.map(v => '"' + String(v || "").replace(/"/g, '""') + '"').join(",")).join("\n");
    const blob = new Blob([csv], { type: "text/csv;charset=utf-8;" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "navo_playback_log_" + venueId + ".csv";
    a.click();
    URL.revokeObjectURL(url);
  });

  document.getElementById("clearLogsBtn").addEventListener("click", () => {
    logs = [];
    localStorage.removeItem("navo_playback_logs");
    renderLogs();
  });

  // Venue modal
  const venueModal = document.getElementById("venueModal");
  const venueInput = document.getElementById("venueInput");
  document.getElementById("venueBtn").addEventListener("click", () => {
    venueInput.value = venueId;
    venueModal.classList.remove("hidden");
    venueInput.focus();
  });
  document.getElementById("venueCancel").addEventListener("click", () => venueModal.classList.add("hidden"));
  document.getElementById("venueSave").addEventListener("click", () => {
    const val = venueInput.value.trim();
    if (val) {
      venueId = val;
      localStorage.setItem("navo_venue_id", venueId);
      venueLabel.textContent = venueId;
      renderLogs();
    }
    venueModal.classList.add("hidden");
  });

  // Initial render
  renderPresets();
  renderGenres();
  renderLogs();
  renderRegistry();
})();
