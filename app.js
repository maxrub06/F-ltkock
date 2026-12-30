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
    ${page === "menu" ? '<div class="brand">' : '<a class="brand" href="index.html" aria-label="Till startsidan">'}
      <span class="brand-kicker">${current.kicker}</span>
      <strong>${current.title}</strong>
    ${page === "menu" ? "</div>" : "</a>"}
    <nav class="header-actions" aria-label="Huvudmeny">
      ${page === "menu" ? "" : '<a class="home-button" href="meny.html" aria-label="Utbildningsmeny">⌂</a>'}
      <a class="header-link" href="inställningar.html">Inställningar</a>
    </nav>
  </header>`;
}

function homePage() {
  return `<main class="intro-page">
    <section class="hero shell intro-hero" aria-labelledby="hero-title">
      <h1 id="hero-title" class="hero-mark">FÄLTKOCK</h1>
      <p class="hero-subtitle">Plugghjälp inför befattningsutbildning</p>
      <a class="button" href="meny.html">Gå vidare <span aria-hidden="true">→</span></a>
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
      <section class="panel account-panel" aria-labelledby="account-title">
        <div><h2 id="account-title">Mitt konto</h2><p>Konto och synk mellan enheter aktiveras när serveranslutning finns.</p></div>
        <a class="button secondary" href="inställningar.html#konto">Konto och inställningar</a>
      </section>
  </main>`;
}

function gkPage() {
  const cards = games.map((game, index) => `<article class="mode-card" id="mode-${index + 1}">
    <span class="mode-number">${String(index + 1).padStart(2, "0")} &nbsp;·&nbsp; ${game.number}</span>${favoriteButton(game.title)}
    <h3>${game.title}</h3>
    <p>${game.detail}</p>
    <button class="button secondary small" type="button" data-mode="${escapeHtml(game.title)}">Öppna spelläge <span aria-hidden="true">→</span></button>
  </article>`).join("");
  return `<main class="shell mode-menu-page">
    <div class="page-heading"><p class="eyebrow">Del 2 · Inför slutprovet</p><h1>GK Fältkock</h1><p>Välj ett område att repetera. Övningarna fylls med kursmaterial när frågorna och facit är klara.</p></div>
    ${profileStrip()}
    <div class="section-heading"><h2>Spellägen</h2></div>
    <section class="mode-grid" aria-label="Spellägen">${cards}</section>
    <dialog id="mode-dialog" aria-labelledby="dialog-title">
      <p class="eyebrow">Övningsmaterial saknas</p><h2 id="dialog-title"></h2>
      <p>Det här spelläget väntar på frågor och facit. Inga poäng delas ut innan innehållet är på plats.</p>
      <button class="button" type="button" data-close>Stäng</button>
    </dialog>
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
    <div class="page-heading"><p class="eyebrow">Del 1 · Frivilligutbildning</p><h1>Grundläggande soldatutbildning för frivilliga</h1><p>Välj ett område att repetera.</p></div>
    ${profileStrip()}
    <div class="section-heading"><h2>Spellägen</h2></div>
    <section class="mode-grid" aria-label="Spellägen">${cards}</section>
    <dialog id="mode-dialog" aria-labelledby="dialog-title">
      <p class="eyebrow">Övningsmaterial saknas</p><h2 id="dialog-title"></h2>
      <p>Det här spelläget väntar på frågor och facit. Inga poäng delas ut innan innehållet är på plats.</p>
      <button class="button" type="button" data-close>Stäng</button>
    </dialog>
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
    <div class="page-heading"><p class="eyebrow">Del 3 · Vinterutbildning</p><h1>Vinterutbildning fältkock</h1><p>Välj ett område att repetera. Övningarna fylls med kursmaterial när frågorna och facit är klara.</p></div>
    ${profileStrip()}
    <div class="section-heading"><h2>Spellägen</h2></div>
    <section class="mode-grid" aria-label="Spellägen">${cards}</section>
    <dialog id="mode-dialog" aria-labelledby="dialog-title">
      <p class="eyebrow">Övningsmaterial saknas</p><h2 id="dialog-title"></h2>
      <p>Det här spelläget väntar på frågor och facit. Inga poäng delas ut innan innehållet är på plats.</p>
      <button class="button" type="button" data-close>Stäng</button>
    </dialog>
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
    <div class="page-heading"><p class="eyebrow">Del 4 · Hemvärnet</p><h1>Hemvärnets introduktionsutbildning</h1><p>Välj ett område att repetera. Övningarna fylls med kursmaterial när frågorna och facit är klara.</p></div>
    ${profileStrip()}
    <div class="section-heading"><h2>Spellägen</h2></div>
    <section class="mode-grid" aria-label="Spellägen">${cards}</section>
    <dialog id="mode-dialog" aria-labelledby="dialog-title">
      <p class="eyebrow">Övningsmaterial saknas</p><h2 id="dialog-title"></h2>
      <p>Det här spelläget väntar på frågor och facit. Inga poäng delas ut innan innehållet är på plats.</p>
      <button class="button" type="button" data-close>Stäng</button>
    </dialog>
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
  const musicVolume = Number.isFinite(storedSettings.musicVolume) ? storedSettings.musicVolume : 75;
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
          <div class="setting-row"><div><label for="simple-mode">Enkel inlärning</label><span class="setting-description">Korta avsnitt och enklare frågor.</span></div><label class="switch"><input id="simple-mode" type="checkbox" data-setting="simpleMode" ${checked("simpleMode")}><span></span></label></div>
          <div class="setting-row"><div><label for="sound">Knappljud</label><span class="setting-description">Kort ljud vid tryck på knappar och kurskort.</span></div><label class="switch"><input id="sound" type="checkbox" data-setting="sound" ${checked("sound", true)}><span></span></label></div>
          <div class="setting-row"><div><label for="volume">Volym</label><span class="setting-description">Allt ljud i appen.</span></div><input class="range-control" id="volume" type="range" min="0" max="100" value="${volume}" data-setting="volume" aria-label="Volym"></div>
          <div class="setting-row"><div><label for="music">Musik i spelen</label><span class="setting-description">Musik är avstängd tills spelinnehåll finns.</span></div><label class="switch"><input id="music" type="checkbox" data-setting="music" ${checked("music")}><span></span></label></div>
          <div class="setting-row"><div><label for="music-volume">Musikvolym</label><span class="setting-description">Volymnivå för spelmusik.</span></div><input class="range-control" id="music-volume" type="range" min="0" max="100" value="${musicVolume}" data-setting="musicVolume" aria-label="Musikvolym"></div>
        </section>
      </div>
      <aside>
        <div class="account-status"><h3>Profilstatus</h3><p>XP och spelgrad sparas lokalt på den här enheten.</p></div>
      </aside>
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

