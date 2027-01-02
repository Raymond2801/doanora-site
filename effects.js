/* Motion effects of doanora.com: what every page needs (styles in effects.css).
   Holds the tools the other effect files share (window.FX) and Winston's terminal. Loaded after the texts
   (ui-vi.js, ui-es.js) and before effects-home.js, effects-products.js, effects-about.js or effects-arcade.js.
   An effect runs while its class stands on the <html> tag of the page:
     every page  fx-ride  the train along the footer (styles only)
                 fx-term  Winston's terminal: the button in the corner, or the key left of 1
     home        fx-look  Winston looks at the pointer and types his answers
                 fx-scan  the checkout scanner: products go in as characters, come out as their own code
                 fx-pass  the name card on its strap
     products    fx-crew  the product characters on a stage
                 fx-jack  the patch panel: plug the cable into a worry, the screen shows what helps
     about       fx-path  the walker on the path, as far as today
                 fx-git   the path as a git history that shows when it has been edited
                 fx-slip  the receipt printer: what any page can read from this browser
     arcade      fx-lens  the magnifying glass over a made-up scam email
     404         fx-lost  the detective who looks for the missing page
   Everything is built with createElement and textContent. No outside scripts, nothing is stored, nothing
   leaves the page. */
(function () {
  'use strict';
  var root = document.documentElement;
  var I = window.I18n || { lang: 'en', t: function (k, f) { return f === undefined ? k : f; } };
  /* the page for broken links is served at any depth, so it says where the website begins: data-root="/" */
  var BASE = root.getAttribute('data-root') || '';
  var CALM = !!(window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches);
  /* drawings are read with fetch; a page opened straight from a folder may not do that and uses plain pictures */
  var READS = !!(window.fetch && window.DOMParser) && location.protocol !== 'file:';
  var FX = window.FX = { calm: CALM, reads: READS, hooks: {} };

  function el(tag, cls, text) {
    var n = document.createElement(tag);
    if (cls) n.className = cls;
    if (text !== undefined && text !== null) n.textContent = text;
    return n;
  }
  function clamp(v, a, b) { return v < a ? a : v > b ? b : v; }
  function isOn(name) { return root.classList.contains('fx-' + name); }
  /* FX.set(name, on) switches one effect while the page is open; FX.begin(names...) starts those whose class
     stands on the <html> tag */
  FX.set = function (name, on) {
    root.classList.toggle('fx-' + name, on);
    if (FX.hooks[name]) FX.hooks[name](on);
  };
  FX.begin = function () {
    Array.prototype.forEach.call(arguments, function (n) { if (isOn(n) && FX.hooks[n]) FX.hooks[n](true); });
  };

  /* FX.bot(name, done, failed) gives the drawing of a character, with its eyes in a group called gaze. Its own style
     block stays out (the class names in it are one letter long), and its ids get a name of their own, so that
     two drawings on one page never share a gradient. */
  var bots = 0;
  FX.bot = function (name, done, failed) {
    if (!READS) { if (failed) setTimeout(failed, 0); return; }
    fetch(BASE + 'img/bot-' + name + '.svg').then(function (r) { return r.ok ? r.text() : ''; }).then(function (text) {
      var svg = text && new DOMParser().parseFromString(text, 'image/svg+xml').documentElement;
      if (!svg || svg.nodeName !== 'svg') throw new Error('no drawing');
      svg = document.importNode(svg, true);
      var own = svg.querySelector('style'), tail = '-' + name + (++bots);
      if (own) own.remove();
      Array.prototype.forEach.call(svg.querySelectorAll('*'), function (n) {
        if (n.id) n.id += tail;
        ['fill', 'clip-path'].forEach(function (k) {
          var v = n.getAttribute(k);
          if (v && v.indexOf('url(#') === 0) n.setAttribute(k, v.replace(')', tail + ')'));
        });
      });
      var e = svg.querySelector('.e');
      if (!e) throw new Error('no eyes');
      /* the dragon has round white eyes: only the pupils move */
      var move = name === 'dragon' ? Array.prototype.slice.call(e.querySelectorAll('circle')) : [e];
      var g = document.createElementNS('http://www.w3.org/2000/svg', 'g');
      g.setAttribute('class', 'gaze');
      move[0].parentNode.insertBefore(g, move[0]);
      move.forEach(function (n) { g.appendChild(n); });
      svg.setAttribute('aria-hidden', 'true');
      svg.setAttribute('focusable', 'false');
      done(svg, g);
    }).catch(function () { if (failed) failed(); });
  };

  /* Follows the pointer with a little delay: move(x, y) gets -1..1 on each axis, 0 0 is straight ahead.
     A finger pulls the eyes for a moment, then they go back. */
  function follow(name, target, move) {
    var x = 0, y = 0, tx = 0, ty = 0, raf = 0, back = 0, held = false;
    function step() {
      x += (tx - x) * 0.14;
      y += (ty - y) * 0.14;
      if (Math.abs(tx - x) + Math.abs(ty - y) < 0.004) { x = tx; y = ty; raf = 0; } else raf = requestAnimationFrame(step);
      move(x, y);
    }
    function to(a, b) { tx = a; ty = b; if (!raf) raf = requestAnimationFrame(step); }
    function at(px, py) {
      var r = target.getBoundingClientRect();
      to(clamp((px - r.left - r.width / 2) / 340, -1, 1), clamp((py - r.top - r.height / 2) / 260, -1, 1));
    }
    var api = {
      /* look at an element, whatever the pointer does, until rest() */
      hold: function (node) {
        held = true;
        var r = node.getBoundingClientRect();
        at(r.left + r.width / 2, r.top + r.height / 2);
      },
      rest: function () { held = false; to(0, 0); }
    };
    FX.hooks[name] = function (on) { if (!on) api.rest(); };
    if (CALM) return api;
    window.addEventListener('pointermove', function (e) {
      if (held || e.pointerType === 'touch' || !isOn(name)) return;
      at(e.clientX, e.clientY);
    }, { passive: true });
    window.addEventListener('pointerdown', function (e) {
      if (held || e.pointerType !== 'touch' || !isOn(name)) return;
      at(e.clientX, e.clientY);
      clearTimeout(back);
      back = setTimeout(function () { if (!held) to(0, 0); }, 1600);
    }, { passive: true });
    document.addEventListener('mouseleave', function () { if (!held) to(0, 0); });
    return api;
  }

  var NS = 'http://www.w3.org/2000/svg';

  /* s('rect', { x: 0 }, [children]) makes one piece of a drawing */
  function s(tag, attrs, kids) {
    var n = document.createElementNS(NS, tag);
    for (var k in attrs || {}) n.setAttribute(k, attrs[k]);
    (kids || []).forEach(function (c) { n.appendChild(c); });
    return n;
  }
  function add(parent) {
    for (var i = 1; i < arguments.length; i++) parent.appendChild(arguments[i]);
    return parent;
  }
  /* fn(true) when the element comes into view, fn(false) when it leaves */
  function seen(node, fn, share) {
    if (!window.IntersectionObserver) { fn(true); return; }
    new IntersectionObserver(function (es) { fn(es[es.length - 1].isIntersecting); }, { threshold: share || 0 }).observe(node);
  }
  /* a product in the visitor's language: products-data.js plus products-vi.js or products-es.js */
  function product(slug) {
    var list = window.PRODUCTS || [], p = null, i;
    for (i = 0; i < list.length; i++) if (list[i].slug === slug) p = list[i];
    if (!p) return null;
    var tr = (window.I18N_PRODUCTS && window.I18N_PRODUCTS[I.lang] || {})[slug] || {};
    return { slug: slug, name: p.name, short: tr.short || p.short || '', price: p.status === 'free' ? I.t('price.free', 'Free') : p.price || '', url: BASE + 'product.html#' + slug };
  }
  /* whatever moves inside it stands still while it is out of sight */
  function rest(node) { seen(node, function (v) { node.classList.toggle('fx-rest', !v); }); }

  /* What a page can read from the browser without asking, as [name, value] pairs. Used by the terminal and the
     receipt. It is only shown to the visitor: nothing is stored and nothing is sent. */
  function facts(full) {
    var n = navigator, ua = n.userAgent || '', zone = '', out = [];
    try { zone = Intl.DateTimeFormat().resolvedOptions().timeZone || ''; } catch (e) {}
    var os = /iPhone/.test(ua) ? 'iPhone' : /iPad/.test(ua) || (/Macintosh/.test(ua) && n.maxTouchPoints > 1) ? 'iPad' : /Android/.test(ua) ? 'Android'
      : /Mac OS X/.test(ua) ? 'Mac' : /Windows/.test(ua) ? 'Windows' : /CrOS/.test(ua) ? 'ChromeOS' : /Linux/.test(ua) ? 'Linux' : '';
    var who = /Edg\//.test(ua) ? 'Edge' : /OPR\//.test(ua) ? 'Opera' : /SamsungBrowser/.test(ua) ? 'Samsung Internet' : /Firefox|FxiOS/.test(ua) ? 'Firefox'
      : /Chrome|CriOS/.test(ua) ? 'Chrome' : /Safari/.test(ua) ? 'Safari' : '';
    function put(name, value) { if (value) out.push([name, String(value)]); }
    put(I.t('slip.device', 'Device'), [os, who].filter(Boolean).join(', '));
    put(I.t('slip.lang', 'Language'), (n.languages && n.languages.length ? n.languages.slice(0, 3).join(', ') : n.language));
    put(I.t('slip.zone', 'Time zone'), zone.replace(/_/g, ' '));
    put(I.t('slip.screen', 'Screen'), screen.width + ' x ' + screen.height + (window.devicePixelRatio > 1 ? ' @' + Math.round(window.devicePixelRatio * 100) / 100 : ''));
    put(I.t('slip.cores', 'Processor cores'), n.hardwareConcurrency);
    if (!full) return out;
    if (n.deviceMemory) put(I.t('slip.memory', 'Memory'), (n.deviceMemory >= 8 ? '8+' : n.deviceMemory) + ' GB');
    /* the graphics chip, asked from a drawing surface that is thrown away at once */
    try {
      var gl = document.createElement('canvas').getContext('webgl'), ext = gl && gl.getExtension('WEBGL_debug_renderer_info');
      var gpu = gl ? String(gl.getParameter(ext ? ext.UNMASKED_RENDERER_WEBGL : gl.RENDERER) || '') : '';
      /* "ANGLE (Apple, ANGLE Metal Renderer: Apple M2, Unspecified Version)" and the like: keep the name of the chip */
      var inner = /^ANGLE \((.*)\)$/.exec(gpu);
      if (inner) gpu = (inner[1].split(',')[1] || inner[1]).trim();
      gpu = gpu.replace(/^ANGLE Metal Renderer:\s*|^Vulkan [\d.]+ \(/, '').replace(/\((?:R|TM)\)/g, '').replace(/\s*\((?:0x|LLVM|Subzero).*|\s*Direct3D.*|,? or similar.*/i, '').replace(/\s+/g, ' ');
      put(I.t('slip.gpu', 'Graphics'), gpu.trim().slice(0, 34));
      if (gl && gl.getExtension('WEBGL_lose_context')) gl.getExtension('WEBGL_lose_context').loseContext();
    } catch (e) {}
    put(I.t('slip.touch', 'Touch screen'), n.maxTouchPoints > 0 ? I.t('slip.yes', 'yes') : I.t('slip.no', 'no'));
    put(I.t('slip.theme', 'Dark mode'), matchMedia('(prefers-color-scheme: dark)').matches ? I.t('slip.on', 'on') : I.t('slip.off', 'off'));
    var ref = '';
    try { ref = document.referrer ? new URL(document.referrer).hostname : ''; } catch (e) {}
    put(I.t('slip.from', 'Came from'), ref || I.t('slip.direct', 'no page in particular'));
    return out;
  }
  function wait(ms) { return CALM ? 0 : ms; }
  /* fn() once the fonts are here, for what has to be measured or must not move afterwards; but never long */
  function settled(fn) {
    var done = false, go = function () { if (!done) { done = true; fn(); } };
    if (document.fonts && document.fonts.ready) document.fonts.ready.then(go); else go();
    setTimeout(go, 1200);
  }
  /* for what is added inside translated text: i18n.js fills that text in when the page is ready, and would wipe it */
  function ready(fn) { if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', fn); else fn(); }

  FX.i18n = I;
  FX.el = el;
  FX.add = add;
  FX.svg = s;
  FX.clamp = clamp;
  FX.isOn = isOn;
  FX.follow = follow;
  FX.seen = seen;
  FX.rest = rest;
  FX.ready = ready;
  FX.settled = settled;
  FX.wait = wait;
  FX.product = product;
  FX.facts = facts;

  /* ---------- 9. the terminal ---------- */
  (function term() {
    var open = false, busy = [], timer = 0, typing = 0, history = [], back = 0, newsState = 0;
    var btn = el('button', 'term-btn');
    btn.type = 'button';
    btn.setAttribute('aria-expanded', 'false');
    btn.setAttribute('aria-controls', 'term');
    btn.setAttribute('aria-label', I.t('term.open', 'Open the terminal'));
    btn.title = I.t('term.open', 'Open the terminal') + ' (`)';
    add(btn, el('span', null, '>'), el('i'));
    var box = el('section', 'term');
    box.id = 'term';
    box.hidden = true;
    box.setAttribute('role', 'dialog');
    box.setAttribute('aria-label', I.t('term.label', "Winston's terminal"));
    var head = el('div', 'term-bot'), bar = el('div', 'term-top'), x = el('button', 'term-x'), log = el('div', 'term-log');
    head.setAttribute('aria-hidden', 'true');
    x.type = 'button';
    x.setAttribute('aria-label', I.t('term.close', 'Close the terminal'));
    add(x, s('svg', { viewBox: '0 0 24 24', 'aria-hidden': 'true' }, [s('path', { d: 'M5 5l14 14M19 5L5 19' })]));
    add(bar, el('b', null, 'winston@doanora'), x);
    log.setAttribute('role', 'log');
    log.tabIndex = 0;
    var form = el('form', 'term-line'), label = el('label', null, 'guest $'), input = el('input');
    input.id = 'term-in';
    label.htmlFor = 'term-in';
    input.autocomplete = 'off';
    input.setAttribute('autocapitalize', 'off');
    input.setAttribute('autocorrect', 'off');
    input.spellcheck = false;
    input.setAttribute('enterkeyhint', 'go');
    input.setAttribute('aria-label', I.t('term.type', 'Type a command'));
    add(form, label, input);
    var chips = el('div', 'term-chips');
    ['help', 'ls products', 'news', 'scan', 'sudo hire raymond'].forEach(function (c) {
      var b = el('button', null, c);
      b.type = 'button';
      b.addEventListener('click', function () { type(c); });
      add(chips, b);
    });
    add(box, head, bar, log, form, chips);
    add(document.body, btn, box);

    /* Winston looks over the top edge, at whatever is being typed */
    var gaze = null;
    FX.bot('winston', function (svg, g) { add(head, svg); gaze = g; look(); });
    function look() {
      if (!gaze || CALM) return;
      var k = clamp(input.value.length / 26, 0, 1);
      gaze.style.transform = input.value ? 'translate(' + (-9 + k * 20).toFixed(1) + 'px, 9px)' : 'translate(0, 4px)';
    }
    input.addEventListener('input', look);

    /* ---------- printing ---------- */
    function put(node) { busy.push(node); if (!timer) print(); }
    function print() {
      var n = busy.shift();
      if (!n) { timer = 0; return; }
      add(log, n);
      log.scrollTop = log.scrollHeight;
      if (CALM) print(); else timer = setTimeout(print, 42);
    }
    function line(text, cls) { put(el('p', cls || null, text)); }
    function row(left, right, run, goods) {
      var p = el('p', goods ? 'term-row goods' : 'term-row'), a;
      if (run) {
        a = el('button', null, left);
        a.type = 'button';
        a.addEventListener('click', function () { type(run); });
      } else a = el('span', null, left);
      add(p, a, el('span', null, right));
      put(p);
    }
    function link(text, url, lead) {
      var p = el('p'), a = el('a', null, text);
      if (lead) p.appendChild(document.createTextNode(lead + ' '));
      a.href = url;
      if (/^https?:/.test(url)) { a.target = '_blank'; a.rel = 'noopener'; a.appendChild(document.createTextNode(' \u2197')); }
      add(p, a);
      put(p);
    }

    /* ---------- the site's own data, fetched only when a command asks for it ---------- */
    function need(files, ready) {
      var left = files.filter(function (f) { return !f[0](); });
      if (!left.length) { ready(); return; }
      var tag = el('script');
      tag.src = BASE + left[0][1];
      tag.onload = tag.onerror = function () { left.shift(); if (left.length) need(files.filter(function (f) { return f !== null && left.indexOf(f) >= 0; }), ready); else ready(); };
      document.head.appendChild(tag);
    }
    function goods(ready) {
      var files = [[function () { return window.PRODUCTS; }, 'products-data.js']];
      if (I.lang !== 'en') files.push([function () { return window.I18N_PRODUCTS && window.I18N_PRODUCTS[I.lang]; }, 'products-' + I.lang + '.js']);
      need(files, ready);
    }
    function games(p) { return /game/i.test(p.kind || ''); }

    var PAGES = { home: 'index.html', about: 'about.html', products: 'products.html', blog: 'blog.html', arcade: 'arcade.html', wonder: 'kids/index.html', phishing: 'phishing-hunter.html' };
    var POST = BASE + 'post.html#';

    var DO = {
      help: function () {
        row('whoami', I.t('term.h.who', 'who is at each end of this line'), 'whoami');
        row('ls', I.t('term.h.ls', 'what there is on this site'), 'ls');
        row('cat deskmate', I.t('term.h.cat', 'read about one product'), 'cat deskmate');
        row('news', I.t('term.h.news', 'the newest security digests'), 'news');
        row('scan', I.t('term.h.scan', 'what this page can read from your browser'), 'scan');
        row('ping perth', I.t('term.h.ping', 'what time it is over here'), 'ping perth');
        row('open about', I.t('term.h.open', 'go to a page'), 'open about');
        row('lang es', I.t('term.h.lang', 'en, vi or es'), 'lang es');
        row('exit', I.t('term.h.exit', 'close this window'), 'exit');
        line(I.t('term.h.more', 'There are a few more. Try what you would try on a real server.'), 'dim');
      },
      whoami: function () {
        line(I.t('term.who.1', 'You are guest. Read only, no password needed.'));
        line(I.t('term.who.2', 'At this end: Raymond Doan. Retail by day, IT security after hours.'));
        link(I.t('term.who.3', 'The full story'), BASE + 'about.html');
      },
      ls: function (arg) {
        var what = (arg[0] || '').replace(/\/$/, '');
        if (what === 'products' || what === 'games') {
          goods(function () {
            (window.PRODUCTS || []).filter(function (p) { return (what === 'games') === games(p); }).forEach(function (p) {
              var q = product(p.slug);
              row(q.name, q.price, 'cat ' + p.slug, true);
            });
          });
          return;
        }
        if (what) { line(what + ': ' + I.t('term.nodir', 'no such folder'), 'err'); return; }
        row('products/', I.t('term.ls.products', 'guides, templates and bots'), 'ls products');
        row('games/', I.t('term.ls.games', 'free, in the browser'), 'ls games');
        row('news/', I.t('term.ls.news', 'AI and security, every week'), 'news');
        row('about', I.t('term.ls.about', 'who built this'), 'whoami');
      },
      cat: function (arg) {
        if (!arg.length) { line(I.t('term.cat.how', 'Which one? For example: cat deskmate'), 'dim'); return; }
        goods(function () {
          var q = arg.join('-').toLowerCase().replace(/[^a-z0-9-]/g, ''), list = window.PRODUCTS || [];
          var p = list.filter(function (o) { return o.slug === q; })[0] || list.filter(function (o) { return o.slug.indexOf(q) >= 0; })[0];
          if (!p) { line(arg.join(' ') + ': ' + I.t('term.nofile', 'no such file. Try: ls products'), 'err'); return; }
          var d = product(p.slug);
          line(d.name, 'ok');
          line(d.short);
          link(I.t('details', 'Details'), d.url, d.price + ' ');
        });
      },
      news: function () {
        if (newsState === 1) return;
        newsState = 1;
        need([[function () { return window.BLOG_POSTS; }, 'posts.js']], function () {
          newsState = 0;
          (window.BLOG_POSTS || []).filter(function (p) { return p.type === 'news'; })
            .sort(function (a, b) { return a.date < b.date ? 1 : -1; }).slice(0, 4).forEach(function (p) {
              link((p.tr && p.tr[I.lang] && p.tr[I.lang].title) || p.title, POST + p.slug, p.date);
            });
        });
      },
      scan: function () {
        facts().forEach(function (f) { row(f[0], f[1]); });
        line(I.t('term.scan', 'This is your own device, and only you can see it. Any page you open can read this much without asking.'), 'dim');
        link(I.t('term.slip', 'Print the full receipt'), BASE + 'about.html#slip');
      },
      ping: function (arg) {
        if (arg[0] && !/^(perth|raymond)$/i.test(arg[0])) { line(arg[0] + ': ' + I.t('term.noping', 'I only know the way to Perth'), 'err'); return; }
        var now = '';
        try { now = new Date().toLocaleString(I.locale || 'en-AU', { timeZone: 'Australia/Perth', weekday: 'long', hour: '2-digit', minute: '2-digit' }); } catch (e) {}
        line('64 bytes from perth.wa: ' + I.t('term.ping', 'it is {now} over here').replace('{now}', now), 'ok');
      },
      open: function (arg) {
        var to = PAGES[(arg[0] || '').toLowerCase().replace(/\.html$/, '')];
        if (!to) { line(I.t('term.open.how', 'I can open:') + ' ' + Object.keys(PAGES).join(', '), 'dim'); return; }
        link(to, BASE + to, I.t('term.going', 'Opening'));
        setTimeout(function () { var a = log.querySelectorAll('a[href]'); a = a[a.length - 1]; if (a) a.click(); }, wait(650));
      },
      lang: function (arg) {
        var o = document.querySelector('.lang-opt[data-lang="' + (arg[0] || '').slice(0, 2).toLowerCase().replace(/[^a-z]/g, '') + '"]');
        if (!o) { line('lang en, lang vi, lang es', 'dim'); return; }
        if (o.getAttribute('aria-current')) { line(I.t('term.lang', 'That is the language you are reading.'), 'dim'); return; }
        o.click();
      },
      clear: function () { busy = []; log.textContent = ''; },
      exit: function () { toggle(false); },
      /* the ones that help does not list */
      sudo: function (arg) {
        if (/^hire/.test(arg[0] || '')) {
          line(I.t('term.hire.1', 'Permission granted.'), 'ok');
          row(I.t('about.k.looking', 'Looking for'), I.t('about.v.looking', 'An entry-level IT security role in Perth'));
          row(I.t('about.k.learning', 'Studying'), 'CompTIA Security+');
          link(I.t('me.li', 'Message me on LinkedIn'), 'https://www.linkedin.com/in/raymond2801/');
          return;
        }
        line(I.t('term.sudo.1', 'guest is not in the sudoers file. This incident will be reported.'), 'err');
        line(I.t('term.sudo.2', 'Just kidding, nothing leaves this page. One sudo does work here, though.'), 'dim');
      },
      rm: function () {
        line(I.t('term.rm', 'rm: permission denied. Even I only get the access my job needs.'), 'err');
        link(I.t('me.c2.h', 'Least privilege, with a person on the last click'), POST + 'least-privilege-for-ai-agents');
      },
      nmap: function () {
        line(I.t('term.nmap', 'Only scan machines that are yours, or that you have written permission to scan. This server belongs to GitHub.'), 'err');
      },
      coffee: function () { line("418 I'm a teapot", 'ok'); }
    };
    DO.hello = DO.hi = function () { line(I.t('term.hello', 'Winston here. Type a command, or tap one below.')); };
    DO.quit = DO.exit;
    DO.dir = DO.ls;
    DO.hire = function () { DO.sudo(['hire']); };
    ['mv', 'chmod', 'dd', 'format', 'shutdown', 'kill'].forEach(function (k) { DO[k] = function () { line(k + ': ' + I.t('term.denied', 'permission denied. Guests can read, not change.'), 'err'); }; });
    var SHOWN = ['help', 'whoami', 'ls', 'cat', 'news', 'scan', 'ping', 'open', 'lang', 'clear', 'exit'];

    function run(text) {
      text = text.trim().replace(/\s+/g, ' ');
      if (!text) return;
      history.push(text);
      back = history.length;
      put(el('p', 'cmd', text));
      var w = text.split(' '), name = w[0].toLowerCase();
      if (Object.prototype.hasOwnProperty.call(DO, name)) DO[name](w.slice(1));
      else line(w[0].slice(0, 30) + ': ' + I.t('term.what', 'command not found. Try help.'), 'err');
    }
    /* a tapped command is typed out first, so that it teaches what to type */
    function type(text) {
      clearInterval(typing);
      if (CALM) { input.value = ''; run(text); return; }
      var i = 0;
      input.value = '';
      typing = setInterval(function () {
        input.value = text.slice(0, ++i);
        look();
        if (i < text.length) return;
        clearInterval(typing);
        setTimeout(function () { if (input.value === text) { input.value = ''; look(); run(text); } }, 170);
      }, 26);
    }
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      clearInterval(typing);
      var v = input.value;
      input.value = '';
      look();
      run(v);
    });
    input.addEventListener('keydown', function (e) {
      if (e.key === 'ArrowUp' || e.key === 'ArrowDown') {
        if (!history.length) return;
        e.preventDefault();
        back = clamp(back + (e.key === 'ArrowUp' ? -1 : 1), 0, history.length);
        input.value = history[back] || '';
        look();
      } else if (e.key === 'Tab' && input.value && !e.shiftKey) {
        /* Tab finishes the word, as in a real terminal; on an empty line it moves on as usual */
        var w = input.value.split(' '), last = w[w.length - 1].toLowerCase();
        var list = w.length === 1 ? SHOWN : w[0] === 'ls' ? ['products', 'games', 'news'] : w[0] === 'open' ? Object.keys(PAGES)
          : w[0] === 'cat' ? (window.PRODUCTS || []).map(function (p) { return p.slug; }) : w[0] === 'sudo' ? ['hire raymond'] : [];
        var hit = last ? list.filter(function (c) { return c.indexOf(last) === 0; })[0] : '';
        if (!hit) return;
        e.preventDefault();
        w[w.length - 1] = hit;
        input.value = w.join(' ');
        look();
      }
    });

    var greeted = false;
    function toggle(v) {
      if (v === open) return;
      open = v;
      btn.setAttribute('aria-expanded', String(v));
      if (v) {
        box.hidden = false;
        void box.offsetWidth;
        box.classList.add('up');
        btn.classList.add('away');
        /* the first time he greets, then types help himself, unless the visitor is quicker */
        if (!greeted) {
          greeted = true;
          DO.hello();
          setTimeout(function () { if (open && !input.value && !history.length) type('help'); }, wait(900));
        }
        /* on a phone the keyboard would cover half the page, so there the chips come first */
        if (!window.matchMedia || matchMedia('(hover: hover)').matches) input.focus({ preventScroll: true });
        else log.focus({ preventScroll: true });
      } else {
        box.classList.remove('up');
        btn.classList.remove('away');
        setTimeout(function () { if (!open) box.hidden = true; }, wait(220));
        btn.focus({ preventScroll: true });
      }
    }
    btn.addEventListener('click', function () { toggle(true); });
    /* on a phone the button waits for the first scroll, so that it never covers anything on the first screen */
    function late() { btn.classList.toggle('late', window.innerWidth <= 560 && window.pageYOffset < 60); }
    window.addEventListener('scroll', late, { passive: true });
    window.addEventListener('resize', late);
    late();
    x.addEventListener('click', function () { toggle(false); });
    box.addEventListener('keydown', function (e) { if (e.key === 'Escape') { e.preventDefault(); toggle(false); } });
    document.addEventListener('keydown', function (e) {
      if (e.key !== '`' || e.ctrlKey || e.metaKey || e.altKey || !isOn('term')) return;
      var t = e.target;
      if (t && t !== input && (t.isContentEditable || /^(INPUT|TEXTAREA|SELECT)$/.test(t.tagName))) return;
      e.preventDefault();
      toggle(!open);
    });
    log.addEventListener('click', function (e) { if (e.target === log && window.matchMedia && matchMedia('(hover: hover)').matches) input.focus({ preventScroll: true }); });
    FX.terminal = toggle;
    FX.hooks.term = function (on) { if (!on && open) toggle(false); };
  })();

  var foot = document.querySelector('footer.site-footer');
  if (foot) rest(foot);
  FX.begin('term');
})();
