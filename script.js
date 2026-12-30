
/* ==========================================
   BLOX VALUES - SUPABASE + AUTH + ADMIN
========================================== */

// 1. SUPABASE

const SUPABASE_URL = "https://gmluauabowywwsgzlayu.supabase.co";
const SUPABASE_KEY = "sb_publishable_z-pzPqcBOz_vJYf81e7MgQ__YHB_2XY";

const supabaseClient = window.supabase.createClient(
    SUPABASE_URL,
    SUPABASE_KEY
);

// 2. LANGUAGE

let currentLanguage = "fr";

const translations = {
    fr: {
        "nav-home": "Accueil",
        "nav-values": "Values",
        "nav-trading": "Trading",
        "nav-about": "À propos",
        "login": "Connexion",
        "signup": "S'inscrire",
        "hero-description": "Découvre les values, compare les fruits et trouve les meilleures offres de trading. Tout au même endroit.",
        "explore": "Explorer les values →",
        "trading-btn": "Voir les offres",
        "stat-fruits": "Fruits répertoriés",
        "stat-offers": "Offres disponibles",
        "stat-users": "Membres",
        "values-title": "Values populaires",
        "values-description": "Consulte les valeurs des fruits les plus populaires.",
        "view-all": "Voir tout →",
        "trading-title": "Offres de trading",
        "trading-description": "Découvre les offres proposées par la communauté.",
        "no-offers": "Aucune offre pour le moment",
        "offers-description": "Les offres apparaîtront ici dès que la communauté commencera à publier.",
        "about-title": "Tout sur le trading Blox Fruits.",
        "about-description": "Blox Values est une plateforme communautaire dédiée aux values, aux échanges et à la découverte des fruits de Blox Fruits.",
        "physical": "Physical",
        "permanent": "Permanent",
        "loading": "Chargement des valeurs...",
        "no-fruits": "Aucun fruit disponible pour le moment.",
        "load-error": "Impossible de charger les valeurs. Réessaie plus tard.",
        "trading-value": "Trading Value",
        "beli-value": "Beli",
        "demand": "Demand",
        "trend": "Trend"
    },
    en: {
        "nav-home": "Home",
        "nav-values": "Values",
        "nav-trading": "Trading",
        "nav-about": "About",
        "login": "Login",
        "signup": "Sign Up",
        "hero-description": "Discover values, compare fruits and find the best trading offers. Everything in one place.",
        "explore": "Explore Values →",
        "trading-btn": "View Offers",
        "stat-fruits": "Listed Fruits",
        "stat-offers": "Available Offers",
        "stat-users": "Members",
        "values-title": "Popular Values",
        "values-description": "Check out the values of the most popular fruits.",
        "view-all": "View All →",
        "trading-title": "Trading Offers",
        "trading-description": "Discover offers posted by the community.",
        "no-offers": "No offers yet",
        "offers-description": "Offers will appear here once the community starts posting.",
        "about-title": "Everything about Blox Fruits trading.",
        "about-description": "Blox Values is a community platform dedicated to values, trading and discovering Blox Fruits.",
        "physical": "Physical",
        "permanent": "Permanent",
        "loading": "Loading values...",
        "no-fruits": "No fruits available yet.",
        "load-error": "Unable to load values. Please try again later.",
        "trading-value": "Trading Value",
        "beli-value": "Beli",
        "demand": "Demand",
        "trend": "Trend"
    }
};

function translate(key) {
    return translations[currentLanguage][key] || key;
}

function changeLanguage() {
    currentLanguage = currentLanguage === "fr" ? "en" : "fr";
    document.documentElement.lang = currentLanguage;

    document.querySelectorAll("[data-i18n]").forEach(element => {
        const value = translations[currentLanguage][element.dataset.i18n];
        if (value) element.textContent = value;
    });

    const languageButton = document.getElementById("languageBtn");

    if (languageButton) {
        languageButton.textContent =
            currentLanguage === "fr" ? "FR / EN" : "EN / FR";
    }

    renderFruits();
}

// 3. FRUIT DATA

let fruits = [];
let currentUser = null;
let isAdmin = false;

const fruitModes = {};

