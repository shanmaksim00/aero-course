/* Гейт доступа: контент открыт только с кодом. Коды — sha256 в access.json. */
(function () {
  var KEY = 'aero_access';
  function body() { return document.getElementById('gate-body'); }
  function unlock() { body().hidden = false; var g = document.getElementById('gate'); if (g) g.remove(); }


  function sha256(s) {
    var b = new TextEncoder().encode(s);
    return crypto.subtle.digest('SHA-256', b).then(function (h) {
      return Array.prototype.map.call(new Uint8Array(h), function (x) {
        return x.toString(16).padStart(2, '0');
      }).join('');
    });
  }

  function render() {
    var g = document.createElement('div');
    g.className = 'gate';
    g.id = 'gate';
    g.innerHTML = '<h2>Урок открыт по коду доступа</h2>' +
      '<p>Код приходит после оплаты. Вставь его здесь — откроет весь курс на этом устройстве.</p>' +
      '<input id="gate-code" placeholder="Код доступа" autocomplete="off" spellcheck="false">' +
      '<button id="gate-go" class="btn primary" type="button">Открыть</button>' +
      '<p id="gate-err" class="gate-err" hidden>Код не подошёл. Проверь раскладку и попробуй снова.</p>' +
      '<p class="muted">Нет кода? <a href="https://t.me/tribute/app?startapp=pOpq" target="_blank" rel="noopener">Купить доступ</a> · 2 490 ₽</p>';
    document.querySelector('main').prepend(g);
    var inp = document.getElementById('gate-code');
    document.getElementById('gate-go').addEventListener('click', check);
    inp.addEventListener('keydown', function (e) { if (e.key === 'Enter') check(); });
    inp.focus();
  }

  var codes = null;
  var revoke = [];
  function valid(h) { return codes.indexOf(h) !== -1 && revoke.indexOf(h) === -1; }
  function check() {
    var v = (document.getElementById('gate-code').value || '').trim().toLowerCase();
    if (!v || !codes) return;
    sha256(v).then(function (h) {
      if (valid(h)) {
        localStorage.setItem(KEY, 'ok');
        localStorage.setItem(KEY + '_h', h);   // какой код открыл — чтобы отзыв действовал и на уже открытых устройствах
        unlock();
      } else {
        document.getElementById('gate-err').hidden = false;
      }
    });
  }

  fetch('access.json', { cache: 'no-store' }).then(function (r) { return r.json(); }).then(function (d) {
    codes = (d.codes || []).map(function (c) { return c.toLowerCase(); });
    revoke = (d.revoke || []).map(function (c) { return c.toLowerCase(); });
    var saved = localStorage.getItem(KEY) === 'ok';
    var savedH = (localStorage.getItem(KEY + '_h') || '').toLowerCase();
    // уже открыто раньше: пускаем, если сохранённый код не отозван и всё ещё в списке.
    // Старые записи без хэша (до появления revoke) пускаем, пока есть хоть один действующий код.
    if (saved && (savedH ? valid(savedH) : codes.some(valid))) { unlock(); return; }
    if (saved) { localStorage.removeItem(KEY); localStorage.removeItem(KEY + '_h'); }
    if (!codes.length) { unlock(); return; }
    render();
  }).catch(function () { unlock(); });
})();
