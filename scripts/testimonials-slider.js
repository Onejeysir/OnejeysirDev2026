/**
 * testimonials-slider.js : slider des témoignages (Swiper).
 * Si la bibliothèque n'a pas pu se charger (hors ligne), le reste du site continue de fonctionner.
 */
(function () {
  "use strict";

  var element = document.querySelector(".mySwiper");
  if (!element) return;

  if (typeof Swiper === "undefined") {
    console.warn("Swiper n'est pas chargé : le slider des témoignages est désactivé.");
    return;
  }

  var reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  new Swiper(element, {
    slidesPerView: 1,
    spaceBetween: 10,
    rewind: true, // revient au premier témoignage après le dernier
    breakpointsBase: "container", // les seuils suivent la largeur du slider, pas celle de la fenêtre
    breakpoints: {
      620: {
        slidesPerView: 1.5,
        spaceBetween: 20,
      },
    },
    pagination: {
      el: ".swiper-pagination",
      clickable: true,
    },
    autoplay: reduceMotion
      ? false
      : {
          delay: 2500,
          disableOnInteraction: false,
          pauseOnMouseEnter: true,
        },
  });
})();