const trendOptions = [
    "Rising",
    "Doing Well",
    "Stable",
    "Fluctuating",
    "Unstable",
    "Declining",
    "Overpaid"
];

const fruitEmojis = {
    dragon: "🐉",
    kitsune: "🦊",
    mammoth: "🦣",
    "t-rex": "🦖",
    trex: "🦖",
    leopard: "🐆",
    dough: "🍩",
    buddha: "🧘",
    venom: "🐍",
    spirit: "👻",
    control: "🎮",
    shadow: "🌑",
    rumble: "⚡",
    lightning: "⚡",
    portal: "🌀",
    phoenix: "🔥",
    gravity: "🌌",
    blizzard: "❄️",
    sound: "🎵",
    pain: "💥",
    spider: "🕷️",
    love: "❤️",
    quake: "🌍",
    magma: "🌋",
    light: "✨",
    ice: "🧊",
    flame: "🔥",
    dark: "🌑",
    sand: "🏜️",
    rubber: "🎈",
    ghost: "👻",
    diamond: "💎",
    barrier: "🛡️",
    eagle: "🦅",
    creation: "🌱",
    gas: "☁️",
    yeti: "❄️",
    magnet: "🧲",
    rocket: "🚀",
    spin: "🌪️",
    blade: "🗡️",
    spring: "🌀",
    bomb: "💣",
    smoke: "💨",
    spike: "📌"
};

function getFruitEmoji(name) {
    const key = String(name || "").toLowerCase().trim();
    return fruitEmojis[key] || "🍈";
}

function formatValue(value) {
    const number = Number(value) || 0;

    if (number >= 1e12) {
        return (number / 1e12).toFixed(2).replace(/\.?0+$/, "") + "T";
    }

    if (number >= 1e9) {
        return (number / 1e9).toFixed(2).replace(/\.?0+$/, "") + "B";
    }

    if (number >= 1e6) {
        return (number / 1e6).toFixed(2).replace(/\.?0+$/, "") + "M";
    }

    if (number >= 1e3) {
        return (number / 1e3).toFixed(2).replace(/\.?0+$/, "") + "K";
    }

    return number.toLocaleString("en-US");
}

function getRarityClass(rarity) {
    const value = String(rarity || "common").toLowerCase();

    if (value.includes("mythical")) return "mythical";
    if (value.includes("legendary")) return "legendary";
    if (value.includes("rare")) return "rare";
    if (value.includes("uncommon")) return "uncommon";

    return "common";
}

function getFruitKey(fruit) {
    return String(fruit.id || fruit.name || "unknown");
}

function getFruitMode(fruit) {
    const key = getFruitKey(fruit);

    if (!fruitModes[key]) {
        fruitModes[key] = "physical";
    }

    return fruitModes[key];
}

// DEMAND

function getDemandScore(demand) {
    if (demand === null || demand === undefined || demand === "") {
        return 0;
    }

    const match = String(demand).match(/\d+(\.\d+)?/);

    if (!match) return 0;

    return Math.max(0, Math.min(10, Number(match[0])));
}

// TREND

function getTrendClass(trend) {
    const value = String(trend || "Stable")
        .toLowerCase()
        .replace(/\s+/g, "-");

    const allowed = [
        "rising",
        "doing-well",
        "stable",
        "fluctuating",
        "unstable",
        "declining",
        "overpaid"
    ];

    return allowed.includes(value) ? "trend-" + value : "trend-stable";
}

function getTrendLabel(trend) {
    const value = String(trend || "Stable").trim();

    return trendOptions.includes(value) ? value : "Stable";
}

// BELI PURCHASE PRICE

function getPurchasePrice(fruit) {
    const purchasePrice = Number(fruit.purchase_price) || 0;

    if (purchasePrice > 0) return purchasePrice;

    return Number(fruit.physical_beli) || 0;
}

// 4. FRUIT CARDS

