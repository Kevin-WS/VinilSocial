/* ==========================================================================
   VINIL SOCIAL CLUBE — VITRINE MUSICAL & FLUXO PARA CONTATO
   ========================================================================== */

const CATALOG_DATA = [
  {
    id: "milton-01",
    title: "As Músicas de Milton Nascimento",
    artist: "Milton Nascimento",
    highlights: "Clássicos da MPB • Seleção do acervo",
    condition: "usado",
    grading: "VG+",
    origin: "brasil",
    curator: "brasil",
    year: "1978",
    featured: true,
    coverBg: "linear-gradient(135deg, #2d4739 0%, #1d2e25 100%)",
    labelColor: "#c88a22"
  },
  {
    id: "nara-02",
    title: "Com Açúcar, Com Afeto",
    artist: "Nara Leão",
    highlights: "Repertório autoral e canções brasileiras",
    condition: "usado",
    grading: "VG+",
    origin: "brasil",
    curator: "brasil",
    year: "1980",
    featured: true,
    coverBg: "linear-gradient(135deg, #8c3b2b 0%, #4f1f16 100%)",
    labelColor: "#e6b85c"
  },
  {
    id: "lulu-03",
    title: "Independence",
    artist: "Lulu Santos",
    highlights: "Pop nacional dos anos 80",
    condition: "usado",
    grading: "VG",
    origin: "brasil",
    curator: "anos-80",
    year: "1987",
    featured: true,
    coverBg: "linear-gradient(135deg, #284b63 0%, #152938 100%)",
    labelColor: "#d96b43"
  },
  {
    id: "bessie-04",
    title: "The World's Greatest Blues Singer",
    artist: "Bessie Smith",
    highlights: "Registro histórico do blues clássico",
    condition: "usado",
    grading: "NM",
    origin: "mundo",
    curator: "jazz-blues",
    year: "1970",
    featured: false,
    coverBg: "linear-gradient(135deg, #4a3525 0%, #261a11 100%)",
    labelColor: "#c88a22"
  },
  {
    id: "brubeck-05",
    title: "Jackpot!",
    artist: "Dave Brubeck Quartet",
    highlights: "Jazz instrumental em vinil",
    condition: "usado",
    grading: "VG+",
    origin: "mundo",
    curator: "jazz-blues",
    year: "1968",
    featured: false,
    coverBg: "linear-gradient(135deg, #6b2d2d 0%, #331313 100%)",
    labelColor: "#e3c578"
  },
  {
    id: "siba-06",
    title: "Máquina de Fazer Festa (Lacrado)",
    artist: "Siba",
    highlights: "Canções contemporâneas • Edição lacrada",
    condition: "novo",
    grading: "MINT",
    origin: "brasil",
    curator: "novos",
    year: "2023",
    featured: true,
    coverBg: "linear-gradient(135deg, #a64b2a 0%, #5e2714 100%)",
    labelColor: "#f2c14e"
  },
  {
    id: "anelis-07",
    title: "Sal (Lacrado)",
    artist: "Anelis Assumpção",
    highlights: "Faixas autorais • Edição lacrada",
    condition: "novo",
    grading: "MINT",
    origin: "brasil",
    curator: "novos",
    year: "2022",
    featured: true,
    coverBg: "linear-gradient(135deg, #3b5249 0%, #1f2d28 100%)",
    labelColor: "#d9822b"
  },
  {
    id: "dodo-08",
    title: "Incendiou o Brasil",
    artist: "Trio Elétrico Dodô & Osmar",
    highlights: "Música instrumental brasileira",
    condition: "usado",
    grading: "VG+",
    origin: "brasil",
    curator: "brasil",
    year: "1979",
    featured: false,
    coverBg: "linear-gradient(135deg, #9e6b21 0%, #57380c 100%)",
    labelColor: "#e05a36"
  },
  {
    id: "dylan-09",
    title: "Nashville Skyline",
    artist: "Bob Dylan",
    highlights: "Folk & country em prensagem analógica",
    condition: "usado",
    grading: "VG+",
    origin: "mundo",
    curator: "jazz-blues",
    year: "1969",
    featured: true,
    coverBg: "linear-gradient(135deg, #5c4738 0%, #2e221a 100%)",
    labelColor: "#d49b35"
  },
  {
    id: "roxette-10",
    title: "Joyride",
    artist: "Roxette",
    highlights: "Pop internacional em LP",
    condition: "usado",
    grading: "VG+",
    origin: "mundo",
    curator: "anos-80",
    year: "1991",
    featured: true,
    coverBg: "linear-gradient(135deg, #7a2e4d 0%, #3d1425 100%)",
    labelColor: "#e6b85c"
  },
  {
    id: "kleiton-11",
    title: "Kleiton e Kledir",
    artist: "Kleiton & Kledir",
    highlights: "Canções gaúchas e MPB",
    condition: "usado",
    grading: "VG+",
    origin: "brasil",
    curator: "brasil",
    year: "1981",
    featured: true,
    coverBg: "linear-gradient(135deg, #35584c 0%, #1b3029 100%)",
    labelColor: "#c88a22"
  },
  {
    id: "stones-12",
    title: "Dirty Work",
    artist: "The Rolling Stones",
    highlights: "Rock clássico em LP",
    condition: "usado",
    grading: "VG+",
    origin: "mundo",
    curator: "anos-80",
    year: "1986",
    featured: true,
    coverBg: "linear-gradient(135deg, #8a2424 0%, #420f0f 100%)",
    labelColor: "#e3b341"
  }
];

