// Games Configuration with Local Port mappings and styling metadata
const GAME_THEMES = {
  "toy-battle": {
    glowStart: "#f43f5e",
    glowEnd: "#ec4899",
    glowShadow: "rgba(244, 63, 94, 0.35)",
    bannerIcon: "🪖",
    bannerGradient: "linear-gradient(135deg, #4c0519, #1c1917)",
    bannerSvg: `<svg viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg" style="width:70%;height:70%;opacity:0.75;"><circle cx="30" cy="50" r="10" fill="#f43f5e" /><circle cx="70" cy="50" r="10" fill="#3b82f6" /><path d="M 45 50 L 55 50 M 50 45 L 50 55" stroke="#fff" stroke-width="4" stroke-linecap="round" /><path d="M20 75 C30 65, 70 65, 80 75" stroke="#f43f5e" stroke-width="3" stroke-dasharray="3 3" /></svg>`
  },
  "odyssee": {
    glowStart: "#10b981",
    glowEnd: "#14b8a6",
    glowShadow: "rgba(16, 185, 129, 0.35)",
    bannerIcon: "🐸",
    bannerGradient: "linear-gradient(135deg, #022c22, #111827)",
    bannerSvg: `<svg viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg" style="width:70%;height:70%;opacity:0.75;"><rect x="20" y="40" width="15" height="15" rx="4" fill="#10b981" /><rect x="65" y="30" width="15" height="15" rx="4" fill="#10b981" /><circle cx="50" cy="70" r="12" fill="#06b6d4" /><path d="M 27 55 C 27 75, 40 70, 50 70" stroke="#10b981" stroke-width="2" stroke-dasharray="4 4" /></svg>`
  },
  "trio": {
    glowStart: "#fbbf24",
    glowEnd: "#ea580c",
    glowShadow: "rgba(251, 191, 36, 0.35)",
    bannerIcon: "🃏",
    bannerGradient: "linear-gradient(135deg, #451a03, #18181b)",
    bannerSvg: `<svg viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg" style="width:70%;height:70%;opacity:0.75;"><rect x="25" y="25" width="20" height="30" rx="3" fill="#fbbf24" stroke="#fff" stroke-width="2" transform="rotate(-10 35 40)" /><rect x="55" y="25" width="20" height="30" rx="3" fill="#ea580c" stroke="#fff" stroke-width="2" transform="rotate(10 65 40)" /><circle cx="50" cy="75" r="10" fill="#ef4444" /></svg>`
  },
  "kalaha": {
    glowStart: "#3b82f6",
    glowEnd: "#6366f1",
    glowShadow: "rgba(59, 130, 246, 0.35)",
    bannerIcon: "🏺",
    bannerGradient: "linear-gradient(135deg, #172554, #0f172a)",
    bannerSvg: `<svg viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg" style="width:70%;height:70%;opacity:0.75;"><rect x="15" y="35" width="70" height="30" rx="15" fill="#1e293b" stroke="#3b82f6" stroke-width="3" /><circle cx="30" cy="50" r="8" fill="#fbbf24" /><circle cx="50" cy="50" r="8" fill="#38bdf8" /><circle cx="70" cy="50" r="8" fill="#ec4899" /></svg>`
  },
  "blokus": {
    glowStart: "#8b5cf6",
    glowEnd: "#d946ef",
    glowShadow: "rgba(139, 92, 246, 0.35)",
    bannerIcon: "🧱",
    bannerGradient: "linear-gradient(135deg, #3b0764, #18181b)",
    bannerSvg: `<svg viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg" style="width:70%;height:70%;opacity:0.75;"><path d="M 20 50 L 40 30 L 60 50 L 40 70 Z" fill="#8b5cf6" stroke="#fff" stroke-width="2" /><path d="M 45 70 L 65 50 L 85 70 L 65 90 Z" fill="#d946ef" stroke="#fff" stroke-width="2" /><path d="M 45 30 L 65 10 L 85 30 L 65 50 Z" fill="#3b82f6" stroke="#fff" stroke-width="2" /></svg>`
  },
  "puissance4": {
    glowStart: "#ef4444",
    glowEnd: "#f59e0b",
    glowShadow: "rgba(239, 68, 68, 0.4)",
    bannerIcon: "🔴",
    bannerGradient: "linear-gradient(135deg, #450a0a, #18181b)",
    bannerSvg: `<svg viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg" style="width:70%;height:70%;opacity:0.75;"><circle cx="35" cy="50" r="12" fill="#ef4444" /><circle cx="65" cy="50" r="12" fill="#eab308" /><rect x="15" y="70" width="70" height="8" rx="2" fill="#3b82f6" /></svg>`
  }
};

const isEnglish = document.documentElement.lang === "en" || window.location.pathname.includes("/en");
const path = window.location.pathname;
const isSubdir = path.includes("/en/") || path.endsWith("/en");
const BASE_URL = isSubdir ? "../" : "./";