function createFruitCard(fruit) {
    const card = document.createElement("article");
    card.className = "fruit-card";

    const key = getFruitKey(fruit);
    const mode = getFruitMode(fruit);

    const imageContainer = document.createElement("div");
    imageContainer.className = "fruit-image";

    if (fruit.image_url) {
        const image = document.createElement("img");

        image.src = fruit.image_url;
        image.alt = fruit.name || "Fruit";
        image.loading = "lazy";

        image.onerror = () => {
            image.remove();

            const fallback = document.createElement("span");
            fallback.className = "fruit-fallback";
            fallback.textContent = getFruitEmoji(fruit.name);

            imageContainer.appendChild(fallback);
        };

        imageContainer.appendChild(image);
    } else {
        const fallback = document.createElement("span");
        fallback.className = "fruit-fallback";
        fallback.textContent = getFruitEmoji(fruit.name);

        imageContainer.appendChild(fallback);
    }

    const name = document.createElement("h3");
    name.textContent = fruit.name || "Unknown";

    const rarity = document.createElement("span");
    rarity.className = "rarity " + getRarityClass(fruit.rarity);
    rarity.textContent = fruit.rarity || "Common";

    const modeSwitch = document.createElement("div");
    modeSwitch.className = "fruit-mode-switch";

    const physicalButton = document.createElement("button");
    physicalButton.type = "button";
    physicalButton.className = "fruit-mode-btn";
    physicalButton.textContent = translate("physical");

    const permanentButton = document.createElement("button");
    permanentButton.type = "button";
    permanentButton.className = "fruit-mode-btn";
    permanentButton.textContent = translate("permanent");

    const valueContainer = document.createElement("div");
    valueContainer.className = "fruit-value";

    const valueLabel = document.createElement("span");
    valueLabel.className = "fruit-value-label";
    valueLabel.textContent = translate("trading-value");

    const tradingValue = document.createElement("strong");

    const beliValue = document.createElement("small");
    beliValue.className = "fruit-beli";

    // DEMAND ET TREND

    const details = document.createElement("div");
    details.className = "fruit-details";

    const demandContainer = document.createElement("div");
    demandContainer.className = "fruit-demand";

    const demandHeader = document.createElement("div");
    demandHeader.className = "fruit-stat";

    const demandLabel = document.createElement("span");
    demandLabel.className = "fruit-stat-label";
    demandLabel.textContent = translate("demand");

    const demandValue = document.createElement("strong");
    demandValue.className = "fruit-demand-value";

    const demandBar = document.createElement("div");
    demandBar.className = "fruit-demand-bar";

    const demandFill = document.createElement("div");
    demandFill.className = "fruit-demand-fill";

    const demandScore = getDemandScore(fruit.demand);
     
    demandValue.textContent = `${demandScore}/10`;
    demandFill.style.width = `${demandScore * 10}%`;
      
    if (demandScore <= 3) {
        demandFill.style.background = "#ff4545";
    } else if (demandScore <= 6) {
        demandFill.style.background = "#ffe45c";
    } else {
        demandFill.style.background = "#39d99a";
    }

    const trendContainer = document.createElement("div");
    trendContainer.className = "fruit-stat";

    const trendLabel = document.createElement("span");
    trendLabel.className = "fruit-stat-label";
    trendLabel.textContent = translate("trend");

    const trendBadge = document.createElement("span");
    trendBadge.className = "fruit-trend " + getTrendClass(fruit.trend);
    trendBadge.textContent = getTrendLabel(fruit.trend);

    trendContainer.append(trendLabel, trendBadge);
    details.append(demandContainer, trendContainer);

    function updateCardValues(selectedMode) {
        const permanent = selectedMode === "perm";

        const tradingNumber = permanent
            ? fruit.perm_value
            : fruit.physical_value;

        tradingValue.textContent = formatValue(tradingNumber);

        // Le prix d'achat Beli est le même pour les deux modes.
        beliValue.textContent =
            translate("beli-value") + ": " + formatValue(getPurchasePrice(fruit));

        physicalButton.classList.toggle("active", !permanent);
        permanentButton.classList.toggle("active", permanent);

        physicalButton.setAttribute("aria-pressed", String(!permanent));
        permanentButton.setAttribute("aria-pressed", String(permanent));
    }

    physicalButton.addEventListener("click", () => {
        fruitModes[key] = "physical";
        updateCardValues("physical");
    });

    permanentButton.addEventListener("click", () => {
        fruitModes[key] = "perm";
        updateCardValues("perm");
    });

    modeSwitch.append(physicalButton, permanentButton);
    valueContainer.append(valueLabel, tradingValue, beliValue);

    card.append(
        imageContainer,
        name,
        rarity,
        modeSwitch,
        valueContainer,
        details
    );

    updateCardValues(mode);

    return card;
}

