/**
 * theme.js : bascule thème sombre / clair.
 * Le thème enregistré est déjà appliqué par le petit script placé dans <head> (pas de flash).
 * Ici on gère le bouton, son icône, son libellé accessible et la mémorisation du choix.
 */
(function () {
  "use strict";

  var button = document.querySelector(".dark-light-btn");
  if (!button) return;

  var root = document.documentElement;
  var icon = button.querySelector("i");
  var metaTheme = document.querySelector('meta[name="theme-color"]');

  function render() {
    var isLight = root.classList.contains("light-mode");
    // Soleil quand on est en sombre (clic = passer au clair), lune quand on est en clair
    if (icon) icon.className = isLight ? "fa-regular fa-moon" : "fa-regular fa-sun";
    button.setAttribute("aria-label", isLight ? "Switch to dark mode" : "Switch to light mode");
    if (metaTheme) metaTheme.setAttribute("content", isLight ? "#ebebeb" : "#222222");
  }

  button.addEventListener("click", function () {
    root.classList.toggle("light-mode");
    try {
      localStorage.setItem("mode", root.classList.contains("light-mode") ? "light" : "dark");
    } catch (e) {
      /* navigation privée / stockage bloqué : le thème reste valable pour la session */
    }
    render();
  });

  render();
})();