const state = {
  filterType: "all",
  filterValue: "all",
  curator: "all",
  search: "",
  sort: "featured"
};

/* Elementos do DOM */
const recordsGrid = document.getElementById("recordsGrid");
const resultsCounter = document.getElementById("resultsCounter");
const catalogHeading = document.getElementById("catalogHeading");
const emptyState = document.getElementById("emptyState");
const searchInput = document.getElementById("searchInput");
const searchForm = document.getElementById("searchForm");
const sortSelect = document.getElementById("sortSelect");
const navLinks = document.querySelectorAll(".nav-link[data-filter-type]");
const curationPills = document.querySelectorAll(".pill");
const toastNotification = document.getElementById("toastNotification");
const mobileMenuToggle = document.getElementById("mobileMenuToggle");
const mainNav = document.getElementById("mainNav");

/* Elementos da Seção / Aba de Contato */
const contactSection = document.getElementById("contato");
const selectedRecordBanner = document.getElementById("selectedRecordBanner");
const selectedRecordText = document.getElementById("selectedRecordText");
const contactMessage = document.getElementById("contactMessage");
const contactName = document.getElementById("contactName");
const whatsappDirectLink = document.getElementById("whatsappDirectLink");
const contactForm = document.getElementById("contactForm");
const contactFeedback = document.getElementById("contactFeedback");

/* Filtragem e Ordenação */
function getFilteredRecords() {
  let list = CATALOG_DATA.filter((item) => {
    if (state.filterType === "condition" && item.condition !== state.filterValue) {
      return false;
    }
    if (state.filterType === "origin" && item.origin !== state.filterValue) {
      return false;
    }
    if (state.filterType === "promo" && !item.featured) {
      return false;
    }
    if (state.curator !== "all" && item.curator !== state.curator) {
      return false;
    }
    if (state.search.trim() !== "") {
      const q = state.search.toLowerCase();
      const matchTitle = item.title.toLowerCase().includes(q);
      const matchArtist = item.artist.toLowerCase().includes(q);
      const matchHighlights = item.highlights.toLowerCase().includes(q);
      if (!matchTitle && !matchArtist && !matchHighlights) return false;
    }
    return true;
  });

  if (state.sort === "year-desc") {
    list.sort((a, b) => Number(b.year) - Number(a.year));
  } else if (state.sort === "year-asc") {
    list.sort((a, b) => Number(a.year) - Number(b.year));
  } else if (state.sort === "title-asc") {
    list.sort((a, b) => a.title.localeCompare(b.title, "pt-BR"));
  }

  return list;
}

