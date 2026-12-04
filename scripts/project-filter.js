/**
 * project-filter.js : filtre des projets par technologie (boutons All / Reactjs / Html&Css / Figma).
 * On utilise l'attribut `hidden` (et non display:block) pour ne pas casser la mise en page des cartes.
 */
(function () {
  "use strict";

  var buttons = document.querySelectorAll(".project-filter");
  var projects = document.querySelectorAll(".project-box");
  if (!buttons.length || !projects.length) return;

  buttons.forEach(function (button) {
    button.addEventListener("click", function () {
      var filter = button.getAttribute("data-filter");

      buttons.forEach(function (other) {
        var isActive = other === button;
        other.classList.toggle("active", isActive);
        other.setAttribute("aria-pressed", String(isActive));
      });

      projects.forEach(function (project) {
        var visible = filter === "all" || project.getAttribute("data-category") === filter;
        project.hidden = !visible;
      });
    });
  });
})();