// 5. SORTING

function sortFruitsByPurchasePrice(fruitList) {
    const sorted = [...fruitList];
    const rarityMaxPrices = {};

    sorted.forEach(fruit => {
        const rarity = String(fruit.rarity || "Common");
        const price = getPurchasePrice(fruit);

        rarityMaxPrices[rarity] = Math.max(
            rarityMaxPrices[rarity] ?? 0,
            price
        );
    });

    sorted.sort((a, b) => {
        const rarityA = String(a.rarity || "Common");
        const rarityB = String(b.rarity || "Common");

        const maxA = rarityMaxPrices[rarityA] || 0;
        const maxB = rarityMaxPrices[rarityB] || 0;

        if (maxA !== maxB) return maxB - maxA;

        const priceA = getPurchasePrice(a);
        const priceB = getPurchasePrice(b);

        if (priceA !== priceB) return priceB - priceA;

        return String(a.name || "").localeCompare(String(b.name || ""));
    });

    return sorted;
}

function renderFruits() {
    const grid = document.getElementById("fruitGrid");
    if (!grid) return;

    grid.replaceChildren();

    if (!fruits.length) {
        const empty = document.createElement("div");
        empty.className = "values-loading";
        empty.textContent = translate("no-fruits");
        grid.appendChild(empty);
        return;
    }

    sortFruitsByPurchasePrice(fruits).forEach(fruit => {
        grid.appendChild(createFruitCard(fruit));
    });

    const fruitCount = document.getElementById("fruitCount");

    if (fruitCount) {
        fruitCount.textContent = fruits.length;
    }
}

// 6. LOAD FRUITS

async function loadFruits() {
    const grid = document.getElementById("fruitGrid");

    if (grid) {
        grid.innerHTML = "";

        const loading = document.createElement("div");
        loading.className = "values-loading";
        loading.textContent = translate("loading");

        grid.appendChild(loading);
    }

    const { data, error } = await supabaseClient
        .from("fruits")
        .select("*");

    if (error) {
        console.error("Fruit loading error:", error);

        if (grid) {
            grid.innerHTML = "";

            const message = document.createElement("div");
            message.className = "values-loading";
            message.textContent = translate("load-error");

            grid.appendChild(message);
        }

        return;
    }

    fruits = data || [];

    renderFruits();

    console.log("Fruits loaded:", fruits.length);
}

// 7. AUTH MODAL

let authModal;
let authMode = "login";

function createAuthModal() {
    authModal = document.createElement("div");
    authModal.className = "modal-overlay";
    authModal.id = "authModal";

    authModal.innerHTML = `
        <div class="modal-panel">
            <button class="modal-close" id="closeAuth" type="button">×</button>
            <h2 id="authTitle">Connexion</h2>
            <p class="modal-description" id="authDescription">
                Connecte-toi à ton compte Blox Values.
            </p>

            <form id="authForm">
                <div class="form-field" id="usernameField" hidden>
                    <label for="authUsername">Pseudo</label>
                    <input id="authUsername" type="text" minlength="3" maxlength="20"
                        placeholder="Ton pseudo" autocomplete="username">
                </div>

                <div class="form-field">
                    <label for="authEmail">Adresse e-mail</label>
                    <input id="authEmail" type="email" required
                        placeholder="exemple@email.com" autocomplete="email">
                </div>

                <div class="form-field">
                    <label for="authPassword">Mot de passe</label>
                    <input id="authPassword" type="password" required minlength="6"
                        placeholder="6 caractères minimum" autocomplete="current-password">
                </div>

                <button class="action-btn" id="authSubmit" type="submit" style="width:100%">
                    Se connecter
                </button>
            </form>

            <p class="modal-status" id="authStatus" role="status"></p>

            <p style="text-align:center;margin-top:16px;font-size:12px">
                <span id="authSwitchText">Pas encore de compte ?</span>
                <button id="authSwitch" type="button" class="text-button">S'inscrire</button>
            </p>
        </div>
    `;

    document.body.appendChild(authModal);

    document.getElementById("closeAuth")
        .addEventListener("click", closeAuthModal);

    authModal.addEventListener("click", event => {
        if (event.target === authModal) closeAuthModal();
    });

    document.getElementById("authSwitch").addEventListener("click", () => {
        authMode = authMode === "login" ? "signup" : "login";
        updateAuthModal();
    });

    document.getElementById("authForm")
        .addEventListener("submit", handleAuth);
}