/* Renderização dos Cards de Vinil (Vitrine) */
function renderCatalog() {
  const records = getFilteredRecords();
  recordsGrid.innerHTML = "";

  resultsCounter.textContent = `${records.length} ${
    records.length === 1 ? "título em exibição" : "títulos em exibição"
  }`;

  if (records.length === 0) {
    emptyState.classList.remove("hidden");
    return;
  }

  emptyState.classList.add("hidden");

  records.forEach((record) => {
    const isUsed = record.condition === "usado";

    const card = document.createElement("article");
    card.className = "record-card";

    card.innerHTML = `
      <div>
        <div class="card-badges">
          <span class="badge ${isUsed ? "badge-used" : "badge-new"}">
            ${isUsed ? `USADO • ${record.grading}` : "NOVO • LACRADO"}
          </span>
          ${record.featured ? `<span class="badge badge-promo">DESTAQUE</span>` : ""}
        </div>

        <div class="record-visual">
          <div class="record-cover ${isUsed ? "is-used" : ""}" style="background: ${record.coverBg};">
            <span class="cover-genre">${record.origin === "brasil" ? "BRASIL" : "MUNDO"} • LP</span>
            <span class="cover-title">${record.title}</span>
            <span class="cover-year">EDIÇÃO ${record.year}</span>
          </div>
          <div class="record-vinyl" aria-hidden="true">
            <div class="vinyl-center-label" style="background-color: ${record.labelColor};">
              33⅓
            </div>
          </div>
        </div>

        <div class="record-meta">
          <span class="record-origin">${record.artist}</span>
          <h3 class="record-title">${record.title}</h3>
          <p class="record-artist">${record.highlights} (${record.year})</p>
        </div>
      </div>

      <div class="record-pricing">
        <div>
          <span class="price-installment">Prensagem ${record.year} • Acervo POA</span>
        </div>
        <button type="button" class="add-to-crate-btn" data-id="${record.id}">
          Falar sobre o Disco
        </button>
      </div>
    `;

    recordsGrid.appendChild(card);
  });
}

/* Direcionamento dos botões para a aba/seção de Contato */
function goToContactWithRecord(recordId) {
  const item = CATALOG_DATA.find((r) => r.id === recordId);
  if (!item) return;

  selectedRecordBanner.classList.remove("hidden");
  selectedRecordText.textContent = `${item.title} — ${item.artist} (${item.year})`;

  contactMessage.value = `Olá! Vi o disco "${item.title}" (${item.artist}, ${item.year}) na vitrine do Vinil Social Clube e gostaria de falar com a loja sobre ele.`;

  const waText = encodeURIComponent(
    `Olá! Vi o disco "${item.title}" (${item.artist}, ${item.year}) na vitrine do Vinil Social Clube e gostaria de falar com a loja.`
  );
  whatsappDirectLink.href = `https://wa.me/5551991676515?text=${waText}`;

  contactFeedback.textContent = "";
  showToast(`Abrindo contato sobre "${item.title}"...`);

  contactSection.scrollIntoView({ behavior: "smooth" });
  setTimeout(() => {
    contactName.focus();
  }, 450);
}

let toastTimer;
function showToast(message) {
  toastNotification.textContent = message;
  toastNotification.classList.add("show");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => {
    toastNotification.classList.remove("show");
  }, 2600);
}

const secretSearchTracks = new Map([
  ["furacao", "./audios/FlowerIn_web.mp3"],
  ["impala", "./audios/BreathDeeper.mp3"]
]);
const secretSearchAudio = new Audio();
secretSearchAudio.preload = "none";
let secretSearchStopTimer = 0;
let secretSearchPlaybackSequence = 0;
let gtaViThemeTimer = 0;
const GTA_VI_THEME_DURATION = 19 * 1000;

function deactivateGtaViTheme() {
  window.clearTimeout(gtaViThemeTimer);
  document.body.classList.remove("theme-gta-vi");
  try {
    localStorage.removeItem("vsc_gta_vi_theme");
  } catch (error) {
    console.warn("Não foi possível remover o tema GTA VI salvo.", error);
  }
}

function scheduleGtaViThemeEnd(expiresAt) {
  const remainingTime = Math.max(0, expiresAt - Date.now());
  window.clearTimeout(gtaViThemeTimer);
  gtaViThemeTimer = window.setTimeout(deactivateGtaViTheme, remainingTime);
}

function activateGtaViTheme() {
  const expiresAt = Date.now() + GTA_VI_THEME_DURATION;
  document.body.classList.add("theme-gta-vi");
  try {
    localStorage.setItem("vsc_gta_vi_theme", String(expiresAt));
  } catch (error) {
    console.warn("Não foi possível salvar o tema GTA VI neste navegador.", error);
  }
  scheduleGtaViThemeEnd(expiresAt);
  showToast("Furacão ativado — modo Vice neon!");
}

