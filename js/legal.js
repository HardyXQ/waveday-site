(function () {
  var KEY = 'waveday-lang';
  // only the languages this page has buttons for
  var LANGS = [].map.call(document.querySelectorAll('[data-set-lang]'), function (b) { return b.getAttribute('data-set-lang'); });
  var RIGHTS = { ru: 'Все права защищены.', uk: 'Всі права захищені.', en: 'All rights reserved.', es: 'Todos los derechos reservados.', de: 'Alle Rechte vorbehalten.', pt: 'Todos os direitos reservados.', fr: 'Tous droits réservés.' };
  var TITLES = window.LEGAL_TITLES || {};
  // menu and footer; the home page has the same words in site.js
  var WORDS = {
    ru: {"navFeatures": "Возможности", "navChat": "Чат", "plansTitle": "Тарифы", "navPrivacy": "Приватность", "navSupport": "Поддержка", "menuLabel": "Меню", "whatsNew": "Что нового", "privacy": "Политика конфиденциальности", "terms": "Условия", "deleteAccount": "Удаление данных", "footerFeedback": "Ошибки и идеи", "footerDesc": "Планер от WaveSign Studio"},
    uk: {"navFeatures": "Можливості", "navChat": "Чат", "plansTitle": "Тарифи", "navPrivacy": "Приватність", "navSupport": "Підтримка", "menuLabel": "Меню", "whatsNew": "Що нового", "privacy": "Політика конфіденційності", "terms": "Умови", "deleteAccount": "Видалення даних", "footerFeedback": "Помилки та ідеї", "footerDesc": "Планер від WaveSign Studio"},
    en: {"navFeatures": "Features", "navChat": "Chat", "plansTitle": "Plans", "navPrivacy": "Privacy", "navSupport": "Support", "menuLabel": "Menu", "whatsNew": "What's new", "privacy": "Privacy Policy", "terms": "Terms", "deleteAccount": "Data deletion", "footerFeedback": "Bugs and ideas", "footerDesc": "Planner by WaveSign Studio"},
    es: {"navFeatures": "Funciones", "navChat": "Chat", "plansTitle": "Planes", "navPrivacy": "Privacidad", "navSupport": "Soporte", "menuLabel": "Menú", "whatsNew": "Novedades", "privacy": "Política de privacidad", "terms": "Términos", "deleteAccount": "Eliminación de datos", "footerFeedback": "Errores e ideas", "footerDesc": "Agenda de WaveSign Studio"},
    de: {"navFeatures": "Funktionen", "navChat": "Chat", "plansTitle": "Tarife", "navPrivacy": "Datenschutz", "navSupport": "Support", "menuLabel": "Menü", "whatsNew": "Neuigkeiten", "privacy": "Datenschutzerklärung", "terms": "Bedingungen", "deleteAccount": "Datenlöschung", "footerFeedback": "Fehler und Ideen", "footerDesc": "Planer von WaveSign Studio"},
    pt: {"navFeatures": "Recursos", "navChat": "Chat", "plansTitle": "Planos", "navPrivacy": "Privacidade", "navSupport": "Suporte", "menuLabel": "Menu", "whatsNew": "Novidades", "privacy": "Política de Privacidade", "terms": "Termos", "deleteAccount": "Exclusão de dados", "footerFeedback": "Erros e ideias", "footerDesc": "Agenda da WaveSign Studio"},
    fr: {"navFeatures": "Fonctions", "navChat": "Chat", "plansTitle": "Forfaits", "navPrivacy": "Confidentialité", "navSupport": "Assistance", "menuLabel": "Menu", "whatsNew": "Nouveautés", "privacy": "Politique de confidentialité", "terms": "Conditions", "deleteAccount": "Suppression des données", "footerFeedback": "Erreurs et idées", "footerDesc": "Agenda de WaveSign Studio"}
  };
  function norm(c) {
    c = String(c || '').toLowerCase().split(/[-_]/)[0];
    return c === 'ua' ? 'uk' : LANGS.indexOf(c) > -1 ? c : null;
  }
  function deviceLang() {
    var list = [];
    if (navigator.languages && navigator.languages.length) {
      list = Array.prototype.slice.call(navigator.languages);
    } else if (navigator.language) {
      list = [navigator.language];
    }
    for (var i = 0; i < list.length; i++) {
      var n = norm(list[i]);
      if (n) return n;
    }
    return null;
  }
  function stored() {
    try { var v = norm(localStorage.getItem(KEY)); if (v) return v; } catch (e) {}
    var m = document.cookie.match(/(?:^|; )waveday-lang=([^;]*)/);
    return m ? norm(decodeURIComponent(m[1])) : null;
  }
  function save(lang) {
    try { localStorage.setItem(KEY, lang); } catch (e) {}
    document.cookie = KEY + '=' + encodeURIComponent(lang) + ';max-age=31536000;path=/;samesite=lax';
  }
  function apply(lang) {
    document.documentElement.lang = lang === 'uk' ? 'uk' : lang;
    if (TITLES[lang]) document.title = TITLES[lang];
    var r = document.querySelector('[data-rights]');
    if (r) r.textContent = '© ' + new Date().getFullYear() + ' WaveSign Studio. ' + RIGHTS[lang];
    [].forEach.call(document.querySelectorAll('[data-lang]'), function (n) {
      n.hidden = n.getAttribute('data-lang') !== lang;
    });
    [].forEach.call(document.querySelectorAll('[data-set-lang]'), function (b) {
      var on = b.getAttribute('data-set-lang') === lang;
      b.setAttribute('aria-pressed', String(on));
      b.classList.toggle('active', on);
    });
    [].forEach.call(document.querySelectorAll('[data-i18n]'), function (n) { n.textContent = WORDS[lang][n.getAttribute('data-i18n')]; });
    [].forEach.call(document.querySelectorAll('[data-i18n-aria]'), function (n) { n.setAttribute('aria-label', WORDS[lang][n.getAttribute('data-i18n-aria')]); });
  }
  function initMenu() {
    var nav = document.getElementById('mobileNav');
    var toggle = document.getElementById('menuToggle');
    function set(open) {
      nav.hidden = !open;
      document.body.classList.toggle('nav-open', open);
      toggle.setAttribute('aria-expanded', String(open));
    }
    toggle.addEventListener('click', function () { set(nav.hidden); });
    document.addEventListener('keydown', function (e) { if (e.key === 'Escape') set(false); });
  }
  var q = norm(new URLSearchParams(location.search).get('lang'));
  apply(q || stored() || deviceLang() || 'en');
  initMenu();
  [].forEach.call(document.querySelectorAll('[data-set-lang]'), function (b) {
    b.addEventListener('click', function () {
      var l = b.getAttribute('data-set-lang');
      save(l);
      apply(l);
    });
  });
})();