const GAMES_FR = [
  {
    id: "ombres-des-nombres",
    name: "Les ombres des nombres",
    url: "games/ombres-des-nombres/index.html",
    desc: "Observe les formes, compose les nombres et calcule de 1 à 10.",
    online: true
  },
  {
    id: "toy-battle",
    name: "Toy Battle",
    url: "games/toy-battle/public/index.html",
    theme: "from-rose-600 to-pink-500",
    desc: "Jeu de stratégie tactique au tour par tour sur grille avec figurines et lignes de vue.",
    online: true
  },
  {
    id: "odyssee",
    name: "L'Odyssée des grenouilles",
    url: "games/odyssee/index.html",
    theme: "from-emerald-600 to-teal-500",
    desc: "Jeu de réflexion et de logique : guidez les grenouilles à travers l'étang de nénuphar en nénuphar.",
    online: true
  },
  {
    id: "trio",
    name: "Trio",
    url: "games/trio/index.html",
    theme: "from-amber-500 to-orange-600",
    desc: "Jeu de cartes tactique basé sur la mémoire et la déduction : retrouvez des trios de cartes identiques.",
    online: true
  },
  {
    id: "kalaha",
    name: "Kalaha",
    url: "games/kalaha/index.html",
    theme: "from-blue-600 to-indigo-500",
    desc: "Jeu de plateau traditionnel de la famille des mancalas : semez et récoltez les graines dans vos loges.",
    online: true
  },
  {
    id: "blokus",
    name: "Blokus",
    url: "games/blokus/index.html",
    theme: "from-violet-600 to-purple-500",
    desc: "Jeu de stratégie combinatoire abstrait : placez vos pièces géométriques en touchant uniquement les coins.",
    online: true
  },
  {
    id: "puissance4",
    name: "Puissance 4",
    url: "games/puissance4/index.html",
    theme: "from-yellow-500 to-red-600",
    desc: "Jeu de plateau classique d'alignement vertical : alignez quatre jetons de votre couleur pour l'emporter.",
    online: true
  }
];

const GAMES_EN = [
  {
    id: "ombres-des-nombres",
    name: "Les ombres des nombres",
    url: "games/ombres-des-nombres/index.html",
    desc: "Explore numbers, addition and subtraction with shapes. In French.",
    online: true
  },
  {
    id: "toy-battle",
    name: "Toy Battle",
    url: "games/toy-battle/public/index.html",
    theme: "from-rose-600 to-pink-500",
    desc: "Turn-based tactical grid strategy game featuring miniature figurines and line of sight.",
    online: true
  },
  {
    id: "odyssee",
    name: "Frog Odyssey",
    url: "games/odyssee/index.html",
    theme: "from-emerald-600 to-teal-500",
    desc: "Logic and puzzle game: guide frogs across the pond hopping from lily pad to lily pad.",
    online: true
  },
  {
    id: "trio",
    name: "Trio",
    url: "games/trio/index.html",
    theme: "from-amber-500 to-orange-600",
    desc: "Tactical card game based on memory and deduction: find triplets of identical cards.",
    online: true
  },
  {
    id: "kalaha",
    name: "Kalaha",
    url: "games/kalaha/index.html",
    theme: "from-blue-600 to-indigo-500",
    desc: "Traditional board game from the Mancala family: sow and harvest seeds across the pits.",
    online: true
  },
  {
    id: "blokus",
    name: "Blokus",
    url: "games/blokus/index.html",
    theme: "from-violet-600 to-purple-500",
    desc: "Abstract strategy board game: place your geometric polyomino pieces touching only at corners.",
    online: true
  },
  {
    id: "puissance4",
    name: "Connect Four",
    url: "games/puissance4/index.html",
    theme: "from-yellow-500 to-red-600",
    desc: "Classic vertical four-in-a-row alignment game: connect four tokens of your color to win.",
    online: true
  }
];

const I18N = {
  fr: {
    statusText: "Disponible",
    playBtn: "Jouer",
    quickSwitcherDefault: "Changer de jeu...",
    loadingText: (name) => `Chargement de ${name}...`,
  },
  en: {
    statusText: "Available",
    playBtn: "Play",
    quickSwitcherDefault: "Switch game...",
    loadingText: (name) => `Loading ${name}...`,
  }
};

const t = isEnglish ? I18N.en : I18N.fr;

const STATIC_GAMES = (isEnglish ? GAMES_EN : GAMES_FR).map(g => ({
  ...g,
  url: BASE_URL + g.url
}));

// Initialize app
document.addEventListener("DOMContentLoaded", () => {
  renderGamesGrid(STATIC_GAMES);
  updateQuickSwitcher(STATIC_GAMES);
  
  // Set up event listeners
  setupListeners();
});

// Setup global event listeners
function setupListeners() {
  const btnBack = document.getElementById("btn-back");
  const btnRefresh = document.getElementById("btn-refresh");
  const btnNewTab = document.getElementById("btn-new-tab");
  const quickSwitcher = document.getElementById("quick-switcher");
  const gameFrame = document.getElementById("game-frame");
  const iframeLoading = document.getElementById("iframe-loading");
  
  btnBack.addEventListener("click", exitToHub);
  btnRefresh.addEventListener("click", reloadActiveGame);
  btnNewTab.addEventListener("click", openActiveGameInNewTab);
  
  quickSwitcher.addEventListener("change", (e) => {
    const gameId = e.target.value;
    if (gameId) {
      launchGame(gameId);
      // Reset select index so they can select again
      quickSwitcher.value = "";
    }
  });

  gameFrame.addEventListener("load", () => {
    // Hide the loader once iframe finishes loading
    if (gameFrame.src !== "about:blank") {
      iframeLoading.style.opacity = "0";
      setTimeout(() => {
        iframeLoading.style.display = "none";
      }, 300);
    }
  });
}