function openAuthModal(mode) {
    authMode = mode;
    updateAuthModal();
    authModal.classList.add("open");
}

function closeAuthModal() {
    authModal.classList.remove("open");

    document.getElementById("authStatus").textContent = "";
    document.getElementById("authForm").reset();
}

function updateAuthModal() {
    const signup = authMode === "signup";

    document.getElementById("authTitle").textContent =
        signup ? "Créer un compte" : "Connexion";

    document.getElementById("authDescription").textContent =
        signup
            ? "Rejoins la communauté Blox Values."
            : "Connecte-toi à ton compte Blox Values.";

    document.getElementById("usernameField").hidden = !signup;
    document.getElementById("authUsername").required = signup;

    document.getElementById("authPassword").autocomplete =
        signup ? "new-password" : "current-password";

    document.getElementById("authSubmit").textContent =
        signup ? "Créer mon compte" : "Se connecter";

    document.getElementById("authSwitchText").textContent =
        signup ? "Déjà un compte ?" : "Pas encore de compte ?";

    document.getElementById("authSwitch").textContent =
        signup ? "Se connecter" : "S'inscrire";

    document.getElementById("authStatus").textContent = "";
}

// 8. SIGN UP / LOGIN

async function handleAuth(event) {
    event.preventDefault();

    const email = document.getElementById("authEmail").value.trim();
    const password = document.getElementById("authPassword").value;
    const username = document.getElementById("authUsername").value.trim();

    const status = document.getElementById("authStatus");
    const submit = document.getElementById("authSubmit");

    status.textContent = "Chargement...";
    submit.disabled = true;

    try {
        if (authMode === "signup") {
            if (username.length < 3 || username.length > 20) {
                throw new Error("Ton pseudo doit contenir entre 3 et 20 caractères.");
            }

            const { data, error } = await supabaseClient.auth.signUp({
                email,
                password,
                options: {
                    data: { username },
                    emailRedirectTo: window.location.origin + window.location.pathname
                }
            });

            if (error) throw error;

            if (data.session) {
                status.textContent = "Compte créé ! Tu es connecté.";
                await refreshAccount(data.user);
                setTimeout(closeAuthModal, 1000);
            } else {
                status.textContent =
                    "Compte créé ! Vérifie ta boîte mail pour confirmer ton adresse.";
            }
        } else {
            const { data, error } = await supabaseClient.auth.signInWithPassword({
                email,
                password
            });

            if (error) throw error;

            status.textContent = "Connexion réussie !";

            await refreshAccount(data.user);

            setTimeout(closeAuthModal, 800);
        }
    } catch (error) {
        status.textContent = error.message || "Une erreur est survenue.";
    } finally {
        submit.disabled = false;
    }
}

// 9. ACCOUNT + ADMIN ROLE

function updateAccountButtons(user) {
    const loginButton = document.getElementById("loginBtn");
    const signupButton = document.getElementById("signupBtn");

    if (!loginButton || !signupButton) return;

    if (user) {
        loginButton.textContent =
            user.user_metadata?.username || user.email || "Compte";

        signupButton.style.display = "none";
        loginButton.title = "Clique pour te déconnecter";

        loginButton.onclick = async () => {
            const { error } = await supabaseClient.auth.signOut();

            if (error) {
                alert(error.message);
            }
        };
    } else {
        loginButton.textContent = translate("login");
        signupButton.style.display = "";
        loginButton.title = "";

        loginButton.onclick = () => openAuthModal("login");
        signupButton.onclick = () => openAuthModal("signup");
    }
}