document.querySelectorAll("[data-mode]").forEach((button) => {
  button.addEventListener("click", () => {
    const dialog = document.querySelector("#mode-dialog");
    document.querySelector("#dialog-title").textContent = button.dataset.mode;
    dialog.showModal();
  });
});

document.querySelector("[data-close]")?.addEventListener("click", () => document.querySelector("#mode-dialog").close());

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
    const feedback = document.querySelector(".cabcde-feedback");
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

  const playWhenRunning = () => {
    if (context.state === "running") playTone();
    else if (context.state !== "closed") context.addEventListener("statechange", playWhenRunning, { once: true });
  };

  if (context.state === "running") playTone();
  else context.resume().then(playWhenRunning).catch(() => {});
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

  const playWhenRunning = () => {
    if (context.state === "running") playTones();
    else if (context.state !== "closed") context.addEventListener("statechange", playWhenRunning, { once: true });
  };

  if (context.state === "running") playTones();
  else context.resume().then(playWhenRunning).catch(() => {});
}

const buttonSoundSelector = "button, a[href], [role=\"button\"], input[type=\"button\"], input[type=\"submit\"], input[type=\"checkbox\"], input[type=\"radio\"], input[type=\"range\"], select, summary";

function isButtonSoundTarget(target, includeLabel = false) {
  if (!(target instanceof Element) || target.closest("[data-cabcde-answer]")) return false;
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