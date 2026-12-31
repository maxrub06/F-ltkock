const defaultRankConfig = {
  startingRank: "Menig 1",
  correctAnswerXp: 10,
  perfectRoundBonusXp: 40,
  ranks: [
    { name: "Menig 1", xp: 0, mark: "01" },
    { name: "Menig 2", xp: 50, mark: "02" },
    { name: "Menig 3", xp: 100, mark: "03" },
    { name: "Menig 4", xp: 200, mark: "04" },
    { name: "Vicekorpral", xp: 300, mark: "05" },
    { name: "Korpral", xp: 650, mark: "06" },
    { name: "Furir", xp: 1100, mark: "07" },
    { name: "Överfurir", xp: 1700, mark: "08" },
    { name: "Kadett", xp: 2100, mark: "09" },
    { name: "Sergeant", xp: 2500, mark: "10" },
    { name: "Översergeant", xp: 3500, mark: "11" },
    { name: "Fanjunkare", xp: 5000, mark: "12" },
    { name: "Överfanjunkare", xp: 6500, mark: "13" },
    { name: "Förvaltare", xp: 8000, mark: "14" },
    { name: "Regementsförvaltare", xp: 10000, mark: "15" },
    { name: "Fänrik", xp: 12500, mark: "16" },
    { name: "Löjtnant", xp: 15000, mark: "17" },
    { name: "Kapten", xp: 18000, mark: "18" },
    { name: "Major", xp: 22000, mark: "19" },
    { name: "Brigadgeneral", xp: 27000, mark: "20" },
    { name: "Generalmajor", xp: 33000, mark: "21" },
    { name: "Generallöjtnant", xp: 40000, mark: "22" },
    { name: "General", xp: 50000, mark: "23" }
  ]
};

const defaultRankImages = {
  "Menig 1": { image: "images/ranks/Menig-1.png", source: "https://commons.wikimedia.org/wiki/File:OR-2_Menig_1kl._%C3%A5r_1.jpg" },
  "Menig 2": { image: "images/ranks/Menig-2.png", source: "https://commons.wikimedia.org/wiki/File:OR-2_Menig_1kl._%C3%A5r_3.jpg" },
  "Menig 3": { image: "images/ranks/Menig-3.png", source: "https://commons.wikimedia.org/wiki/File:OR-2_Menig_1kl._%C3%A5r_5.jpg" },
  "Menig 4": { image: "images/ranks/Menig-4.png", source: "https://commons.wikimedia.org/wiki/File:OR-2_Menig_1kl._%C3%A5r_7.jpg" },
  Vicekorpral: { image: "images/ranks/Vice-korpral.webp", source: "https://commons.wikimedia.org/wiki/File:SWE-Vicekorpral.svg" },
  Korpral: { image: "images/ranks/Korpral.webp", source: "https://commons.wikimedia.org/wiki/File:SWE-Korpral.svg" },
  Furir: { image: "images/ranks/Furir.webp", source: "https://commons.wikimedia.org/wiki/File:SWE-Furir.svg" },
  Överfurir: { image: "images/ranks/Overfurir.webp", source: "https://commons.wikimedia.org/wiki/File:SWE-%C3%96verfurir.svg" },
  Kadett: { image: "images/ranks/Kadett.webp", source: "https://commons.wikimedia.org/wiki/File:SWE-Kadett1.svg" },
  Sergeant: { image: "images/ranks/Sergeant.webp", source: "https://commons.wikimedia.org/wiki/File:SWE-Sergeant.svg" },
  Översergeant: { image: "images/ranks/Oversergeant.webp", source: "https://commons.wikimedia.org/wiki/File:SWE-%C3%B6versergeant.svg" },
  Fanjunkare: { image: "images/ranks/Fanjunkare.webp", source: "https://commons.wikimedia.org/wiki/File:SWE-Fanjunkare.svg" },
  Överfanjunkare: { image: "images/ranks/Overfanjunkare.webp", source: "https://commons.wikimedia.org/wiki/File:OR-7_%C3%96verfanjunkare.png" },
  Förvaltare: { image: "images/ranks/Forvaltare.webp", source: "https://commons.wikimedia.org/wiki/File:SWE-F%C3%B6rvaltare.svg" },
  Regementsförvaltare: { image: "images/ranks/Regementsforvaltare.webp", source: "https://commons.wikimedia.org/wiki/File:SWE-Regementsf%C3%B6rvaltare.svg" },
  Fänrik: { image: "images/ranks/Fanrik.webp", source: "https://commons.wikimedia.org/wiki/File:SWE-F%C3%A4nrik.svg" },
  Löjtnant: { image: "images/ranks/Lojtnant.webp", source: "https://commons.wikimedia.org/wiki/File:SWE-L%C3%B6jtnant.svg" },
  Kapten: { image: "images/ranks/Kapten.webp", source: "https://commons.wikimedia.org/wiki/File:SWE-Kapten.svg" },
  Major: { image: "images/ranks/Major.webp", source: "https://commons.wikimedia.org/wiki/File:SWE-major.svg" },
  Brigadgeneral: { image: "images/ranks/Brigadgeneral.webp", source: "https://commons.wikimedia.org/wiki/File:SWE-Brigadgeneral.svg" },
  Generalmajor: { image: "images/ranks/Generalmajor (1).webp", source: "https://commons.wikimedia.org/wiki/File:SWE-Generalmajor.svg" },
  Generallöjtnant: { image: "images/ranks/General-lojtnant.webp", source: "https://commons.wikimedia.org/wiki/File:SWE-Generall%C3%B6jtnant.svg" },
  General: { image: "images/ranks/General.webp", source: "https://commons.wikimedia.org/wiki/File:SWE-General.svg" }
};

defaultRankConfig.ranks = defaultRankConfig.ranks.map((rank) => ({
  ...rank,
  ...defaultRankImages[rank.name]
}));

let xpRanks = defaultRankConfig.ranks;
let xpPerCorrectAnswer = defaultRankConfig.correctAnswerXp;
let perfectRoundBonusXp = defaultRankConfig.perfectRoundBonusXp;

const games = [
  { title: "Isolerkärl 18 liter", detail: "Lär dig delarna och deras placering.", number: "MATERIEL · 18 L" },
  { title: "Tryckkokkittel 35 liter", detail: "Träna på kittelns delar och funktioner.", number: "MATERIEL · 35 L" },
  { title: "Kokspis 102", detail: "Öva på kokspisens uppbyggnad.", number: "MATERIEL · 102" },
  { title: "Lågtryckspanna 101", detail: "Identifiera pannans delar och användning.", number: "MATERIEL · 101" },
  { title: "HACCP", detail: "Repetera livsmedelssäkerhet och egenkontroll.", number: "LIVSMEDELSSÄKERHET" },
  { title: "Hygien", detail: "Repetera rutiner för personlig hygien och kökshygien.", number: "GRUNDKUNSKAP" },
  { title: "Elutbildning", detail: "Repetera elutbildning och elhantering.", number: "GRUNDKUNSKAP" }
];

const cabcdeSteps = [
  { letter: "C", meaning: "Catastrophic hemorrhage" },
  { letter: "A", meaning: "Airways" },
  { letter: "B", meaning: "Breathing" },
  { letter: "C", meaning: "Circulation" },
  { letter: "D", meaning: "Disability" },
  { letter: "E", meaning: "Exposure" }
];

const volunteerGames = [
  { title: "CABCDE", category: "Sjukvård" },
  { title: "7S", category: "Spaning" },
  { title: "8F", category: "Strid" },
  { title: "OBSLÖSA", category: "Strid" },
  { title: "SOLO", category: "Spaning" },
  { title: "Vapensäkerhet", category: "Vapenutbildning" },
  { title: "Automatkarbin 4", category: "Vapenutbildning" },
  { title: "Pistol 88", category: "Vapenutbildning" },
  { title: "Handtecken", category: "Strid" },
  { title: "Gradbeteckningar", category: "Militära grunder" },
  { title: "Truppstorlekar", category: "Organisation" },
  { title: "Lystringsgrader", category: "Ledarskap" },
  { title: "Förläggning", category: "Fältliv" },
  { title: "ATMIST", category: "Sjukvård" },
  { title: "Folkrätt", category: "Försvarsupplysning" }
];