function playSecretSearchTrack(query) {
  const request = ++secretSearchPlaybackSequence;
  const normalizedQuery = query
    .trim()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase();
  const trackPath = secretSearchTracks.get(normalizedQuery);
  const isFuracaoSecret = normalizedQuery === "furacao";

  if (isFuracaoSecret) {
    activateGtaViTheme();
  }

  window.clearTimeout(secretSearchStopTimer);
  secretSearchAudio.pause();
  if (!trackPath) {
    secretSearchAudio.removeAttribute("src");
    return isFuracaoSecret;
  }

  secretSearchAudio.src = trackPath;
  secretSearchAudio.currentTime = 0;
  const playRequest = secretSearchAudio.play();
  const stopAfterNineteenSeconds = () => {
    if (request !== secretSearchPlaybackSequence) return;
    secretSearchStopTimer = window.setTimeout(() => {
      if (request === secretSearchPlaybackSequence) secretSearchAudio.pause();
    }, 19000);
  };

  if (playRequest) {
    playRequest.then(stopAfterNineteenSeconds).catch((error) => {
      if (request !== secretSearchPlaybackSequence || error.name === "AbortError") return;
      showToast(`Não foi possível reproduzir a música secreta: ${error.message}`);
    });
  } else {
    stopAfterNineteenSeconds();
  }
  return isFuracaoSecret;
}

/* Event Listeners */
function setMobileMenuOpen(isOpen) {
  mainNav.classList.toggle("is-open", isOpen);
  mobileMenuToggle.setAttribute("aria-expanded", String(isOpen));
  mobileMenuToggle.setAttribute(
    "aria-label",
    isOpen ? "Fechar menu de navegação" : "Abrir menu de navegação"
  );
}

mobileMenuToggle.addEventListener("click", () => {
  setMobileMenuOpen(mobileMenuToggle.getAttribute("aria-expanded") !== "true");
});

mainNav.querySelectorAll("a").forEach((link) => {
  link.addEventListener("click", () => setMobileMenuOpen(false));
});

document.addEventListener("keydown", (event) => {
  if (event.key === "Escape" && mobileMenuToggle.getAttribute("aria-expanded") === "true") {
    setMobileMenuOpen(false);
    mobileMenuToggle.focus();
  }
});

navLinks.forEach((btn) => {
  btn.addEventListener("click", () => {
    navLinks.forEach((b) => b.classList.remove("active"));
    btn.classList.add("active");

    state.filterType = btn.dataset.filterType;
    state.filterValue = btn.dataset.filterValue;
    state.curator = "all";
    curationPills.forEach((p) => p.classList.toggle("active", p.dataset.curator === "all"));

    catalogHeading.textContent =
      btn.textContent === "Vitrine" ? "Todos os Discos em Vitrine" : btn.textContent;

    renderCatalog();
  });
});

curationPills.forEach((pill) => {
  pill.addEventListener("click", () => {
    curationPills.forEach((p) => p.classList.remove("active"));
    pill.classList.add("active");

    if (pill.dataset.filterType) {
      state.curator = "all";
      state.filterType = pill.dataset.filterType;
      state.filterValue = pill.dataset.filterValue;
      navLinks.forEach((b) => b.classList.remove("active"));
    } else {
      state.curator = pill.dataset.curator;
      state.filterType = "all";
      state.filterValue = "all";
      navLinks.forEach((b) => b.classList.toggle("active", b.dataset.filterType === "all"));
    }

    catalogHeading.textContent =
      !pill.dataset.filterType && pill.dataset.curator === "all"
        ? "Todos os Discos em Vitrine"
        : pill.textContent;

    renderCatalog();
  });
});

searchInput.addEventListener("input", (e) => {
  state.search = e.target.value;
  renderCatalog();
});

searchForm.addEventListener("submit", (event) => {
  event.preventDefault();
  const isFuracaoSecret = playSecretSearchTrack(searchInput.value);
  if (isFuracaoSecret) {
    window.scrollTo({ top: 0, behavior: "smooth" });
  } else {
    document.getElementById("catalogo").scrollIntoView({ behavior: "smooth", block: "start" });
  }
});

sortSelect.addEventListener("change", (e) => {
  state.sort = e.target.value;
  renderCatalog();
});

function resetAllFilters() {
  state.filterType = "all";
  state.filterValue = "all";
  state.curator = "all";
  state.search = "";
  searchInput.value = "";
  catalogHeading.textContent = "Todos os Discos em Vitrine";
  navLinks.forEach((b) => b.classList.toggle("active", b.dataset.filterType === "all"));
  curationPills.forEach((p) => p.classList.toggle("active", p.dataset.curator === "all"));
  renderCatalog();
}

