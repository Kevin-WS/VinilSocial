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
      title: "Deu Pra Ti",
      subtitle: "Kleiton & Kledir",
      track: "Deu Pra Ti",
      music: "./audios/DeuPraTi_web.mp3",
      color: "#54768a",
      description: "Ouça Deu Pra Ti, de Kleiton & Kledir, e explore a seleção do acervo.",
      url: "#catalogo",
      action: "all"
    },
    {
      title: "A Loba",
      subtitle: "Seleção da Vitrola",
      track: "A Loba",
      music: "./audios/Loba.mp3",
      color: "#71845c",
      description: "Ouça A Loba e explore a seleção do acervo.",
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
      title: "Construção",
      subtitle: "Chico Buarque",
      track: "Construção",
      music: "./audios/Construcao.mp3",
      color: "#54768a",
      description: "Ouça Construção, de Chico Buarque, e explore a seleção do acervo.",
      url: "#catalogo",
      action: "all"
    },
    {
      title: "Expresso 2222",
      subtitle: "Gilberto Gil",
      track: "Expresso 2222",
      music: "./audios/Expresso.mp3",
      color: "#71845c",
      description: "Ouça Expresso 2222, de Gilberto Gil, e explore a seleção do acervo.",
      url: "#catalogo",
      action: "all"
    },
    {
      title: "Clube da Esquina",
      subtitle: "Milton Nascimento & Lô Borges",
      track: "Clube da Esquina",
      music: "./audios/ClubeDaEsquina.mp3",
      color: "#b84a27",
      description: "Ouça Clube da Esquina, de Milton Nascimento e Lô Borges, e explore a seleção do acervo.",
      url: "#catalogo",
      action: "all"
    },
    {
      title: "O Vira",
      subtitle: "Secos & Molhados",
      track: "O Vira",
      music: "./audios/ovira.mp3",
      color: "#c88a22",
      description: "Ouça O Vira, de Secos & Molhados, e explore a seleção do acervo.",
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
      music: "",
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
      const dragDisc = document.createElement("img");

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
      option.setAttribute("draggable", "true");
      option.tabIndex = index === selectedMenuIndex ? 0 : -1;
      option.dataset.index = String(index);
      option.hidden = index >= initiallyVisibleMenuItems;
      option.style.setProperty("--item-color", item.color);

      dragDisc.className = "turntable-item-disc";
      dragDisc.src = "./images/Disco.png";
      dragDisc.alt = "";
      dragDisc.draggable = false;

      number.className = "turntable-item-number";
      number.textContent = String(index + 1).padStart(2, "0");
      title.textContent = item.title;
      availability.className = "turntable-item-availability";
      availability.textContent = item.music ? "Prévia disponível" : "Ver no catálogo";
      option.append(dragDisc, number, title, availability);
      option.addEventListener("click", () => selectMenuItem(index));
      option.addEventListener("dragstart", (event) => {
        event.dataTransfer.effectAllowed = "copy";
        event.dataTransfer.setData("text/plain", String(index));
        const dragImage = document.createElement("img");
        dragImage.src = "./images/Disco.png";
        dragImage.className = "turntable-drag-disc";
        document.body.appendChild(dragImage);
        event.dataTransfer.setDragImage(dragImage, 45, 45);
        window.setTimeout(() => dragImage.remove(), 0);
        option.classList.add("is-dragging");
        turntableCard.classList.add("is-drop-target");
        turntableCard.setAttribute("aria-label", `Solte ${item.title} no toca-discos`);
      });
      option.addEventListener("dragend", () => {
        option.classList.remove("is-dragging");
        turntableCard.classList.remove("is-drop-target");
        turntableCard.setAttribute("aria-label", "Menu interativo toca-discos");
      });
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

  const turntableStage = document.querySelector(".turntable-stage");
  let touchDrag = null;

  function animateDiscDrop(index, startRect) {
    const recordRect = turntableRecord.getBoundingClientRect();
    const originRect = startRect || document.querySelector(`[data-index="${index}"]`)?.getBoundingClientRect();
    if (!originRect) return;

    const disc = document.createElement("img");
    disc.src = "./images/Disco.png";
    disc.className = "turntable-drop-disc";
    document.body.appendChild(disc);

    const size = 90;
    const startX = originRect.left + originRect.width / 2 - size / 2;
    const startY = originRect.top + originRect.height / 2 - size / 2;
    const endX = recordRect.left + recordRect.width / 2 - size / 2;
    const endY = recordRect.top + recordRect.height / 2 - size / 2;

    disc.style.left = `${startX}px`;
    disc.style.top = `${startY}px`;
    turntableRecord.classList.add("is-spinning");
    window.setTimeout(() => {
      if (!recordIsPlaying) turntableRecord.classList.remove("is-spinning");
    }, reducedMotionPreference.matches ? 180 : 720);

    const animation = disc.animate([
      { transform: "translate(0, 0) rotate(0deg) scale(0.72)", opacity: 1 },
      {
        transform: `translate(${(endX - startX) * 0.58}px, ${(endY - startY) * 0.58}px) rotate(540deg) scale(0.82)`,
        opacity: 1,
        offset: 0.72
      },
      { transform: `translate(${endX - startX}px, ${endY - startY}px) rotate(1080deg) scale(0.18)`, opacity: 0 }
    ], {
      duration: reducedMotionPreference.matches ? 180 : 720,
      easing: "cubic-bezier(0.22, 1, 0.36, 1)"
    });

    animation.finished.then(() => disc.remove()).catch(() => disc.remove());
  }

  function clearTouchDrag() {
    if (!touchDrag) return;
    window.clearTimeout(touchDrag.timer);
    touchDrag.option.classList.remove("is-dragging");
    touchDrag.ghost?.remove();
    turntableCard.classList.remove("is-drop-target");
    turntableCard.setAttribute("aria-label", "Menu interativo toca-discos");
    touchDrag = null;
  }

  turntableMenu.addEventListener("dragover", (event) => {
    event.preventDefault();
  });

  turntableStage.addEventListener("dragover", (event) => {
    event.preventDefault();
    event.dataTransfer.dropEffect = "copy";
  });

  turntableStage.addEventListener("dragenter", (event) => {
    event.preventDefault();
    turntableCard.classList.add("is-drop-target");
  });

  turntableStage.addEventListener("dragleave", (event) => {
    if (!turntableStage.contains(event.relatedTarget)) {
      turntableCard.classList.remove("is-drop-target");
    }
  });

  turntableStage.addEventListener("drop", (event) => {
    event.preventDefault();
    const index = Number(event.dataTransfer.getData("text/plain"));
    turntableCard.classList.remove("is-drop-target");
    if (Number.isInteger(index) && index >= 0 && index < menuItems.length) {
      animateDiscDrop(index);
      selectMenuItem(index);
      turntableMenu.querySelector(`[data-index="${index}"]`)?.focus();
    }
  });

  turntableMenu.querySelectorAll(".turntable-menu-item").forEach((option) => {
    option.addEventListener("pointerdown", (event) => {
      if (event.pointerType === "mouse") return;
      const index = Number(option.dataset.index);
      touchDrag = {
        index,
        option,
        pointerId: event.pointerId,
        timer: 0,
        active: false,
        ghost: null
      };
      touchDrag.timer = window.setTimeout(() => {
        if (!touchDrag) return;
        touchDrag.active = true;
        option.classList.add("is-dragging");

        const ghost = document.createElement("img");
        ghost.className = "turntable-drag-ghost";
        ghost.src = "./images/Disco.png";
        ghost.alt = "";
        ghost.style.width = "90px";
        ghost.style.height = "90px";
        document.body.appendChild(ghost);
        touchDrag.ghost = ghost;
        turntableCard.classList.add("is-drop-target");
      }, 180);
      option.setPointerCapture(event.pointerId);
    });

    option.addEventListener("pointermove", (event) => {
      if (!touchDrag || touchDrag.pointerId !== event.pointerId || !touchDrag.active) return;
      event.preventDefault();
      if (touchDrag.ghost) {
        touchDrag.ghost.style.left = `${event.clientX + 14}px`;
        touchDrag.ghost.style.top = `${event.clientY + 14}px`;
      }
      const overStage = document.elementFromPoint(event.clientX, event.clientY)?.closest(".turntable-stage");
      turntableCard.classList.toggle("is-drop-target", Boolean(overStage));
    });

    option.addEventListener("pointerup", (event) => {
      if (!touchDrag || touchDrag.pointerId !== event.pointerId) return;
      if (touchDrag.active) {
        event.preventDefault();
        const droppedOnStage = document.elementFromPoint(event.clientX, event.clientY)?.closest(".turntable-stage");
        if (droppedOnStage) {
          animateDiscDrop(touchDrag.index, touchDrag.option.getBoundingClientRect());
          selectMenuItem(touchDrag.index);
          option.focus();
        }
      }
      clearTouchDrag();
    });

    option.addEventListener("pointercancel", clearTouchDrag);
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
