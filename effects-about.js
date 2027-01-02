/* The effects of the About page (styles in effects-about.css, tools in effects.js):
   3 the walker on the path, 11 the path as a git history, 12 the receipt printer.
   The walker stops at today: he has not reached the next stop yet. */
(function () {
  'use strict';
  var FX = window.FX;
  if (!FX) return;
  var I = FX.i18n, el = FX.el, add = FX.add, s = FX.svg, clamp = FX.clamp, isOn = FX.isOn, ready = FX.ready, wait = FX.wait, facts = FX.facts, CALM = FX.calm;

  /* ---------- 3. the walker on the About page ---------- */
  (function path() {
    var list = document.querySelector('.trail');
    if (!list) return;
    var box = el('div', 'trail-box'), line = el('span', 'trail-fill'), walker = el('span', 'walker');
    line.setAttribute('aria-hidden', 'true');
    walker.setAttribute('aria-hidden', 'true');
    list.parentNode.insertBefore(box, list);
    box.appendChild(line);
    box.appendChild(list);
    box.appendChild(walker);
    var stops = Array.prototype.slice.call(list.children);
    /* he walks as far as today and no further: the last stop has not happened yet */
    var last = stops.indexOf(list.querySelector('.now'));
    if (last < 0) last = stops.length - 1;
    var y = null, goal = 0, raf = 0;

    function dots() { return stops.map(function (li) { return li.offsetTop + 13.5; }); }
    function draw() {
      var d = dots(), here = 0;
      box.style.setProperty('--y', y);
      walker.style.transform = 'translateY(' + y.toFixed(1) + 'px) rotate(' + clamp((goal - y) * 0.12, -12, 12).toFixed(1) + 'deg)';
      line.style.top = d[0] + 'px';
      line.style.transform = 'scaleY(' + (Math.max(0, y - d[0]) / Math.max(1, box.offsetHeight)).toFixed(4) + ')';
      stops.forEach(function (li, i) {
        var done = i <= last && y >= d[i] - 4;
        li.classList.toggle('passed', done);
        if (done) here = i;
      });
      stops.forEach(function (li, i) { li.classList.toggle('here', i === here); });
      /* the git version of the path lets a second walker branch off here */
      if (FX.walked) FX.walked(y);
    }
    function step() {
      y += (goal - y) * 0.2;
      if (Math.abs(goal - y) < 0.3) { y = goal; raf = 0; } else raf = requestAnimationFrame(step);
      draw();
    }
    function aim() {
      if (!isOn('path')) return;
      var d = dots(), r = box.getBoundingClientRect();
      goal = CALM ? d[last] : clamp(window.innerHeight * 0.47 - r.top, d[0], d[last]);
      if (y === null || CALM) { y = goal; draw(); return; }
      if (!raf) raf = requestAnimationFrame(step);
    }
    window.addEventListener('scroll', aim, { passive: true });
    window.addEventListener('resize', aim);
    window.addEventListener('load', aim);
    FX.hooks.path = function (on) {
      y = null;
      if (on) { aim(); return; }
      stops.forEach(function (li) { li.classList.remove('passed', 'here'); });
      if (FX.walked) FX.walked(null);
    };
  })();

  /* ---------- 11. the path as a git history ---------- */
  ready(function git() {
    var list = document.querySelector('.trail'), side = document.querySelector('#path .me-side');
    if (!list || !side) return;
    var stops = Array.prototype.slice.call(list.children);
    var now = stops.indexOf(list.querySelector('.now')), next = stops.indexOf(list.querySelector('.next'));
    /* the second branch starts where the studies started, one stop before today */
    var fork = now - 1, edit = -1;
    if (fork < 1 || next !== now + 1) return;
    /* the stop with a number in it that the button can change */
    stops.forEach(function (li, i) { if (i < now && /\b17\b/.test(li.textContent)) edit = i; });

    var made = [];
    function put(parent, node, before) { node.classList.add('git-only'); parent.insertBefore(node, before || null); made.push(node); return node; }
    var codes = stops.slice(0, now + 1).map(function (li) {
      var place = li.querySelector('.place'), c = el('code', 'git-id', '.......');
      put(place, c, place.firstChild);
      return c;
    });
    var at = stops[fork].querySelector('.place');
    put(stops[fork], el('p', 'git-cmd', 'git switch -c security'), at.nextSibling);
    var here = stops[now].querySelector('.place'), tags = el('span', 'git-tags');
    add(tags, el('b', 'on-main', 'main'), el('b', 'on-sec', 'security'));
    put(here, tags);

    /* the stop that has not happened yet: a pull request with nobody on the review */
    var pr = el('div', 'git-pr'), line = el('p', 'git-pr-top');
    add(line, el('b', null, I.t('git.open', 'Open')), el('code', null, 'security \u2192 main'));
    var ask = el('a', 'btn btn-primary', I.t('git.review', 'Review it on LinkedIn'));
    ask.href = 'https://www.linkedin.com/in/raymond2801/';
    ask.target = '_blank';
    ask.rel = 'noopener';
    ask.appendChild(document.createTextNode(' \u2197'));
    add(pr, line, el('p', null, I.t('git.wait', 'One approval missing: from someone hiring in Perth.')), ask);
    put(stops[next], pr);

    /* ---------- the lanes: shop on the left, security on the right ---------- */
    var lanes = s('svg', { 'class': 'git-lanes git-only', 'aria-hidden': 'true', focusable: 'false' });
    var way = s('path', { 'class': 'way' }), done = s('path', { 'class': 'done' }), merge = s('path', { 'class': 'merge' }), dot = s('circle', { 'class': 'head', r: 8 });
    add(lanes, merge, way, done, dot);
    stops[fork].insertBefore(lanes, stops[fork].firstChild);
    var twin = el('span', 'walker git-twin');
    twin.setAttribute('aria-hidden', 'true');
    var X0 = 10.5, lane = 30, y0 = 13.5, y1 = 0, y2 = 0, turn = 56, base = 0, whole = 1;
    function measure() {
      var a = stops[fork].offsetTop;
      lane = parseFloat(getComputedStyle(list).getPropertyValue('--lane')) || 30;
      y1 = stops[now].offsetTop - a + 13.5;
      y2 = stops[next].offsetTop - a + 13.5;
      base = a;
      var x = X0 + lane, mid = y0 + turn / 2;
      var d = 'M' + X0 + ' ' + y0 + 'C' + X0 + ' ' + mid + ' ' + x + ' ' + mid + ' ' + x + ' ' + (y0 + turn) + 'V' + y1;
      way.setAttribute('d', d);
      done.setAttribute('d', d);
      merge.setAttribute('d', 'M' + x + ' ' + y1 + 'V' + (y2 - 58) + 'C' + x + ' ' + (y2 - 26) + ' ' + X0 + ' ' + (y2 - 34) + ' ' + X0 + ' ' + (y2 - 6));
      dot.setAttribute('cx', x);
      dot.setAttribute('cy', y1);
      /* the column on the left stays in place while the path goes by; where the window is too low for all of it,
         it stops with its lower end in sight, because that is where the button is */
      var low = parseFloat(getComputedStyle(document.documentElement).getPropertyValue('--bar')) || 0;
      var top = window.innerHeight - side.offsetHeight - low - 24;
      side.style.top = isOn('git') && top < 124 ? top + 'px' : '';
      whole = done.getTotalLength ? done.getTotalLength() || 1 : 1;
      done.style.strokeDasharray = whole + ' ' + whole;
    }
    /* where the walker of the other effect is: from the fork on, a second one keeps pace on the other lane */
    FX.walked = function (y) {
      var box = list.parentNode;
      if (!box.classList.contains('trail-box')) return;
      if (twin.parentNode !== box) box.insertBefore(twin, box.lastChild);
      var k = y === null ? -1 : y - base - y0;
      twin.classList.toggle('on', k > 2 && isOn('git'));
      if (k <= 0) { done.style.strokeDashoffset = whole; return; }
      var t = clamp(k / turn, 0, 1);
      twin.style.transform = 'translate(' + (lane * (3 * t * t - 2 * t * t * t)).toFixed(1) + 'px,' + y.toFixed(1) + 'px)';
      var bend = whole - (y1 - y0 - turn);
      done.style.strokeDashoffset = (whole - (k < turn ? bend * t : bend + k - turn)).toFixed(1);
    };

    /* ---------- the chain of codes: each one is made from its own text and the code before it ---------- */
    var can = !!(window.crypto && crypto.subtle && window.TextEncoder);
    function words(li, swap) {
      var t = Array.prototype.map.call(li.querySelectorAll('.place, h3, p'), function (n) {
        if (n.closest('.git-only')) return '';
        return Array.prototype.map.call(n.childNodes, function (c) { return c.nodeType === 1 && c.classList.contains('git-only') ? '' : c.textContent; }).join('');
      }).join('\n').trim();
      return swap ? t.replace(/\b17\b/, '170') : t;
    }
    function sha(text) {
      return crypto.subtle.digest('SHA-256', new TextEncoder().encode(text)).then(function (b) {
        return Array.prototype.map.call(new Uint8Array(b), function (n) { return (n < 16 ? '0' : '') + n.toString(16); }).join('');
      });
    }
    function chain(swap) {
      var out = [], p = Promise.resolve('');
      codes.forEach(function (c, i) {
        p = p.then(function (before) { return sha(before + '\n' + words(stops[i], swap && i === edit)); }).then(function (h) { out.push(h); return h; });
      });
      return p.then(function () { return out; });
    }
    var good = null, bad = null, broken = false, box = el('div', 'git-box'), state = el('p', 'git-state'), text = el('span'), btn = el('button', 'btn btn-ghost');
    state.setAttribute('role', 'status');
    btn.type = 'button';
    add(state, el('i'), text);
    add(box, state, el('p', null, I.t('git.why', 'Each code is made from the words beside it and the code before it. Git works the same way, so nobody can quietly rewrite the past.')), btn);
    var mark = null;
    /* shuffles the letters for a moment, then settles on the real code */
    function roll(c, to, wrong, delay) {
      var n = 0;
      clearInterval(c.roll);
      if (CALM) { c.textContent = to.slice(0, 7); c.classList.toggle('bad', wrong); return; }
      c.roll = setTimeout(function () {
        c.roll = setInterval(function () {
          if (++n > 9) { clearInterval(c.roll); c.textContent = to.slice(0, 7); return; }
          if (n === 3) c.classList.toggle('bad', wrong);
          var r = '';
          for (var i = 0; i < 7; i++) r += '0123456789abcdef'.charAt(Math.floor(Math.random() * 16));
          c.textContent = r;
        }, 46);
      }, delay);
    }
    function say() {
      box.classList.toggle('bad', broken);
      text.textContent = broken ? I.t('git.bad', 'The chain breaks at stop {n}').replace('{n}', edit + 1) : I.t('git.good', 'Chain intact, {n} of {n} codes match').replace(/\{n\}/g, codes.length);
      btn.textContent = broken ? I.t('git.undo', 'Put it back') : I.t('git.try', 'Try changing one number');
    }
    /* 17 people become 170: every code from there on stops matching */
    function swap(v) {
      if (!good || v === broken || edit < 0) return;
      broken = v;
      if (v) {
        var walk = document.createTreeWalker(stops[edit], NodeFilter.SHOW_TEXT, null), n, m;
        while ((n = walk.nextNode())) {
          m = /\b17\b/.exec(n.nodeValue);
          if (!m) continue;
          var rest = n.splitText(m.index), after = rest.splitText(2);
          mark = el('mark', 'git-edit', '170');
          after.parentNode.replaceChild(mark, rest);
          break;
        }
      } else if (mark) {
        var p = mark.parentNode;
        p.replaceChild(document.createTextNode('17'), mark);
        p.normalize();
        mark = null;
      }
      codes.forEach(function (c, i) { if (i >= edit) roll(c, (v ? bad : good)[i], v, (i - edit) * 170); });
      stops.forEach(function (li, i) { li.classList.toggle('git-bad', v && i >= edit && i <= now); });
      say();
    }
    btn.addEventListener('click', function () {
      swap(!broken);
      if (!broken || !mark) return;
      /* on a phone the changed number is further down the page */
      var r = mark.getBoundingClientRect();
      if (r.bottom > window.innerHeight - 140 || r.top < 110) stops[edit].scrollIntoView({ block: 'center', behavior: CALM ? 'auto' : 'smooth' });
    });
    if (can && edit >= 0) {
      put(side, box);
      say();
      chain(false).then(function (h) {
        good = h;
        codes.forEach(function (c, i) { c.textContent = h[i].slice(0, 7); c.title = 'SHA-256 ' + h[i]; });
        return chain(true);
      }).then(function (h) { bad = h; });
    } else codes.forEach(function (c) { c.remove(); });

    window.addEventListener('resize', measure);
    window.addEventListener('load', measure);
    if (document.fonts && document.fonts.ready) document.fonts.ready.then(measure);
    FX.hooks.git = function (on) {
      measure();
      if (!on) { swap(false); twin.classList.remove('on'); }
      /* the other effect has to look again where the stops are now */
      if (isOn('path') && FX.hooks.path) FX.hooks.path(true);
    };
    if (isOn('git')) FX.hooks.git(true);
  });

  /* ---------- 12. the receipt printer ---------- */
  (function slip() {
    var after = document.querySelector('.about-page #security');
    if (!after) return;
    var box = document.querySelector('.slip') || el('section', 'slip'), wrap = el('div', 'wrap me-split'), words = el('div', 'me-side');
    box.id = 'slip';
    var btn = el('button', 'btn btn-primary'), live = el('p', 'sr-only');
    btn.type = 'button';
    live.setAttribute('role', 'status');
    add(words, el('div', 'gradient-rule'), el('h2', null, I.t('slip.h', 'What any page can read about you')),
      el('p', null, I.t('slip.p', 'No pop-up asks for it and no cookie is needed. Print it and see what your browser tells every website you open.')),
      add(el('p', 'slip-act'), btn), el('p', 'slip-note', I.t('slip.note', 'Only you can see this receipt. Nothing is stored and nothing is sent.')), live);
    var till = el('div', 'slip-till'), out = el('div', 'slip-out'), paper = el('div', 'slip-paper'), machine = el('div', 'slip-machine');
    machine.setAttribute('aria-hidden', 'true');
    add(machine, el('i', 'slot'), el('i', 'lamp'), el('b', null, 'RD-80'), el('i', 'feed'));
    add(out, paper);
    add(till, out, machine);
    add(wrap, words, till);
    add(box, wrap);
    if (!box.parentNode) after.parentNode.insertBefore(box, after.nextSibling);
    FX.rest(box);

    var busy = false, full = false, prints = 0, before = '', timer = 0;
    function say() { btn.textContent = full ? I.t('slip.tear', 'Tear it off') : prints ? I.t('slip.more', 'Print it again') : I.t('slip.print', 'Print my receipt'); }
    function text(cls, t) { add(paper, el('p', cls, t)); }
    function pair(a, b, cls) { add(paper, add(el('p', 'pair' + (cls ? ' ' + cls : '')), el('span', null, a), el('span', null, b))); }
    function rule() { add(paper, el('p', 'cut')); }

    /* a short code made from the lines themselves: the same browser gives the same code every time */
    function code(list) {
      var t = list.map(function (f) { return f.join('='); }).join('|');
      if (window.crypto && crypto.subtle && window.TextEncoder) {
        return crypto.subtle.digest('SHA-256', new TextEncoder().encode(t)).then(function (b) { return Array.prototype.slice.call(new Uint8Array(b), 0, 16); });
      }
      var h = 2166136261, out = [], i;
      for (i = 0; i < t.length; i++) { h ^= t.charCodeAt(i); h = Math.imul(h, 16777619); }
      for (i = 0; i < 16; i++) { h = Math.imul(h ^ (h >>> 13), 1540483477); out.push(h >>> 24); }
      return Promise.resolve(out);
    }
    function bars(bytes) {
      var g = [], x = 0;
      function bar(w, on) { if (on) g.push(s('rect', { x: x, y: 0, width: w, height: 46 })); x += w; }
      bar(2, 1); bar(2, 0); bar(2, 1); bar(3, 0);
      bytes.forEach(function (b) { bar(1 + (b & 3), 1); bar(1 + (b >> 2 & 1), 0); bar(1 + (b >> 3 & 3), 1); bar(1 + (b >> 5 & 3), 0); });
      bar(2, 1); bar(2, 0); bar(2, 1);
      return s('svg', { 'class': 'bars', viewBox: '0 0 ' + x + ' 46', preserveAspectRatio: 'none', 'aria-hidden': 'true' }, g);
    }
    function battery() {
      if (!navigator.getBattery) return Promise.resolve(null);
      return navigator.getBattery().then(function (b) {
        return Math.round(b.level * 100) + '%' + (b.charging ? ', ' + I.t('slip.charging', 'charging') : '');
      }).catch(function () { return null; });
    }

    function fill() {
      var list = facts(true);
      return Promise.all([code(list), battery()]).then(function (r) {
        var bytes = r[0], id = bytes.slice(0, 6).map(function (b) { return (b < 16 ? '0' : '') + b.toString(16); }).join('').toUpperCase().replace(/(.{4})(?=.)/g, '$1-');
        /* the battery is on the slip but not in the code: it changes all the time */
        var all = r[1] ? list.concat([[I.t('slip.battery', 'Battery'), r[1]]]) : list;
        paper.textContent = '';
        text('shop', 'DOANORA.COM');
        text('mid', I.t('slip.title', 'Receipt for this visit'));
        var day = new Date(), two = function (n) { return (n < 10 ? '0' : '') + n; };
        text('mid', two(day.getDate()) + '/' + two(day.getMonth() + 1) + '/' + day.getFullYear() + '  ' + two(day.getHours()) + ':' + two(day.getMinutes()));
        rule();
        all.forEach(function (f) { pair(f[0], f[1]); });
        rule();
        pair(I.t('slip.total', 'Total'), I.t('slip.items', '{n} items').replace('{n}', all.length), 'big');
        pair(I.t('slip.asked', 'Times you were asked'), '0');
        pair(I.t('slip.sent', 'Sent to anyone'), '0');
        rule();
        var tag = el('div', 'code');
        add(tag, bars(bytes), el('p', 'mid', id));
        if (before === id) add(tag, el('b', 'stamp', I.t('slip.stamp', 'I know you')));
        before = id;
        add(paper, tag);
        text('small', I.t('slip.code', 'This code is made from the lines above. Some websites use one like it to recognise you, even after you clear your cookies. Tear this off and print again: same code.'));
        text('small', I.t('slip.ip', 'Your IP address is not on here. This page cannot read it, but every server it loads from can see it: GitHub and Google Fonts.'));
        text('mid', I.t('slip.thanks', 'Thanks for dropping in'));
      });
    }
    function print() {
      busy = true;
      btn.disabled = true;
      fill().then(function () {
        var rows = Array.prototype.slice.call(paper.children), i = 0, end = paper.offsetHeight;
        prints++;
        if (CALM) { out.style.height = end + 'px'; done(); return; }
        box.classList.add('going');
        (function next() {
          if (i >= rows.length) { out.style.height = end + 'px'; timer = setTimeout(done, 160); return; }
          var n = rows[i++];
          out.style.height = Math.min(end, n.offsetTop + n.offsetHeight + 10) + 'px';
          timer = setTimeout(next, n.className === 'cut' ? 190 : n.className === 'small' ? 200 : 82);
        })();
      }).catch(function () { busy = false; btn.disabled = false; });
    }
    function done() {
      box.classList.remove('going');
      box.classList.add('full');
      out.style.height = 'auto';
      full = true;
      busy = false;
      btn.disabled = false;
      live.textContent = I.t('slip.done', 'The receipt is printed.');
      say();
    }
    function tear() {
      busy = true;
      out.style.height = out.offsetHeight + 'px';
      box.classList.add('torn');
      timer = setTimeout(function () {
        box.classList.remove('full');
        out.style.height = '';
        timer = setTimeout(function () {
          paper.textContent = '';
          box.classList.remove('torn');
          full = busy = false;
          live.textContent = '';
          say();
        }, wait(360));
      }, wait(420));
    }
    function act() { if (!busy) { if (full) tear(); else print(); } }
    btn.addEventListener('click', act);
    /* the machine itself works too, for anyone who reaches for it */
    machine.addEventListener('click', act);
    say();
    window.addEventListener('load', function () {
      if (location.hash === '#slip' && isOn('slip')) { box.scrollIntoView({ block: 'start', behavior: 'auto' }); if (!busy && !full) print(); }
    });
    FX.hooks.slip = function (on) {
      if (on || (!full && !busy)) return;
      clearTimeout(timer);
      box.classList.remove('going', 'full', 'torn');
      out.style.height = '';
      paper.textContent = '';
      full = busy = btn.disabled = false;
      say();
    };
  })();

  FX.begin('path', 'slip');
})();