async function refreshAccount(user) {
    currentUser = user || null;
    isAdmin = false;

    updateAccountButtons(currentUser);

    const adminButton = document.getElementById("adminBtn");

    if (adminButton) {
        adminButton.hidden = true;
    }

    if (!currentUser) return;

    const { data, error } = await supabaseClient
        .from("profiles")
        .select("role")
        .eq("id", currentUser.id)
        .maybeSingle();

    if (error) {
        console.error("Profile role error:", error.message);
        return;
    }

    isAdmin = data?.role === "admin";

    if (adminButton) {
        adminButton.hidden = !isAdmin;
    }
}

// 10. ADMIN PANEL

let adminModal;
let editingFruitId = null;

function createAdminModal() {
    adminModal = document.createElement("div");
    adminModal.className = "modal-overlay";
    adminModal.id = "adminModal";

    adminModal.innerHTML = `
        <div class="modal-panel admin-panel">
            <button class="modal-close" id="closeAdmin" type="button">×</button>

            <h2>⚙ Panneau Admin</h2>
            <p class="modal-description">
                Ajoute, modifie ou supprime les fruits et leurs valeurs.
                Les modifications seront enregistrées dans Supabase.
            </p>

            <div class="admin-toolbar">
                <select id="adminFruitSelect" class="form-field">
                    <option value="">Choisir un fruit à modifier...</option>
                </select>

                <button class="action-btn secondary" id="newFruitBtn" type="button">
                    + Nouveau
                </button>
            </div>

            <div class="admin-fruit-list" id="adminFruitList"></div>

            <form id="adminFruitForm">
                <h3 class="admin-section-title">Informations du fruit</h3>

                <div class="form-grid">
                    <div class="form-field">
                        <label for="adminName">Nom</label>
                        <input id="adminName" type="text" required maxlength="60">
                    </div>

                    <div class="form-field">
                        <label for="adminRarity">Rareté</label>
                        <select id="adminRarity" required>
                            <option>Common</option>
                            <option>Uncommon</option>
                            <option>Rare</option>
                            <option>Legendary</option>
                            <option>Mythical</option>
                        </select>
                    </div>

                    <div class="form-field">
                        <label for="adminPurchase">Prix d'achat Beli</label>
                        <input id="adminPurchase" type="number" min="0" step="1" value="0">
                    </div>

                    <div class="form-field">
                        <label for="adminDemand">Demand</label>
                        <input id="adminDemand" type="text" maxlength="40" placeholder="Ex : 8/10">
                    </div>

                    <div class="form-field">
                        <label for="adminTrend">Trend</label>
                        <select id="adminTrend">
                            <option value="Rising">Rising</option>
                            <option value="Doing Well">Doing Well</option>
                            <option value="Stable" selected>Stable</option>
                            <option value="Fluctuating">Fluctuating</option>
                            <option value="Unstable">Unstable</option>
                            <option value="Declining">Declining</option>
                            <option value="Overpaid">Overpaid</option>
                        </select>
                    </div>
                </div>

                <h3 class="admin-section-title">Valeurs Physical</h3>

                <div class="form-grid">
                    <div class="form-field">
                        <label for="adminPhysicalValue">Trading Value</label>
                        <input id="adminPhysicalValue" type="number" min="0" step="1" value="0">
                    </div>
                </div>

                <h3 class="admin-section-title">Valeurs Permanent</h3>

                <div class="form-grid">
                    <div class="form-field">
                        <label for="adminPermValue">Trading Value</label>
                        <input id="adminPermValue" type="number" min="0" step="1" value="0">
                    </div>
                </div>

                <h3 class="admin-section-title">Image et description</h3>

                <div class="form-field">
                    <label for="adminImage">URL de l'image</label>
                    <input id="adminImage" type="url" placeholder="https://...">
                </div>

                <div class="form-field">
                    <label for="adminDescription">Description</label>
                    <textarea id="adminDescription" maxlength="1000"></textarea>
                </div>

                <div class="form-actions">
                    <button class="action-btn" id="saveFruitBtn" type="submit">
                        Enregistrer
                    </button>

                    <button class="action-btn danger" id="deleteFruitBtn" type="button" hidden>
                        Supprimer
                    </button>

                    <button class="action-btn secondary" id="resetFruitBtn" type="button">
                        Réinitialiser
                    </button>
                </div>

                <p class="modal-status" id="adminStatus" role="status"></p>
            </form>
        </div>
    `;

    document.body.appendChild(adminModal);

    document.getElementById("closeAdmin")
        .addEventListener("click", closeAdminModal);

    adminModal.addEventListener("click", event => {
        if (event.target === adminModal) closeAdminModal();
    });

    document.getElementById("newFruitBtn")
        .addEventListener("click", resetAdminForm);

    document.getElementById("resetFruitBtn")
        .addEventListener("click", resetAdminForm);

    document.getElementById("adminFruitSelect").addEventListener("change", event => {
        if (event.target.value) {
            const fruit = fruits.find(
                item => String(item.id) === event.target.value
            );

            if (fruit) fillAdminForm(fruit);
        }
    });

    document.getElementById("adminFruitForm")
        .addEventListener("submit", saveFruit);

    document.getElementById("deleteFruitBtn")
        .addEventListener("click", deleteFruit);
}

