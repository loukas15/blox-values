
/* ==========================================
   BLOX VALUES - SUPABASE + AUTH + VALUES
========================================== */

// 1. SUPABASE CONFIGURATION

const SUPABASE_URL = "https://gmluauabowywwsgzlayu.supabase.co";
const SUPABASE_KEY = "sb_publishable_z-pzPqcBOz_vJYf81e7MgQ__YHB_2XY";

const supabaseClient = window.supabase.createClient(
    SUPABASE_URL,
    SUPABASE_KEY
);

// 2. LANGUAGE SYSTEM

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
        "beli-value": "Beli"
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
        "beli-value": "Beli"
    }
};

function translate(key) {
    return translations[currentLanguage][key] || key;
}

function changeLanguage() {
    currentLanguage = currentLanguage === "fr" ? "en" : "fr";

    document.documentElement.lang = currentLanguage;

    document.querySelectorAll("[data-i18n]").forEach(element => {
        const key = element.dataset.i18n;
        const translation = translations[currentLanguage][key];

        if (translation) {
            element.textContent = translation;
        }
    });

    const button = document.getElementById("languageBtn");

    if (button) {
        button.textContent = currentLanguage === "fr" ? "FR / EN" : "EN / FR";
    }

    renderFruits();
}

// 3. FRUIT VALUES SYSTEM

let currentValueMode = "physical";
let fruits = [];