const winterGames = [
  { title: "Grupperingsplats, halka och markkyla", detail: "Repetera trygg gruppering, halkrisker och markkyla.", number: "VINTER · GRUPPERING" },
  { title: "Kokvagn 112/113 i markkyla", detail: "Träna på kokvagn 112/113 i markkyla.", number: "VINTER · MATERIEL" },
  { title: "Vedeldning och bränsle", detail: "Repetera vedeldning och hantering av bränsle.", number: "VINTER · BRÄNSLE" },
  { title: "Lågtryckspanna 101 i kyla", detail: "Träna på lågtryckspanna 101 i vinterkyla.", number: "VINTER · MATERIEL" },
  { title: "Isolerkärl och isolering av mat", detail: "Repetera isolerkärl och isolering av mat.", number: "VINTER · HÅLLBARHET" },
  { title: "Kombitanken 1060 liter", detail: "Träna på kombitanken och dess 1060 liter.", number: "VINTER · MATERIEL" },
  { title: "Disk, hygienställ och händerna", detail: "Repetera disk, hygienställ och handhygien.", number: "VINTER · HYGIEN" },
  { title: "Stridsvärde och energi", detail: "Träna på stridsvärde och energibehov.", number: "VINTER · NÄRING" },
  { title: "Vätska vintertid", detail: "Repetera vätskebehov och vätskehantering på vintern.", number: "VINTER · VÄTSKA" },
  { title: "Matsedel och livsmedel i kyla", detail: "Träna på matsedel och hantering av livsmedel i kyla.", number: "VINTER · LIVSMEDEL" },
  { title: "Människan i kyla", detail: "Repetera hur människan påverkas av kyla.", number: "VINTER · MÄNNISKAN" },
  { title: "Kroppstemperatur och hypotermi", detail: "Träna på kroppstemperatur och hypotermi.", number: "VINTER · SJUKVÅRD" },
  { title: "Vindkyletabellen", detail: "Öva på vindkyla och vindkyletabellen.", number: "VINTER · VÄDER" },
  { title: "Köldskador och kamratkontroll", detail: "Repetera köldskador och kamratkontroll.", number: "VINTER · SJUKVÅRD" },
  { title: "Flerskiktsprincipen", detail: "Träna på flerskiktsprincipen och rätt klädsel.", number: "VINTER · KLÄDSEL" }
];

const homeguardGames = [
  { title: "Hemvärnskunskap", detail: "Repetera grundläggande hemvärnskunskap.", number: "HEMVÄRN · GRUND" },
  { title: "Säkerhetstjänst", detail: "Träna på säkerhetstjänstens uppgifter.", number: "HEMVÄRN · SÄKERHET" },
  { title: "Värdegrund", detail: "Repetera Hemvärnets värdegrund.", number: "HEMVÄRN · VÄRDEGRUND" },
  { title: "Hörselkunskap", detail: "Träna på hörselskydd och hörselkunskap.", number: "HEMVÄRN · HÖRSEL" },
  { title: "Kallt väder", detail: "Repetera förberedelser och uppträdande i kallt väder.", number: "HEMVÄRN · VINTER" },
  { title: "Stridshjälm", detail: "Träna på stridshjälmens användning och utrustning.", number: "HEMVÄRN · MATERIEL" },
  { title: "Vapentjänst", detail: "Repetera grundläggande vapentjänst.", number: "HEMVÄRN · VAPEN" }
];

const favoriteCourses = {
  volunteer: { title: "Grundläggande soldatutbildning för frivilliga", href: "försvaret.html", games: volunteerGames },
  gk: { title: "GK Fältkock", href: "gkfältkock.html", games },
  winter: { title: "Vinterutbildning fältkock", href: "vinterutbildningfältkock.html", games: winterGames },
  homeguard: { title: "Hemvärnets introduktionsutbildning", href: "hemvarnets-introduktionsutbildning.html", games: homeguardGames }
};

const pages = {
  home: { title: "FÄLTKOCK", kicker: "PLUGGHJÄLP · LÄGET" },
  menu: { title: "VÄLJ UTBILDNING", kicker: "FÄLTKOCK" },
  gk: { title: "GK FÄLTKOCK", kicker: "DEL 2 · INFÖR SLUTPROVET" },
  winter: { title: "VINTERUTBILDNING FÄLTKOCK", kicker: "DEL 3 · VINTERUTBILDNING" },
  volunteer: { title: "GRUNDLÄGGANDE SOLDATUTBILDNING FÖR FRIVILLIGA", kicker: "DEL 1 · FRIVILLIGUTBILDNING" },
  homeguard: { title: "HEMVÄRNETS INTRODUKTION", kicker: "DEL 4 · HEMVÄRNET" },
  settings: { title: "INSTÄLLNINGAR", kicker: "FÄLTKOCK" }
};

const page = document.body.dataset.page || "home";
const app = document.querySelector("#app");
const storedSettings = readStored("faltkock-settings", {});
const savedProgress = readStored("faltkock-progress", {});
let favorites = page === "menu" || favoriteCourses[page] ? readFavorites() : new Set();
let totalXp = Number.isSafeInteger(savedProgress.totalXp) && savedProgress.totalXp > 0 ? savedProgress.totalXp : 0;
const awardedXpKeys = new Set(Array.isArray(savedProgress.awardedKeys) ? savedProgress.awardedKeys.filter((key) => typeof key === "string") : []);

function readStored(key, fallback) {
  try {
    const value = localStorage.getItem(key);
    return value ? JSON.parse(value) : fallback;
  } catch {
    return fallback;
  }
}

function readFavorites() {
  try {
    const stored = localStorage.getItem("faltkock-favorites");
    const values = stored === null ? [] : JSON.parse(stored);
    if (!Array.isArray(values) || !values.every((value) => typeof value === "string")) {
      throw new Error("Ogiltigt favoritformat");
    }
    return new Set(values);
  } catch (error) {
    console.error("Kunde inte läsa favoriter", error);
    window.alert("Favoriterna kunde inte läsas. Kontrollera webbläsarens lagring.");
    return null;
  }
}

function favoriteButton(title) {
  const key = `${page}:${title}`;
  const selected = favorites?.has(key) || false;
  return `<button class="favorite-toggle" type="button" data-favorite="${escapeHtml(key)}" aria-label="Favorit: ${escapeHtml(title)}" aria-pressed="${selected}"${favorites === null ? " disabled" : ""}>${selected ? "★" : "☆"}</button>`;
}

function favoritesSection() {
  if (!favorites || favorites.size === 0) return "";
  const cards = Object.entries(favoriteCourses).flatMap(([coursePage, course]) =>
    course.games.flatMap((game, index) => favorites.has(`${coursePage}:${game.title}`)
      ? [`<article class="mode-card">
          <span class="mode-number">${escapeHtml(course.title)}</span>
          <h3>${escapeHtml(game.title)}</h3>
          <a class="button secondary small" href="${escapeHtml(course.href)}#mode-${index + 1}">Visa spelläge <span aria-hidden="true">→</span></a>
        </article>`]
      : [])
  ).join("");
  return cards ? `<section aria-labelledby="favorites-title">
    <div class="section-heading"><h2 id="favorites-title">Favoriter</h2></div>
    <div class="mode-grid favorites-grid">${cards}</div>
  </section>` : "";
}

function isValidRankConfig(config) {
  if (!config || !Array.isArray(config.ranks) || config.ranks.length === 0) return false;
  if (config.startingRank !== config.ranks[0].name || config.ranks[0].xp !== 0) return false;
  if (!Number.isSafeInteger(config.correctAnswerXp) || config.correctAnswerXp <= 0) return false;
  if (!Number.isSafeInteger(config.perfectRoundBonusXp) || config.perfectRoundBonusXp < 0) return false;

  return config.ranks.every((rank, index) =>
    typeof rank.name === "string" && rank.name.length > 0 &&
    typeof rank.mark === "string" &&
    Number.isSafeInteger(rank.xp) && rank.xp >= 0 &&
    (index === 0 || rank.xp > config.ranks[index - 1].xp)
  );
}

