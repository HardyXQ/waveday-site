// A menu shared by a link: /m/#<code>. The menu is read from the server of WaveDay by the code; it is a text of another person, so it is only ever put in as text.
// The same checks as in the app (js-app/src/utils/menuShare.js). The app is opened by waveday://m/<code>.
(function () {
  var CODE = /^[A-Za-z0-9]{10}$/;
  var API = 'https://chat.wavesign.art/v1/menus/';
  var MEALS = ['breakfast', 'brunch', 'lunch', 'tea', 'dinner', 'supper', 'snack'];
  var UNSAFE = /[\u0000-\u001f\u007f-\u009f\u061c\u200e\u200f\u2028-\u202e\u2066-\u2069\ufeff]/g;
  var WORDS = {
    ru: {"days": "Дней: {{n}}", "guests": "Гостей: {{n}}", "dishes": "Блюд: {{n}}", "day": "День {{n}}", "portions": "Порций: {{n}}", "eve": "Накануне: {{text}}", "gone": "Этого меню больше нет", "goneWhy": "Автор удалил его или закрыл ссылку.", "loading": "Открываем меню…", "failed": "Меню не открылось", "failedWhy": "Проверьте интернет и попробуйте ещё раз.", "again": "Повторить", "breakfast": "Завтрак", "brunch": "Второй завтрак", "lunch": "Обед", "tea": "Полдник", "dinner": "Ужин", "supper": "Поздний ужин", "snack": "Перекус", "open": "Открыть в WaveDay", "page": "Меню в WaveDay", "broken": "Ссылка не открылась", "brokenWhy": "Похоже, она скопирована не полностью. Попросите прислать её ещё раз.", "noApp": "Ещё нет WaveDay?", "noAppWhy": "Приложение для Android скоро появится в Google Play. Установите его, войдите в аккаунт и откройте эту ссылку ещё раз.", "save": "В приложении это меню можно взять себе и вписать в свою неделю."},
    uk: {"days": "Днів: {{n}}", "guests": "Гостей: {{n}}", "dishes": "Страв: {{n}}", "day": "День {{n}}", "portions": "Порцій: {{n}}", "eve": "Напередодні: {{text}}", "gone": "Цього меню більше немає", "goneWhy": "Автор видалив його або закрив посилання.", "loading": "Відкриваємо меню…", "failed": "Меню не відкрилося", "failedWhy": "Перевірте інтернет і спробуйте ще раз.", "again": "Повторити", "breakfast": "Сніданок", "brunch": "Другий сніданок", "lunch": "Обід", "tea": "Полуденок", "dinner": "Вечеря", "supper": "Пізня вечеря", "snack": "Перекус", "open": "Відкрити у WaveDay", "page": "Меню у WaveDay", "broken": "Посилання не відкрилося", "brokenWhy": "Схоже, його скопійовано не повністю. Попросіть надіслати його ще раз.", "noApp": "Ще немає WaveDay?", "noAppWhy": "Застосунок для Android скоро з’явиться в Google Play. Установіть його, увійдіть в акаунт і відкрийте це посилання ще раз.", "save": "У застосунку це меню можна взяти собі та вписати у свій тиждень."},
    en: {"days": "Days: {{n}}", "guests": "Guests: {{n}}", "dishes": "Dishes: {{n}}", "day": "Day {{n}}", "portions": "Servings: {{n}}", "eve": "The day before: {{text}}", "gone": "This menu is gone", "goneWhy": "Its author deleted it or closed the link.", "loading": "Opening the menu…", "failed": "The menu didn’t open", "failedWhy": "Check your connection and try again.", "again": "Retry", "breakfast": "Breakfast", "brunch": "Late breakfast", "lunch": "Lunch", "tea": "Afternoon snack", "dinner": "Dinner", "supper": "Late dinner", "snack": "Snack", "open": "Open in WaveDay", "page": "A menu in WaveDay", "broken": "The link didn’t open", "brokenWhy": "It seems to be cut short. Ask for it to be sent again.", "noApp": "No WaveDay yet?", "noAppWhy": "The Android app is coming soon to Google Play. Install it, sign in and open this link again.", "save": "In the app you can save a copy of this menu and add it to your week."},
    es: {"days": "Días: {{n}}", "guests": "Invitados: {{n}}", "dishes": "Platos: {{n}}", "day": "Día {{n}}", "portions": "Raciones: {{n}}", "eve": "El día anterior: {{text}}", "gone": "Este menú ya no existe", "goneWhy": "Su autor lo ha eliminado o ha cerrado el enlace.", "loading": "Abriendo el menú…", "failed": "El menú no se ha abierto", "failedWhy": "Comprueba la conexión e inténtalo de nuevo.", "again": "Reintentar", "breakfast": "Desayuno", "brunch": "Almuerzo ligero", "lunch": "Comida", "tea": "Merienda", "dinner": "Cena", "supper": "Cena tardía", "snack": "Tentempié", "open": "Abrir en WaveDay", "page": "Un menú en WaveDay", "broken": "El enlace no se ha abierto", "brokenWhy": "Parece que está incompleto. Pide que te lo envíen otra vez.", "noApp": "¿Aún no tienes WaveDay?", "noAppWhy": "La app para Android llegará pronto a Google Play. Instálala, inicia sesión y abre este enlace otra vez.", "save": "En la app puedes guardar una copia de este menú y añadirlo a tu semana."},
    de: {"days": "Tage: {{n}}", "guests": "Gäste: {{n}}", "dishes": "Gerichte: {{n}}", "day": "Tag {{n}}", "portions": "Portionen: {{n}}", "eve": "Am Vortag: {{text}}", "gone": "Dieses Menü gibt es nicht mehr", "goneWhy": "Es wurde gelöscht oder der Link wurde geschlossen.", "loading": "Menü wird geöffnet…", "failed": "Das Menü ließ sich nicht öffnen", "failedWhy": "Prüfe die Verbindung und versuch es noch einmal.", "again": "Erneut versuchen", "breakfast": "Frühstück", "brunch": "Zweites Frühstück", "lunch": "Mittagessen", "tea": "Imbiss", "dinner": "Abendessen", "supper": "Spätes Abendessen", "snack": "Snack", "open": "In WaveDay öffnen", "page": "Ein Menü in WaveDay", "broken": "Der Link ließ sich nicht öffnen", "brokenWhy": "Er ist wohl unvollständig. Bitte darum, ihn noch einmal zu schicken.", "noApp": "Noch kein WaveDay?", "noAppWhy": "Die Android-App kommt bald zu Google Play. Installiere sie, melde dich an und öffne diesen Link noch einmal.", "save": "In der App kannst du eine Kopie dieses Menüs speichern und in deine Woche eintragen."},
    pt: {"days": "Dias: {{n}}", "guests": "Convidados: {{n}}", "dishes": "Pratos: {{n}}", "day": "Dia {{n}}", "portions": "Porções: {{n}}", "eve": "Na véspera: {{text}}", "gone": "Este cardápio não existe mais", "goneWhy": "O autor excluiu o cardápio ou fechou o link.", "loading": "Abrindo o cardápio…", "failed": "O cardápio não abriu", "failedWhy": "Verifique a conexão e tente de novo.", "again": "Tentar de novo", "breakfast": "Café da manhã", "brunch": "Lanche da manhã", "lunch": "Almoço", "tea": "Lanche da tarde", "dinner": "Jantar", "supper": "Ceia", "snack": "Lanche", "open": "Abrir no WaveDay", "page": "Um cardápio no WaveDay", "broken": "O link não abriu", "brokenWhy": "Parece que está incompleto. Peça para enviarem de novo.", "noApp": "Ainda não tem o WaveDay?", "noAppWhy": "O app para Android chega em breve ao Google Play. Instale, entre na sua conta e abra este link de novo.", "save": "No app você pode salvar uma cópia deste cardápio e adicionar à sua semana."},
    fr: {"days": "Jours : {{n}}", "guests": "Invités : {{n}}", "dishes": "Plats : {{n}}", "day": "Jour {{n}}", "portions": "Portions : {{n}}", "eve": "La veille : {{text}}", "gone": "Ce menu n’existe plus", "goneWhy": "Son auteur l’a supprimé ou a fermé le lien.", "loading": "Ouverture du menu…", "failed": "Le menu ne s’est pas ouvert", "failedWhy": "Vérifie ta connexion et réessaie.", "again": "Réessayer", "breakfast": "Petit-déjeuner", "brunch": "Collation du matin", "lunch": "Déjeuner", "tea": "Goûter", "dinner": "Dîner", "supper": "Dîner tardif", "snack": "En-cas", "open": "Ouvrir dans WaveDay", "page": "Un menu dans WaveDay", "broken": "Le lien ne s’est pas ouvert", "brokenWhy": "Il semble incomplet. Demande qu’on te le renvoie.", "noApp": "Pas encore WaveDay ?", "noAppWhy": "L’application Android arrive bientôt sur Google Play. Installe-la, connecte-toi et ouvre ce lien à nouveau.", "save": "Dans l’application, tu peux enregistrer une copie de ce menu et l’ajouter à ta semaine."}
  };
  var place = document.getElementById('menu');
  var state = 'loading';
  var menu = null;
  var asked = 0;

  function words() { return WORDS[document.documentElement.lang] || WORDS.en; }
  function code() {
    var found = location.hash.slice(1).split(/[?&/]/)[0];
    return CODE.test(found) ? found : null;
  }
  function text(value, max) { return typeof value === 'string' ? value.replace(UNSAFE, ' ').trim().slice(0, max) : ''; }
  function whole(value, min, max) { return typeof value === 'number' && value % 1 === 0 && value >= min && value <= max ? value : 0; }
  function clean(raw) {
    if (!raw || !Array.isArray(raw.dishes) || !text(raw.t, 80)) return null;
    var dishes = raw.dishes.slice(0, 200).map(function (dish) {
      dish = dish || {};
      return { name: text(dish.n, 80), products: (Array.isArray(dish.p) ? dish.p : []).slice(0, 40).map(function (one) { return text(one, 60); }).filter(Boolean), eve: text(dish.e, 120), portions: whole(dish.r, 1, 99) };
    });
    var byDays = raw.what === 'week';
    var days = byDays ? whole(raw.d, 1, 14) : 0;
    var week = (byDays && Array.isArray(raw.week) ? raw.week : []).slice(0, 400).filter(function (one) {
      return Array.isArray(one) && one[0] % 1 === 0 && one[0] >= 0 && one[0] < days && MEALS.indexOf(one[1]) > -1 && dishes[one[2]] && dishes[one[2]].name;
    });
    if (!dishes.some(function (dish) { return dish.name; }) || (byDays && !week.length)) return null;
    return { name: text(raw.t, 80), byDays: byDays, days: days, guests: byDays ? 0 : whole(raw.g, 1, 99), dishes: dishes, week: week };
  }

  function add(parent, tag, words, className) {
    var node = document.createElement(tag);
    if (words) node.textContent = words;
    if (className) node.className = className;
    parent.appendChild(node);
    return node;
  }
  function fill(words, n) { return words.replace(/\{\{\w+\}\}/, function () { return n; }); }
  function put(dish, meal, again) {
    var w = words();
    var row = add(place, 'div', '', 'dish');
    if (meal) add(row, 'small', w[meal]);
    add(row, 'b', dish.name);
    if (again) return;
    if (dish.products.length) add(row, 'p', dish.products.join(', '));
    if (dish.portions) add(row, 'p', fill(w.portions, dish.portions));
    if (dish.eve) add(row, 'p', fill(w.eve, dish.eve));
  }
  function show() {
    var w = words();
    place.textContent = '';
    document.title = menu ? menu.name + ' — WaveDay' : w.page;
    if (state !== 'menu') {
      add(place, 'h1', w[state]);
      if (w[state + 'Why']) add(place, 'p', w[state + 'Why'], 'meta');
      if (state === 'failed') add(place, 'button', w.again, 'mail mail--sm').addEventListener('click', load);
      return;
    }
    add(place, 'h1', menu.name);
    var dishes = menu.dishes.filter(function (dish) { return dish.name; });
    add(place, 'p', (menu.byDays ? fill(w.days, menu.days) + ' · ' : menu.guests ? fill(w.guests, menu.guests) + ' · ' : '') + fill(w.dishes, dishes.length), 'meta');
    add(place, 'a', w.open, 'mail mail--sm').setAttribute('href', 'waveday://m/' + code());
    add(place, 'p', w.save, 'dish-note');
    if (menu.byDays) {
      var met = {};
      for (var day = 0; day < menu.days; day++) {
        var places = menu.week.filter(function (one) { return one[0] === day; });
        if (places.length) add(place, 'h2', fill(w.day, day + 1));
        places.forEach(function (one) { put(menu.dishes[one[2]], one[1], met[one[2]]); met[one[2]] = true; });
      }
    } else dishes.forEach(function (dish) { put(dish); });
    add(place, 'h2', w.noApp);
    add(place, 'p', w.noAppWhy);
  }
  function load() {
    var mine = ++asked;
    var found = code();
    function done(next, what) {
      if (mine !== asked) return;
      state = next;
      menu = what || null;
      show();
    }
    if (!found) { done('broken'); return; }
    done('loading');
    fetch(API + found).then(function (response) {
      if (response.status === 404) { done('gone'); return null; }
      if (!response.ok) throw new Error('menu');
      return response.json().then(function (data) {
        var got = clean(data && data.menu);
        if (!got) throw new Error('menu');
        done('menu', got);
      });
    }).catch(function () { done('failed'); });
  }
  // legal.js has already set the language of the page by then.
  [].forEach.call(document.querySelectorAll('[data-set-lang]'), function (button) { button.addEventListener('click', show); });
  window.addEventListener('hashchange', load);
  load();
})();