function openAdminModal() {
    if (!isAdmin) {
        alert("Accès réservé à l'administrateur.");
        return;
    }

    refreshAdminFruitList();
    resetAdminForm();

    adminModal.classList.add("open");
}

function closeAdminModal() {
    adminModal.classList.remove("open");
}

function refreshAdminFruitList() {
    const select = document.getElementById("adminFruitSelect");
    const list = document.getElementById("adminFruitList");

    select.replaceChildren();

    const defaultOption = document.createElement("option");
    defaultOption.value = "";
    defaultOption.textContent = "Choisir un fruit à modifier...";

    select.appendChild(defaultOption);
    list.replaceChildren();

    sortFruitsByPurchasePrice(fruits).forEach(fruit => {
        const option = document.createElement("option");

        option.value = fruit.id;
        option.textContent = fruit.name;

        select.appendChild(option);

        const row = document.createElement("div");
        row.className = "admin-fruit-row";

        const label = document.createElement("span");
        label.textContent = `${fruit.name} — ${fruit.rarity || "Common"}`;

        const edit = document.createElement("button");
        edit.type = "button";
        edit.textContent = "Modifier";

        edit.addEventListener("click", () => fillAdminForm(fruit));

        row.append(label, edit);
        list.appendChild(row);
    });
}

function setAdminField(id, value) {
    const field = document.getElementById(id);

    if (!field) return;

    field.value =
        value === null || value === undefined ? "" : value;
}

function resetAdminForm() {
    editingFruitId = null;

    document.getElementById("adminFruitForm").reset();

    setAdminField("adminPurchase", 0);
    setAdminField("adminDemand", "");
    setAdminField("adminTrend", "Stable");
    setAdminField("adminPhysicalValue", 0);
    setAdminField("adminPermValue", 0);

    document.getElementById("deleteFruitBtn").hidden = true;
    document.getElementById("adminFruitSelect").value = "";
    document.getElementById("adminStatus").textContent = "";
    document.getElementById("saveFruitBtn").textContent = "Ajouter le fruit";
}

function fillAdminForm(fruit) {
    editingFruitId = fruit.id;

    setAdminField("adminName", fruit.name);
    setAdminField("adminRarity", fruit.rarity || "Common");
    setAdminField("adminPurchase", getPurchasePrice(fruit));
    setAdminField("adminDemand", fruit.demand);
    setAdminField("adminTrend", getTrendLabel(fruit.trend));
    setAdminField("adminPhysicalValue", fruit.physical_value);
    setAdminField("adminPermValue", fruit.perm_value);
    setAdminField("adminImage", fruit.image_url);
    setAdminField("adminDescription", fruit.description);

    document.getElementById("adminFruitSelect").value = String(fruit.id);
    document.getElementById("deleteFruitBtn").hidden = false;
    document.getElementById("adminStatus").textContent = "";

    document.getElementById("saveFruitBtn").textContent =
        "Enregistrer les modifications";

    document.getElementById("adminFruitForm").scrollIntoView({
        behavior: "smooth",
        block: "start"
    });
}

function readNumberField(id) {
    const value = document.getElementById(id).value.trim();
    const number = Number(value || 0);

    if (!Number.isSafeInteger(number) || number < 0) {
        throw new Error(
            "Les valeurs numériques doivent être des nombres entiers positifs."
        );
    }

    return number;
}