document.getElementById("clearAllFiltersBtn").addEventListener("click", resetAllFilters);
document.getElementById("navHomeLink").addEventListener("click", resetAllFilters);
document.getElementById("resetFiltersBrand").addEventListener("click", () => {
  resetAllFilters();
});

// Mude para false para desativar o som global dos botões.
const BUTTON_CLICK_SOUND_ENABLED = true;
const ButtonAudioContext = window.AudioContext || window.webkitAudioContext;
let buttonAudioContext = null;

function playButtonClickSound() {
  if (!ButtonAudioContext) {
    console.error("Este navegador não oferece suporte ao efeito sonoro dos botões.");
    return;
  }

  if (!buttonAudioContext) buttonAudioContext = new ButtonAudioContext();

  const playTone = () => {
    const oscillator = buttonAudioContext.createOscillator();
    const volume = buttonAudioContext.createGain();
    const startTime = buttonAudioContext.currentTime;

    oscillator.type = "triangle";
    oscillator.frequency.setValueAtTime(1500, startTime);
    oscillator.frequency.exponentialRampToValueAtTime(550, startTime + 0.05);
    volume.gain.setValueAtTime(0.0001, startTime);
    volume.gain.linearRampToValueAtTime(0.14, startTime + 0.002);
    volume.gain.exponentialRampToValueAtTime(0.0001, startTime + 0.075);
    oscillator.connect(volume);
    volume.connect(buttonAudioContext.destination);
    oscillator.start(startTime);
    oscillator.stop(startTime + 0.08);
  };

  if (buttonAudioContext.state === "suspended") {
    buttonAudioContext.resume().then(playTone).catch((error) => {
      if (error.name !== "NotAllowedError") {
        console.error(`Não foi possível iniciar o efeito sonoro: ${error.message}`);
      }
    });
  } else {
    playTone();
  }
}

document.addEventListener("click", (event) => {
  if (
    BUTTON_CLICK_SOUND_ENABLED &&
    event.target instanceof Element &&
    event.target.closest(
      'button, a[href], [role="button"], input[type="button"], input[type="submit"], input[type="reset"]'
    )
  ) {
    playButtonClickSound();
  }
}, true);

/* Delegação de eventos para os botões de consulta/contato */
document.addEventListener("click", (e) => {
  const actionBtn = e.target.closest(".add-to-crate-btn, .btn-add-featured");
  if (actionBtn) {
    goToContactWithRecord(actionBtn.dataset.id);
  }
});

contactForm.addEventListener("submit", (e) => {
  e.preventDefault();
  const name = contactName.value.trim();
  const contact = document.getElementById("contactPhoneOrEmail").value.trim();
  const message = contactMessage.value.trim();
  if (!name || !contact || !message) {
    contactFeedback.textContent = "Preencha nome, contato e mensagem antes de continuar.";
    return;
  }

  const whatsappText = encodeURIComponent(
    `Olá! Meu nome é ${name}. Contato: ${contact}. ${message}`
  );
  const opened = window.open(`https://wa.me/5551991676515?text=${whatsappText}`, "_blank");
  if (opened) {
    opened.opener = null;
    contactFeedback.textContent = "Abrindo o WhatsApp. Sua conversa foi preparada com esta mensagem.";
    contactForm.reset();
  } else {
    contactFeedback.textContent =
      "O WhatsApp não pôde ser aberto automaticamente. Permita pop-ups e tente novamente.";
  }
});

document.getElementById("newsletterForm").addEventListener("submit", (e) => {
  e.preventDefault();
  const feedback = document.getElementById("newsletterFeedback");
  const emailInput = document.getElementById("newsletterEmail");
  try {
    localStorage.setItem("vsc_newsletter_email", emailInput.value.trim());
    feedback.textContent =
      "E-mail salvo neste dispositivo. O cadastro ainda precisa ser confirmado pela equipe.";
    e.target.reset();
  } catch (error) {
    feedback.textContent =
      "Não foi possível salvar o e-mail neste dispositivo. Tente novamente em outro navegador.";
  }
});

