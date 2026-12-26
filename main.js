// Interacción del portafolio: idioma, pestañas de código, notas y copiar correo.
// El idioma inicial lo fija el script del <head> (enlace ?lang=, preferencia guardada o idioma del navegador).
(function () {
  'use strict';

  var root = document.documentElement;

  /* ---------- Idioma ---------- */

  var meta = {
    es: {
      title: 'Juan Felipe Gómez Castillo | Desarrollador full stack e instructor de software',
      description: 'Desarrollador full stack (PHP, JavaScript, React, SQL) e instructor de desarrollo de software en el SENA desde 2021. Apps, agentes de IA y análisis de datos a la medida. Disponible para trabajo remoto.',
      copied: 'Correo copiado',
      copyFailed: 'Cópialo a mano: '
    },
    en: {
      title: 'Juan Felipe Gómez Castillo | Full stack developer and software instructor',
      description: 'Full stack developer (PHP, JavaScript, React, SQL) and software development instructor at SENA since 2021. Custom apps, AI agents and data analysis. Available for remote work.',
      copied: 'Email copied',
      copyFailed: 'Copy it by hand: '
    }
  };
  var langButtons = document.querySelectorAll('[data-set-lang]');
  var descriptionTag = document.querySelector('meta[name="description"]');

  function currentLang() {
    return meta[root.getAttribute('data-lang')] ? root.getAttribute('data-lang') : 'es';
  }

  function setLang(lang, remember) {
    if (!meta[lang]) return;

    root.setAttribute('data-lang', lang);
    root.lang = lang;
    document.title = meta[lang].title;
    if (descriptionTag) descriptionTag.setAttribute('content', meta[lang].description);

    for (var i = 0; i < langButtons.length; i++) {
      var pressed = langButtons[i].getAttribute('data-set-lang') === lang;
      langButtons[i].setAttribute('aria-pressed', String(pressed));
    }

    if (!remember) return;

    try {
      localStorage.setItem('lang', lang);
    } catch (e) {}

    try {
      var url = new URL(window.location.href);
      if (lang === 'es') url.searchParams.delete('lang');
      else url.searchParams.set('lang', lang);
      history.replaceState(null, '', url.pathname + url.search + url.hash);
    } catch (e) {}
  }

  setLang(currentLang(), false);

  for (var i = 0; i < langButtons.length; i++) {
    langButtons[i].addEventListener('click', function () {
      setLang(this.getAttribute('data-set-lang'), true);
    });
  }

  /* ---------- Notas sobre el código ---------- */

  function activateNote(panel, number) {
    if (!panel) return;

    var notes = panel.querySelectorAll('.note');
    for (var i = 0; i < notes.length; i++) {
      notes[i].setAttribute('aria-pressed', String(notes[i].getAttribute('data-note') === number));
    }

    var lines = panel.querySelectorAll('.line');
    for (var j = 0; j < lines.length; j++) {
      var line = lines[j];
      line.classList.remove('is-marked');
      if (line.getAttribute('data-note') === number) {
        void line.offsetWidth; // reinicia la animación del resaltador
        line.classList.add('is-marked');
      }
    }
  }

  var noteButtons = document.querySelectorAll('.note');
  for (var n = 0; n < noteButtons.length; n++) {
    noteButtons[n].addEventListener('click', function () {
      activateNote(this.closest('[role="tabpanel"]'), this.getAttribute('data-note'));
    });
  }

  /* ---------- Pestañas PHP / React / SQL ---------- */

  var tabs = Array.prototype.slice.call(document.querySelectorAll('[role="tab"]'));

  function selectTab(tab, moveFocus) {
    var activePanel = null;

    tabs.forEach(function (t) {
      var selected = t === tab;
      var panel = document.getElementById(t.getAttribute('aria-controls'));
      t.setAttribute('aria-selected', String(selected));
      t.tabIndex = selected ? 0 : -1;
      if (panel) panel.hidden = !selected;
      if (selected) activePanel = panel;
    });

    if (moveFocus) tab.focus();
    activateNote(activePanel, '1');
  }

  tabs.forEach(function (tab, index) {
    tab.addEventListener('click', function () {
      selectTab(tab, false);
    });

    tab.addEventListener('keydown', function (event) {
      var next = null;
      if (event.key === 'ArrowRight') next = tabs[(index + 1) % tabs.length];
      else if (event.key === 'ArrowLeft') next = tabs[(index - 1 + tabs.length) % tabs.length];
      else if (event.key === 'Home') next = tabs[0];
      else if (event.key === 'End') next = tabs[tabs.length - 1];
      if (next) {
        event.preventDefault();
        selectTab(next, true);
      }
    });
  });

  // Al cargar, se resalta la primera nota para mostrar que la tarjeta es interactiva
  var firstPanel = document.querySelector('[role="tabpanel"]:not([hidden])');
  window.setTimeout(function () {
    activateNote(firstPanel, '1');
  }, 600);

  /* ---------- Copiar correo ---------- */

  var copyButtons = document.querySelectorAll('[data-copy]');
  for (var c = 0; c < copyButtons.length; c++) {
    copyButtons[c].addEventListener('click', function () {
      var button = this;
      var email = button.getAttribute('data-copy');
      var status = button.parentElement.querySelector('.copy-status');
      var texts = meta[currentLang()];

      function show(message) {
        if (!status) return;
        status.textContent = message;
        window.clearTimeout(button._copyTimer);
        button._copyTimer = window.setTimeout(function () {
          status.textContent = '';
        }, 3000);
      }

      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(email).then(
          function () { show(texts.copied); },
          function () { show(texts.copyFailed + email); }
        );
      } else {
        show(texts.copyFailed + email);
      }
    });
  }

  var year = document.querySelector('[data-year]');
  if (year) year.textContent = String(new Date().getFullYear());
})();