async function saveFruit(event) {
    event.preventDefault();

    if (!isAdmin) {
        alert("Tu n'as pas les droits administrateur.");
        return;
    }

    const status = document.getElementById("adminStatus");
    const saveButton = document.getElementById("saveFruitBtn");

    saveButton.disabled = true;
    status.textContent = "Enregistrement...";

    try {
        const name = document.getElementById("adminName").value.trim();

        if (!name) {
            throw new Error("Le nom du fruit est obligatoire.");
        }

        const imageUrl = document.getElementById("adminImage").value.trim();

        if (imageUrl && !/^https?:\/\//i.test(imageUrl)) {
            throw new Error(
                "L'URL de l'image doit commencer par https:// ou http://."
            );
        }

        const beliPrice = readNumberField("adminPurchase");

        const fruitData = {
            name,
            rarity: document.getElementById("adminRarity").value,
            purchase_price: beliPrice,
            demand: document.getElementById("adminDemand").value.trim(),
            trend: document.getElementById("adminTrend").value,

            physical_value: readNumberField("adminPhysicalValue"),
            perm_value: readNumberField("adminPermValue"),

            // Compatibilité avec les anciennes colonnes Supabase.
            physical_beli: beliPrice,
            perm_beli: beliPrice,

            image_url: imageUrl || null,
            description: document.getElementById("adminDescription").value.trim()
        };

        let result;

        if (editingFruitId) {
            result = await supabaseClient
                .from("fruits")
                .update(fruitData)
                .eq("id", editingFruitId);
        } else {
            result = await supabaseClient
                .from("fruits")
                .insert(fruitData);
        }

        if (result.error) {
            throw result.error;
        }

        await loadFruits();

        refreshAdminFruitList();
        resetAdminForm();

        status.textContent = "Enregistré avec succès !";
    } catch (error) {
        console.error("Admin save error:", error);

        status.textContent =
            error.message || "Impossible d'enregistrer le fruit.";
    } finally {
        saveButton.disabled = false;
    }
}

async function deleteFruit() {
    if (!isAdmin || !editingFruitId) return;

    const fruit = fruits.find(
        item => String(item.id) === String(editingFruitId)
    );

    if (!fruit) return;

    const confirmed = confirm(
        `Supprimer définitivement ${fruit.name} ? Cette action est irréversible.`
    );

    if (!confirmed) return;

    const status = document.getElementById("adminStatus");
    const deleteButton = document.getElementById("deleteFruitBtn");

    deleteButton.disabled = true;
    status.textContent = "Suppression...";

    try {
        const { error } = await supabaseClient
            .from("fruits")
            .delete()
            .eq("id", editingFruitId);

        if (error) throw error;

        await loadFruits();

        refreshAdminFruitList();
        resetAdminForm();

        status.textContent = "Fruit supprimé.";
    } catch (error) {
        console.error("Admin delete error:", error);

        status.textContent =
            error.message || "Impossible de supprimer le fruit.";
    } finally {
        deleteButton.disabled = false;
    }
}

// 11. MOBILE MENU

function toggleMobileMenu() {
    const navLinks = document.querySelector(".nav-links");

    if (!navLinks) return;

    navLinks.classList.toggle("mobile-open");
}

document.querySelectorAll(".nav-links a").forEach(link => {
    link.addEventListener("click", () => {
        document.querySelector(".nav-links")
            ?.classList.remove("mobile-open");
    });
});

// 12. INITIALIZATION

document.addEventListener("DOMContentLoaded", async () => {
    createAuthModal();
    createAdminModal();

    document.getElementById("languageBtn")
        ?.addEventListener("click", changeLanguage);

    document.getElementById("mobileMenu")
        ?.addEventListener("click", toggleMobileMenu);

    document.getElementById("adminBtn")
        ?.addEventListener("click", openAdminModal);

    const { data, error } = await supabaseClient.auth.getSession();

    if (error) {
        console.error("Session error:", error.message);
    }

    await refreshAccount(data?.session?.user || null);

    supabaseClient.auth.onAuthStateChange((_event, session) => {
        setTimeout(() => {
            refreshAccount(session?.user || null);
        }, 0);
    });

    await loadFruits();

    console.log("Blox Values initialized successfully!");
    console.log("Supabase authentication ready!");
});
