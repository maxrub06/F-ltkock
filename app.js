const xpRanks = [
  { name: "Rekryt", xp: 0 },
  { name: "Menig", xp: 100 },
  { name: "Vicekorpral", xp: 300 },
  { name: "Korpral", xp: 650 },
  { name: "Furir", xp: 1100 },
  { name: "Överfurir", xp: 1700 },
  { name: "Sergeant", xp: 2500 },
  { name: "Översergeant", xp: 3500 },
  { name: "Fanjunkare", xp: 5000 }
];

const games = [
  { title: "Isolerkärl 18 liter", detail: "Lär dig delarna och deras placering.", number: "MATERIEL · 18 L" },
  { title: "Tryckkokkittel 35 liter", detail: "Träna på kittelns delar och funktioner.", number: "MATERIEL · 35 L" },
  { title: "Kokspis 102", detail: "Öva på kokspisens uppbyggnad.", number: "MATERIEL · 102" },
  { title: "Lågtryckspanna 101", detail: "Identifiera pannans delar och användning.", number: "MATERIEL · 101" },
  { title: "HACCP", detail: "Repetera livsmedelssäkerhet och egenkontroll.", number: "LIVSMEDELSSÄKERHET" },
  { title: "Hygien", detail: "Repetera rutiner för personlig hygien och kökshygien.", number: "GRUNDKUNSKAP" }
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
  { title: "Folkrätt", category: "Försvarsupplysning" }
];

const pages = {
  home: { title: "FÄLTKOCK", kicker: "PLUGGHJÄLP · LÄGET" },
  menu: { title: "VÄLJ UTBILDNING", kicker: "FÄLTKOCK" },
  gk: { title: "GK FÄLTKOCK", kicker: "DEL 2 · INFÖR SLUTPROVET" },
  winter: { title: "VINTER FÄLTKOCK", kicker: "DEL 3 · VINTERUTBILDNING" },
  volunteer: { title: "GRUNDSOLDATUTBILDNING", kicker: "DEL 1 · FRIVILLIGUTBILDNING" },
  homeguard: { title: "HEMVÄRNETS INTRODUKTION", kicker: "DEL 4 · HEMVÄRNET" },
  settings: { title: "INSTÄLLNINGAR", kicker: "FÄLTKOCK" }
};

const page = document.body.dataset.page || "home";
const app = document.querySelector("#app");
const storedSettings = readStored("faltkock-settings", {});

function readStored(key, fallback) {
  try {
    const value = localStorage.getItem(key);
    return value ? JSON.parse(value) : fallback;
  } catch {
    return fallback;
  }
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
  const xp = 0;
  const rank = currentRank(xp);
  const name = escapeHtml(storedSettings.name || "Rekryt");
  return `<section class="profile-strip" aria-label="Din grad och dina erfarenhetspoäng">
    <div class="rank-insignia" aria-hidden="true">●</div>
    <div>
      <p class="profile-name">${name}</p>
      <p class="profile-rank">${rank.name}</p>
      <div class="xp-track" aria-label="${xp} XP">${progressSegments(xp)}</div>
      <p class="xp-caption">${xp} XP · ${xpRanks[1].xp} till ${xpRanks[1].name}</p>
    </div>
  </section>`;
}

function header() {
  const current = pages[page] || pages.home;
  if (page === "home") {
    return `<header class="site-header intro-header"><p>FÄLTKOCK &nbsp;·&nbsp; UTBILDNING &nbsp;·&nbsp; 2026-12-23</p></header>`;
  }
  return `<header class="site-header">
    <button class="icon-button" type="button" data-back aria-label="Gå tillbaka">‹</button>
    <a class="brand" href="index.html" aria-label="Till startsidan">
      <span class="brand-kicker">${current.kicker}</span>
      <strong>${current.title}</strong>
    </a>
    <nav class="header-actions" aria-label="Huvudmeny">
      <a class="home-button" href="index.html" aria-label="Startsida">⌂</a>
      <a class="header-link" href="inställningar.html">Inställningar</a>
    </nav>
  </header>`;
}

function homePage() {
  return `<main class="intro-page">
    <section class="hero shell intro-hero" aria-labelledby="hero-title">
      <h1 id="hero-title" class="hero-mark">FÄLTKOCK</h1>
      <p class="hero-subtitle">Plugghjälp inför slutprovet</p>
      <a class="button" href="meny.html">Gå vidare <span aria-hidden="true">→</span></a>
      <p class="hero-note">En samlingsplats för utbildning och repetition.</p>
    </section>
  </main>`;
}

function menuPage() {
  return `<main class="shell" id="kurser" aria-labelledby="courses-title">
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
      <section class="panel account-panel" aria-labelledby="account-title">
        <div><h2 id="account-title">Mitt konto</h2><p>Konto och synk mellan enheter aktiveras när serveranslutning finns.</p></div>
        <a class="button secondary" href="inställningar.html#konto">Konto och inställningar</a>
      </section>
  </main>`;
}

