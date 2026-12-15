// MODE CLAIR / MODE SOMBRE
// Ce fichier est chargé dans le <head> pour appliquer le thème
// avant l'affichage de la page (sinon elle clignote en blanc).

const page = document.documentElement;
const systemeSombre = window.matchMedia("(prefers-color-scheme: dark)").matches;

// Le choix enregistré passe avant le réglage du système
page.dataset.theme = localStorage.getItem("theme") || (systemeSombre ? "dark" : "light");

document.addEventListener("DOMContentLoaded", () => {
    const bouton = document.querySelector(".theme-toggle");

    function afficherTexte() {
        bouton.textContent = page.dataset.theme === "dark" ? "☀️ Mode clair" : "🌙 Mode sombre";
    }

    bouton.addEventListener("click", () => {
        page.dataset.theme = page.dataset.theme === "dark" ? "light" : "dark";
        localStorage.setItem("theme", page.dataset.theme);
        afficherTexte();
    });

    afficherTexte();
});
