/* The effects of the Products page (styles in effects-products.css, tools in effects.js):
   2 the characters on the stage, 8 the patch panel.
   A new product needs a line in PLAY to stand on the stage; a worry and its product are a line in PORTS. */
(function () {
  'use strict';
  var FX = window.FX;
  if (!FX) return;
  var I = FX.i18n, el = FX.el, add = FX.add, s = FX.svg, clamp = FX.clamp, isOn = FX.isOn, seen = FX.seen, product = FX.product, CALM = FX.calm;

  /* ---------- 2. the product characters ---------- */
  (function crew() {
    var S = window.Site;
    var page = document.querySelector('.page-head');
    if (!S || !page || !document.querySelector('[data-catalog="sme"]')) return;

    /* left to right on the stage; a bundle steps forward with the characters of its parts */
    var ROW = ['winston', 'deskmate', 'runbook', 'onboarding', 'vendor', 'poster', 'ai', 'eight', 'dragon', 'koko', 'bit'];
    var PLAY = [
      ['winston-build-guide', 'Winston', 'brown', ['winston']],
      ['deskmate', 'Deskmate', 'honey', ['deskmate']],
      ['sme-security-starter-kit', 'Starter Kit', 'clay', ['runbook', 'onboarding', 'vendor', 'poster']],
      ['sme-security-incident-response-runbook', 'Runbook', 'brown', ['runbook']],
      ['sme-it-onboarding-offboarding-checklist', 'Onboarding', 'honey', ['onboarding']],
      ['sme-vendor-risk-assessment-matrix', 'Vendor Risk', 'clay', ['vendor']],
      ['sme-security-awareness-poster-pack', 'Poster Pack', 'brown', ['poster']],
      ['sme-ai-usage-policy-tool-vetting-kit', 'AI Policy', 'honey', ['ai']],
      ['sme-essential-eight-quick-start-kit', 'Essential Eight', 'clay', ['eight']],
      ['math-kingdom', 'Math Kingdom', 'brown', ['dragon']],
      ['kokos-quest', "Koko's Quest", 'honey', ['koko']],
      ['robot-bit', 'Robot Bit', 'brown', ['bit']]
    ];
    var bySlug = {};
    S.products().forEach(function (p) { bySlug[p.slug] = p; });
    PLAY = PLAY.filter(function (x) { return bySlug[x[0]]; });
    if (!PLAY.length) return;

    /* the section stands in the page already, with the heading in it; without it, it is made here */
    var box = document.querySelector('.crew') || el('section', 'crew');
    box.setAttribute('aria-label', I.t('crew.label', 'Meet the products'));
    var top = box.querySelector('.crew-top') || el('div', 'wrap crew-top');
    var stage = box.querySelector('.crew-stage') || el('div', 'crew-stage');
    stage.classList.add('hide');
    var word = el('p', 'crew-word');
    word.setAttribute('aria-hidden', 'true');
    stage.appendChild(word);

    var at = 0, was = {};
    var bots = ROW.map(function (name) {
      var b = el('button', 'crew-bot');
      b.type = 'button';
      var mine = PLAY.map(function (x) { return x[3].length === 1 && x[3][0] === name; }).indexOf(true);
      if (mine >= 0) b.setAttribute('aria-label', bySlug[PLAY[mine][0]].name);
      b.addEventListener('click', function () { if (mine >= 0 && !swiped) show(mine); });
      stage.appendChild(b);
      draw(b, name);
      return b;
    });

    /* the drawing itself, so that the eyes can move; if that fails, the plain picture */
    function draw(b, name) {
      FX.bot(name, function (svg) { b.appendChild(svg); arrived(); }, function () {
        var img = el('img');
        img.src = 'img/bot-' + name + '.svg';
        img.alt = '';
        img.width = 440;
        img.height = 414;
        b.appendChild(img);
        arrived();
      });
    }
    /* they come up from behind the desk once everybody is there, the middle one first; whoever takes too long
       to load joins later */
    var there = 0, up = false;
    function arrived() {
      there++;
      glance();
      if (there === ROW.length) enter();
    }
    function enter() {
      if (up || !isOn('crew')) return;
      up = true;
      bots.forEach(function (b, i) { if (b.firstChild) b.firstChild.style.transitionDelay = CALM ? '0s' : (0.1 + Math.abs(was[i]) * 0.06) + 's'; });
      setTimeout(function () { stage.classList.remove('hide'); }, 60);
      setTimeout(function () { bots.forEach(function (b) { if (b.firstChild) b.firstChild.style.transitionDelay = ''; }); }, 1300);
    }

    /* Everyone looks at the pointer. With no pointer they look at whoever stands in front. */
    var eye = null, waiting = 0;
    function glance() {
      waiting = 0;
      bots.forEach(function (b, i) {
        var g = b.querySelector('.gaze');
        if (!g) return;
        var x = 0, y = 0;
        if (eye && !CALM) {
          var r = b.getBoundingClientRect();
          x = clamp((eye.x - r.left - r.width / 2) / 240, -1, 1);
          y = clamp((eye.y - r.top - r.height * 0.38) / 200, -1, 1);
        } else if (!b.classList.contains('on')) x = was[i] < 0 ? 0.9 : -0.9;
        g.style.transform = 'translate(' + (x * (ROW[i] === 'dragon' ? 7 : 12)).toFixed(1) + 'px,' + (y * 8).toFixed(1) + 'px)';
      });
    }
    function see(e) {
      eye = e && e.pointerType !== 'touch' ? { x: e.clientX, y: e.clientY } : null;
      if (!waiting) waiting = requestAnimationFrame(glance);
    }

    var desk = box.querySelector('.crew-desk') || el('div', 'crew-desk');
    var info = el('div', 'wrap crew-info');
    var nav = el('div', 'crew-nav');
    var cards = el('div', 'crew-cards');
    var count = el('span');
    function arrow(d, label, step) {
      var b = el('button');
      b.type = 'button';
      b.setAttribute('aria-label', label);
      var s = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
      s.setAttribute('viewBox', '0 0 24 24');
      s.setAttribute('aria-hidden', 'true');
      var p = document.createElementNS('http://www.w3.org/2000/svg', 'path');
      p.setAttribute('d', d);
      s.appendChild(p);
      b.appendChild(s);
      b.addEventListener('click', function () { show(at + step); });
      return b;
    }
    nav.appendChild(arrow('M15 5l-7 7 7 7', I.t('crew.prev', 'Previous product'), -1));
    nav.appendChild(count);
    nav.appendChild(arrow('M9 5l7 7-7 7', I.t('crew.next', 'Next product'), 1));

    var panels = PLAY.map(function (x) {
      var p = bySlug[x[0]];
      var card = el('article', 'crew-card');
      var words = el('div');
      words.appendChild(el('span', 'tag', S.kindText(p) + ' ' + S.dot + ' ' + S.audienceText(p)));
      var h = el('h2');
      var a = el('a', null, p.name);
      a.href = 'product.html#' + p.slug;
      h.appendChild(a);
      words.appendChild(h);
      words.appendChild(el('p', null, p.short || ''));
      card.appendChild(words);
      var buy = el('div', 'crew-buy');
      buy.appendChild(el('span', 'price', S.priceText(p)));
      var more = el('a', 'btn btn-ghost', I.t('details', 'Details'));
      more.href = a.href;
      more.setAttribute('aria-label', I.t('details', 'Details') + ': ' + p.name);
      buy.appendChild(more);
      var url = p.cta && S.safeUrl(p.cta.url);
      if (url) {
        var get = el('a', 'btn btn-primary', p.status === 'free' ? I.t('crew.play', 'Play') : p.cta.label);
        get.href = url;
        get.target = '_blank';
        get.rel = 'noopener';
        get.setAttribute('aria-label', get.textContent + ': ' + p.name);
        buy.appendChild(get);
      }
      card.appendChild(buy);
      cards.appendChild(card);
      return card;
    });
    var say = el('p', 'sr-only');
    say.setAttribute('aria-live', 'polite');
    info.appendChild(nav);
    info.appendChild(cards);
    desk.appendChild(info);
    box.appendChild(top);
    box.appendChild(stage);
    box.appendChild(desk);
    box.appendChild(say);
    if (!box.parentNode) page.parentNode.insertBefore(box, page);
    FX.rest(box);

    /* where the character d places from the middle stands: share of the width, share of the full size */
    var X = [0, 0.225, 0.365, 0.475, 0.565, 0.645, 0.72], H = [1, 0.58, 0.48, 0.41, 0.36, 0.32, 0.3];
    var XS = [0, 0.37, 0.62, 0.82, 1, 1.2, 1.4], HS = [1, 0.56, 0.45, 0.38, 0.32, 0.3, 0.3];
    function read(list, d) {
      var i = Math.min(Math.floor(d), list.length - 2);
      return list[i] + (list[i + 1] - list[i]) * (d - i);
    }

    function fitWord(W, T) {
      var s = word.firstChild;
      if (!s) return;
      word.style.fontSize = '100px';
      var w = s.offsetWidth || 1;
      word.style.fontSize = Math.min(W * 0.93 / w * 100, T * 0.62) + 'px';
    }

    function place() {
      var W = stage.clientWidth, T = stage.clientHeight;
      if (!W || !T) return;
      var small = W < 700, xs = small ? XS : X, hs = small ? HS : H;
      var span = small ? W : Math.min(W, 1440);
      var full = T * 0.9 * 440 / 414;
      stage.style.setProperty('--bw', full.toFixed(1) + 'px');
      var group = PLAY[at][3], n = ROW.length;
      var mid = (ROW.indexOf(group[0]) + ROW.indexOf(group[group.length - 1])) / 2;
      /* a bundle: its characters stand side by side in one size, the others move out to make room */
      var half = (group.length - 1) / 2, gap = small ? 0.225 : 0.155, size = small ? 0.58 : 0.74;
      bots.forEach(function (b, i) {
        var d = i - mid;
        if (d > n / 2) d -= n;
        if (d < -n / 2) d += n;
        var far = Math.abs(d), side = d < 0 ? -1 : 1, on = group.indexOf(ROW[i]) >= 0, x, s;
        if (half && on) { x = d * gap; s = size; }
        else if (half) { x = side * (half * gap + read(xs, far - half) * (small ? 0.9 : 0.8)); s = read(hs, far - half) * 0.86; }
        else { x = side * read(xs, far); s = read(hs, far); }
        /* going round from one end of the row to the other happens out of sight */
        b.classList.toggle('jump', was[i] !== undefined && Math.abs(was[i] - d) > n / 2);
        was[i] = d;
        b.style.setProperty('--x', (x * span).toFixed(1) + 'px');
        b.style.setProperty('--s', s.toFixed(3));
        b.style.setProperty('--z', String(12 - Math.round(far)));
        b.classList.toggle('on', on);
        b.tabIndex = on && (!half || i === ROW.indexOf(group[0])) ? 0 : -1;
        b.setAttribute('aria-pressed', String(on));
      });
      fitWord(W, T);
    }

    function show(i, quiet) {
      var n = PLAY.length, x;
      at = (i % n + n) % n;
      x = PLAY[at];
      box.setAttribute('data-sun', x[2]);
      word.textContent = '';
      word.appendChild(el('span', null, x[1]));
      panels.forEach(function (c, k) { c.classList.toggle('on', k === at); });
      count.textContent = (at + 1) + ' / ' + n;
      place();
      glance();
      if (!quiet) say.textContent = bySlug[x[0]].name;
    }

    box.addEventListener('pointermove', see);
    box.addEventListener('pointerleave', function () { see(null); });

    /* a sideways swipe on the stage turns the row */
    var from = null, swiped = false;
    stage.addEventListener('pointerdown', function (e) { from = { x: e.clientX, y: e.clientY }; swiped = false; });
    window.addEventListener('pointerup', function (e) {
      if (!from) return;
      var dx = e.clientX - from.x, dy = e.clientY - from.y;
      from = null;
      if (Math.abs(dx) < 36 || Math.abs(dx) < Math.abs(dy) * 1.3) return;
      swiped = true;
      show(at + (dx < 0 ? 1 : -1));
      setTimeout(function () { swiped = false; }, 60);
    });
    window.addEventListener('pointercancel', function () { from = null; });
    box.addEventListener('keydown', function (e) {
      var step = e.key === 'ArrowRight' ? 1 : e.key === 'ArrowLeft' ? -1 : 0;
      if (!step) return;
      e.preventDefault();
      var onBot = bots.indexOf(document.activeElement) >= 0;
      show(at + step);
      if (onBot) bots[ROW.indexOf(PLAY[at][3][0])].focus({ preventScroll: true });
    });
    function settle() {
      stage.classList.add('still');
      place();
      void stage.offsetWidth;
      stage.classList.remove('still');
    }
    window.addEventListener('resize', settle);
    if (document.fonts && document.fonts.ready) document.fonts.ready.then(function () { fitWord(stage.clientWidth, stage.clientHeight); });

    show(0, true);
    /* the heading of the page moves onto the stage and back, so there is always exactly one */
    var eyebrow = document.querySelector('.crew-top .eyebrow, .page-head .eyebrow'), h1 = document.querySelector('.crew-top h1, .page-head h1'), lede = page.querySelector('.lede');
    FX.hooks.crew = function (on) {
      if (on) {
        top.appendChild(eyebrow);
        top.appendChild(h1);
        stage.classList.add('hide');
        settle();
        up = false;
        if (there === ROW.length) enter(); else setTimeout(enter, 2500);
      } else {
        lede.parentNode.insertBefore(eyebrow, lede);
        lede.parentNode.insertBefore(h1, lede);
      }
    };
  })();

  /* ---------- 8. the patch panel ---------- */
  (function jack() {
    var sme = document.getElementById('sme');
    if (!sme || !document.querySelector('[data-catalog="sme"]') || !window.PRODUCTS) return;
    /* a worry, the product that helps, its character */
    var PORTS = [
      [I.t('jack.1', 'Staff left, accounts still open'), 'sme-it-onboarding-offboarding-checklist', 'onboarding'],
      [I.t('jack.2', 'Someone clicked a strange link'), 'sme-security-incident-response-runbook', 'runbook'],
      [I.t('jack.3', 'Customer data pasted into a chatbot'), 'sme-ai-usage-policy-tool-vetting-kit', 'ai'],
      [I.t('jack.4', 'Suppliers hold our data'), 'sme-vendor-risk-assessment-matrix', 'vendor'],
      [I.t('jack.5', 'The same policy question every day'), 'deskmate', 'deskmate'],
      [I.t('jack.6', 'The insurer asks about the Essential Eight'), 'sme-essential-eight-quick-start-kit', 'eight'],
      [I.t('jack.7', 'Nobody thinks about security'), 'sme-security-awareness-poster-pack', 'poster'],
      [I.t('jack.8', 'Admin eats my evenings'), 'winston-build-guide', 'winston']
    ].filter(function (x) { return product(x[1]); });
    if (PORTS.length < 2) return;

    var box = document.querySelector('.jack') || el('section', 'jack'), wrap = el('div', 'wrap');
    var top = el('div', 'section-head'), words = el('div');
    add(words, el('div', 'gradient-rule'), el('h2', null, I.t('jack.h', "What's worrying you?")),
      el('p', 'lede', I.t('jack.p', 'Plug the cable in there. The screen shows what helps.')));
    add(top, words);
    var desk = el('div', 'jack-desk'), panel = el('div', 'jack-panel'), list = el('div', 'jack-list');
    ['a', 'b', 'c', 'd'].forEach(function (k) { add(panel, el('i', 'screw ' + k)); });
    add(panel, list);
    var screen = el('div', 'jack-screen'), glass = el('div', 'jack-glass'), foot = el('div', 'jack-foot'), hole = el('span', 'jack-hole');
    add(screen, glass, foot, hole);
    /* the cable: a dark line, the coloured line over it, a light edge; the plug at its end */
    var wire = s('svg', { 'class': 'jack-wire', 'aria-hidden': 'true', focusable: 'false' });
    var lines = ['w1', 'w2', 'w3'].map(function (c) { var p = s('path', { 'class': c }); wire.appendChild(p); return p; });
    var plug = el('div', 'jack-plug');
    plug.setAttribute('aria-hidden', 'true');
    add(plug, el('i'), el('b'));
    add(desk, panel, screen, wire, plug);
    add(wrap, top, desk);
    add(box, wrap);
    if (!box.parentNode) sme.parentNode.insertBefore(box, sme);
    FX.rest(box);

    var ports = PORTS.map(function (x, i) {
      var b = el('button', 'port'), j = el('span', 'port-jack');
      b.type = 'button';
      j.setAttribute('aria-hidden', 'true');
      add(j, el('i'), el('b'));
      add(b, j, el('span', 'port-tape', x[0]));
      b.addEventListener('click', function () { to(i); });
      add(list, b);
      return b;
    });

    /* ---------- the screen ---------- */
    /* all the pictures share one cell, so the tallest one sets the height and nothing on the page moves */
    var none = el('p', 'jack-none', I.t('jack.none', 'No signal. Plug me in.'));
    add(glass, none);
    var shows = PORTS.map(function (x) {
      var p = product(x[1]), card = el('div', 'jack-show'), pic = el('img');
      pic.loading = 'lazy';
      pic.src = 'img/bot-' + x[2] + '.svg';
      pic.alt = '';
      pic.width = 440;
      pic.height = 414;
      var info = el('div', 'jack-info'), row = el('p', 'jack-row'), a = el('a', 'btn btn-primary', I.t('details', 'Details'));
      a.href = p.url;
      a.setAttribute('aria-label', I.t('details', 'Details') + ': ' + p.name);
      add(row, el('span', 'price', p.price), a);
      add(info, el('h3', null, p.name), el('p', null, p.short), row);
      add(glass, add(card, pic, info));
      return card;
    });
    var live = el('p', 'sr-only');
    live.setAttribute('aria-live', 'polite');
    add(box, live);
    function show(i, quiet) {
      glass.classList.toggle('dark', i < 0);
      shows.forEach(function (c, k) { c.classList.toggle('on', k === i); });
      live.textContent = i < 0 || quiet ? '' : PORTS[i][0] + ': ' + shows[i].querySelector('h3').textContent;
    }

    /* ---------- the cable: points joined by short sticks, pulled down by their weight ---------- */
    var N = 20, pts = [], tip = { x: 0, y: 0, vx: 0, vy: 0 }, goal = null, inPort = -1, held = null, raf = 0, last = 0, W = 0, span = 0;
    function spot(node, fx, fy) {
      var d = desk.getBoundingClientRect(), r = node.getBoundingClientRect();
      return { x: r.left - d.left + r.width * fx, y: r.top - d.top + r.height * fy };
    }
    function free() {
      /* where the plug hangs when it is in no port */
      var a = spot(hole, 0.5, 0.5);
      return stacked() ? { x: a.x - 70, y: a.y + 52 } : { x: a.x - 70, y: a.y + 84 };
    }
    function stacked() { return window.innerWidth <= 860; }
    function laid() {
      /* a cable long enough for the farthest port, with a little slack */
      var a = spot(hole, 0.5, 0.5), far = 0;
      ports.forEach(function (b) { var q = spot(b.firstChild, 0.5, 0.5); far = Math.max(far, Math.hypot(q.x - a.x, q.y - a.y)); });
      span = far * (stacked() ? 1.05 : 1.12);
    }
    function reset() {
      W = desk.clientWidth;
      laid();
      var a = spot(hole, 0.5, 0.5), b = inPort < 0 ? free() : spot(ports[inPort].firstChild, 0.5, 0.5);
      tip.x = b.x; tip.y = b.y; tip.vx = tip.vy = 0;
      pts = [];
      for (var i = 0; i < N; i++) {
        var k = i / (N - 1), x = a.x + (b.x - a.x) * k, y = a.y + (b.y - a.y) * k + Math.sin(k * Math.PI) * 60;
        pts.push({ x: x, y: y, ox: x, oy: y });
      }
      for (var n = 0; n < 160; n++) solve();
      draw();
    }
    function solve() {
      var a = spotHole, i, k, p, q;
      /* the cable pays out as the plug goes away, so that it never hangs in a big loop */
      var d = Math.hypot(tip.x - a.x, tip.y - a.y), len = Math.min(span, d * 1.06 + (stacked() ? 46 : 74)) / (N - 1);
      for (i = 1; i < N - 1; i++) {
        p = pts[i];
        var vx = (p.x - p.ox) * 0.93, vy = (p.y - p.oy) * 0.93;
        p.ox = p.x; p.oy = p.y;
        p.x += vx;
        p.y += vy + 0.85;
      }
      for (k = 0; k < 14; k++) {
        pts[0].x = a.x; pts[0].y = a.y;
        /* the cable leaves the plug straight down, or straight up where the screen stands above the ports */
        pts[N - 1].x = tip.x; pts[N - 1].y = tip.y + (stacked() ? -20 : 20);
        for (i = 0; i < N - 1; i++) {
          p = pts[i]; q = pts[i + 1];
          var dx = q.x - p.x, dy = q.y - p.y, r = Math.hypot(dx, dy) || 0.001, off = (r - len) / r;
          if (off < 0) off *= 0.12;
          var mp = i === 0 ? 0 : i === N - 2 ? 1 : 0.5;
          p.x += dx * off * mp; p.y += dy * off * mp;
          q.x -= dx * off * (i === N - 2 ? 0 : 1 - mp); q.y -= dy * off * (i === N - 2 ? 0 : 1 - mp);
        }
      }
    }
    var spotHole = { x: 0, y: 0 };
    function draw() {
      var d = 'M' + pts[0].x.toFixed(1) + ' ' + pts[0].y.toFixed(1), i;
      for (i = 1; i < N - 1; i++) {
        var mx = (pts[i].x + pts[i + 1].x) / 2, my = (pts[i].y + pts[i + 1].y) / 2;
        d += 'Q' + pts[i].x.toFixed(1) + ' ' + pts[i].y.toFixed(1) + ' ' + mx.toFixed(1) + ' ' + my.toFixed(1);
      }
      d += 'L' + pts[N - 1].x.toFixed(1) + ' ' + pts[N - 1].y.toFixed(1);
      lines.forEach(function (p) { p.setAttribute('d', d); });
      var tilt = inPort >= 0 && !held && !goal ? 0 : clamp(tip.vx * 1.6, -24, 24);
      plug.style.transform = 'translate(' + tip.x.toFixed(1) + 'px,' + tip.y.toFixed(1) + 'px) rotate(' + tilt.toFixed(1) + 'deg)';
    }
    function step() {
      if (goal && !held) {
        /* a spring carries the plug to the port */
        tip.vx = (tip.vx + (goal.x - tip.x) * 0.045) * 0.78;
        tip.vy = (tip.vy + (goal.y - tip.y) * 0.045) * 0.78;
        tip.x += tip.vx; tip.y += tip.vy;
        if (Math.hypot(goal.x - tip.x, goal.y - tip.y) < 7 && Math.hypot(tip.vx, tip.vy) < 6) {
          tip.x = goal.x; tip.y = goal.y; tip.vx = tip.vy = 0;
          var i = goal.port;
          goal = null;
          if (i >= 0) click(i);
        }
      } else if (held) { tip.vx *= 0.8; tip.vy *= 0.8; }
      solve();
      draw();
      /* two seconds after the last move the cable hangs still, and nothing has to be worked out any more */
      if (goal || held) last = performance.now();
      raf = performance.now() - last > 2000 ? 0 : requestAnimationFrame(step);
    }
    function wake() { last = performance.now(); if (!raf && !CALM) raf = requestAnimationFrame(step); }

    function unplug() {
      ports.forEach(function (b) { b.classList.remove('on', 'near'); b.setAttribute('aria-pressed', 'false'); });
      inPort = -1;
      plug.classList.remove('in');
    }
    /* it goes in: the lamp turns green, the screen comes on */
    function click(i) {
      unplug();
      inPort = i;
      ports[i].classList.add('on');
      ports[i].setAttribute('aria-pressed', 'true');
      plug.classList.add('in');
      show(i);
      screen.classList.remove('flash');
      void screen.offsetWidth;
      screen.classList.add('flash');
    }
    function to(i) {
      if (i === inPort && !goal) return;
      var q = spot(ports[i].firstChild, 0.5, 0.5);
      unplug();
      if (CALM) { inPort = i; spotHole = spot(hole, 0.5, 0.5); reset(); click(i); return; }
      goal = { x: q.x, y: q.y, port: i };
      wake();
    }

    /* drag the plug: it snaps into the nearest port, or goes back where it was */
    var from = -1;
    function near(x, y) {
      var best = -1, gap = stacked() ? 46 : 64;
      ports.forEach(function (b, i) {
        var q = spot(b.firstChild, 0.5, 0.5), d = Math.hypot(q.x - x, q.y - y);
        /* the label counts too: people drop the plug on the words */
        var r = b.getBoundingClientRect(), o = desk.getBoundingClientRect();
        if (x > r.left - o.left && x < r.right - o.left && y > r.top - o.top && y < r.bottom - o.top) d = 0;
        if (d < gap) { gap = d; best = i; }
      });
      return best;
    }
    plug.addEventListener('pointerdown', function (e) {
      if (e.button) return;
      e.preventDefault();
      from = inPort >= 0 ? inPort : from;
      held = { dx: tip.x - e.clientX, dy: tip.y - e.clientY };
      goal = null;
      unplug();
      show(-1);
      try { plug.setPointerCapture(e.pointerId); } catch (x) {}
      plug.classList.add('held');
      if (CALM) return;
      wake();
    });
    plug.addEventListener('pointermove', function (e) {
      if (!held) return;
      var x = clamp(e.clientX + held.dx, 12, W - 12), y = clamp(e.clientY + held.dy, 12, desk.clientHeight - 20);
      tip.vx = tip.vx * 0.6 + (x - tip.x) * 0.4; tip.vy = tip.vy * 0.6 + (y - tip.y) * 0.4;
      tip.x = x; tip.y = y;
      var n = near(x, y);
      ports.forEach(function (b, i) { b.classList.toggle('near', i === n); });
      if (CALM) { solve(); draw(); } else wake();
    });
    function drop() {
      if (!held) return;
      held = null;
      plug.classList.remove('held');
      var n = near(tip.x, tip.y);
      to(n >= 0 ? n : from >= 0 ? from : 0);
    }
    plug.addEventListener('pointerup', drop);
    plug.addEventListener('pointercancel', drop);

    function settle() {
      if (!isOn('jack') || !desk.clientWidth) return;
      goal = null;
      spotHole = spot(hole, 0.5, 0.5);
      reset();
    }
    var size = '';
    if (window.ResizeObserver) new ResizeObserver(function () {
      var now = desk.clientWidth + 'x' + desk.clientHeight;
      if (now !== size) { size = now; settle(); }
    }).observe(desk);
    window.addEventListener('resize', settle);

    /* the first time it comes into view it plugs itself in, so that nobody has to guess */
    var started = false;
    show(-1);
    seen(desk, function (v) {
      if (!v || started || !isOn('jack')) return;
      started = true;
      settle();
      setTimeout(function () { if (inPort < 0 && !held && !goal) to(0); }, CALM ? 0 : 500);
    }, 0.25);
    FX.hooks.jack = function (on) { if (on) settle(); };
  })();

  FX.begin('crew', 'jack');
})();
