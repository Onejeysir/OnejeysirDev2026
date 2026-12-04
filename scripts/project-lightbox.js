/**
 * project-lightbox.js : un clic sur une carte projet ouvre l'aperçu en grand (élément <dialog>).
 * Échap, clic en dehors de l'image ou bouton ✕ pour fermer ; le focus revient sur la carte.
 * Si le navigateur ne gère pas <dialog>, le lien s'ouvre simplement sur l'image (comportement normal).
 */
(function () {
  "use strict";

  var dialog = document.getElementById("project-lightbox");
  var cards = document.querySelectorAll("[data-lightbox]");
  if (!dialog || !cards.length || typeof dialog.showModal !== "function") return;

  var image = dialog.querySelector("img");
  var caption = dialog.querySelector("figcaption");
  var closeButton = dialog.querySelector(".lightbox-close");

  cards.forEach(function (card) {
    card.addEventListener("click", function (event) {
      event.preventDefault();
      var title = card.getAttribute("data-title") || "Project preview";
      image.src = card.getAttribute("href");
      image.alt = title + " : enlarged preview";
      caption.textContent = title;
      dialog.showModal();
    });
  });

  closeButton.addEventListener("click", function () {
    dialog.close();
  });

  // Clic sur le fond sombre (la cible est alors le <dialog> lui-même)
  dialog.addEventListener("click", function (event) {
    if (event.target === dialog) dialog.close();
  });
})();
