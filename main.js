// Cambio de idioma español / inglés.
// El idioma inicial lo fija el script del <head> (enlace ?lang=, preferencia guardada o idioma del navegador).
(function () {
  'use strict';

  var root = document.documentElement;
  var meta = {
    es: {
      title: 'Juan Felipe Gómez Castillo | Desarrollador web PHP, JavaScript y MySQL',
      description: 'Portafolio de Juan Felipe Gómez Castillo: desarrollador web (PHP, JavaScript, MySQL), instructor de software y electrónica, y tecnólogo en electrónica. Disponible para trabajo remoto.'
    },
    en: {
      title: 'Juan Felipe Gómez Castillo | Web developer: PHP, JavaScript and MySQL',
      description: 'Portfolio of Juan Felipe Gómez Castillo: web developer (PHP, JavaScript, MySQL), software and electronics instructor, and electronics technologist. Available for remote work.'
    }
  };
  var buttons = document.querySelectorAll('[data-set-lang]');
  var descriptionTag = document.querySelector('meta[name="description"]');

  function setLang(lang, remember) {
    if (!meta[lang]) return;

    root.setAttribute('data-lang', lang);
    root.lang = lang;
    document.title = meta[lang].title;
    if (descriptionTag) descriptionTag.setAttribute('content', meta[lang].description);

    for (var i = 0; i < buttons.length; i++) {
      var pressed = buttons[i].getAttribute('data-set-lang') === lang;
      buttons[i].setAttribute('aria-pressed', String(pressed));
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

  setLang(root.getAttribute('data-lang') || 'es', false);

  for (var i = 0; i < buttons.length; i++) {
    buttons[i].addEventListener('click', function () {
      setLang(this.getAttribute('data-set-lang'), true);
    });
  }

  var year = document.querySelector('[data-year]');
  if (year) year.textContent = String(new Date().getFullYear());
})();
