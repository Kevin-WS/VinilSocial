(() => {
  "use strict";

  const curatorLabels = {
    brasil: "Brasil",
    "jazz-blues": "Jazz & Blues",
    "anos-80": "Anos 80 & Pop Rock",
    novos: "Lançamentos"
  };

  const featuredAlbums = [
    { title: "Construção", artist: "Chico Buarque", year: "1971" },
    { title: "Clube da Esquina", artist: "Milton Nascimento & Lô Borges", year: "1972" },
    { title: "Acabou Chorare", artist: "Novos Baianos", year: "1972" },
    { title: "Transa", artist: "Caetano Veloso", year: "1972" },
    { title: "Expresso 2222", artist: "Gilberto Gil", year: "1972" },
    { title: "Elis & Tom", artist: "Elis Regina & Antônio Carlos Jobim", year: "1974" },
    { title: "Alucinação", artist: "Belchior", year: "1976" },
    { title: "Chega de Saudade", artist: "João Gilberto", year: "1959" },
    { title: "Getz/Gilberto", artist: "Stan Getz & João Gilberto", year: "1964" },
    {
      title: "Cartola",
      artist: "Cartola",
      year: "1976",
      note: "O famoso disco da capa verde e rosa."
    },
    { title: "Coisas", artist: "Moacir Santos", year: "1965" },
    { title: "Os Mutantes", artist: "Os Mutantes", year: "1968" },
    { title: "Tim Maia Racional, Vol. 1", artist: "Tim Maia", year: "1975" },
    { title: "Secos & Molhados", artist: "Secos & Molhados", year: "1973" },
    { title: "A Tábua de Esmeralda", artist: "Jorge Ben", year: "1974" },
    { title: "Krishnanda", artist: "Pedro Santos", year: "1968" }
  ];

  const menuItems = [
    {
      title: "Acenda o Farol",
      subtitle: "Tim Maia",
      track: "Acenda o Farol",
      music: "./audios/AcendaFarol.mp3",
      color: "#c88a22",
      description: "Ouça Acenda o Farol, de Tim Maia, e explore a seleção do acervo.",
      url: "#catalogo",
      action: "all"
    },
    {
      title: "Paixão",
      subtitle: "Kleiton & Kledir",
      track: "Paixão",
      music: "./audios/paixao.mp3",
      color: "#71845c",
      description: "Ouça Paixão, de Kleiton & Kledir, e explore a seleção do acervo.",
      url: "#catalogo",
      action: "all"
    },
    {
      title: "Maria Fumaça",
      subtitle: "Kleiton & Kledir",
      track: "Maria Fumaça",
      music: "./audios/MariaFuma.mp3",
      color: "#b84a27",
      description: "Ouça Maria Fumaça, de Kleiton & Kledir, e explore a seleção do acervo.",
      url: "#catalogo",
      action: "all"
    },
    {
      title: "Deu Pra Ti",
      subtitle: "Kleiton & Kledir",
      track: "Deu Pra Ti",
      music: "./audios/DeuPraTi_web.mp3",
      color: "#54768a",
      description: "Ouça Deu Pra Ti, de Kleiton & Kledir, e explore a seleção do acervo.",
      url: "#catalogo",
      action: "all"
    },
    ...featuredAlbums.map((album) => ({
      title: album.title,
      subtitle: `${album.artist} • ${album.year}`,
      color: "#54768a",
      description: `${album.title} • ${album.artist} (${album.year}). ${album.note ? `${album.note} ` : ""}Prévia de áudio indisponível; consulte a seleção com a loja.`,
      url: "#catalogo",
      action: "all"
    })),
    {
      title: "Vitrine",
      subtitle: "O acervo da casa",
      color: "#c88a22",
      description: "Explore os discos e as seleções que fazem parte do acervo do Vinil Social Clube.",
      url: "#catalogo",
      action: "all"
    },
    {
      title: "Jazz & Blues",
      subtitle: "Seleção internacional",
      track: "Flower In",
      music: "./audios/FlowerIn_web.mp3",
      color: "#54768a",
      description: "Encontre registros históricos de jazz e blues na curadoria do acervo.",
      url: "#catalogo",
      action: "jazz-blues"
    },
    {
      title: "Contato",
      subtitle: "Fale com a equipe",
      color: "#b84a27",
      description: "Tire dúvidas sobre discos, disponibilidade e atendimento diretamente com a loja.",
      url: "#contato",
      action: "contact"
    },
    ...CATALOG_DATA.map((record) => ({
      title: record.title,
      subtitle: `${record.artist} • ${curatorLabels[record.curator]}`,
      color: record.labelColor,
      description: `${record.highlights}. Prévia de áudio ainda indisponível; explore esta seleção no catálogo.`,
      url: "#catalogo",
      action: record.curator
    }))
  ].filter((_, index) => index < 20 || index >= 32);

  const modal = document.getElementById("vitrolaModal");
  const modalWindow = document.getElementById("vitrolaWindow");
  const openButton = document.getElementById("openVitrola");
  const closeButton = document.getElementById("closeVitrola");
  const expandButton = document.getElementById("expandVitrola");
  const turntableCard = document.querySelector(".vinyl-experience .turntable-card");
  const turntableRecord = document.getElementById("turntableRecord");
  const turntableTrackNumber = document.getElementById("turntableTrackNumber");
  const turntableTonearm = document.getElementById("turntableTonearm");
  const turntableDetails = document.getElementById("turntableDetails");
  const turntableSubtitle = document.getElementById("turntableSubtitle");
  const turntableTitle = document.getElementById("turntableTitle");
  const turntableDescription = document.getElementById("turntableDescription");
  const turntableExplore = document.getElementById("turntableExplore");
  const turntableMenu = document.getElementById("turntableMenu");
  const turntablePlay = document.getElementById("turntablePlay");
  const turntableMusic = document.getElementById("turntableMusic");
  const turntableProgress = document.getElementById("turntableProgress");
  const turntableCurrentTime = document.getElementById("turntableCurrentTime");
  const turntableDuration = document.getElementById("turntableDuration");
  const turntableVolume = document.getElementById("turntableVolume");
  const turntableVolumeValue = document.getElementById("turntableVolumeValue");
  const previousButton = document.getElementById("turntablePrevious");
  const nextButton = document.getElementById("turntableNext");
  const menuToggle = document.getElementById("turntableMenuToggle");

  if (
    !modal || !modalWindow || !openButton || !closeButton || !expandButton || !menuToggle ||
    !turntableCard || !turntableRecord ||
    !turntableTrackNumber || !turntableTonearm || !turntableDetails || !turntableSubtitle ||
    !turntableTitle || !turntableDescription || !turntableExplore || !turntableMenu || !turntablePlay ||
    !turntableMusic || !turntableProgress || !turntableCurrentTime || !turntableDuration ||
    !turntableVolume || !turntableVolumeValue || !previousButton || !nextButton
  ) {
    throw new Error("Não foi possível inicializar o menu toca-discos: elementos da experiência ausentes.");
  }

  const reducedMotionPreference = window.matchMedia("(prefers-reduced-motion: reduce)");
  const initiallyVisibleMenuItems = 4;
  let selectedMenuIndex = 0;
  let menuIsExpanded = false;
  let menuVisibilityTimeout = 0;
  let recordIsPlaying = false;
  let loadedMusicPath = "";
  let previousFocus = null;
  let selectionSequence = 0;

  turntableMusic.preload = "metadata";
  turntableMusic.loop = true;
  turntableMusic.volume = Number(turntableVolume.value) / 100;

  function renderMenu() {
    turntableMenu.classList.add("is-collapsed");
    menuItems.forEach((item, index) => {
      const option = document.createElement("button");
      const number = document.createElement("span");
      const title = document.createElement("span");
      const availability = document.createElement("span");

      option.type = "button";
      option.className = "turntable-menu-item";
      option.setAttribute("role", "menuitemradio");
      option.setAttribute("aria-checked", String(index === selectedMenuIndex));
      option.setAttribute(
        "aria-label",
        item.music
          ? `${item.title}: prévia de áudio disponível`
          : `${item.title}: prévia de áudio indisponível; opção de navegação do catálogo`
      );
      option.tabIndex = index === selectedMenuIndex ? 0 : -1;
      option.dataset.index = String(index);
      option.hidden = index >= initiallyVisibleMenuItems;
      option.style.setProperty("--item-color", item.color);

      number.className = "turntable-item-number";
      number.textContent = String(index + 1).padStart(2, "0");
      title.textContent = item.title;
      availability.className = "turntable-item-availability";
      availability.textContent = item.music ? "Prévia disponível" : "Ver no catálogo";
      option.append(number, title, availability);
      option.addEventListener("click", () => selectMenuItem(index));
      turntableMenu.appendChild(option);
    });
  }

  function updateMenuDetails(item) {
    const itemIndex = menuItems.indexOf(item);
    turntableCard.style.setProperty("--label-color", item.color);
    turntableSubtitle.textContent = item.track
      ? `${item.subtitle} • ${item.track}`
      : item.music || item.action === "all" || item.action === "contact"
        ? item.subtitle
        : `${item.subtitle} • prévia indisponível`;
    turntableTitle.textContent = item.title;
    turntableDescription.textContent = item.description;
    turntableExplore.hidden = Boolean(item.music);
    turntableExplore.textContent = item.action === "contact"
      ? "Falar com a equipe"
      : "Ver seleção no catálogo";
    turntableTrackNumber.textContent = String(itemIndex + 1).padStart(2, "0");

    turntableMenu.querySelectorAll(".turntable-menu-item").forEach((option, index) => {
      option.setAttribute("aria-checked", String(index === itemIndex));
      option.tabIndex = index === itemIndex ? 0 : -1;
      option.style.setProperty("--item-color", menuItems[index].color);
    });
  }

  function showAudioError(message) {
    if (typeof showToast === "function") {
      showToast(message);
    } else {
      console.error(message);
    }
  }

  function playMenuMusic(item, shouldPlay) {
    const requestedSequence = selectionSequence;
    if (item.music !== loadedMusicPath) {
      turntableMusic.pause();
      loadedMusicPath = item.music || "";
      if (loadedMusicPath) {
        turntableMusic.src = loadedMusicPath;
      } else {
        turntableMusic.removeAttribute("src");
      }
      turntableMusic.load();
    }

    if (!item.music || !shouldPlay) {
      turntableMusic.pause();
      return;
    }

    const playRequest = turntableMusic.play();
    if (playRequest) {
      playRequest.catch((error) => {
        if (requestedSequence !== selectionSequence) return;
        if (error.name === "NotAllowedError" || error.name === "AbortError") return;
        showAudioError(`Não foi possível reproduzir "${item.track}": ${error.message}`);
      });
    }
  }

  function formatTrackTime(seconds) {
    if (!Number.isFinite(seconds) || seconds < 0) return "0:00";
    const wholeSeconds = Math.floor(seconds);
    return `${Math.floor(wholeSeconds / 60)}:${String(wholeSeconds % 60).padStart(2, "0")}`;
  }

  function updateProgress() {
    const duration = turntableMusic.duration;
    const hasDuration = Number.isFinite(duration) && duration > 0;
    const currentTime = hasDuration ? Math.min(turntableMusic.currentTime, duration) : 0;

    turntableProgress.max = hasDuration ? String(duration) : "0";
    turntableProgress.value = String(currentTime);
    turntableProgress.disabled = !menuItems[selectedMenuIndex].music || !hasDuration;
    turntableCurrentTime.textContent = formatTrackTime(currentTime);
    turntableDuration.textContent = formatTrackTime(hasDuration ? duration : 0);
    turntableProgress.setAttribute(
      "aria-valuetext",
      hasDuration
        ? `${formatTrackTime(currentTime)} de ${formatTrackTime(duration)}`
        : "Nenhuma faixa selecionada"
    );
  }

  function selectMenuItem(index) {
    if (index < 0 || index >= menuItems.length) return;
    if (index === selectedMenuIndex) {
      playMenuMusic(menuItems[index], recordIsPlaying);
      return;
    }

    selectedMenuIndex = index;
    if (!menuItems[index].music) recordIsPlaying = false;
    const sequence = ++selectionSequence;
    turntableTonearm.classList.remove("is-playing");
    turntableDetails.classList.add("is-changing");
    updatePlaybackControls();
    updateProgress();

    window.setTimeout(() => {
      if (sequence !== selectionSequence) return;
      updateMenuDetails(menuItems[index]);
      turntableDetails.classList.remove("is-changing");
      requestAnimationFrame(() => {
        if (recordIsPlaying) turntableTonearm.classList.add("is-playing");
      });
    }, reducedMotionPreference.matches ? 0 : 820);
  }

  function changeMenuSelection(direction) {
    const visibleCount = menuIsExpanded ? menuItems.length : initiallyVisibleMenuItems;
    const currentIndex = selectedMenuIndex < visibleCount ? selectedMenuIndex : 0;
    const nextIndex = (currentIndex + direction + visibleCount) % visibleCount;
    selectMenuItem(nextIndex);
    const nextOption = turntableMenu.querySelector(`[data-index="${nextIndex}"]`);
    if (nextOption) nextOption.focus();
  }

  function updatePlaybackControls() {
    const item = menuItems[selectedMenuIndex];
    turntablePlay.disabled = !item.music;
    turntableRecord.classList.toggle("is-spinning", recordIsPlaying);
    turntableTonearm.classList.toggle("is-playing", recordIsPlaying);
    turntablePlay.setAttribute("aria-pressed", String(recordIsPlaying));
    turntablePlay.setAttribute(
      "aria-label",
      !item.music
        ? "Prévia de áudio indisponível para esta seleção"
        : recordIsPlaying ? "Pausar rotação do disco" : "Retomar rotação do disco"
    );
    turntablePlay.innerHTML = recordIsPlaying
      ? '<span aria-hidden="true">Ⅱ</span> Pausar'
      : '<span aria-hidden="true">▶</span> Girar';
    playMenuMusic(item, recordIsPlaying);
  }

  function openMenuItem(item) {
    if (item.action === "all") {
      resetAllFilters();
    } else if (item.action !== "contact") {
      const curatorPill = document.querySelector(`.pill[data-curator="${item.action}"]`);
      if (!curatorPill) {
        showToast(`Não foi possível abrir a curadoria "${item.title}".`);
        return;
      }
      curatorPill.click();
    }

    const destination = document.querySelector(item.url);
    if (!destination) {
      showToast(`A seção "${item.title}" não está disponível.`);
      return;
    }

    closeModal();
    if (window.location.hash !== item.url) {
      window.history.pushState(null, "", item.url);
    }
    destination.scrollIntoView({
      behavior: reducedMotionPreference.matches ? "auto" : "smooth"
    });
  }

  function openModal() {
    previousFocus = document.activeElement;
    modal.hidden = false;
    modal.setAttribute("aria-hidden", "false");
    document.body.classList.add("vitrola-modal-open");
    recordIsPlaying = false;
    updatePlaybackControls();
    closeButton.focus();
  }

  function closeModal() {
    recordIsPlaying = false;
    updatePlaybackControls();
    modal.hidden = true;
    modal.setAttribute("aria-hidden", "true");
    document.body.classList.remove("vitrola-modal-open");
    modalWindow.classList.remove("is-expanded");
    expandButton.setAttribute("aria-expanded", "false");
    expandButton.textContent = "Expandir";
    turntableMusic.pause();
    turntableMusic.removeAttribute("src");
    turntableMusic.load();
    loadedMusicPath = "";
    if (previousFocus && typeof previousFocus.focus === "function") {
      previousFocus.focus();
    }
  }

  renderMenu();
  updateMenuDetails(menuItems[selectedMenuIndex]);
  updateProgress();

  openButton.addEventListener("click", openModal);
  closeButton.addEventListener("click", closeModal);
  expandButton.addEventListener("click", () => {
    const isExpanded = modalWindow.classList.toggle("is-expanded");
    expandButton.setAttribute("aria-expanded", String(isExpanded));
    expandButton.textContent = isExpanded ? "Reduzir" : "Expandir";
  });
  turntableExplore.addEventListener("click", () => {
    openMenuItem(menuItems[selectedMenuIndex]);
  });
  menuToggle.addEventListener("click", () => {
    menuIsExpanded = !menuIsExpanded;
    menuToggle.setAttribute("aria-expanded", String(menuIsExpanded));
    menuToggle.textContent = menuIsExpanded ? "Menos opções" : "Mais opções";
    window.clearTimeout(menuVisibilityTimeout);

    const options = turntableMenu.querySelectorAll(".turntable-menu-item");
    if (menuIsExpanded) {
      options.forEach((option) => {
        option.hidden = false;
      });
      turntableMenu.classList.remove("is-collapsed");
      turntableMenu.classList.add("is-expanded");
      return;
    }

    turntableMenu.classList.remove("is-expanded");
    turntableMenu.classList.add("is-collapsed");
    if (selectedMenuIndex >= initiallyVisibleMenuItems) selectMenuItem(1);
    menuVisibilityTimeout = window.setTimeout(() => {
      options.forEach((option, index) => {
        option.hidden = index >= initiallyVisibleMenuItems;
      });
    }, reducedMotionPreference.matches ? 0 : 420);
  });
  modal.querySelectorAll("[data-close-vitrola]").forEach((element) => {
    element.addEventListener("click", closeModal);
  });

  previousButton.addEventListener("click", () => {
    changeMenuSelection(-1);
  });
  nextButton.addEventListener("click", () => {
    changeMenuSelection(1);
  });
  turntablePlay.addEventListener("click", () => {
    recordIsPlaying = !recordIsPlaying;
    updatePlaybackControls();
  });

  turntableVolume.addEventListener("input", () => {
    const volume = Number(turntableVolume.value) / 100;
    const percentage = `${Math.round(volume * 100)}%`;
    turntableMusic.volume = volume;
    turntableVolumeValue.value = percentage;
    turntableVolumeValue.textContent = percentage;
    turntableVolume.setAttribute("aria-valuetext", percentage);
  });

  turntableProgress.addEventListener("input", () => {
    if (turntableProgress.disabled) return;
    turntableMusic.currentTime = Number(turntableProgress.value);
    updateProgress();
  });

  ["durationchange", "loadedmetadata", "timeupdate", "seeked", "emptied"].forEach((eventName) => {
    turntableMusic.addEventListener(eventName, updateProgress);
  });
  turntableMusic.addEventListener("error", () => {
    const item = menuItems[selectedMenuIndex];
    if (item.music) showAudioError(`Não foi possível carregar a faixa "${item.track}".`);
  });

  turntableMenu.addEventListener("keydown", (event) => {
    const option = event.target.closest(".turntable-menu-item");
    if (!option || (event.key !== "Enter" && event.key !== " ")) return;
    event.preventDefault();
    const index = Number(option.dataset.index);
    selectMenuItem(index);
    openMenuItem(menuItems[index]);
  });

  document.addEventListener("keydown", (event) => {
    if (modal.hidden) return;
    const target = event.target;
    const isEditingText =
      target instanceof Element &&
      (target.isContentEditable || target.matches("input, textarea, select"));
    if (isEditingText) return;

    if (event.key === "Tab") {
      const focusable = Array.from(
        modal.querySelectorAll(
          'button:not([disabled]), input:not([disabled]), [href], [tabindex]:not([tabindex="-1"])'
        )
      ).filter((element) => !element.hidden && element.offsetParent !== null);
      if (focusable.length === 0) {
        event.preventDefault();
        return;
      }
      const first = focusable[0];
      const last = focusable[focusable.length - 1];
      if (event.shiftKey && (document.activeElement === first || !modal.contains(document.activeElement))) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && (document.activeElement === last || !modal.contains(document.activeElement))) {
        event.preventDefault();
        first.focus();
      }
    } else if (event.key === "Escape") {
      closeModal();
    } else if (event.key === "ArrowLeft") {
      event.preventDefault();
      changeMenuSelection(-1);
    } else if (event.key === "ArrowRight") {
      event.preventDefault();
      changeMenuSelection(1);
    }
  });

  function handleReducedMotionChange(event) {
    if (event.matches && recordIsPlaying) {
      recordIsPlaying = false;
      updatePlaybackControls();
    }
  }

  if (typeof reducedMotionPreference.addEventListener === "function") {
    reducedMotionPreference.addEventListener("change", handleReducedMotionChange);
  } else {
    reducedMotionPreference.addListener(handleReducedMotionChange);
  }
})();