const fruitEmojis = {
    "dragon": "🐉",
    "kitsune": "🦊",
    "mammoth": "🦣",
    "t-rex": "🦖",
    "trex": "🦖",
    "leopard": "🐆",
    "dough": "🍩",
    "buddha": "🧘",
    "venom": "🐍",
    "spirit": "👻",
    "control": "🎮",
    "shadow": "🌑",
    "rumble": "⚡",
    "portal": "🌀",
    "phoenix": "🔥",
    "gravity": "🌌",
    "blizzard": "❄️",
    "sound": "🎵",
    "pain": "💥",
    "spider": "🕷️",
    "love": "❤️",
    "quake": "🌍",
    "magma": "🌋",
    "light": "✨",
    "ice": "🧊",
    "flame": "🔥",
    "dark": "🌑",
    "sand": "🏜️",
    "rubber": "🎈",
    "ghost": "👻",
    "diamond": "💎",
    "barrier": "🛡️",
    "eagle": "🦅",
    "creation": "🌱",
    "gas": "☁️",
    "yeti": "❄️",
    "meme": "😂"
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

function createFruitCard(fruit) {
    const card = document.createElement("article");
    card.className = "fruit-card";

    const imageContainer = document.createElement("div");
    imageContainer.className = "fruit-image";

    if (fruit.image_url) {
        const image = document.createElement("img");
        image.src = fruit.image_url;
        image.alt = fruit.name || "Fruit";
        image.loading = "lazy";
        image.onerror = () => {
            image.replaceWith(document.createTextNode(getFruitEmoji(fruit.name)));
        };
        imageContainer.appendChild(image);
    } else {
        imageContainer.textContent = getFruitEmoji(fruit.name);
    }

    const name = document.createElement("h3");
    name.textContent = fruit.name || "Unknown";

    const rarity = document.createElement("span");
    rarity.className = "rarity " + getRarityClass(fruit.rarity);
    rarity.textContent = fruit.rarity || "Common";

    const valueContainer = document.createElement("div");
    valueContainer.className = "fruit-value";

    const valueLabel = document.createElement("span");
    valueLabel.textContent = translate("trading-value");

    const tradingValue = document.createElement("strong");

    const beliValue = document.createElement("small");
    beliValue.className = "fruit-beli";

    const isPermanent = currentValueMode === "perm";

    const tradingNumber = isPermanent
        ? fruit.perm_value
        : fruit.physical_value;

    const beliNumber = isPermanent
        ? fruit.perm_beli
        : fruit.physical_beli;

    tradingValue.textContent = formatValue(tradingNumber);
    beliValue.textContent = translate("beli-value") + ": " + formatValue(beliNumber);

    valueContainer.appendChild(valueLabel);
    valueContainer.appendChild(tradingValue);
    valueContainer.appendChild(beliValue);

    card.appendChild(imageContainer);
    card.appendChild(name);
    card.appendChild(rarity);
    card.appendChild(valueContainer);

    return card;
}

function renderFruits() {
    const grid = document.getElementById("fruitGrid");

    if (!grid) return;

    grid.innerHTML = "";

    if (fruits.length === 0) {
        const empty = document.createElement("div");
        empty.className = "values-loading";
        empty.textContent = translate("no-fruits");
        grid.appendChild(empty);
        return;
    }

    const sortedFruits = [...fruits].sort((a, b) => {
        const aValue = Number(
            currentValueMode === "perm" ? a.perm_value : a.physical_value
        ) || 0;

        const bValue = Number(
            currentValueMode === "perm" ? b.perm_value : b.physical_value
        ) || 0;

        return bValue - aValue;
    });

    sortedFruits.forEach(fruit => {
        grid.appendChild(createFruitCard(fruit));
    });
}

async function loadFruits() {
    const grid = document.getElementById("fruitGrid");

    if (grid) {
        grid.innerHTML = `<div class="values-loading">${translate("loading")}</div>`;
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

function setupValueModeSwitch() {
    const buttons = document.querySelectorAll(".mode-btn");

    buttons.forEach(button => {
        button.addEventListener("click", () => {
            const mode = button.dataset.mode;

            if (mode !== "physical" && mode !== "perm") return;

            currentValueMode = mode;

            buttons.forEach(otherButton => {
                otherButton.classList.toggle(
                    "active",
                    otherButton.dataset.mode === mode
                );
            });

            renderFruits();
        });
    });
}

// 4. AUTHENTICATION WINDOW

let authModal;
let authMode = "login";

function createAuthModal() {
    authModal = document.createElement("div");

    authModal.id = "authModal";

    authModal.style.cssText = `
        position: fixed;
        inset: 0;
        z-index: 9999;
        background: rgba(0,0,0,0.8);
        display: none;
        align-items: center;
        justify-content: center;
        padding: 20px;
    `;

    authModal.innerHTML = `
        <div style="
            background: #11111d;
            border: 1px solid #34304d;
            border-radius: 16px;
            padding: 28px;
            width: 100%;
            max-width: 400px;
            color: white;
            position: relative;
            font-family: inherit;
        ">
            <button id="closeAuth" type="button" style="
                position: absolute;
                top: 12px;
                right: 16px;
                background: none;
                border: none;
                color: white;
                font-size: 25px;
                cursor: pointer;
            ">×</button>

            <h2 id="authTitle" style="margin-bottom: 8px;">
                Connexion
            </h2>

            <p id="authDescription" style="
                color: #aaa;
                margin-bottom: 22px;
                font-size: 14px;
            ">
                Connecte-toi à ton compte Blox Values.
            </p>

            <form id="authForm">

                <div id="usernameField" style="display:none; margin-bottom:14px;">
                    <label for="authUsername">Pseudo</label>
                    <input id="authUsername" type="text"
                        minlength="3" maxlength="20"
                        placeholder="Ton pseudo"
                        autocomplete="username"
                        style="width:100%; padding:12px; margin-top:6px;
                        border-radius:8px; border:1px solid #444;
                        background:#1b1b2b; color:white; box-sizing:border-box;">
                </div>

                <div style="margin-bottom:14px;">
                    <label for="authEmail">Adresse e-mail</label>
                    <input id="authEmail" type="email" required
                        placeholder="exemple@email.com"
                        autocomplete="email"
                        style="width:100%; padding:12px; margin-top:6px;
                        border-radius:8px; border:1px solid #444;
                        background:#1b1b2b; color:white; box-sizing:border-box;">
                </div>

                <div style="margin-bottom:18px;">
                    <label for="authPassword">Mot de passe</label>
                    <input id="authPassword" type="password" required
                        minlength="6"
                        placeholder="6 caractères minimum"
                        autocomplete="current-password"
                        style="width:100%; padding:12px; margin-top:6px;
                        border-radius:8px; border:1px solid #444;
                        background:#1b1b2b; color:white; box-sizing:border-box;">
                </div>

                <button id="authSubmit" type="submit" style="
                    width:100%;
                    padding:13px;
                    border:0;
                    border-radius:8px;
                    background:linear-gradient(90deg,#7654e8,#a35cf5);
                    color:white;
                    font-weight:bold;
                    cursor:pointer;
                ">Se connecter</button>

            </form>

            <p id="authStatus" role="status" style="
                margin-top:15px;
                font-size:13px;
                color:#b9a5ff;
                overflow-wrap:anywhere;
            "></p>

            <p style="text-align:center; margin-top:18px; font-size:14px;">
                <span id="authSwitchText">Pas encore de compte ?</span>
                <button id="authSwitch" type="button" style="
                    background:none;
                    border:0;
                    color:#ae91ff;
                    cursor:pointer;
                    font-weight:bold;
                ">S'inscrire</button>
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
    authModal.style.display = "flex";
}

function closeAuthModal() {
    authModal.style.display = "none";
    document.getElementById("authStatus").textContent = "";
    document.getElementById("authForm").reset();
}

function updateAuthModal() {
    const isSignup = authMode === "signup";

    document.getElementById("authTitle").textContent =
        isSignup ? "Créer un compte" : "Connexion";

    document.getElementById("authDescription").textContent =
        isSignup
            ? "Rejoins la communauté Blox Values."
            : "Connecte-toi à ton compte Blox Values.";

    document.getElementById("usernameField").style.display =
        isSignup ? "block" : "none";

    document.getElementById("authUsername").required = isSignup;

    document.getElementById("authPassword").autocomplete =
        isSignup ? "new-password" : "current-password";

    document.getElementById("authSubmit").textContent =
        isSignup ? "Créer mon compte" : "Se connecter";

    document.getElementById("authSwitchText").textContent =
        isSignup ? "Déjà un compte ?" : "Pas encore de compte ?";

    document.getElementById("authSwitch").textContent =
        isSignup ? "Se connecter" : "S'inscrire";

    document.getElementById("authStatus").textContent = "";
}

// 5. SIGN UP AND LOGIN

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
                    data: {
                        username: username
                    },
                    emailRedirectTo: window.location.origin + window.location.pathname
                }
            });

            if (error) throw error;

            if (data.session) {
                status.textContent = "Compte créé ! Tu es connecté.";
                updateAccountButtons(data.user);
                setTimeout(closeAuthModal, 1200);
            } else {
                status.textContent =
                    "Compte créé ! Vérifie ta boîte mail pour confirmer ton adresse avant de te connecter.";
            }

        } else {

            const { data, error } = await supabaseClient.auth.signInWithPassword({
                email,
                password
            });

            if (error) throw error;

            status.textContent = "Connexion réussie !";
            updateAccountButtons(data.user);
            setTimeout(closeAuthModal, 800);
        }

    } catch (error) {
        status.textContent = error.message;
    } finally {
        submit.disabled = false;
    }
}

// 6. ACCOUNT BUTTONS

function updateAccountButtons(user) {
    const loginButton = document.getElementById("loginBtn");
    const signupButton = document.getElementById("signupBtn");

    if (!loginButton || !signupButton) return;

    if (user) {
        const username =
            user.user_metadata?.username || user.email;

        loginButton.textContent = username;
        signupButton.style.display = "none";
        loginButton.title = "Clique pour te déconnecter";

        loginButton.onclick = async () => {
            const { error } = await supabaseClient.auth.signOut();

            if (error) {
                alert(error.message);
            }
        };

    } else {
        loginButton.textContent = "Connexion";
        signupButton.style.display = "";

        loginButton.title = "";

        loginButton.onclick = () => openAuthModal("login");
        signupButton.onclick = () => openAuthModal("signup");
    }
}

// 7. MOBILE MENU

function toggleMobileMenu() {
    const navLinks = document.querySelector(".nav-links");

    if (!navLinks) return;

    const isOpen = navLinks.classList.toggle("mobile-open");

    navLinks.style.display = isOpen ? "flex" : "";

    if (isOpen) {
        navLinks.style.flexDirection = "column";
    }
}

// 8. INITIALIZATION

document.addEventListener("DOMContentLoaded", async () => {

    createAuthModal();

    document.getElementById("languageBtn")
        ?.addEventListener("click", changeLanguage);

    document.getElementById("mobileMenu")
        ?.addEventListener("click", toggleMobileMenu);

    setupValueModeSwitch();

    const { data, error } = await supabaseClient.auth.getSession();

    if (error) {
        console.error("Session error:", error.message);
    }

    updateAccountButtons(data?.session?.user || null);

    supabaseClient.auth.onAuthStateChange((_event, session) => {
        updateAccountButtons(session?.user || null);
    });

    await loadFruits();

    console.log("Blox Values initialized successfully!");
    console.log("Supabase authentication ready!");
});
