/**
 * typing-effect.js : le rôle affiché dans « Hello, I'm ... » est tapé lettre par lettre,
 * puis remplacé par le suivant. Si l'utilisateur a demandé moins d'animations, le texte reste fixe.
 */
(function () {
  "use strict";

  var roleElement = document.getElementById("role");
  if (!roleElement) return;

  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

  var roles = [
    "Web Developer",
    "Software Engineer",
    "Front-End Developer",
    "Back-End Developer",
    "Full-Stack Developer",
    "Scientific Professor",
  ];
  var TYPING_SPEED = 150; // ms par lettre
  var HOLD_DELAY = 1000; // pause une fois le mot terminé
  var FADE_DELAY = 500; // fondu avant le mot suivant

  var roleIndex = 0;

  function typeRole() {
    var text = roles[roleIndex];
    var letterIndex = 0;

    roleElement.style.opacity = 0;

    setTimeout(function () {
      roleElement.textContent = "";
      roleElement.style.opacity = 1;

      var timer = setInterval(function () {
        if (letterIndex < text.length) {
          roleElement.textContent += text.charAt(letterIndex);
          letterIndex++;
          return;
        }
        clearInterval(timer);
        setTimeout(function () {
          roleIndex = (roleIndex + 1) % roles.length;
          typeRole();
        }, HOLD_DELAY);
      }, TYPING_SPEED);
    }, FADE_DELAY);
  }

  typeRole();
})();
