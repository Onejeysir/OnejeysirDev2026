/**
 * navigation.js : défilement fluide + lien actif (vert) dans le menu.
 *
 * Deux contextes de défilement (même seuil que dans styles/layout.css) :
 *  - ORDINATEUR (>= 1024px de large et >= 500px de haut) : seule la colonne de droite
 *    (.all-content) défile ; menu et profil restent fixes. La fenêtre ne bouge pas.
 *  - MOBILE / TABLETTE : la page défile normalement (fenêtre), le menu est une barre fixée en bas.
 *
 * Détection de la section visible : IntersectionObserver (avec une fine « ligne de lecture »
 * à 45 % de la hauteur) + contrôle des extrémités (tout en haut / tout en bas).
 */
(function () {
  "use strict";

  var DESKTOP_QUERY = "(min-width: 1024px) and (min-height: 500px)";
  var READING_LINE = "-45% 0px -54% 0px"; // bande d'environ 1 % de hauteur placée à 45 % depuis le haut
  var MOBILE_OFFSET = 12; // marge au-dessus de la section après un clic (mobile)

  var content = document.querySelector(".all-content");
  if (!content) return;

  var desktopMq = window.matchMedia(DESKTOP_QUERY);
  var reduceMotionMq = window.matchMedia("(prefers-reduced-motion: reduce)");

  var sections = Array.prototype.slice.call(content.querySelectorAll("section[id]"));
  var navLinks = Array.prototype.slice.call(document.querySelectorAll('header nav a[href^="#"]'));
  var navList = document.querySelector("header nav ul");
  if (!sections.length) return;

  var observer = null;
  var visibleIds = {};
  var activeId = null;
  var locked = false; // vrai pendant un défilement déclenché par un clic
  var unlockTimer = null;
  var ticking = false;

  /* ---------- Lien actif ---------- */
  function setActive(id) {
    if (id === activeId) return;
    activeId = id;

    navLinks.forEach(function (link) {
      var isActive = link.hash.slice(1) === id;
      link.classList.toggle("active", isActive);
      if (isActive) {
        link.setAttribute("aria-current", "true");
        keepLinkInView(link);
      } else {
        link.removeAttribute("aria-current");
      }
    });
  }

  // Sur mobile, la barre peut défiler horizontalement : on garde le lien actif visible
  function keepLinkInView(link) {
    if (desktopMq.matches || !navList || navList.scrollWidth <= navList.clientWidth) return;
    var target = link.parentElement.offsetLeft - (navList.clientWidth - link.offsetWidth) / 2;
    navList.scrollTo({ left: target, behavior: reduceMotionMq.matches ? "auto" : "smooth" });
  }

  /* ---------- Détection de la section visible ---------- */
  function onIntersect(entries) {
    entries.forEach(function (entry) {
      if (entry.isIntersecting) visibleIds[entry.target.id] = true;
      else delete visibleIds[entry.target.id];
    });
    if (locked) return;
    pickActive();
  }

  function pickActive() {
    // Dernière section (dans l'ordre de la page) qui touche la ligne de lecture ;
    // si aucune (on est dans l'espace entre deux sections), on garde l'actuelle.
    for (var i = sections.length - 1; i >= 0; i--) {
      if (visibleIds[sections[i].id]) {
        setActive(sections[i].id);
        return;
      }
    }
  }

  function buildObserver() {
    if (observer) observer.disconnect();
    visibleIds = {};
    observer = new IntersectionObserver(onIntersect, {
      root: desktopMq.matches ? content : null, // null = la fenêtre
      rootMargin: READING_LINE,
      threshold: 0,
    });
    sections.forEach(function (section) {
      observer.observe(section);
    });
  }

  /* ---------- Extrémités : tout en haut = première section, tout en bas = dernière ---------- */
  function scrollMetrics() {
    if (desktopMq.matches) {
      return { top: content.scrollTop, client: content.clientHeight, total: content.scrollHeight };
    }
    var doc = document.documentElement;
    return { top: window.scrollY, client: window.innerHeight, total: doc.scrollHeight };
  }

  function checkEdges() {
    if (locked) return;
    var m = scrollMetrics();
    if (m.top <= 2) setActive(sections[0].id);
    else if (m.top + m.client >= m.total - 2) setActive(sections[sections.length - 1].id);
  }

  /* ---------- Verrou : pendant un défilement lancé par un clic, l'observateur est ignoré ---------- */
  function lockUntilScrollEnds() {
    locked = true;
    armUnlock(1200); // sécurité si aucun défilement n'a lieu (déjà en place)
  }

  function armUnlock(delay) {
    clearTimeout(unlockTimer);
    unlockTimer = setTimeout(function () {
      locked = false;
    }, delay);
  }

  function onScroll() {
    if (locked) armUnlock(140); // le défilement continue : on attend qu'il s'arrête
    if (ticking) return;
    ticking = true;
    requestAnimationFrame(function () {
      ticking = false;
      checkEdges();
    });
  }

  /* ---------- Clic sur un lien d'ancre ---------- */
  function scrollToSection(target) {
    var behavior = reduceMotionMq.matches ? "auto" : "smooth";

    if (desktopMq.matches) {
      // Seule la colonne de droite défile : on calcule la position DANS ce conteneur
      var top = target.getBoundingClientRect().top - content.getBoundingClientRect().top + content.scrollTop;
      content.scrollTo({ top: top, behavior: behavior });
    } else {
      var y = target.getBoundingClientRect().top + window.scrollY - MOBILE_OFFSET;
      window.scrollTo({ top: Math.max(0, y), behavior: behavior });
    }
  }

  document.addEventListener("click", function (event) {
    if (event.defaultPrevented || event.button !== 0) return;
    if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;

    var link = event.target.closest('a[href^="#"]');
    if (!link) return;

    var id = decodeURIComponent(link.hash.slice(1));
    var target = id ? document.getElementById(id) : null;
    if (!target || sections.indexOf(target) === -1) return; // lien « # » ou hors page : comportement normal

    event.preventDefault();

    lockUntilScrollEnds();
    setActive(id);
    scrollToSection(target);

    try {
      history.replaceState(null, "", "#" + id);
    } catch (e) {
      /* certains contextes (iframe, file://) refusent : sans importance */
    }

    // Accessibilité clavier : le focus suit la section sans provoquer de saut
    target.setAttribute("tabindex", "-1");
    target.focus({ preventScroll: true });
  });

  /* ---------- Démarrage ---------- */
  buildObserver();
  content.addEventListener("scroll", onScroll, { passive: true });
  window.addEventListener("scroll", onScroll, { passive: true });

  // Changement de mode (rotation, redimensionnement) : on change de conteneur observé
  var onModeChange = function () {
    buildObserver();
    checkEdges();
  };
  if (desktopMq.addEventListener) desktopMq.addEventListener("change", onModeChange);
  else desktopMq.addListener(onModeChange); // anciens Safari

  // Section initiale : tout en haut, ou celle de l'URL (#contact, etc.) gérée par l'observateur
  var initial = decodeURIComponent(location.hash.slice(1));
  setActive(sections.some(function (s) { return s.id === initial; }) ? initial : sections[0].id);
})();
