/* Kids pages: each language has its own address (/kids/vi/..., /kids/en/...), so the language
   button goes to the other version of the same page instead of translating in place.
   The choice is saved under the site's own key, rd-lang, so the rest of doanora.com follows it.
   Spanish is not written for Kids yet: it opens the English page and keeps Spanish for the site. */
(function () {
  'use strict';
  var root = document.documentElement;
  var here = root.getAttribute('lang') === 'vi' ? 'vi' : 'en';

  function save(code) { try { localStorage.setItem('rd-lang', code); } catch (e) {} }

  var box = document.querySelector('.lang-switch');
  if (box) {
    var btn = box.querySelector('.lang-btn');
    var menu = box.querySelector('.lang-menu');
    var opts = menu.querySelectorAll('[data-lang]');
    function close() { menu.hidden = true; btn.setAttribute('aria-expanded', 'false'); }
    btn.addEventListener('click', function () {
      var open = menu.hidden;
      menu.hidden = !open;
      btn.setAttribute('aria-expanded', String(open));
      if (open) (menu.querySelector('[aria-current]') || opts[0]).focus();
    });
    for (var i = 0; i < opts.length; i++) {
      if (opts[i].getAttribute('data-lang') === here) opts[i].setAttribute('aria-current', 'true');
      opts[i].addEventListener('click', function (ev) {
        var code = ev.currentTarget.getAttribute('data-lang');
        save(code);
        var target = code === 'vi' ? 'vi' : 'en';
        if (target === here) { close(); return; }
        var alt = root.getAttribute('data-alt-' + target);
        if (alt) location.assign(alt);
      });
    }
    document.addEventListener('click', function (ev) { if (!menu.hidden && !box.contains(ev.target)) close(); });
    box.addEventListener('keydown', function (ev) { if (ev.key === 'Escape' && !menu.hidden) { close(); btn.focus(); } });
  }

  /* Search: filters the cards on this page as you type. */
  var q = document.getElementById('kq');
  if (q) {
    var cards = document.querySelectorAll('[data-find]');
    var empty = document.getElementById('kempty');
    var norm = function (s) {
      return String(s).toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/đ/g, 'd');
    };
    q.addEventListener('input', function () {
      var words = norm(q.value).split(/\s+/).filter(Boolean);
      var shown = 0;
      for (var i = 0; i < cards.length; i++) {
        var text = norm(cards[i].getAttribute('data-find') + ' ' + cards[i].textContent);
        var ok = words.every(function (w) { return text.indexOf(w) >= 0; });
        cards[i].hidden = !ok;
        if (ok) shown++;
      }
      if (empty) empty.hidden = shown > 0;
    });
  }
})();
