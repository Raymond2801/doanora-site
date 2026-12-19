/* Kids pages: each language has its own address (/kids/vi/..., /kids/en/..., /kids/es/...), so the
   language button goes to the other version of the same page instead of translating in place.
   The choice is saved under the site's own key, rd-lang, so the rest of doanora.com follows it. */
(function () {
  'use strict';
  var root = document.documentElement;
  var here = root.getAttribute('lang');
  if (here !== 'vi' && here !== 'es') here = 'en';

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
        var target = code === 'vi' || code === 'es' ? code : 'en';
        if (target === here) { close(); return; }
        var alt = root.getAttribute('data-alt-' + target);
        if (alt) location.assign(alt);
      });
    }
    document.addEventListener('click', function (ev) { if (!menu.hidden && !box.contains(ev.target)) close(); });
    box.addEventListener('keydown', function (ev) { if (ev.key === 'Escape' && !menu.hidden) { close(); btn.focus(); } });
  }

  /* Search: finds articles in every topic, not only the cards on this page. The list of articles comes
     from the topic pages linked by the topic cards (.ktopic a.hit), which always hold every article, so a
     newly published article is found without any extra step. Until they load (or if they cannot), the
     cards on this page are searched. Accents are optional: "mua" finds mưa and mùa, "mưa" finds only mưa.
     Words like "vì sao", "how", "por qué" count only when nothing else matches. */
  var q = document.getElementById('kq');
  if (q) {
    var res = document.getElementById('kres');
    var empty = document.getElementById('kempty');
    var lang = here;
    var TXT = {
      vi: { one: '1 bài khớp', many: '{n} bài khớp', loading: 'Đang tìm trong mọi bài…' },
      en: { one: '1 matching article', many: '{n} matching articles', loading: 'Searching every article…' },
      es: { one: '1 artículo encontrado', many: '{n} artículos encontrados', loading: 'Buscando en todos los artículos…' }
    }[lang];
    var STOP = {};
    ('vi sao tai the nao nhu lam gi la khong duoc cua va bang cach chung ta ban minh co ra o ' +
     'why how what does do is are the a an of to in on you your we our it there where when come comes from work works ' +
     'por que como el la los las un una de del es se en y hay tu donde cuando nuestro nuestros funciona')
      .split(' ').forEach(function (w) { STOP[w] = 1; });

    var fold = function (s) {
      return String(s).toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/đ/g, 'd');
    };
    var exact = function (s) { return String(s).toLowerCase().normalize('NFC'); };
    var words = function (s) { return s.split(/[^0-9a-z\u00c0-\u024f\u1e00-\u1eff]+/).filter(Boolean); };

    var docs = [], seen = {};
    function add(card, base) {
      var a = card.querySelector('a.hit');
      if (!a || card.classList.contains('soon')) return;
      var href = new URL(a.getAttribute('href'), base).href;
      if (seen[href]) return;
      var pic = card.querySelector('.kpic');
      var img = '';
      var m = pic && /url\(['"]?([^'")]+)['"]?\)/.exec(pic.getAttribute('style') || '');
      if (m) img = new URL(m[1], base).href;
      var p = card.querySelector('p');
      var chip = card.querySelector('.kchip');
      var d = {
        href: href, img: img, title: a.textContent.trim(), desc: p ? p.textContent.trim() : '',
        topic: chip ? chip.textContent.trim() : '', order: docs.length
      };
      var find = card.getAttribute('data-find') || '';
      d.f = [fold(d.title), fold(find + ' ' + d.topic), fold(d.desc)].map(words);
      d.x = [exact(d.title), exact(find + ' ' + d.topic), exact(d.desc)].map(words);
      seen[href] = d;
      docs.push(d);
    }
    var here0 = document.querySelectorAll('.karticle');
    for (var i = 0; i < here0.length; i++) add(here0[i], location.href);

    var loading = null, loaded = false;
    function loadAll() {
      if (loading) return loading;
      var topics = document.querySelectorAll('.ktopic a.hit');
      var jobs = [];
      for (var i = 0; i < topics.length; i++) {
        (function (url) {
          jobs.push(fetch(url).then(function (r) { return r.ok ? r.text() : ''; }).then(function (t) {
            if (!t) return;
            var doc = new DOMParser().parseFromString(t, 'text/html');
            var cards = doc.querySelectorAll('.karticle');
            for (var j = 0; j < cards.length; j++) add(cards[j], url);
          }).catch(function () {}));
        })(new URL(topics[i].getAttribute('href'), location.href).href);
      }
      loading = Promise.all(jobs).then(function () { loaded = true; run(); });
      return loading;
    }

    // Score one field: 2 for a whole word, 1 for the start of a word (so results appear while typing).
    function hit(list, w) {
      var best = 0;
      for (var i = 0; i < list.length && best < 2; i++) {
        if (list[i] === w) best = 2;
        else if (list[i].indexOf(w) === 0) best = 1;
      }
      return best;
    }
    function search(text) {
      var raw = words(exact(text)).map(function (w) {
        var f = fold(w);
        return { w: f !== w ? w : f, strict: f !== w, stop: !!STOP[f] };
      });
      if (!raw.length) return null;
      var key = raw.filter(function (t) { return !t.stop; });
      if (!key.length) key = raw;
      var weights = [3, 2, 1];
      function score(strictOk) {
        var out = [];
        docs.forEach(function (d) {
          var matched = 0, s = 0;
          key.forEach(function (t) {
            var fields = t.strict && strictOk ? d.x : d.f;
            var w = t.strict && strictOk ? t.w : fold(t.w);
            var best = 0;
            for (var k = 0; k < 3; k++) best = Math.max(best, hit(fields[k], w) * weights[k]);
            if (best) { matched++; s += best; }
          });
          if (matched) out.push({ d: d, n: matched, s: s });
        });
        return out;
      }
      var out = score(true);
      if (!out.length) out = score(false);        // typed an accent the article does not use
      var top = out.reduce(function (m, r) { return Math.max(m, r.n); }, 0);
      if (top === key.length) out = out.filter(function (r) { return r.n === top; });
      out.sort(function (a, b) { return b.n - a.n || b.s - a.s || a.d.order - b.d.order; });
      return out.map(function (r) { return r.d; });
    }

    var list = res && res.querySelector('ol');
    var count = res && res.querySelector('.kcount');
    function draw(found) {
      if (!res) return;
      list.textContent = '';
      if (!found) { res.hidden = true; if (empty) empty.hidden = true; return; }
      res.hidden = found.length === 0;
      if (empty) empty.hidden = found.length > 0 || !loaded;
      count.textContent = !loaded && !found.length ? TXT.loading
        : found.length === 1 ? TXT.one : TXT.many.replace('{n}', found.length);
      if (!loaded && !found.length) res.hidden = false;
      found.forEach(function (d) {
        var li = document.createElement('li');
        var a = document.createElement('a');
        a.href = d.href;
        var pic = document.createElement('span');
        pic.className = 'kres-pic';
        if (d.img) pic.style.backgroundImage = 'url("' + d.img.replace(/"/g, '%22') + '")';
        var body = document.createElement('span');
        body.className = 'kres-body';
        var t = document.createElement('strong');
        t.textContent = d.title;
        var meta = document.createElement('span');
        meta.className = 'kres-meta';
        meta.textContent = d.topic;
        var desc = document.createElement('span');
        desc.className = 'kres-desc';
        desc.textContent = d.desc;
        body.appendChild(t); body.appendChild(meta); body.appendChild(desc);
        a.appendChild(pic); a.appendChild(body);
        li.appendChild(a);
        list.appendChild(li);
      });
    }
    function run() {
      draw(search(q.value));
      try {
        var u = new URL(location.href);
        if (q.value.trim()) u.searchParams.set('q', q.value.trim()); else u.searchParams.delete('q');
        history.replaceState(history.state, '', u.href);
      } catch (e) {}
    }
    q.addEventListener('focus', loadAll);
    q.addEventListener('input', function () { loadAll(); run(); });
    q.addEventListener('keydown', function (ev) {
      var first = list && list.querySelector('a');
      if (ev.key === 'Enter' && first && !res.hidden) { ev.preventDefault(); location.assign(first.href); }
      else if (ev.key === 'ArrowDown' && first) { ev.preventDefault(); first.focus(); }
      else if (ev.key === 'Escape') { q.value = ''; run(); }
    });
    if (list) list.addEventListener('keydown', function (ev) {
      var li = ev.target.closest('li');
      if (!li) return;
      if (ev.key === 'ArrowDown' && li.nextElementSibling) { ev.preventDefault(); li.nextElementSibling.querySelector('a').focus(); }
      else if (ev.key === 'ArrowUp') { ev.preventDefault(); (li.previousElementSibling ? li.previousElementSibling.querySelector('a') : q).focus(); }
      else if (ev.key === 'Escape') { q.focus(); }
    });
    var start = new URLSearchParams(location.search).get('q');
    if (start) { q.value = start; loadAll(); run(); }
    else if (q.value) { loadAll(); run(); }   // the browser kept the text after Back
  }
})();