function loadRankConfig() {
  if (window.location.protocol === "file:" || typeof window.fetch !== "function") return;

  window.fetch("ranks.json")
    .then((response) => response.ok ? response.json() : null)
    .then((config) => {
      if (!isValidRankConfig(config)) return;
      xpRanks = config.ranks;
      xpPerCorrectAnswer = config.correctAnswerXp;
      perfectRoundBonusXp = config.perfectRoundBonusXp;
      updateProgressDisplays();
    })
    .catch(() => {});
}

function saveProgress() {
  try {
    localStorage.setItem("faltkock-progress", JSON.stringify({
      totalXp,
      awardedKeys: [...awardedXpKeys]
    }));
  } catch {
    return;
  }
}

function bindRankImages(root = document) {
  root.querySelectorAll("img[data-rank-image]").forEach((image) => {
    const showImage = () => image.closest(".rank-insignia, .rank-mark")?.classList.add("has-image");
    const useFallback = () => image.remove();

    if (image.complete) {
      if (image.naturalWidth > 0) showImage();
      else useFallback();
      return;
    }

    image.addEventListener("load", showImage, { once: true });
    image.addEventListener("error", useFallback, { once: true });
  });
}

function updateProgressDisplays() {
  const profile = document.querySelector(".profile-strip");
  if (profile) profile.outerHTML = profileStrip();

  const rankRowsContainer = document.querySelector(".rank-rows");
  if (rankRowsContainer) rankRowsContainer.innerHTML = rankRows();
  bindRankImages();
}

function showRankUpToast(rank) {
  document.querySelector("#rank-up-toast")?.remove();
  const toast = document.createElement("div");
  toast.id = "rank-up-toast";
  toast.className = "rank-up-toast";
  toast.setAttribute("role", "status");
  toast.setAttribute("aria-live", "polite");
  toast.textContent = `Ny spelgrad: ${rank.name}`;
  (document.querySelector("dialog[open]") || document.body).append(toast);
  window.setTimeout(() => toast.remove(), 4000);
}

function awardXp(amount, awardKey) {
  if (!Number.isSafeInteger(amount) || amount <= 0 || !awardKey || awardedXpKeys.has(awardKey)) return 0;

  const previousRank = currentRank(totalXp);
  totalXp += amount;
  const nextRank = currentRank(totalXp);
  awardedXpKeys.add(awardKey);
  saveProgress();
  updateProgressDisplays();
  if (nextRank.name !== previousRank.name) showRankUpToast(nextRank);
  return amount;
}

function escapeHtml(value) {
  return String(value).replace(/[&<>"']/g, (character) => ({
    "&": "&amp;", "<": "&lt;", ">": "&gt;", "\"": "&quot;", "'": "&#39;"
  })[character]);
}

function currentRank(xp = 0) {
  return [...xpRanks].reverse().find((rank) => xp >= rank.xp) || xpRanks[0];
}

function progressSegments(xp = 0) {
  const rank = currentRank(xp);
  const next = xpRanks.find((item) => item.xp > xp);
  const progress = next ? Math.round(((xp - rank.xp) / (next.xp - rank.xp)) * 10) : 10;
  return Array.from({ length: 10 }, (_, index) => `<span class="xp-segment${index < progress ? " filled" : ""}"></span>`).join("");
}

function profileStrip() {
  const xp = totalXp;
  const rank = currentRank(xp);
  const nextRank = xpRanks.find((item) => item.xp > xp);
  const name = escapeHtml(storedSettings.name || "Spelare");
  const image = rank.image ? `<a class="rank-insignia" href="${escapeHtml(rank.source)}" target="_blank" rel="noreferrer" aria-label="Visa bildkälla och licens för ${escapeHtml(rank.name)}" title="Visa bildkälla och licens">
      <span class="rank-insignia-fallback">${escapeHtml(rank.mark)}</span>
      <img class="rank-insignia-image" data-rank-image src="${escapeHtml(rank.image)}" alt="">
    </a>` : `<div class="rank-insignia" aria-hidden="true">${escapeHtml(rank.mark)}</div>`;
  return `<section class="profile-strip" aria-label="Din spelgrad och dina erfarenhetspoäng">
    ${image}
    <div>
      <p class="profile-name">${name}</p>
      <p class="profile-rank">Spelgrad: ${rank.name}</p>
      <div class="xp-track" aria-label="${xp} XP">${progressSegments(xp)}</div>
      <p class="xp-caption">${xp} XP · ${nextRank ? `${nextRank.xp - xp} till ${nextRank.name}` : "Högsta spelgrad"}</p>
    </div>
  </section>`;
}

function header() {
  const current = pages[page] || pages.home;
  if (page === "home") {
    return `<header class="site-header intro-header"><p>FÄLTKOCK &nbsp;·&nbsp; UTBILDNING &nbsp;·&nbsp; 2026-12-23</p></header>`;
  }
  return `<header class="site-header">
    ${page === "menu" ? "" : '<button class="icon-button" type="button" data-back aria-label="Gå tillbaka">‹</button>'}
    <div class="brand">
      <span class="brand-kicker">${current.kicker}</span>
      <strong>${current.title}</strong>
    </div>
    <nav class="header-actions" aria-label="Huvudmeny">
      ${page === "menu" ? '<a class="home-button" href="inställningar.html" aria-label="Inställningar">⚙</a>' : '<a class="home-button" href="meny.html" aria-label="Utbildningsmeny">⌂</a><a class="header-link" href="inställningar.html">Inställningar</a>'}
    </nav>
  </header>`;
}

function homePage() {
  return `<main class="intro-page">
    <section class="hero shell intro-hero" aria-labelledby="hero-title">
      <h1 id="hero-title" class="hero-mark">FÄLTKOCK</h1>
      <p class="hero-subtitle">Plugghjälp inför befattningsutbildning</p>
      <a class="button" href="meny.html" data-intro-exit>Gå vidare <span aria-hidden="true">→</span></a>
      <p class="hero-note">En samlingsplats för utbildning och repetition.</p>
    </section>
  </main>`;
}

function menuPage() {
  return `<main class="shell mode-menu-page" id="kurser" aria-labelledby="courses-title">
      <div class="section-heading"><h2 id="courses-title">Välj utbildning</h2></div>
      <div class="course-grid">
        <a class="course-card course-card--volunteer" href="försvaret.html">
          <p class="eyebrow">Del 1 · Frivilligutbildning</p>
          <h3>Grundläggande soldatutbildning för frivilliga</h3>
          <p>Grundläggande soldatutbildning för frivilliga.</p>
          <span class="button small light">Gå in <span aria-hidden="true">→</span></span>
        </a>
        <a class="course-card course-card--gk" href="gkfältkock.html">
          <p class="eyebrow">Del 2 · Inför slutprovet</p>
          <h3>GK Fältkock</h3>
          <p>Utrustning, HACCP och hygien för grundkursen.</p>
          <span class="button small light">Gå in <span aria-hidden="true">→</span></span>
        </a>
        <a class="course-card course-card--winter" href="vinterutbildningfältkock.html">
          <p class="eyebrow">Del 3 · Vinterutbildning</p>
          <h3>Vinterutbildning fältkock</h3>
          <p>Utbildning för fältkock i vinterförhållanden.</p>
          <span class="button small light">Gå in <span aria-hidden="true">→</span></span>
        </a>
        <a class="course-card course-card--homeguard" href="hemvarnets-introduktionsutbildning.html">
          <p class="eyebrow">Del 4 · Hemvärnet</p>
          <h3>Hemvärnets introduktionsutbildning</h3>
          <p>Introduktionsutbildning för Hemvärnet.</p>
          <span class="button small light">Gå in <span aria-hidden="true">→</span></span>
        </a>
      </div>
      ${favoritesSection()}
  </main>`;
}

function modeDialog() {
  return `<dialog id="mode-dialog" aria-labelledby="dialog-title">
    <header class="site-header cabcde-game-header">
      <button class="icon-button" type="button" data-close aria-label="Avsluta spelläget">‹</button>
      <div class="brand">
        <span class="brand-kicker" id="mode-course"></span>
        <strong id="dialog-title"></strong>
      </div>
      <span class="cabcde-header-progress" id="mode-progress" aria-live="polite"></span>
    </header>
    <div class="cabcde-content">
      <p class="eyebrow" id="mode-label"></p>
      <div id="mode-content"></div>
    </div>
  </dialog>`;
}

