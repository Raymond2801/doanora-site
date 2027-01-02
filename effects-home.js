/* The effects of the home page (styles in effects-home.css, tools in effects.js):
   1 Winston looks and types, 5 the name card, 7 the checkout scanner. */
(function () {
  'use strict';
  var FX = window.FX;
  if (!FX) return;
  var I = FX.i18n, el = FX.el, add = FX.add, s = FX.svg, clamp = FX.clamp, isOn = FX.isOn, follow = FX.follow, seen = FX.seen, product = FX.product, CALM = FX.calm;

  /* ---------- 1. Winston on the home page ---------- */
  (function look() {
    var svg = document.querySelector('.demo-bot svg');
    var log = document.querySelector('.demo-log');
    var head = svg && svg.querySelector('.w-head');
    var eyes = head && head.querySelector('.w-eyes');
    if (!eyes || !log) return;

    function wrap(nodes) {
      var g = document.createElementNS('http://www.w3.org/2000/svg', 'g');
      nodes[0].parentNode.insertBefore(g, nodes[0]);
      nodes.forEach(function (n) { g.appendChild(n); });
      return g;
    }
    /* the face is everything drawn from the visor on: it slides over the head, the eyes slide further */
    var kids = Array.prototype.slice.call(head.childNodes).filter(function (n) { return n.nodeType === 1; });
    var gaze = wrap([eyes]);
    var face = wrap(kids.slice(kids.indexOf(eyes) - 2).map(function (n) { return n === eyes ? gaze : n; }));
    var turn = wrap([head]);
    var eye = follow('look', svg, function (x, y) {
      var f = function (v) { return v.toFixed(2); };
      gaze.setAttribute('transform', 'translate(' + f(x * 11) + ' ' + f(y * 8) + ')');
      face.setAttribute('transform', 'translate(' + f(x * 9) + ' ' + f(y * 6) + ')');
      turn.setAttribute('transform', 'translate(' + f(x * 6) + ' ' + f(y * 4) + ') rotate(' + f(x * 4) + ' 180 240)');
    });

    /* FX.say(question, answers...): three dots, then an answer, one at a time */
    var timer = 0, said = null;
    function bubble(text, i) { return el('p', i === 0 ? 'me' : /\.pdf$/.test(text) ? 'file' : null, text); }
    FX.say = function (lines, atOnce) {
      clearTimeout(timer);
      said = lines;
      var before = log.offsetHeight;
      log.style.minHeight = '';
      log.textContent = '';
      lines.forEach(function (text, i) { log.appendChild(bubble(text, i)); });
      if (CALM || atOnce) { if (!atOnce) log.style.minHeight = before + 'px'; return; }
      /* room for the whole answer first, so the page below does not move while he types */
      log.style.minHeight = Math.max(before, log.offsetHeight) + 'px';
      log.textContent = '';
      log.appendChild(bubble(lines[0], 0));
      var i = 1;
      (function next() {
        if (i >= lines.length) { timer = setTimeout(eye.rest, 700); return; }
        var dots = el('p', 'typing');
        dots.setAttribute('aria-hidden', 'true');
        for (var k = 0; k < 3; k++) dots.appendChild(el('i'));
        log.appendChild(dots);
        eye.hold(dots);
        timer = setTimeout(function () {
          dots.remove();
          log.appendChild(bubble(lines[i], i));
          i++;
          timer = setTimeout(next, 240);
        }, 420 + Math.min(620, lines[i].length * 9));
      })();
    };
    var first = Array.prototype.map.call(log.children, function (p) { return I.t(p.getAttribute('data-i18n'), p.textContent); });
    FX.hooks.look = function (on) {
      eye.rest();
      /* the room for an answer is measured, so it waits for the fonts */
      if (on) FX.settled(function () { if (isOn('look')) FX.say(first); });
      else if (said) FX.say(said, true);
    };
  })();

  /* which character belongs to which product, in the order they ride the belt */
  var CAST = [
    ['winston', 'winston-build-guide', 'Winston'], ['deskmate', 'deskmate', 'Deskmate'],
    ['runbook', 'sme-security-incident-response-runbook', 'Incident Runbook'], ['onboarding', 'sme-it-onboarding-offboarding-checklist', 'Onboarding'],
    ['vendor', 'sme-vendor-risk-assessment-matrix', 'Vendor Risk'], ['dragon', 'math-kingdom', 'Math Kingdom'],
    ['poster', 'sme-security-awareness-poster-pack', 'Poster Pack'], ['ai', 'sme-ai-usage-policy-tool-vetting-kit', 'AI Policy Kit'],
    ['koko', 'kokos-quest', "Koko's Quest"], ['eight', 'sme-essential-eight-quick-start-kit', 'Essential Eight'], ['bit', 'robot-bit', 'Robot Bit']
  ];

  /* ---------- 7. the scanner ---------- */
  (function scan() {
    var hero = document.querySelector('.home-hero');
    if (!hero || !window.PRODUCTS) return;
    var cast = CAST.filter(function (c) { return product(c[1]); });
    if (!cast.length) return;

    var box = document.querySelector('.scan') || el('section', 'scan');
    box.setAttribute('aria-label', I.t('scan.label', 'The products pass a checkout scanner: characters on one side, their code on the other'));
    /* the size of one piece of wall, and the lamps on it that blink */
    var W = 528, H = 480, blink = [];
    /* two sides, each cut off at the gate; what is in them is as wide as the whole band and lines up exactly */
    var day = el('div', 'scan-side scan-day'), night = el('div', 'scan-side scan-night');
    var tracks = [day, night].map(function (side, k) {
      var t = el('div', 'scan-track'), full = el('div', 'scan-in'), back = el('span', 'scan-back');
      add(full, wall(k));
      if (k) lamps(full);
      /* the post behind stands between the wall and the characters */
      add(full, title(k), el('div', 'scan-counter'), back, t);
      add(side, full);
      side.setAttribute('aria-hidden', 'true');
      return t;
    });
    function title(k) {
      return add(el('div', 'wrap scan-say'), el('p', null, k ? I.t('me.t2', 'IT security after hours') : I.t('me.t1', 'Retail by day,').replace(/[,;]\s*$/, '')));
    }

    /* The same wall twice: shelves with boxes by day, racks with servers at night, item for item in the same place. */
    function wall(k) {
      var id = k ? 'scanRack' : 'scanShelf', g = [], seed = 7, lamp = 0;
      function rnd() { seed = (seed * 16807) % 2147483647; return seed / 2147483647; }
      function r(x, y, w, h, c, rx) { g.push(s('rect', { x: x, y: y, width: w, height: h, 'class': c, rx: rx || 0 })); }
      for (var row = 0; row < 5; row++) {
        var base = H - 8 - row * 92;
        for (var bay = 0; bay < 2; bay++) {
          var x = bay * 264 + 26, end = bay * 264 + 250;
          while (x < end - 30) {
            var w = Math.min(end - x, 34 + Math.round(rnd() * 46)), h = 30 + Math.round(rnd() * 36), c = 1 + Math.floor(rnd() * 4);
            if (end - x - w < 30) w = end - x;
            if (k) {
              r(x, base - h, w - 6, h, 'u', 3);
              for (var y = base - h + 8; y < base - 8; y += 9) r(x + 7, y, w - 30, 3, 'v', 1.5);
              /* one lamp in eleven is left out here and blinks as an element of its own (a drawing that blinks is slow) */
              if (++lamp % 11 === 3) blink.push([x + w - 17, H - (base - h + 8) - 5]);
              else r(x + w - 17, base - h + 8, 5, 5, 'd d' + c, 2.5);
              if (h > 44) r(x + w - 17, base - h + 18, 5, 5, 'd d' + (c % 4 + 1), 2.5);
            } else {
              r(x, base - h, w - 6, h, 'b b' + c, 3);
              if (c !== 2) r(x + (w - 6) / 2 - 5, base - h, 10, h > 44 ? 15 : 9, 't', 0);
              else r(x + 8, base - h + 9, Math.max(8, w - 24), 8, 't', 2);
            }
            x += w;
          }
        }
        r(0, base, W, 9, 'p', 0);
      }
      r(4, 0, 11, H, 'p', 0);
      r(268, 0, 11, H, 'p', 0);
      var svg = s('svg', { 'class': 'scan-wall', width: '100%', height: H, focusable: 'false' }, [
        s('defs', null, [s('pattern', { id: id, width: W, height: H, patternUnits: 'userSpaceOnUse' }, g)]),
        s('rect', { width: '100%', height: H, fill: 'url(#' + id + ')' })
      ]);
      return svg;
    }

    function lamps(into) {
      for (var tile = 0, all = Math.min(7, Math.ceil(Math.max(window.innerWidth, screen.width) / W)); tile < all; tile++) blink.forEach(function (q) {
        var i = el('i', 'scan-lamp');
        i.style.left = tile * W + q[0] + 'px';
        i.style.bottom = 'calc(var(--belt) + ' + q[1] + 'px)';
        add(into, i);
      });
    }

    /* the gate: a post behind the characters, a post in front, the beam, and the till display on top */
    var gate = el('div', 'scan-gate');
    var till = el('a', 'scan-till'), tName = el('b'), tPrice = el('span');
    add(till, tName, tPrice);
    var knob = el('button', 'scan-knob');
    knob.type = 'button';
    knob.setAttribute('role', 'slider');
    knob.setAttribute('aria-label', I.t('scan.knob', 'Move the scanner'));
    knob.setAttribute('aria-valuemin', '10');
    knob.setAttribute('aria-valuemax', '90');
    add(knob, s('svg', { viewBox: '0 0 24 24', 'aria-hidden': 'true' }, [s('path', { d: 'M9 6l-6 6 6 6M15 6l6 6-6 6' })]));
    add(gate, el('span', 'scan-beam'), el('span', 'scan-post'), till, knob);
    add(box, day, night, gate);
    if (!box.parentNode) hero.parentNode.insertBefore(box, hero.nextSibling);

    /* each character once as a picture and once as the text of its own drawing */
    var code = {}, still = {}, asked = {}, one = 0;
    function fill() {
      var w = tracks[0].firstChild ? one : 0, sets;
      tracks.forEach(function (t) { t.textContent = ''; });
      cast.forEach(function (c) { add(tracks[0], rider(c, 0)); });
      one = tracks[0].scrollWidth || w;
      sets = Math.ceil(box.clientWidth / Math.max(1, one)) + 1;
      tracks.forEach(function (t, k) {
        t.textContent = '';
        for (var i = 0; i < sets; i++) cast.forEach(function (c) { add(t, rider(c, k)); });
        t.style.setProperty('--one', one + 'px');
        t.style.animationDuration = Math.round(one / (box.clientWidth < 700 ? 40 : 58)) + 's';
      });
    }
    function rider(c, k) {
      var d = el('div', k ? 'rider code' : 'rider'), img = el('img');
      if (k) { if (still[c[0]]) img.src = still[c[0]]; } else {
        /* its text is read once its picture is here, so that it travels only once */
        img.onload = function () { learn(c[0]); };
        img.src = 'img/bot-' + c[0] + '.svg';
      }
      img.alt = '';
      img.width = 440;
      img.height = 414;
      img.draggable = false;
      add(d, img);
      if (k) {
        d.setAttribute('data-bot', c[0]);
        add(d, el('p'));
        write(d, c[0]);
      }
      return d;
    }
    function learn(name) {
      if (asked[name]) return;
      asked[name] = true;
      if (!FX.reads) return;
      fetch('img/bot-' + name + '.svg').then(function (r) { return r.ok ? r.text() : ''; }).then(function (text) {
        if (!text) return;
        /* from its first line on, so what stands there is really this drawing */
        code[name] = text.replace(/\s+/g, ' ').slice(0, 1100);
        /* the characters nod and blink in their own files; as code they stand still, which is far less to draw */
        still[name] = 'data:image/svg+xml,' + encodeURIComponent(text.replace(/<style>[\s\S]*?<\/style>/, ''));
        Array.prototype.forEach.call(box.querySelectorAll('[data-bot="' + name + '"]'), function (d) { write(d, name); });
      }).catch(function () {});
    }
    function write(d, name) {
      if (!code[name]) return;
      d.firstChild.src = still[name];
      d.lastChild.textContent = code[name];
      d.lastChild.style.backgroundImage = 'url("' + still[name] + '")';
    }

    /* where the gate stands, in percent of the width */
    var at = 46, now = -1;
    function move(v) {
      at = clamp(v, 10, 90);
      box.style.setProperty('--w', box.clientWidth + 'px');
      box.style.setProperty('--g', (box.clientWidth * at / 100).toFixed(1) + 'px');
      knob.setAttribute('aria-valuenow', String(Math.round(at)));
      read();
    }
    /* the till shows whoever stands in the beam */
    function read() {
      if (!one) return;
      var t = tracks[0], x = box.clientWidth * at / 100 - (t.getBoundingClientRect().left - box.getBoundingClientRect().left);
      var w = one / cast.length, i = Math.floor((x % one + one) % one / w) % cast.length;
      if (i === now) return;
      now = i;
      var p = product(cast[i][1]);
      tName.textContent = cast[i][2];
      tPrice.textContent = p.price;
      till.href = p.url;
      till.setAttribute('aria-label', p.name + ', ' + p.price);
      if (CALM) return;
      gate.classList.remove('beep');
      void gate.offsetWidth;
      gate.classList.add('beep');
    }

    /* drag sideways anywhere on the band; up and down still scrolls the page */
    var from = null;
    box.addEventListener('pointerdown', function (e) {
      if (e.button || till.contains(e.target)) return;
      from = { x: e.clientX, at: at, on: e.target === knob || knob.contains(e.target) || e.pointerType === 'mouse' };
      try { box.setPointerCapture(e.pointerId); } catch (x) {}
    });
    box.addEventListener('pointermove', function (e) {
      if (!from) return;
      var dx = e.clientX - from.x;
      if (!from.on && Math.abs(dx) < 8) return;
      from.on = true;
      box.classList.add('drag');
      move(from.at + dx / box.clientWidth * 100);
    });
    function drop() { from = null; box.classList.remove('drag'); }
    box.addEventListener('pointerup', drop);
    box.addEventListener('pointercancel', drop);
    knob.addEventListener('keydown', function (e) {
      var d = { ArrowLeft: -4, ArrowDown: -4, ArrowRight: 4, ArrowUp: 4 }[e.key];
      if (!d) return;
      e.preventDefault();
      move(at + d);
    });
    ['pointerenter', 'focus'].forEach(function (n) { till.addEventListener(n, function () { box.classList.add('hold'); }); });
    ['pointerleave', 'blur'].forEach(function (n) { till.addEventListener(n, function () { box.classList.remove('hold'); }); });

    var tick = 0, visible = false;
    function run() {
      var go = visible && isOn('scan');
      box.classList.toggle('run', go);
      clearInterval(tick);
      if (go) { read(); if (!CALM) tick = setInterval(read, 140); }
    }
    seen(box, function (v) { visible = v; run(); });
    var wide = 0;
    window.addEventListener('resize', function () {
      if (!isOn('scan') || box.clientWidth === wide) return;
      wide = box.clientWidth;
      fill();
      now = -1;
      move(at);
    });
    FX.hooks.scan = function (on) {
      if (on) { wide = box.clientWidth; fill(); move(at); }
      run();
    };
  })();

  /* ---------- 5. the name card ---------- */
  (function pass() {
    var facts = document.querySelector('.about .glance');
    if (!facts) return;
    var hang = el('div', 'hang'), swing = el('div', 'hang-swing'), card = el('div', 'pass');
    var peg = el('span', 'hang-peg'), strap = el('span', 'hang-strap', 'doanora.com');
    [peg, strap].forEach(function (n) { n.setAttribute('aria-hidden', 'true'); });
    var head = el('div', 'pass-top'), pic = el('div', 'pass-pic'), who = el('div');
    pic.setAttribute('aria-hidden', 'true');
    var name = I.t('foot.line', 'Raymond Doan ' + String.fromCharCode(183) + ' Perth, Australia').split(String.fromCharCode(183));
    who.appendChild(el('b', null, name[0].trim()));
    who.appendChild(el('span', null, (name[1] || '').trim()));
    head.appendChild(pic);
    head.appendChild(who);
    facts.parentNode.insertBefore(hang, facts);
    card.appendChild(head);
    card.appendChild(facts);
    swing.appendChild(strap);
    swing.appendChild(card);
    hang.appendChild(swing);
    hang.appendChild(peg);

    /* a damped pendulum, in degrees */
    var a = 0, v = 0, raf = 0, grab = null, before = 0;
    /* a phone has little room beside the card, so it sways less there */
    function room() { return window.innerWidth < 700 ? 0.42 : 1; }
    function draw() { swing.style.transform = a ? 'rotate(' + a.toFixed(3) + 'deg)' : ''; }
    function step(now) {
      var dt = Math.min(0.032, (now - before) / 1000 || 0.016);
      before = now;
      if (grab) { raf = 0; return; }
      v += (-46 * a - 1.5 * v) * dt;
      a += v * dt;
      if (Math.abs(a) < 0.03 && Math.abs(v) < 0.3) { a = v = 0; raf = 0; } else raf = requestAnimationFrame(step);
      draw();
    }
    function push(speed) {
      if (CALM || !isOn('pass')) return;
      v += speed;
      if (!raf) { before = performance.now(); raf = requestAnimationFrame(step); }
    }
    function angle(e) {
      var r = peg.getBoundingClientRect();
      return Math.atan2(r.left + r.width / 2 - e.clientX, Math.max(30, e.clientY - r.top - r.height / 2)) * 180 / Math.PI;
    }
    card.addEventListener('pointerdown', function (e) {
      if (CALM || !isOn('pass') || e.button) return;
      grab = { off: a - angle(e), t: e.timeStamp };
      v = 0;
      card.classList.add('held');
      try { card.setPointerCapture(e.pointerId); } catch (x) {}
    });
    card.addEventListener('pointermove', function (e) {
      if (!grab) return;
      var to = clamp(grab.off + angle(e), -32, 32), dt = Math.max(0.008, (e.timeStamp - grab.t) / 1000);
      v = v * 0.5 + (to - a) / dt * 0.5;
      a = to;
      grab.t = e.timeStamp;
      draw();
    });
    function drop() {
      if (!grab) return;
      grab = null;
      card.classList.remove('held');
      v = clamp(v, -220, 220) * room();
      push(0);
    }
    card.addEventListener('pointerup', drop);
    card.addEventListener('pointercancel', drop);
    /* one push when it comes into view, and a light sway while the page scrolls */
    var seen = false, sy = window.pageYOffset;
    if (window.IntersectionObserver) new IntersectionObserver(function (es) {
      es.forEach(function (x) { if (x.isIntersecting !== seen) { seen = x.isIntersecting; if (seen) push(62 * room()); } });
    }, { threshold: 0.35 }).observe(hang);
    window.addEventListener('scroll', function () {
      var d = window.pageYOffset - sy;
      sy = window.pageYOffset;
      if (seen && !grab && Math.abs(a) < 9 * room()) push(clamp(d * 0.16, -9, 9) * room());
    }, { passive: true });
    FX.hooks.pass = function (on) { a = v = 0; draw(); if (on && seen) push(62 * room()); };
  })();

  FX.begin('look', 'scan', 'pass');
})();
