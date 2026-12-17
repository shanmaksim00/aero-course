/* Гейт доступа: контент открыт только с кодом. Коды — sha256 в access.json. */
(function () {
  var KEY = 'aero_access';
  function body() { return document.getElementById('gate-body'); }
  function unlock() { body().hidden = false; var g = document.getElementById('gate'); if (g) g.remove(); }

  if (localStorage.getItem(KEY) === 'ok') { unlock(); return; }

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
      '<p class="muted">Нет кода? <a href="https://web.tribute.tg/p/ObU">Купить доступ</a> · 2 490 ₽</p>';
    document.querySelector('main').prepend(g);
    var inp = document.getElementById('gate-code');
    document.getElementById('gate-go').addEventListener('click', check);
    inp.addEventListener('keydown', function (e) { if (e.key === 'Enter') check(); });
    inp.focus();
  }

  var codes = null;
  function check() {
    var v = (document.getElementById('gate-code').value || '').trim().toLowerCase();
    if (!v || !codes) return;
    sha256(v).then(function (h) {
      if (codes.indexOf(h) !== -1) {
        localStorage.setItem(KEY, 'ok');
        unlock();
      } else {
        document.getElementById('gate-err').hidden = false;
      }
    });
  }

  fetch('access.json', { cache: 'no-store' }).then(function (r) { return r.json(); }).then(function (d) {
    codes = (d.codes || []).map(function (c) { return c.toLowerCase(); });
    if (!codes.length) { unlock(); return; }
    render();
  }).catch(function () { unlock(); });
})();