function gkPage() {
  const cards = games.map((game, index) => `<article class="mode-card" id="mode-${index + 1}">
    <span class="mode-number">${String(index + 1).padStart(2, "0")} &nbsp;·&nbsp; ${game.number}</span>${favoriteButton(game.title)}
    <h3>${game.title}</h3>
    <p>${game.detail}</p>
    <button class="button secondary small" type="button" data-mode="${escapeHtml(game.title)}">Öppna spelläge <span aria-hidden="true">→</span></button>
  </article>`).join("");
  return `<main class="shell mode-menu-page">
    <div class="page-heading"><p class="eyebrow">Del 2 · Inför slutprovet</p><h1>GK Fältkock</h1><p>Välj ett område att repetera. Övningarna är baserade på kursmaterial.</p></div>
    ${profileStrip()}
    <div class="section-heading"><h2>Spellägen</h2></div>
    <section class="mode-grid" aria-label="Spellägen">${cards}</section>
    ${modeDialog()}
  </main>`;
}

function volunteerPage() {
  const cards = volunteerGames.map((game, index) => {
    const gameButton = game.title === "CABCDE"
      ? `<button class="button secondary small" type="button" data-cabcde>Öppna spelläge <span aria-hidden="true">→</span></button>`
      : `<button class="button secondary small" type="button" data-mode="${escapeHtml(game.title)}">Öppna spelläge <span aria-hidden="true">→</span></button>`;
    return `<article class="mode-card" id="mode-${index + 1}">
    <span class="mode-number">${String(index + 1).padStart(2, "0")} &nbsp;·&nbsp; ${game.category}</span>${favoriteButton(game.title)}
    <h3>${game.title}</h3>
    <p>Övningsmaterial inväntar frågor och facit.</p>
    ${gameButton}
  </article>`;
  }).join("");
  return `<main class="shell mode-menu-page volunteer-page">
    <div class="page-heading"><p class="eyebrow">Del 1 · Frivilligutbildning</p><h1>Grundläggande soldatutbildning för frivilliga</h1><p>Välj ett område att repetera. Övningarna är baserade på kursmaterial.</p></div>
    ${profileStrip()}
    <div class="section-heading"><h2>Spellägen</h2></div>
    <section class="mode-grid" aria-label="Spellägen">${cards}</section>
    ${modeDialog()}
    <dialog id="cabcde-dialog" aria-labelledby="cabcde-title">
      <header class="site-header cabcde-game-header">
        <button class="icon-button" type="button" data-close-cabcde aria-label="Avsluta CABCDE-spelet">‹</button>
        <div class="brand">
          <span class="brand-kicker">DEL 1 · SJUKVÅRD</span>
          <strong id="cabcde-title">CABCDE</strong>
        </div>
        <span class="cabcde-header-progress" id="cabcde-header-progress" aria-live="polite">STEG 1/6</span>
      </header>
      <div class="cabcde-content">
        <p class="eyebrow">Sjukvård · Ramsa</p>
        <p>Välj rätt betydelse för varje bokstav i ordning.</p>
        <div id="cabcde-game"></div>
      </div>
    </dialog>
  </main>`;
}

function otherCoursePage(courseTitle, courseKicker, description) {
  return `<main class="shell">
    <div class="page-heading"><p class="eyebrow">${courseKicker}</p><h1>${courseTitle}</h1><p>${description}</p></div>
    ${profileStrip()}
    <section class="empty-state"><strong>Kursmaterial inväntas</strong>Den här kursytan finns på plats. Innehåll och övningar läggs till när du skickar materialet.</section>
  </main>`;
}

function winterPage() {
  const cards = winterGames.map((game, index) => `<article class="mode-card" id="mode-${index + 1}">
    <span class="mode-number">${String(index + 1).padStart(2, "0")} &nbsp;·&nbsp; ${game.number}</span>${favoriteButton(game.title)}
    <h3>${game.title}</h3>
    <p>${game.detail}</p>
    <button class="button secondary small" type="button" data-mode="${escapeHtml(game.title)}">Öppna spelläge <span aria-hidden="true">→</span></button>
  </article>`).join("");
  return `<main class="shell mode-menu-page">
    <div class="page-heading"><p class="eyebrow">Del 3 · Vinterutbildning</p><h1>Vinterutbildning fältkock</h1><p>Välj ett område att repetera. Övningarna är baserade på kursmaterial.</p></div>
    ${profileStrip()}
    <div class="section-heading"><h2>Spellägen</h2></div>
    <section class="mode-grid" aria-label="Spellägen">${cards}</section>
    ${modeDialog()}
  </main>`;
}

function homeguardPage() {
  const cards = homeguardGames.map((game, index) => `<article class="mode-card" id="mode-${index + 1}">
    <span class="mode-number">${String(index + 1).padStart(2, "0")} &nbsp;·&nbsp; ${game.number}</span>${favoriteButton(game.title)}
    <h3>${game.title}</h3>
    <p>${game.detail}</p>
    <button class="button secondary small" type="button" data-mode="${escapeHtml(game.title)}">Öppna spelläge <span aria-hidden="true">→</span></button>
  </article>`).join("");
  return `<main class="shell mode-menu-page">
    <div class="page-heading"><p class="eyebrow">Del 4 · Hemvärnet</p><h1>Hemvärnets introduktionsutbildning</h1><p>Välj ett område att repetera. Övningarna är baserade på kursmaterial.</p></div>
    ${profileStrip()}
    <div class="section-heading"><h2>Spellägen</h2></div>
    <section class="mode-grid" aria-label="Spellägen">${cards}</section>
    ${modeDialog()}
  </main>`;
}

function rankRows() {
  const activeRank = currentRank(totalXp).name;
  return xpRanks.map((rank) => `<div class="rank-row${rank.name === activeRank ? " rank-current" : ""}"${rank.name === activeRank ? " aria-current=\"true\"" : ""}>
    <a class="rank-mark" href="${escapeHtml(rank.source)}" target="_blank" rel="noreferrer" aria-label="Visa bildkälla och licens för ${escapeHtml(rank.name)}" title="Visa bildkälla och licens">
      <span class="rank-mark-fallback">${escapeHtml(rank.mark)}</span>
      <img class="rank-mark-image" data-rank-image src="${escapeHtml(rank.image)}" alt="">
    </a>
    <span class="rank-name">${rank.name}</span>
    <span class="rank-xp">${rank.xp} XP</span>
  </div>`).join("");
}

function settingsPage() {
  const name = escapeHtml(storedSettings.name || "Spelare");
  const checked = (key, fallback = false) => (storedSettings[key] ?? fallback) ? "checked" : "";
  const volume = Number.isFinite(storedSettings.volume) ? storedSettings.volume : 60;
  return `<main class="shell mode-menu-page">
    <div class="page-heading"><p class="eyebrow">Fältkock</p><h1>Inställningar</h1></div>
    <div class="settings-layout">
      <div>
        <section class="panel" aria-labelledby="account-heading">
          <div class="panel-heading"><h2 id="account-heading">Mitt konto</h2><p>Konto och synk mellan enheter kräver en serveranslutning.</p></div>
          <div class="setting-row"><div><span class="setting-title">Visningsnamn</span><span class="setting-description">Används lokalt på den här enheten.</span></div><input class="text-input" id="profile-name" type="text" maxlength="24" value="${name}" autocomplete="nickname" aria-label="Visningsnamn"></div>
          <div class="setting-row"><div><span class="setting-title">Registrering och inloggning</span><span class="setting-description">Aktiveras när backend finns på plats.</span></div><button class="button secondary small" type="button" disabled>Väntar</button></div>
        </section>
        <section class="panel" style="margin-top: 18px" aria-labelledby="prefs-heading">
          <div class="panel-heading"><h2 id="prefs-heading">Preferenser</h2><p>Valen sparas lokalt i webbläsaren.</p></div>
          <div class="setting-row"><div><label for="sound">Knappljud</label><span class="setting-description">Kort ljud vid tryck på knappar och kurskort.</span></div><label class="switch"><input id="sound" type="checkbox" data-setting="sound" ${checked("sound", true)}><span></span></label></div>
          <div class="setting-row"><div><label for="volume">Volym</label><span class="setting-description">Allt ljud i appen.</span></div><input class="range-control" id="volume" type="range" min="0" max="100" value="${volume}" data-setting="volume" aria-label="Volym"></div>
        </section>
      </div>
    </div>
    <p class="footer">Fältkock · Version 2026-12-23</p>
  </main>`;
}