// Render the grid of available games
function renderGamesGrid(games) {
  const grid = document.getElementById("games-grid");
  grid.innerHTML = ""; // Clear loader or previous entries
  
  games.forEach(game => {
    const theme = GAME_THEMES[game.id] || {
      glowStart: "#6366f1",
      glowEnd: "#a855f7",
      glowShadow: "rgba(99, 102, 241, 0.2)",
      bannerIcon: "🎮",
      bannerGradient: "linear-gradient(135deg, #1e293b, #0f172a)",
      bannerSvg: `<svg viewBox="0 0 100 100" fill="none" style="width:60%;height:60%;opacity:0.5;"><circle cx="50" cy="50" r="30" fill="#fff" /></svg>`
    };
    
    const card = document.createElement("div");
    card.className = "game-card";
    
    // Set custom CSS variables for color styling
    card.style.setProperty("--glow-start", theme.glowStart);
    card.style.setProperty("--glow-end", theme.glowEnd);
    card.style.setProperty("--glow-shadow", theme.glowShadow);
    
    const statusText = t.statusText;
    const statusClass = "online";
    
    card.innerHTML = `
      <div class="card-artwork" style="background: ${theme.bannerGradient}">
        <img src="${BASE_URL}assets/${game.id}.png" class="artwork-img" alt="${game.name}" onerror="this.style.display='none'; this.nextElementSibling.style.display='flex';">
        <div class="artwork-fallback" style="width:100%; height:100%; display:flex; align-items:center; justify-content:center;">
          ${theme.bannerSvg}
        </div>
        <div class="card-badges">
          <span class="badge status ${statusClass}">
            <span class="badge-dot"></span>
            ${statusText}
          </span>
        </div>
      </div>
      <div class="card-details">
        <h2 class="game-title">${theme.bannerIcon} ${game.name}</h2>
        <p class="game-desc">${game.desc}</p>
        <button class="btn btn-primary" onclick="launchGame('${game.id}')">
          ${t.playBtn}
          <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><polygon points="5 3 19 12 5 21 5 3"></polygon></svg>
        </button>
      </div>
    `;
    
    grid.appendChild(card);
  });
}

// Populate the quick game switcher dropdown
function updateQuickSwitcher(games) {
  const switcher = document.getElementById("quick-switcher");
  
  // Clear extra options, keep the disabled placeholder
  switcher.innerHTML = `<option value="" disabled selected>${t.quickSwitcherDefault}</option>`;
  
  games.forEach(game => {
    const option = document.createElement("option");
    option.value = game.id;
    option.textContent = game.name;
    switcher.appendChild(option);
  });
}

// Launch selected game into the iframe
function launchGame(gameId) {
  const game = STATIC_GAMES.find(g => g.id === gameId);
  if (!game) return;
  
  const dashboard = document.getElementById("dashboard");
  const gameView = document.getElementById("game-view");
  const gameFrame = document.getElementById("game-frame");
  const iframeLoading = document.getElementById("iframe-loading");
  const iframeLoadingText = document.getElementById("iframe-loading-text");
  const activeGameTitle = document.getElementById("active-game-title");
  
  // Set details and show loader
  activeGameTitle.textContent = game.name;
  iframeLoadingText.textContent = t.loadingText(game.name);
  iframeLoading.style.display = "flex";
  iframeLoading.style.opacity = "1";
  
  // Switch Views
  dashboard.classList.remove("active");
  gameView.classList.add("active");
  
  // Load iframe
  gameFrame.src = game.url;
}

// Exit the game view and return to main dashboard
function exitToHub() {
  const dashboard = document.getElementById("dashboard");
  const gameView = document.getElementById("game-view");
  const gameFrame = document.getElementById("game-frame");
  
  // Unload iframe
  gameFrame.src = "about:blank";
  
  // Switch Views
  gameView.classList.remove("active");
  dashboard.classList.add("active");
}

// Reload the active game iframe
function reloadActiveGame() {
  const gameFrame = document.getElementById("game-frame");
  const iframeLoading = document.getElementById("iframe-loading");
  
  if (gameFrame.src !== "about:blank") {
    iframeLoading.style.display = "flex";
    iframeLoading.style.opacity = "1";
    gameFrame.src = gameFrame.src; // Reload
  }
}

// Open active game in a new browser tab
function openActiveGameInNewTab() {
  const gameFrame = document.getElementById("game-frame");
  if (gameFrame.src !== "about:blank") {
    window.open(gameFrame.src, "_blank");
  }
}

// Expose launchGame globally so inline onclick handlers work
window.launchGame = launchGame;