/* Inicialização */
try {
  const gtaViExpiresAt = Number(localStorage.getItem("vsc_gta_vi_theme"));
  if (Number.isFinite(gtaViExpiresAt) && gtaViExpiresAt > Date.now()) {
    document.body.classList.add("theme-gta-vi");
    scheduleGtaViThemeEnd(gtaViExpiresAt);
  } else {
    localStorage.removeItem("vsc_gta_vi_theme");
  }
} catch (error) {
  console.warn("Não foi possível carregar o tema GTA VI salvo.", error);
}

renderCatalog();


/* =================================
   FUNCIONALIDADES DE ACESSIBILIDADE & LIBRAS
================================= */

const accessibilityContainer = document.getElementById("accessibilityContainer");
const accessibilityBtn = document.getElementById("accessibilityBtn");
const accessibilityPanel = document.getElementById("accessibilityPanel");

const librasBtn = document.getElementById("librasBtn");
const increaseFont = document.getElementById("increaseFont");
const decreaseFont = document.getElementById("decreaseFont");
const contrastBtn = document.getElementById("contrastBtn");
const underlineBtn = document.getElementById("underlineBtn");
const resetAccessibility = document.getElementById("resetAccessibility");
const fontSizeIndicator = document.getElementById("fontSizeIndicator");

const BASE_FONT_SIZE = 90;
let fontSize = BASE_FONT_SIZE;

function updateFontIndicator() {
  const percent = Math.round((fontSize / BASE_FONT_SIZE) * 100);
  if (fontSizeIndicator) {
    fontSizeIndicator.textContent = `${percent}%`;
  }
}

function toggleAccessibilityPanel(forceState) {
  const shouldOpen =
    typeof forceState === "boolean" ? forceState : accessibilityPanel.hidden;

  accessibilityPanel.hidden = !shouldOpen;
  accessibilityBtn.setAttribute("aria-expanded", String(shouldOpen));
}

// Abrir e fechar painel
accessibilityBtn.addEventListener("click", (e) => {
  e.stopPropagation();
  toggleAccessibilityPanel();
});

// Fechar ao clicar fora do painel
document.addEventListener("click", (e) => {
  if (
    !accessibilityPanel.hidden &&
    !accessibilityContainer.contains(e.target)
  ) {
    toggleAccessibilityPanel(false);
  }
});

// Fechar com a tecla Esc
document.addEventListener("keydown", (e) => {
  if (e.key === "Escape" && !accessibilityPanel.hidden) {
    toggleAccessibilityPanel(false);
    accessibilityBtn.focus();
  }
});

// Acionar Tradutor em Libras (VLibras)
if (librasBtn) {
  librasBtn.addEventListener("click", () => {
    const vwButton = document.querySelector("[vw-access-button]");
    if (vwButton) {
      vwButton.click();
      const isPressed = librasBtn.getAttribute("aria-pressed") === "true";
      librasBtn.setAttribute("aria-pressed", String(!isPressed));
      toggleAccessibilityPanel(false);
      showToast("Intérprete em Libras (VLibras) acionado.");
    } else {
      showToast("Carregando intérprete em Libras, tente novamente em instantes.");
    }
  });
}

// Aumentar fonte
increaseFont.addEventListener("click", () => {
  if (fontSize < 135) {
    fontSize += 9;
    document.documentElement.style.fontSize = fontSize + "%";
    updateFontIndicator();
  }
});

// Diminuir fonte
decreaseFont.addEventListener("click", () => {
  if (fontSize > 72) {
    fontSize -= 9;
    document.documentElement.style.fontSize = fontSize + "%";
    updateFontIndicator();
  }
});

// Ativar alto contraste
contrastBtn.addEventListener("click", () => {
  const active = document.body.classList.toggle("alto-contraste");
  contrastBtn.setAttribute("aria-pressed", String(active));
});

// Sublinhar links
underlineBtn.addEventListener("click", () => {
  const active = document.body.classList.toggle("links-sublinhados");
  underlineBtn.setAttribute("aria-pressed", String(active));
});

// Restaurar configurações
resetAccessibility.addEventListener("click", () => {
  fontSize = BASE_FONT_SIZE;
  document.documentElement.style.fontSize = "";
  updateFontIndicator();

  document.body.classList.remove("alto-contraste");
  document.body.classList.remove("links-sublinhados");

  contrastBtn.setAttribute("aria-pressed", "false");
  underlineBtn.setAttribute("aria-pressed", "false");
  if (librasBtn) {
    librasBtn.setAttribute("aria-pressed", "false");
  }

  showToast("Configurações de acessibilidade restauradas.");
});

updateFontIndicator();