const pageContent = {
  home: homePage,
  menu: menuPage,
  gk: gkPage,
  winter: winterPage,
  volunteer: volunteerPage,
  homeguard: homeguardPage,
  settings: settingsPage
};

app.innerHTML = `${header()}${(pageContent[page] || homePage)()}`;

const introContinue = document.querySelector("[data-intro-exit]");
let introTransitionStarted = false;
introContinue?.addEventListener("click", (event) => {
  if (event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
  event.preventDefault();
  if (introTransitionStarted) return;
  introTransitionStarted = true;

  runIntroTransition(introContinue.href);
});

function createCurtain(state) {
  const curtain = document.createElement("div");
  curtain.className = `intro-curtain ${state}`;
  curtain.setAttribute("aria-hidden", "true");
  document.body.append(curtain);
  return curtain;
}

function runIntroTransition(destination) {
  const curtain = createCurtain("is-closing");
  curtain.innerHTML = '<p class="intro-call">Fältkockselever</p><p class="intro-order">Givakt!</p>';

  const startedAt = Date.now();
  let finished = false;

  // Start audio during the tap so mobile browsers allow the delayed sounds.
  playIntroSound("unlock");

  const finish = () => {
    if (finished) return;
    finished = true;
    try {
      sessionStorage.setItem("faltkock-curtain", "open");
    } catch {
      // The opening animation is optional.
    }
    window.location.assign(destination);
  };

  curtain.addEventListener("click", () => {
    if (Date.now() - startedAt >= 600) finish();
  });

  window.setTimeout(() => curtain.classList.add("is-calling"), 800);
  window.setTimeout(() => {
    if (!finished) playIntroSound("ready");
  }, 900);
  window.setTimeout(() => {
    if (finished) return;
    curtain.classList.add("is-order");
    playIntroSound("order");
  }, 1850);
  window.setTimeout(finish, 3150);
}

function openCurtain() {
  try {
    if (sessionStorage.getItem("faltkock-curtain") !== "open") return;
    sessionStorage.removeItem("faltkock-curtain");
  } catch {
    return;
  }
  const curtain = createCurtain("is-opening");
  window.setTimeout(() => curtain.remove(), 1200);
}

if (page === "menu") openCurtain();

// Going back can restore the intro from cache with the curtain still closed.
window.addEventListener("pageshow", (event) => {
  if (!event.persisted || !introContinue) return;
  document.querySelector(".intro-curtain")?.remove();
  introTransitionStarted = false;
});

bindRankImages();
loadRankConfig();

document.querySelectorAll("[data-favorite]").forEach((button) => {
  button.addEventListener("click", () => {
    if (!favorites) return;
    const key = button.dataset.favorite;
    const updated = new Set(favorites);
    if (updated.has(key)) updated.delete(key);
    else updated.add(key);

    try {
      localStorage.setItem("faltkock-favorites", JSON.stringify([...updated]));
    } catch (error) {
      console.error("Kunde inte spara favoriter", error);
      window.alert("Favoriten kunde inte sparas. Kontrollera webbläsarens lagring.");
      return;
    }

    favorites = updated;
    const selected = favorites.has(key);
    button.setAttribute("aria-pressed", String(selected));
    button.textContent = selected ? "★" : "☆";
  });
});

document.querySelector("[data-back]")?.addEventListener("click", () => {
  if (window.history.length > 1) window.history.back();
  else window.location.assign("index.html");
});

const jsonGames = {
  gk: {
    "Isolerkärl 18 liter": { file: "isolerkärl18.json", kind: "measurements" },
    "Tryckkokkittel 35 liter": { file: "tryckkokkittel35.json", kind: "numbered", path: ["delar", "förteckning"] },
    "Lågtryckspanna 101": { file: "lågtryckspanna101.json", kind: "numbered", path: ["yttre_komponenter", "delar"] },
    HACCP: { file: "haccp.json", kind: "list", path: ["egenkontroll_och_haccp", "principer"] },
    Hygien: { file: "hygien.json", kind: "list", path: ["handtvätt", "moment"] }
  },
  volunteer: {
    Gradbeteckningar: { file: "gradbeteckningar.json", kind: "ranks" },
    Truppstorlekar: { file: "truppstorlekar.json", kind: "pairs" },
    Lystringsgrader: { file: "lystringsgrader.json", kind: "pairs" }
  },
  winter: {
    "Matsedel och livsmedel i kyla": { file: "matsedel-och-livsmedel-i-kyla.json", kind: "list", path: ["utskicksrapport", "fält"] },
    "Människan i kyla": { file: "manniskan-i-kyla.json", kind: "enumeration", path: ["punkter"] },
    Vindkyletabellen: { file: "vindkyletabellen.json", kind: "list", path: ["punkter"] },
    Flerskiktsprincipen: { file: "flerskiktsprincipen.json", kind: "list", path: ["punkter"] }
  },
  homeguard: {
    Värdegrund: { file: "vardegrund.json", kind: "acronym" }
  }
};

const gameImages = {
  gk: {
    "Isolerkärl 18 liter": { src: "images/games/isolerkarl-18.png", alt: "Isolerkärl 18 liter med numrerade delar" },
    "Tryckkokkittel 35 liter": { src: "images/games/tryckkokkittel-35.png", alt: "Isärtagen tryckkokkittel med numrerade delar" },
    "Lågtryckspanna 101": { src: "images/games/lagtryckspanna-101.png", alt: "Lågtryckspanna 101 med numrerade yttre komponenter" },
    Hygien: { src: "images/games/handhygien.png", alt: "Områden på handflata och handrygg som missas olika ofta vid handtvätt", credit: "Handtvättsinstruktion: Anna-Karin Wetzig, FSV/GP." }
  },
  winter: {
    "Lågtryckspanna 101 i kyla": { src: "images/games/lagtryckspanna-101.png", alt: "Lågtryckspanna 101 med numrerade yttre komponenter" },
    "Isolerkärl och isolering av mat": { src: "images/games/isolerkarl-18.png", alt: "Isolerkärl 18 liter med numrerade delar" }
  }
};

const rankGameImages = {
  Menig: "rank-Menig.png",
  "Menig 1": "rank-Menig-1.png",
  "Menig 2": "rank-Menig-2.png",
  "Menig 3": "rank-Menig-3.png",
  "Menig 4": "rank-Menig-4.png",
  Vicekorpral: "rank-Vice-korpral.png",
  Korpral: "rank-Korpral.png",
  Furir: "rank-Furir.png",
  Överfurir: "rank-Overfurir.png",
  Kadett: "rank-Kadett.png",
  Sergeant: "rank-Sergeant.png",
  Översergeant: "rank-Oversergeant.png",
  Fanjunkare: "rank-Fanjunkare.png",
  Förvaltare: "rank-Forvaltare.png",
  "Flottiljförvaltare eller regementsförvaltare": "rank-Regementsforvaltare.png"
};

let jsonGame = null;
let jsonGameRequest = 0;

function gameImageMarkup(image) {
  if (!image) return "";
  const credit = image.credit ? escapeHtml(image.credit) : "";
  return `<figure class="json-game-figure">
    <img class="${image.rank ? "json-game-rank-image" : ""}" data-game-image src="${escapeHtml(image.src)}" alt="${escapeHtml(image.alt)}">
    ${credit ? `<figcaption>${credit}</figcaption>` : ""}
  </figure>`;
}

function requireGameText(value) {
  if (typeof value !== "string" || !value.trim()) throw new Error("Övningsmaterialet innehåller en tom eller ogiltig text.");
  return value.trim();
}

function jsonGameEntries(data, config) {
  const entries = [];
  const add = (prompt, answer, image) => entries.push({
    prompt: requireGameText(prompt),
    answer: requireGameText(answer),
    image
  });
  let value = config.path?.reduce((current, key) => current?.[key], data);

  if (config.kind === "enumeration") {
    if (!Array.isArray(value) || value.length !== 1) throw new Error("Materialets uppräkning saknas eller är otydlig.");
    const match = requireGameText(value[0]).match(/\bbland annat (.+)\.$/i);
    if (!match) throw new Error("Materialets uppräkning kunde inte läsas.");
    value = match[1].split(/,\s*|\s+samt\s+/);
  }

  if (config.kind === "list" || config.kind === "enumeration") {
    if (!Array.isArray(value)) throw new Error("Materialets lista saknas.");
    value.forEach((item, index) => {
      const text = requireGameText(item);
      const source = config.kind === "enumeration" ? "uppräkning" : "lista";
      add(`Vilket alternativ står som nummer ${index + 1} i materialets ${source}?`, text);
    });
  } else if (config.kind === "numbered") {
    if (!Array.isArray(value)) throw new Error("Materialets delförteckning saknas.");
    const names = new Set();
    const numbers = new Set();
    value.forEach((item) => {
      const name = requireGameText(item?.namn);
      if (!Number.isInteger(item.nummer) || names.has(name) || numbers.has(item.nummer)) throw new Error("Delförteckningen innehåller otydliga nummer eller namn.");
      names.add(name);
      numbers.add(item.nummer);
      add(`Vilket nummer har ${name} i materialets förteckning?`, String(item.nummer));
    });
  } else if (config.kind === "measurements") {
    const measurements = [
      ["Volym", "volym_liter", "liter"],
      ["Innerbehållarens volym", "innerbehållares_volym_liter", "liter"],
      ["Vikt", "vikt_kg", "kg"],
      ["Längd", "längd_cm", "cm"],
      ["Bredd", "bredd_cm", "cm"],
      ["Höjd", "höjd_cm", "cm"]
    ];
    measurements.forEach(([label, key, unit]) => {
      const number = data.data?.[key];
      if (typeof number !== "number" || !Number.isFinite(number) || number <= 0) throw new Error(`Måttet ${label} saknas eller är ogiltigt.`);
      const answer = number.toLocaleString("sv-SE");
      add(`Vilket värde anges för ${label.toLocaleLowerCase("sv-SE")} (${unit})?`, answer);
    });
  } else if (config.kind === "ranks") {
    if (!Array.isArray(data.grader_i_bilden)) throw new Error("Materialets gradkategorier saknas.");
    const names = new Set();
    data.grader_i_bilden.forEach((group) => {
      const category = requireGameText(group?.kategori);
      if (!Array.isArray(group.grader)) throw new Error("Materialets grader saknas.");
      group.grader.forEach((rank) => {
        const name = requireGameText(rank);
        if (names.has(name)) throw new Error("En grad förekommer i flera kategorier.");
        names.add(name);
        const image = rankGameImages[name];
        if (!image) throw new Error(`Bild saknas för graden ${name}.`);
        add(`Vilken kategori tillhör ${name} enligt materialet?`, category, {
          src: `images/games/${image}`,
          alt: `Gradbeteckning för ${name} på fältuniform`,
          credit: "Fältuniform.",
          rank: true
        });
      });
    });
  } else if (config.kind === "pairs") {
    requireGameText(data.innehåll).split(/\r?\n/).filter((line) => line.trim()).forEach((line) => {
      const parts = line.split("=");
      if (parts.length !== 2) throw new Error("Materialets begrepp och beskrivningar är inte tydligt angivna.");
      const name = requireGameText(parts[0]);
      const answer = requireGameText(parts[1]);
      add(`Vad anges för ${name} i materialet?`, answer);
    });
  } else if (config.kind === "acronym") {
    const parts = requireGameText(data.innehåll).split("=");
    if (parts.length !== 2) throw new Error("Materialets förkortning saknas eller är otydlig.");
    const letters = Array.from(requireGameText(parts[0]));
    const words = parts[1].split(",").map(requireGameText);
    if (letters.length !== words.length || new Set(letters).size !== letters.length) throw new Error("Förkortningen kan inte kopplas entydigt till orden.");
    letters.forEach((letter, index) => add(`Vad står ${letter} för i ${parts[0].trim()} enligt materialet?`, words[index]));
  } else {
    throw new Error("Okänt format för övningsmaterialet.");
  }

  if (entries.length < 2 || new Set(entries.map((entry) => entry.answer)).size < 2) throw new Error("Materialet innehåller inte tillräckligt många olika svar.");
  return entries;
}

function shuffleGameAnswers(items) {
  const shuffled = [...items];
  for (let index = shuffled.length - 1; index > 0; index -= 1) {
    const other = Math.floor(Math.random() * (index + 1));
    [shuffled[index], shuffled[other]] = [shuffled[other], shuffled[index]];
  }
  return shuffled;
}

function startJsonGame() {
  const answers = [...new Set(jsonGame.entries.map((entry) => entry.answer))];
  jsonGame.questions = jsonGame.entries.map((entry) => ({
    ...entry,
    choices: shuffleGameAnswers([entry.answer, ...shuffleGameAnswers(answers.filter((answer) => answer !== entry.answer)).slice(0, 3)])
  }));
  jsonGame.question = 0;
  jsonGame.score = 0;
  jsonGame.answered = false;
  jsonGame.attemptId = newCabcdeAttemptId();
  renderJsonGameQuestion();
}

function renderJsonGameQuestion() {
  const question = jsonGame.questions[jsonGame.question];
  document.querySelector("#mode-progress").textContent = `STEG ${jsonGame.question + 1}/${jsonGame.questions.length}`;
  document.querySelector("#mode-content").innerHTML = `
    <h3 class="cabcde-prompt">${escapeHtml(question.prompt)}</h3>
    ${gameImageMarkup(question.image || jsonGame.image)}
    <div class="cabcde-answers json-game-answers">
      ${question.choices.map((choice, index) => `<button class="button secondary small" type="button" data-json-game-answer="${index}">${escapeHtml(choice)}</button>`).join("")}
    </div>
    <p class="cabcde-feedback" role="status" aria-live="polite"></p>
    <div data-json-game-next-container></div>`;
}

function answerJsonGame(button) {
  if (jsonGame.answered) return;
  const question = jsonGame.questions[jsonGame.question];
  const choiceIndex = Number(button.dataset.jsonGameAnswer);
  if (!Number.isInteger(choiceIndex) || choiceIndex < 0 || choiceIndex >= question.choices.length) {
    console.error("Ogiltigt svarsalternativ i övningen.");
    return;
  }
  jsonGame.answered = true;
  const correct = question.choices[choiceIndex] === question.answer;
  let earnedXp = 0;
  if (correct) {
    jsonGame.score += 1;
    earnedXp = awardXp(xpPerCorrectAnswer, `json-game:${page}:${jsonGame.title}:${jsonGame.attemptId}:${jsonGame.question}`);
  }
  playCabcdeFeedback(correct);
  document.querySelectorAll("[data-json-game-answer]").forEach((answer) => { answer.disabled = true; });
  const feedback = document.querySelector("#mode-content .cabcde-feedback");
  feedback.classList.add(correct ? "is-correct" : "is-incorrect");
  feedback.textContent = correct ? earnedXp ? `Rätt! +${earnedXp} XP` : "Rätt!" : `Fel. Rätt svar: ${question.answer}`;
  const last = jsonGame.question === jsonGame.questions.length - 1;
  document.querySelector("[data-json-game-next-container]").innerHTML = `<button class="button small" type="button" data-json-game-next>${last ? "Visa resultat" : "Nästa"}</button>`;
  document.querySelector("[data-json-game-next]").focus();
}

function nextJsonGameQuestion() {
  if (!jsonGame.answered) return;
  if (jsonGame.question < jsonGame.questions.length - 1) {
    jsonGame.question += 1;
    jsonGame.answered = false;
    renderJsonGameQuestion();
    return;
  }
  const perfect = jsonGame.score === jsonGame.questions.length;
  const bonusXp = perfect ? awardXp(perfectRoundBonusXp, `json-game:${page}:${jsonGame.title}:${jsonGame.attemptId}:perfect`) : 0;
  document.querySelector("#mode-progress").textContent = "KLART";
  document.querySelector("#mode-content").innerHTML = `
    <p class="eyebrow">Klart</p>
    <h3 class="cabcde-prompt">${jsonGame.score} av ${jsonGame.questions.length} rätt</h3>
    ${bonusXp ? `<p class="cabcde-feedback is-correct">Perfekt runda! +${bonusXp} XP bonus.</p>` : ""}
    <button class="button small" type="button" data-json-game-start>Spela igen</button>
    <a class="button small" href="meny.html">Gå tillbaka till menyn</a>`;
}

document.querySelectorAll("[data-mode]").forEach((button) => {
  button.addEventListener("click", async () => {
    const dialog = document.querySelector("#mode-dialog");
    const title = button.dataset.mode;
    const config = jsonGames[page]?.[title];
    const image = gameImages[page]?.[title];
    const request = ++jsonGameRequest;
    jsonGame = null;
    const course = {
      gk: "DEL 2 · GK FÄLTKOCK",
      volunteer: "DEL 1 · FRIVILLIGUTBILDNING",
      winter: "VINTERUTBILDNING",
      homeguard: "HEMVÄRNETS INTRODUKTIONSUTBILDNING"
    };
    document.querySelector("#mode-course").textContent = course[page];
    document.querySelector("#dialog-title").textContent = title;
    document.querySelector("#mode-progress").textContent = config ? "LADDAR" : "SAKNAS";
    document.querySelector("#mode-label").textContent = config ? "Övning · Frågor" : "Övningsmaterial saknas";
    document.querySelector("#mode-content").innerHTML = config
      ? "<p>Laddar övningsmaterial...</p>"
      : `${gameImageMarkup(image)}<p>Det här spelläget väntar på frågor och facit. Inga poäng delas ut innan innehållet är på plats.</p>`;
    dialog.showModal();
    if (!config) return;

    try {
      const response = await fetch(config.file, { cache: "no-store" });
      if (!response.ok) throw new Error(`HTTP ${response.status}`);
      const data = await response.json();
      if (!data || typeof data !== "object" || Array.isArray(data)) throw new Error("Övningsmaterialet är inte ett JSON-objekt.");
      const entries = jsonGameEntries(data, config);
      if (request !== jsonGameRequest || !dialog.open) return;
      jsonGame = { title, entries, image };
      startJsonGame();
    } catch (error) {
      if (request !== jsonGameRequest || !dialog.open) return;
      console.error(`Kunde inte läsa övningsmaterialet för ${title}.`, error);
      document.querySelector("#mode-progress").textContent = "FEL";
      document.querySelector("#mode-content").innerHTML = "<p>Övningsmaterialet kunde inte läsas eller är ofullständigt. Kontrollera JSON-filen och öppna appen via en lokal webbserver.</p>";
    }
  });
});

document.querySelector("[data-close]")?.addEventListener("click", () => document.querySelector("#mode-dialog").close());
document.querySelector("#mode-dialog")?.addEventListener("close", () => {
  jsonGameRequest += 1;
  jsonGame = null;
});
document.querySelector("#mode-dialog")?.addEventListener("error", (event) => {
  const image = event.target;
  if (!(image instanceof HTMLImageElement) || !image.matches("[data-game-image]")) return;
  console.error(`Kunde inte läsa spelbilden ${image.src}.`);
  const message = document.createElement("p");
  message.setAttribute("role", "alert");
  message.textContent = "Bilden kunde inte läsas.";
  image.after(message);
}, true);
document.querySelector("#mode-dialog")?.addEventListener("click", (event) => {
  if (!jsonGame || !(event.target instanceof Element)) return;
  if (event.target.closest("[data-json-game-start]")) startJsonGame();
  else if (event.target.closest("[data-json-game-answer]")) answerJsonGame(event.target.closest("[data-json-game-answer]"));
  else if (event.target.closest("[data-json-game-next]")) nextJsonGameQuestion();
});

let cabcdeQuestion = 0;
let cabcdeScore = 0;
let cabcdeAnswered = false;
let cabcdeAttemptId = "";

function newCabcdeAttemptId() {
  return `${Date.now()}-${Math.random().toString(36).slice(2)}`;
}

function renderCabcdeQuestion() {
  const game = document.querySelector("#cabcde-game");
  if (!game) return;

if (cabcdeQuestion >= cabcdeSteps.length) {
    document.querySelector("#cabcde-header-progress").textContent = "KLART";

    const perfectBonus = cabcdeScore === cabcdeSteps.length
      ? awardXp(perfectRoundBonusXp, `volunteer-cabcde:${cabcdeAttemptId}:perfect`)
      : 0;

    const bonusMessage = perfectBonus
      ? `<p class="cabcde-feedback is-correct">Perfekt runda! +${perfectBonus} XP bonus.</p>`
      : "";

    game.innerHTML = `
      <p class="eyebrow">Klart</p>
      <h3 class="cabcde-prompt">${cabcdeScore} av ${cabcdeSteps.length} rätt</h3>
      ${bonusMessage}
      <button class="button small" id="cabcde-play-again">Spela igen</button>
      <a class="button small" href="meny.html">Gå tillbaka till menyn</a>
    `;

    document.querySelector("#cabcde-play-again").addEventListener("click", () => {
      cabcdeQuestion = 0;
      cabcdeScore = 0;
      cabcdeAttemptId = crypto.randomUUID();

      renderCabcdeQuestion();
    });

    return;
}

  const step = cabcdeSteps[cabcdeQuestion];
  document.querySelector("#cabcde-header-progress").textContent = `STEG ${cabcdeQuestion + 1}/${cabcdeSteps.length}`;
  const answers = cabcdeSteps.map((answer, index) => `<button class="button secondary small" type="button" data-cabcde-answer="${index}">${escapeHtml(answer.meaning)}</button>`).join("");
  game.innerHTML = `<h3 class="cabcde-prompt">Vad står <span>${step.letter}</span> för?</h3>
    <div class="cabcde-answers">${answers}</div>
    <p class="cabcde-feedback" role="status" aria-live="polite"></p>`;
}

document.querySelector("[data-cabcde]")?.addEventListener("click", () => {
  cabcdeQuestion = 0;
  cabcdeScore = 0;
  cabcdeAnswered = false;
  cabcdeAttemptId = newCabcdeAttemptId();
  renderCabcdeQuestion();
  document.querySelector("#cabcde-dialog").showModal();
});

document.querySelector("[data-close-cabcde]")?.addEventListener("click", () => document.querySelector("#cabcde-dialog").close());

document.querySelector("#cabcde-game")?.addEventListener("click", (event) => {
  const answerButton = event.target.closest("[data-cabcde-answer]");
  if (answerButton && !cabcdeAnswered) {
    const correct = Number(answerButton.dataset.cabcdeAnswer) === cabcdeQuestion;
    cabcdeAnswered = true;
    const earnedXp = correct ? awardXp(xpPerCorrectAnswer, `volunteer-cabcde:${cabcdeAttemptId}:step:${cabcdeQuestion + 1}`) : 0;
    if (correct) cabcdeScore++;
    playCabcdeFeedback(correct);

    document.querySelectorAll("[data-cabcde-answer]").forEach((button) => { button.disabled = true; });
    const feedback = document.querySelector("#cabcde-game .cabcde-feedback");
    feedback.textContent = correct
      ? earnedXp ? `Rätt. +${earnedXp} XP.` : "Rätt. XP för det här steget är redan intjänad."
      : `Inte riktigt. Rätt svar: ${cabcdeSteps[cabcdeQuestion].meaning}.`;
    feedback.classList.add(correct ? "is-correct" : "is-incorrect");

    const nextButton = document.createElement("button");
    nextButton.className = "button small";
    nextButton.type = "button";
    nextButton.dataset.cabcdeNext = "";
    nextButton.textContent = cabcdeQuestion === cabcdeSteps.length - 1 ? "Visa resultat" : "Nästa";
    feedback.after(nextButton);
    return;
  }

  if (event.target.closest("[data-cabcde-next]")) {
    cabcdeQuestion++;
    cabcdeAnswered = false;
    renderCabcdeQuestion();
  }

  if (event.target.closest("[data-cabcde-restart]")) {
    cabcdeQuestion = 0;
    cabcdeScore = 0;
    cabcdeAnswered = false;
    cabcdeAttemptId = newCabcdeAttemptId();
    renderCabcdeQuestion();
  }
});

function saveSettings() {
  try {
    localStorage.setItem("faltkock-settings", JSON.stringify(storedSettings));
  } catch {
    // Local preferences are optional if browser storage is unavailable.
  }
}

document.querySelector("#profile-name")?.addEventListener("input", (event) => {
  storedSettings.name = event.currentTarget.value.trim().slice(0, 24) || "Rekryt";
  saveSettings();
});

document.querySelectorAll("[data-setting]").forEach((control) => {
  control.addEventListener("change", () => {
    storedSettings[control.dataset.setting] = control.type === "checkbox" ? control.checked : Number(control.value);
    saveSettings();
    if (control.dataset.setting === "sound" && control.checked) playButtonSound();
  });
});

let buttonAudioContext;
let buttonAudioResumePromise;

function playWhenAudioReady(context, play) {
  if (context.state === "running") {
    play();
    return;
  }
  if (context.state === "closed") return;

  if (!buttonAudioResumePromise) {
    buttonAudioResumePromise = context.resume().finally(() => {
      buttonAudioResumePromise = null;
    });
  }

  buttonAudioResumePromise.then(() => {
    if (context.state === "running") play();
  }).catch(() => {});
}

function playButtonSound() {
  if (storedSettings.sound === false) return;
  const AudioContextConstructor = window.AudioContext || window.webkitAudioContext;
  if (!AudioContextConstructor) return;

  const volume = (Number.isFinite(storedSettings.volume) ? storedSettings.volume : 60) / 100;
  if (volume <= 0) return;

  if (!buttonAudioContext || buttonAudioContext.state === "closed") {
    buttonAudioContext = new AudioContextConstructor();
  }

  const context = buttonAudioContext;
  const playTone = () => {
    if (context.state !== "running") return;
    const oscillator = context.createOscillator();
    const gain = context.createGain();
    const start = context.currentTime;
    oscillator.type = "sine";
    oscillator.frequency.setValueAtTime(720, start);
    oscillator.frequency.exponentialRampToValueAtTime(520, start + 0.045);
    gain.gain.setValueAtTime(0.07 * volume, start);
    gain.gain.exponentialRampToValueAtTime(0.001, start + 0.055);
    oscillator.connect(gain);
    gain.connect(context.destination);
    oscillator.start(start);
    oscillator.stop(start + 0.06);
  };

  playWhenAudioReady(context, playTone);
}

function playIntroSound(part) {
  if (storedSettings.sound === false) return;
  const AudioContextConstructor = window.AudioContext || window.webkitAudioContext;
  if (!AudioContextConstructor) return;

  const volume = (Number.isFinite(storedSettings.volume) ? storedSettings.volume : 60) / 100;
  if (volume <= 0) return;

  if (!buttonAudioContext || buttonAudioContext.state === "closed") {
    buttonAudioContext = new AudioContextConstructor();
  }

  const context = buttonAudioContext;
  playWhenAudioReady(context, () => {
    const now = context.currentTime;

    // A compressor and a short echo make it sound like a parade ground.
    const output = context.createDynamicsCompressor();
    output.connect(context.destination);
    const echo = context.createConvolver();
    const impulse = context.createBuffer(2, Math.ceil(context.sampleRate * 1.2), context.sampleRate);
    for (let channel = 0; channel < 2; channel += 1) {
      const data = impulse.getChannelData(channel);
      for (let index = 0; index < data.length; index += 1) data[index] = (Math.random() * 2 - 1) * (1 - index / data.length) ** 3;
    }
    echo.buffer = impulse;
    const echoLevel = context.createGain();
    echoLevel.gain.value = 0.25;
    echo.connect(echoLevel);
    echoLevel.connect(output);

    const fade = (source, at, length, level, filter) => {
      const gain = context.createGain();
      gain.gain.setValueAtTime(0.001, at);
      gain.gain.exponentialRampToValueAtTime(level * volume, at + 0.012);
      gain.gain.exponentialRampToValueAtTime(0.001, at + length);
      if (filter) {
        source.connect(filter);
        filter.connect(gain);
      } else {
        source.connect(gain);
      }
      gain.connect(output);
      gain.connect(echo);
      source.start(at);
      source.stop(at + length + 0.02);
    };

    const noise = (at, length, level, type, frequency) => {
      const buffer = context.createBuffer(1, Math.ceil(context.sampleRate * (length + 0.05)), context.sampleRate);
      const samples = buffer.getChannelData(0);
      for (let index = 0; index < samples.length; index += 1) samples[index] = Math.random() * 2 - 1;
      const source = context.createBufferSource();
      source.buffer = buffer;
      const filter = context.createBiquadFilter();
      filter.type = type;
      filter.frequency.value = frequency;
      fade(source, at, length, level, filter);
    };

    const boom = (at, level) => {
      const drum = context.createOscillator();
      drum.frequency.setValueAtTime(150, at);
      drum.frequency.exponentialRampToValueAtTime(40, at + 0.5);
      fade(drum, at, 0.7, level);
      noise(at, 0.18, level * 0.6, "lowpass", 900);
    };

    // A field snare: a short drum head tone plus the rattle of the snare wires.
    const snare = (at, strength) => {
      const head = context.createOscillator();
      head.type = "triangle";
      head.frequency.setValueAtTime(240, at);
      head.frequency.exponentialRampToValueAtTime(170, at + 0.05);
      fade(head, at, 0.08, strength * 0.8);
      noise(at, 0.09, strength, "highpass", 1800);
    };

    if (part === "ready") {
      // A tight, growing roll followed by three accented flams leading into the command.
      for (let hit = 0; hit < 20; hit += 1) {
        snare(now + hit * 0.028, 0.2 + hit * 0.025);
      }
      [0.62, 0.73, 0.84].forEach((time) => {
        snare(now + time - 0.022, 0.4);
        snare(now + time, 1);
      });
    } else if (part === "order") {
      // One heavy military drum hit; the higher layer keeps it audible on phone speakers.
      boom(now, 1);
      const body = context.createOscillator();
      body.type = "triangle";
      body.frequency.setValueAtTime(220, now);
      body.frequency.exponentialRampToValueAtTime(90, now + 0.2);
      fade(body, now, 0.5, 0.8);
    }
  });
}

function playCabcdeFeedback(correct) {
  if (storedSettings.sound === false) return;
  const AudioContextConstructor = window.AudioContext || window.webkitAudioContext;
  if (!AudioContextConstructor) return;

  const volume = (Number.isFinite(storedSettings.volume) ? storedSettings.volume : 60) / 100;
  if (volume <= 0) return;

  if (!buttonAudioContext || buttonAudioContext.state === "closed") {
    buttonAudioContext = new AudioContextConstructor();
  }

  const context = buttonAudioContext;
  const playTones = () => {
    if (context.state !== "running") return;

    const frequencies = correct ? [660, 880] : [330, 247];
    frequencies.forEach((frequency, index) => {
      const start = context.currentTime + index * 0.1;
      const oscillator = context.createOscillator();
      const gain = context.createGain();
      oscillator.type = "sine";
      oscillator.frequency.setValueAtTime(frequency, start);
      gain.gain.setValueAtTime(0.07 * volume, start);
      gain.gain.exponentialRampToValueAtTime(0.001, start + 0.075);
      oscillator.connect(gain);
      gain.connect(context.destination);
      oscillator.start(start);
      oscillator.stop(start + 0.08);
    });
  };

  playWhenAudioReady(context, playTones);
}

const buttonSoundSelector = "button, a[href], [role=\"button\"], input[type=\"button\"], input[type=\"submit\"], input[type=\"checkbox\"], input[type=\"radio\"], input[type=\"range\"], select, summary";

function isButtonSoundTarget(target, includeLabel = false) {
  if (!(target instanceof Element) || target.closest("[data-cabcde-answer], [data-json-game-answer]")) return false;
  return target.closest(buttonSoundSelector) || (includeLabel && target.closest("label")?.control?.matches(buttonSoundSelector));
}

document.addEventListener("pointerdown", (event) => {
  if (event.button !== 0 || !isButtonSoundTarget(event.target, true)) return;
  playButtonSound();
});

document.addEventListener("click", (event) => {
  if (event.detail !== 0 || !isButtonSoundTarget(event.target)) return;
  playButtonSound();
});

document.addEventListener("keydown", (event) => {
  if (!event.target.matches?.('input[type="range"]') || !["ArrowLeft", "ArrowRight", "ArrowUp", "ArrowDown", "Home", "End", "PageUp", "PageDown"].includes(event.key)) return;
  playButtonSound();
});