function gkPage() {
  const cards = games.map((game, index) => `<article class="mode-card">
    <span class="mode-number">${String(index + 1).padStart(2, "0")} &nbsp;·&nbsp; ${game.number}</span>
    <h3>${game.title}</h3>
    <p>${game.detail}</p>
    <button class="button secondary small" type="button" data-mode="${escapeHtml(game.title)}">Öppna spelläge <span aria-hidden="true">→</span></button>
  </article>`).join("");
  return `<main class="shell">
    <div class="page-heading"><p class="eyebrow">Del 2 · Inför slutprovet</p><h1>GK Fältkock</h1><p>Välj ett område att repetera. Övningarna fylls med kursmaterial när frågorna och facit är klara.</p></div>
    ${profileStrip()}
    <div class="section-heading"><h2>Spellägen</h2></div>
    <section class="mode-grid" aria-label="Spellägen">${cards}</section>
    <p class="notice">Spellägena är förberedda. Frågor, svar och poängsättning läggs till när kursmaterialet har skickats in.</p>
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
    return `<article class="mode-card">
    <span class="mode-number">${String(index + 1).padStart(2, "0")} &nbsp;·&nbsp; ${game.category}</span>
    <h3>${game.title}</h3>
    <p>Övningsmaterial inväntar frågor och facit.</p>
    ${gameButton}
  </article>`;
  }).join("");
  return `<main class="shell volunteer-page">
    <div class="page-heading"><p class="eyebrow">Del 1 · Frivilligutbildning</p><h1>Grundläggande soldatutbildning för frivilliga</h1><p>Välj ett område att repetera.</p></div>
    ${profileStrip()}
    <div class="section-heading"><h2>Spellägen</h2></div>
    <section class="mode-grid" aria-label="Spellägen">${cards}</section>
    <p class="notice">Spellägena är förberedda. Frågor, svar och poängsättning läggs till när kursmaterialet har skickats in.</p>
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

function rankRows() {
  const symbols = ["○", "⌃", "⌃⌃", "≋", "≋", "≋", "≋", "≋", "≋"];
  return xpRanks.map((rank, index) => `<div class="rank-row">
    <span class="rank-mark" aria-hidden="true">${symbols[index]}</span>
    <span class="rank-name">${rank.name}</span>
    <span class="rank-xp">${rank.xp} XP</span>
  </div>`).join("");
}

function settingsPage() {
  const name = escapeHtml(storedSettings.name || "Rekryt");
  const checked = (key, fallback = false) => (storedSettings[key] ?? fallback) ? "checked" : "";
  const volume = Number.isFinite(storedSettings.volume) ? storedSettings.volume : 60;
  const musicVolume = Number.isFinite(storedSettings.musicVolume) ? storedSettings.musicVolume : 75;
  return `<main class="shell">
    <div class="page-heading"><p class="eyebrow">Fältkock</p><h1>Inställningar</h1></div>
    <div class="settings-layout">
      <div>
        <section class="panel" id="konto" aria-labelledby="account-heading">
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
        <section class="rank-list" aria-labelledby="ranks-heading"><h2 id="ranks-heading">Grader och XP</h2>${rankRows()}</section>
        <div class="account-status"><h3>Profilstatus</h3><p>XP och grad visas här. Poäng kan börja tjänas när spellägenas innehåll och kontoanslutning är klara.</p></div>
      </aside>
    </div>
    <p class="footer">Fältkock · Version 2026-12-23</p>
  </main>`;
}

const pageContent = {
  home: homePage,
  menu: menuPage,
  gk: gkPage,
  winter: () => otherCoursePage("Vinterutbildning fältkock", "Del 3 · Vinterutbildning", "Fältkock i vinterförhållanden."),
  volunteer: volunteerPage,
  homeguard: () => otherCoursePage("Hemvärnets introduktionsutbildning", "Del 4 · Hemvärnet", "Kursyta för Hemvärnets introduktionsutbildning."),
  settings: settingsPage
};

app.innerHTML = `${header()}${(pageContent[page] || homePage)()}`;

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

function renderCabcdeQuestion() {
  const game = document.querySelector("#cabcde-game");
  if (!game) return;

  if (cabcdeQuestion >= cabcdeSteps.length) {
    document.querySelector("#cabcde-header-progress").textContent = "KLART";
    game.innerHTML = `<p class="eyebrow">Klart</p><h3 class="cabcde-prompt">${cabcdeScore} av ${cabcdeSteps.length} rätt</h3><button class="button small" type="button" data-cabcde-restart>Spela igen</button>`;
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
  renderCabcdeQuestion();
  document.querySelector("#cabcde-dialog").showModal();
});

document.querySelector("[data-close-cabcde]")?.addEventListener("click", () => document.querySelector("#cabcde-dialog").close());

document.querySelector("#cabcde-game")?.addEventListener("click", (event) => {
  const answerButton = event.target.closest("[data-cabcde-answer]");
  if (answerButton && !cabcdeAnswered) {
    const correct = Number(answerButton.dataset.cabcdeAnswer) === cabcdeQuestion;
    cabcdeAnswered = true;
    if (correct) cabcdeScore++;
    playCabcdeFeedback(correct);

    document.querySelectorAll("[data-cabcde-answer]").forEach((button) => { button.disabled = true; });
    const feedback = document.querySelector(".cabcde-feedback");
    feedback.textContent = correct
      ? "Rätt."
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

function isButtonSoundTarget(target) {
  return target instanceof Element && target.closest(buttonSoundSelector);
}

document.addEventListener("pointerdown", (event) => {
  if (event.button !== 0 || !isButtonSoundTarget(event.target)) return;
  playButtonSound();
});

document.addEventListener("click", (event) => {
  if (event.detail !== 0 || !isButtonSoundTarget(event.target)) return;
  playButtonSound();
});