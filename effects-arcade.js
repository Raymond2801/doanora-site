/* The effect of the Arcade page (styles in effects-arcade.css, tools in effects.js):
   10 the magnifying glass over a made-up scam email. Only .example addresses, which can never be real. */
(function () {
  'use strict';
  var FX = window.FX;
  if (!FX) return;
  var I = FX.i18n, el = FX.el, add = FX.add, clamp = FX.clamp, isOn = FX.isOn, seen = FX.seen, wait = FX.wait, CALM = FX.calm;

  /* ---------- 10. the magnifying glass over a scam email ---------- */
  (function lens() {
    var page = document.querySelector('.page-head');
    if (!page || !document.querySelector('a[href="phishing-hunter.html"]')) return;
    /* A made-up company and made-up addresses (.example can never be a real one). Each sign is a piece of the
       email, what the glass shows there, and one line for the notebook. */
    var SIGNS = {
      from: ['payroll@|harbourllght|.example', I.t('lens.from', 'Sender: harbourllght, with an l where the i belongs')],
      name: [I.t('lens.name.x', 'Payroll knows your name'), I.t('lens.name', 'Greeting: real payroll knows your name')],
      rush: [I.t('lens.rush.x', 'No time to think'), I.t('lens.rush', 'Deadline: you are rushed so that you do not check')],
      link: ['hr-payslips|.example|/harbourlight', I.t('lens.link', 'Button: it opens another website, not harbourlight')]
    };
    var KEYS = ['from', 'name', 'rush', 'link'];

    var box = document.querySelector('.lens') || el('section', 'lens'), wrap = el('div', 'wrap');
    var top = el('div', 'section-head'), words = el('div');
    add(words, el('div', 'gradient-rule'), el('h2', null, I.t('lens.h', 'Can you spot the scam?')),
      el('p', 'lede', I.t('lens.p', 'Move the glass over the email. Four things in it do not add up.')));
    add(top, words);
    var desk = el('div', 'lens-desk'), stage = el('div', 'lens-stage');

    /* the same email twice: as the inbox shows it, and as it looks under the glass */
    function mail(under) {
      var m = el('div', under ? 'mail under' : 'mail');
      if (under) m.setAttribute('aria-hidden', 'true');
      function spot(key, text, cls) {
        var b = el('span', 'spot' + (cls ? ' ' + cls : ''), text);
        b.setAttribute('data-sign', key);
        if (under) {
          var tip = el('span', 'tip');
          SIGNS[key][0].split('|').forEach(function (t, i) { add(tip, el(i === (key === 'from' || key === 'link' ? key === 'link' ? 0 : 1 : 9) ? 'b' : 'span', null, t)); });
          add(b, tip);
        }
        return b;
      }
      var head = el('div', 'mail-head'), who = el('div', 'mail-who'), subject = I.t('lens.subject', 'Your payslip is on hold');
      add(who, spot('from', 'Harbourlight Payroll', 'mail-name'), el('span', 'mail-to', I.t('lens.to', 'to you, 8:52')));
      add(head, el('span', 'mail-face', 'HP'), who);
      add(m, el('p', 'mail-subject', subject), head);
      var body = el('div', 'mail-body'), p1 = el('p'), p2 = el('p'), line = I.t('lens.line', 'We could not pay you this week. Confirm your bank details {rush} or your pay will be late.').split('{rush}');
      add(p1, spot('name', I.t('lens.dear', 'Dear employee,')));
      p2.appendChild(document.createTextNode(line[0]));
      add(p2, spot('rush', I.t('lens.rush.m', 'within 2 hours')));
      p2.appendChild(document.createTextNode(line[1] || ''));
      add(body, p1, p2, add(el('p'), spot('link', I.t('lens.button', 'View my payslip'), 'mail-btn')), el('p', 'mail-end', I.t('lens.end', 'Harbourlight Payroll Team')));
      add(m, body);
      return m;
    }
    var plain = mail(false), under = mail(true), glass = el('div', 'glass');
    glass.setAttribute('aria-hidden', 'true');
    add(glass, el('i'), el('b'));
    add(stage, plain, under, glass);

    /* the notebook of the detective */
    var side = el('div', 'lens-side'), bot = el('div', 'lens-bot'), book = el('div', 'lens-book'), count = el('b'), list = el('ol');
    bot.setAttribute('aria-hidden', 'true');
    add(book, add(el('p', 'lens-count'), el('span', null, I.t('lens.found', 'Signs found')), count), list);
    var notes = KEYS.map(function (k) { var li = el('li', null, '?'); add(list, li); return li; });
    var end = el('div', 'lens-end'), all = el('button', 'btn btn-ghost', I.t('lens.show', 'Show me all four')), play = el('a', 'btn btn-primary', I.t('lens.play', 'Play Phishing Hunter'));
    all.type = 'button';
    play.href = 'phishing-hunter.html';
    add(end, all, play);
    add(book, end);
    add(side, bot, book);
    var live = el('p', 'sr-only');
    live.setAttribute('aria-live', 'polite');
    add(desk, add(el('div', 'lens-main'), top, stage), side);
    add(wrap, desk, live);
    add(box, wrap);
    if (!box.parentNode) page.parentNode.insertBefore(box, page.nextSibling);
    FX.rest(box);
    /* it shows once its fonts are here, so that the lines of the email do not move under the glass */
    box.classList.add('wait');
    FX.settled(function () { box.classList.remove('wait'); });
    FX.bot('vendor', function (svg, g) { add(bot, svg); eyes = g; });

    /* ---------- the glass ---------- */
    var eyes = null, x = 0, y = 0, tx = 0, ty = 0, raf = 0, R = 0, hover = null, since = 0, show = 0, found = {}, touched = false, held = null;
    var spots = KEYS.map(function (k) { return plain.querySelector('[data-sign="' + k + '"]'); });
    var tips = KEYS.map(function (k) { return under.querySelector('[data-sign="' + k + '"]'); });
    function rect(n) {
      var a = stage.getBoundingClientRect(), r = n.getBoundingClientRect();
      return { x: r.left - a.left + r.width / 2, y: r.top - a.top + r.height / 2, w: r.width, h: r.height };
    }
    function draw() {
      stage.style.setProperty('--x', x.toFixed(1) + 'px');
      stage.style.setProperty('--y', y.toFixed(1) + 'px');
      if (eyes) {
        var b = bot.getBoundingClientRect(), a = stage.getBoundingClientRect();
        eyes.style.transform = 'translate(' + (clamp((a.left + x - b.left - b.width / 2) / 300, -1, 1) * 11).toFixed(1) + 'px,' + (clamp((a.top + y - b.top - b.height * 0.4) / 240, -1, 1) * 8).toFixed(1) + 'px)';
      }
    }
    function step(now) {
      x += (tx - x) * 0.2;
      y += (ty - y) * 0.2;
      var still = Math.abs(tx - x) + Math.abs(ty - y) < 0.3;
      if (still) { x = tx; y = ty; }
      draw();
      look(now);
      raf = still && !hover ? 0 : requestAnimationFrame(step);
    }
    function go(a, b) {
      tx = clamp(a, 8, stage.clientWidth - 8);
      ty = clamp(b, 8, stage.clientHeight - 8);
      if (CALM) { x = tx; y = ty; draw(); look(1e9); return; }
      if (!raf) raf = requestAnimationFrame(step);
    }
    /* a sign counts once the glass has rested on it for a moment */
    function look(now) {
      var near = null, best = 0, gap = 1e9;
      KEYS.forEach(function (k, i) {
        var r = rect(spots[i]), d = Math.hypot(x - r.x, y - r.y);
        if (d < gap) { gap = d; best = i; }
        if (Math.abs(x - r.x) < r.w / 2 + 16 && Math.abs(y - r.y) < r.h / 2 + 22) near = k;
      });
      /* only the nearest sign shows what is behind it, so that the glass is never crowded */
      tips.forEach(function (n, i) { n.classList.toggle('now', i === best); });
      if (near !== hover) { hover = near; since = now; }
      if (hover && !found[hover] && (CALM || now - since > 340)) mark(hover);
      if (hover && found[hover]) hover = null;
    }
    function mark(k) {
      if (found[k]) return;
      found[k] = true;
      var i = KEYS.indexOf(k), n = Object.keys(found).length;
      spots[i].classList.add('got');
      notes[i].textContent = SIGNS[k][1];
      notes[i].classList.add('got');
      count.textContent = n + ' / 4';
      live.textContent = n + ' / 4. ' + SIGNS[k][1];
      box.classList.toggle('done', n === 4);
      if (n === 4) { all.textContent = I.t('lens.again', 'Start again'); }
    }
    function clear() {
      found = {};
      hover = null;
      spots.forEach(function (n) { n.classList.remove('got'); });
      notes.forEach(function (n) { n.textContent = '?'; n.classList.remove('got'); });
      count.textContent = '0 / 4';
      box.classList.remove('done');
      all.textContent = I.t('lens.show', 'Show me all four');
    }
    function park() { go(stage.clientWidth * 0.8, stage.clientHeight * 0.74); }

    /* a mouse carries the glass; a finger takes hold of it, so the page still scrolls */
    stage.addEventListener('pointermove', function (e) {
      if (e.pointerType === 'touch' && !held) return;
      var a = stage.getBoundingClientRect();
      stop();
      if (held) go(e.clientX - a.left + held.dx, e.clientY - a.top + held.dy); else go(e.clientX - a.left, e.clientY - a.top);
    });
    glass.addEventListener('pointerdown', function (e) {
      if (e.pointerType !== 'touch') return;
      var a = stage.getBoundingClientRect();
      held = { dx: x - (e.clientX - a.left), dy: y - (e.clientY - a.top) };
      stop();
      try { glass.setPointerCapture(e.pointerId); } catch (q) {}
    });
    ['pointerup', 'pointercancel'].forEach(function (n) { glass.addEventListener(n, function () { held = null; }); });
    /* a tap on the email sends the glass there */
    plain.addEventListener('click', function (e) {
      var a = stage.getBoundingClientRect();
      stop();
      go(e.clientX - a.left, e.clientY - a.top);
    });
    function stop() { touched = true; clearTimeout(show); }
    /* goes from sign to sign by itself */
    function tour(from, upto) {
      var i = from;
      (function next() {
        if (i >= upto) { if (upto === 4) show = setTimeout(park, wait(1500)); return; }
        var r = rect(spots[i++]);
        go(r.x, r.y);
        show = setTimeout(next, wait(1500));
      })();
    }
    all.addEventListener('click', function () {
      stop();
      if (box.classList.contains('done')) { clear(); park(); return; }
      var r = stage.getBoundingClientRect();
      if (r.top < 90 || r.bottom > window.innerHeight) stage.scrollIntoView({ block: 'center', behavior: CALM ? 'auto' : 'smooth' });
      tour(0, 4);
    });

    clear();
    /* the first time it is seen, the glass shows the first sign and leaves the other three */
    var begun = false;
    seen(stage, function (v) {
      if (!v || begun || !isOn('lens')) return;
      begun = true;
      x = tx = stage.clientWidth * 0.8;
      y = ty = stage.clientHeight * 0.74;
      draw();
      if (!CALM) show = setTimeout(function () { if (!touched) tour(0, 1); }, 700);
    }, 0.3);
    window.addEventListener('resize', function () { if (isOn('lens')) { x = tx = clamp(tx, 0, stage.clientWidth); y = ty = clamp(ty, 0, stage.clientHeight); draw(); } });
    FX.hooks.lens = function (on) {
      clearTimeout(show);
      if (on) { x = tx = stage.clientWidth * 0.8; y = ty = stage.clientHeight * 0.74; draw(); }
    };
  })();

  FX.begin('lens');
})();
