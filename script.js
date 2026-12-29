
// ==========================================
// SUPABASE CONFIGURATION
// ==========================================

const SUPABASE_URL = "https://gmluauabowywwsgzlayu.supabase.co";
const SUPABASE_KEY = "sb_publishable_z-pzPqcBOz_vJYf81e7MgQ__YHB_2XY";

const supabaseClient = window.supabase.createClient(
    SUPABASE_URL,
    SUPABASE_KEY
);

console.log("Supabase connected!");

// ==========================================
// BLOX VALUES - MAIN JAVASCRIPT
// ==========================================

// LANGUAGE SYSTEM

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
        "about-description": "Blox Values est une plateforme communautaire dédiée aux values, aux échanges et à la découverte des fruits de Blox Fruits."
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
        "about-description": "Blox Values is a community platform dedicated to values, trading and discovering Blox Fruits."
    }
};

// CHANGE LANGUAGE

function changeLanguage() {
    currentLanguage = currentLanguage === "fr" ? "en" : "fr";

    document.documentElement.lang = currentLanguage;

    document.querySelectorAll("[data-i18n]").forEach(element => {
        const key = element.dataset.i18n;

        if (translations[currentLanguage][key]) {
            element.textContent = translations[currentLanguage][key];
        }
    });

    const languageButton = document.getElementById("languageBtn");

    if (languageButton) {
        languageButton.textContent =
            currentLanguage === "fr" ? "FR / EN" : "EN / FR";
    }

    console.log("Language changed:", currentLanguage);
}

// MOBILE MENU

function toggleMobileMenu() {
    const navLinks = document.querySelector(".nav-links");

    if (!navLinks) return;

    const isOpen = navLinks.classList.toggle("mobile-open");

    navLinks.style.display = isOpen ? "flex" : "";
}

// BUTTON EVENTS

document.addEventListener("DOMContentLoaded", () => {

    const languageButton = document.getElementById("languageBtn");
    const mobileButton = document.getElementById("mobileMenu");

    if (languageButton) {
        languageButton.addEventListener("click", changeLanguage);
    }

    if (mobileButton) {
        mobileButton.addEventListener("click", toggleMobileMenu);
    }

    // LOGIN AND SIGNUP TEMPORARILY DISABLED

    document.getElementById("loginBtn")?.addEventListener("click", () => {
        alert(
            currentLanguage === "fr"
                ? "Le système de connexion arrive bientôt !"
                : "The login system is coming soon!"
        );
    });

    document.getElementById("signupBtn")?.addEventListener("click", () => {
        alert(
            currentLanguage === "fr"
                ? "Le système d'inscription arrive bientôt !"
                : "The registration system is coming soon!"
        );
    });

    console.log("Blox Values initialized successfully!");
});
