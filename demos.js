/* The "try it" card at the top of each product page, in the style of the chat with Winston on the home page.

   Every card uses a small, real piece of the product: the questions Deskmate is tested with, the scoring
   formula of the vendor workbook, the colour guide of the AI policy, the first level of Robot Bit and so on.
   When a product changes, change its card too. Nothing a visitor taps or types leaves the page.

   window.Demos.build(product) returns the card for a product, or null when the product has none.
   The English words are in TEXT. demos-vi.js and demos-es.js hold the same shape in Vietnamese and Spanish;
   a text that is missing there, or a list of another length, shows in English.
   Everything is built with textContent, never innerHTML. */
(function () {
  'use strict';
  var S = window.Site;
  if (!S) return;
  var el = S.el;
  var CALM = !!(window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches);

  var TEXT = {
    'winston-build-guide': {
      title: 'Winston',
      tag: 'sample chat',
      label: 'Sample chat with Winston',
      more: 'Something else',
      chat: {
        brief: ['Morning briefing', 'Good morning. 31 degrees and sunny in Perth.', 'Two things today: stock count at 9:30 and the accountant at 2pm.', 'In the news: a new firewall flaw. Time to update yours.'],
        mail: ['Sum up my email', 'Three emails need a reply.', "The urgent one is a supplier asking about Friday's delivery. My draft:", '"Hi Mia, Friday before 10 suits us. Raymond"'],
        send: ['Send it', 'Sent.'],
        warm: ['Make it friendlier', '"Hi Mia, thanks for checking! Friday before 10 is perfect for us. Have a good week. Raymond"'],
        leave: ['Leave it for now', 'OK. It stays in your inbox.'],
        lease: ['Find the shop lease', 'Found it, on your external drive.', 'Shop-lease-2026.pdf'],
        shot: ['Send me a screenshot', 'Here is page one.'],
        open: ['Open it on my Mac', 'Done. It is on your screen.'],
        pref: ['Remember: keep my emails short', 'Noted. Short emails from now on.'],
        reply: ['Reply to Mia about Friday', '"Hi Mia, Friday before 10 is fine. Raymond"', 'Short, the way you like it.']
      },
      note: 'Made-up messages. Your own Winston works with your mail, files and calendar.'
    },

    'deskmate': {
      title: 'Deskmate',
      tag: 'sample answers',
      label: 'Sample questions to Deskmate',
      rows: ['Answer', 'Source', 'Conflict check', 'Currency'],
      asks: [
        ['Swap a shift', 'Can I swap a shift with a colleague?', 'No. Your Store Manager must approve the swap before it takes effect.', 'rostering-and-leave.md, section 4', 'none', 'rostering-and-leave.md effective 1 April 2026'],
        ['Change of mind', 'How long does a customer have to change their mind?', '30 days, if the item is unworn, still has its tags and comes with proof of purchase.', 'returns-and-refunds-policy-v2-0.md, section 2', 'an earlier version (returns-and-refunds-policy-v1-4-FINAL.md, 15 June 2023) says 14 days; used the current version', 'returns-and-refunds-policy-v2-0.md effective 1 September 2025'],
        ['Till float', 'What is the till float at opening?', '$300 per register.', 'store-opening-closing.md, Opening', 'none', "store-opening-closing.md has no effective date, so I can't confirm it's current"],
        ['Super fund', 'Which super fund do we use?', "I couldn't find this in the company documents I have. Please ask your manager."]
      ],
      note: 'The 8 documents of this made-up shop come with the bot, so you can try it before you add your own.'
    },

    'sme-security-starter-kit': {
      title: 'Two-minute check',
      tag: '4 questions',
      label: 'A quick check for small teams',
      step: 'Question {n} of 4',
      q: [
        'Someone leaves today. Could you list every account they can still open?',
        'A laptop is stolen. Does everyone know the first step?',
        'Do you know which supplier could hurt your business most?',
        'Has your team had a security reminder this month?'
      ],
      yes: 'Yes',
      no: 'Not sure',
      end: ['No gaps in these four. Well done.', '1 gap. This template covers it:', '{n} gaps. These templates cover them:'],
      again: 'Check again',
      note: 'The pack holds all four templates. Start with the gap that worries you most.'
    },

    'sme-security-incident-response-runbook': {
      title: 'What just happened?',
      tag: 'first moves',
      label: 'First moves for five common incidents',
      hour: 'First hour',
      items: [
        ['Bad link', 'Someone clicked a bad link', 'Change the password right away and confirm MFA is on.', "Check the mailbox for forwarding rules or sign-ins you don't recognise.", 'Next in the runbook: warning the team.'],
        ['Locked files', 'Ransomware has locked your files', "Disconnect the device from the network. Don't power it off unless you're told to.", "Don't pay any ransom without legal and insurer advice.", 'Next in the runbook: checking your backups.'],
        ['Lost laptop', 'A laptop is lost or stolen', 'Lock or wipe it remotely if you can.', 'Change the passwords for the accounts it was signed in to.', 'Next in the runbook: the police report, and what was stored on it.'],
        ['Hacked account', 'Someone else got into an account', 'Force a password reset and sign out every active session.', "Check the activity logs for changes you didn't make.", 'Next in the runbook: making sure the intruder left no way back in.'],
        ['Data leak', 'Customer data may be out', 'Work out exactly what data was exposed and who it affects.', 'Save the logs before they rotate or expire.', 'Next in the runbook: who you may need to tell.']
      ],
      tip: 'Tick what you have done.',
      done: 'Good. Now write it in the incident log.',
      note: 'The runbook also has a severity guide, a contact list, an incident log and three forms.'
    },

    'sme-it-onboarding-offboarding-checklist': {
      title: 'Who can open what?',
      tag: 'access matrix',
      label: 'Which doors each role can open',
      doors: ['Email', 'Business app', 'Finance system', 'Admin access', 'Remote access', 'Customer data'],
      state: { yes: 'Open', full: 'Full access', view: 'View only', some: 'Limited', no: 'Shut' },
      roles: ['Staff', 'Manager', 'Finance', 'Contractor'],
      start: '{role}: {n} of 6 doors open.',
      leave: "Sam's last day",
      leaving: 'Sam leaves today. Tap every open door to shut it. {n} left.',
      done: 'All shut. Sam is signed off in the log.',
      note: 'These are the starting roles in the template. Change them to match your team.'
    },

    'sme-vendor-risk-assessment-matrix': {
      title: 'Rate a supplier',
      tag: 'real scoring',
      label: 'Rate a supplier with the scoring from the workbook',
      names: ['Data sensitivity', 'Business criticality', 'System access', 'Regulatory exposure'],
      means: [
        ['No access to your data', 'Public or basic business contact details only', 'Internal information such as quotes and plans', 'Customer or staff personal information', 'Financial, health or ID data, or login credentials'],
        ['No real impact. Easy to work around', 'Minor inconvenience for a day or two', 'Slows work noticeably', 'A key activity stops. Costly to work around', 'The business stops within hours'],
        ['No access to your systems or premises', 'Limited access to one low-risk system', 'Access to several business systems', 'Broad access to systems or devices', 'Admin-level access to core systems'],
        ['No regulated or confidential data', 'Minor duties, such as a basic contact list', 'Personal data or confidentiality duties apply', 'Significant privacy or financial rules apply', 'A breach would trigger mandatory reporting']
      ],
      tip: 'Tap the numbers to rate it yourself.',
      vendors: ['Online accounting', 'IT support', 'Office cleaning'],
      tiers: ['Low', 'Medium', 'High', 'Critical'],
      todo: ['Basic check only. No questionnaire needed.', 'Send the questionnaire and review the answers.', 'Send the questionnaire and ask for evidence.', 'Questionnaire, evidence and a written exit plan.'],
      note: 'The workbook does this for up to 30 suppliers, then scores each one on 30 security questions.'
    },

    'sme-security-awareness-poster-pack': {
      title: 'Poster of the month',
      label: 'The 12 posters, one for each month',
      names: ['Think before you click', 'One account, one password', "A password isn't enough", 'Lock it before you leave it', 'Update. Restart. Repeat.', 'Verify before you pay', 'Think before you paste', 'Handle data like cash', 'Safe Wi-Fi, safe work', 'Plug in only what you trust', 'Secure your space', 'See something? Say something'],
      prev: 'Previous poster',
      next: 'Next poster',
      note: '12 posters, ready to print on A4 or US Letter and editable in PowerPoint.'
    },

    'sme-ai-usage-policy-tool-vetting-kit': {
      title: 'Can it go into an AI tool?',
      tag: 'colour guide',
      label: 'Pick the colour of each piece of information',
      colours: [['Green', 'Public'], ['Amber', 'Internal'], ['Red', 'Confidential'], ['Never', 'Not allowed']],
      items: ['A public price list', 'A draft of an internal procedure', "A customer's name and phone number", 'The office Wi-Fi password', 'Meeting notes with no personal details', 'A contract with a supplier'],
      tip: 'What colour is this?',
      rules: ['anything we are happy for anyone to see.', 'not secret, but not for outsiders.', 'would cause harm, loss or embarrassment if it leaked.', 'secrets that give access to accounts, systems or money. No AI tool, ever.'],
      right: 'Right. {c}: {r}',
      wrong: 'This one is {c}: {r}',
      next: 'Next',
      end: '{n} of 6 right',
      after: 'The policy has the full guide, and you can change the examples to fit your business.',
      again: 'Play again',
      note: 'The kit has 27 rules, 6 gate questions for any new tool, and the forms to run it all.'
    },

    'sme-essential-eight-quick-start-kit': {
      title: 'Which level are you on?',
      tag: 'Essential Eight',
      label: 'How the eight protections set your level',
      names: ['Multi-factor authentication', 'Regular backups', 'Patch operating systems', 'Patch applications', 'Restrict admin privileges', 'Restrict Office macros', 'Harden user applications', 'Application control'],
      level: 'Level {n}',
      overall: 'Overall',
      rule: 'Your overall level is the lowest of the eight.',
      first: 'Close this gap first: {x}.',
      l1: 'Level 1 is where ASD suggests small businesses start.',
      l2: 'Level 2 is as far as this kit goes.',
      tip: 'Tap a row to raise it.',
      reset: 'Start again',
      all: 'All to Level 1',
      note: 'The workbook works out your level from 71 plain-English checks.'
    },

    'math-kingdom': {
      title: 'Math Kingdom',
      tag: 'mini battle',
      label: 'A short battle from Math Kingdom',
      modes: ['Add and subtract', 'Times tables'],
      tip: 'Solve it, then fire.',
      fire: 'Fire',
      del: 'Delete',
      hit: 'Direct hit! {n} to go.',
      miss: 'Not this time. {q} = {a}',
      win: 'You saved the castle!',
      lose: 'The dragon got through.',
      again: 'Play again',
      note: 'The full game has three worlds, dragon bosses and word problems.'
    },

    'kokos-quest': {
      title: "Koko's Quest",
      tag: '3 doors',
      label: "Three doors from Koko's Quest",
      tiers: ['Ages 6 to 8', 'Ages 8 to 10', 'Ages 10 to 12'],
      tip: 'Answer to open the door.',
      open: 'The door is open!',
      wrong: 'Not that one. Try again.',
      end: 'Three doors, three bananas. Koko made it!',
      again: 'Play again',
      note: 'The full game adds running, jumping and spikes to dodge.'
    },

    'robot-bit': {
      title: 'Robot Bit',
      tag: 'first level',
      label: 'The first level of Robot Bit',
      tip: 'Line up cards to collect both batteries, then press Run.',
      ops: ['Move', 'Left', 'Right'],
      slot: 'Card {n}: {op}. Tap to remove it.',
      run: 'Run',
      clear: 'Clear',
      empty: 'Tap a card below to add it first.',
      fall: 'Card {n} took Bit off the path. Fix it and run again.',
      left: 'No cards left, but a battery is still there.',
      win: 'Both batteries! You used {n} cards.',
      best: 'It cannot be shorter than that.',
      shorter: 'Can you do it with {n}?',
      note: 'The full game has 24 levels, and hints for when you are stuck.'
    }
  };

  /* ---------- helpers ---------- */

  /* The translation, as long as it has the same shape as the English. */
  function pick(en, tr) {
    if (typeof en === 'string') return typeof tr === 'string' && tr ? tr : en;
    if (Array.isArray(en)) {
      var same = Array.isArray(tr) && tr.length === en.length;
      return en.map(function (x, i) { return pick(x, same ? tr[i] : undefined); });
    }
    var out = {};
    Object.keys(en).forEach(function (k) { out[k] = pick(en[k], tr && tr[k]); });
    return out;
  }

  function fill(s, map) {
    return s.replace(/\{(\w+)\}/g, function (m, k) { return map && map[k] !== undefined ? map[k] : m; });
  }

  function add(host, node) { host.appendChild(node); return node; }

  function button(cls, label, onClick) {
    var b = el('button', cls, label);
    b.type = 'button';
    b.addEventListener('click', onClick);
    return b;
  }

  function quiet(node) { node.setAttribute('aria-hidden', 'true'); return node; }

  function picture(name, w, h) {
    var img = el('img');
    img.src = 'img/' + name;
    img.alt = '';
    img.width = w;
    img.height = h;
    img.decoding = 'async';
    return img;
  }

  var ICONS = {
    up: 'M12 20V5M6 11l6-6 6 6',
    left: 'M18 20v-7a5 5 0 0 0-5-5H5M10 3L5 8l5 5',
    right: 'M6 20v-7a5 5 0 0 1 5-5h8M14 3l5 5-5 5',
    back: 'M15 5l-7 7 7 7',
    next: 'M9 5l7 7-7 7',
    tick: 'M5 13l5 5 9-11',
    erase: 'M9 6h11v12H9l-5-6zM12 10l4 4M16 10l-4 4',
    heart: 'M12 20C5 15 3 12 3 8.7a4.6 4.6 0 0 1 9-1.7 4.6 4.6 0 0 1 9 1.7C21 12 19 15 12 20z'
  };

  function icon(name) {
    var svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
    svg.setAttribute('viewBox', '0 0 24 24');
    svg.setAttribute('class', 'pd-icon ' + name);
    svg.setAttribute('focusable', 'false');
    var path = document.createElementNS('http://www.w3.org/2000/svg', 'path');
    path.setAttribute('d', ICONS[name]);
    svg.appendChild(path);
    return quiet(svg);
  }

  /* A line that is read out when it changes. */
  function live(cls) {
    var p = el('p', cls);
    p.setAttribute('aria-live', 'polite');
    return p;
  }

  /* Runs fn after a moment, unless the visitor has moved on to another product. */
  function later(node, ms, fn) {
    window.setTimeout(function () { if (node.isConnected) fn(); }, CALM ? 0 : ms);
  }

  /* New buttons in place of the old ones. Someone on a keyboard lands on the first new one. */
  function offer(host, labels, onPick) {
    var held = host.contains(document.activeElement);
    host.textContent = '';
    var list = labels.map(function (label, i) { return add(host, button(null, label, function () { onPick(i); })); });
    if (held && list[0]) list[0].focus({ preventScroll: true });
    return list;
  }

  /* One of these buttons is always on. */
  function press(list, on) {
    list.forEach(function (b, i) { b.setAttribute('aria-pressed', String(i === on)); });
  }

  function replay(node, cls) {
    node.classList.remove(cls);
    void node.offsetWidth;
    node.classList.add(cls);
  }

  /* The character behind the card hops at a right answer and shakes its head at a wrong one. */
  function react(c, good) {
    c.bots.forEach(function (bot) { bot.classList.remove('hop', 'shake'); });
    replay(c.bots[0], good ? 'hop' : 'shake');
  }

  function shuffled(list) {
    var a = list.slice();
    for (var i = a.length - 1; i > 0; i--) {
      var j = Math.floor(Math.random() * (i + 1));
      var x = a[i];
      a[i] = a[j];
      a[j] = x;
    }
    return a;
  }

  var TIMES = String.fromCharCode(215);
  var MINUS = String.fromCharCode(8722);

  function between(a, b) { return a + Math.floor(Math.random() * (b - a + 1)); }

  /* ---------- Winston: a chat with follow-ups ---------- */

  var COMMANDS = ['brief', 'mail', 'lease', 'pref'];
  var FOLLOW = {
    mail: ['send', 'warm', 'leave'],
    warm: ['send', 'leave'],
    lease: ['shot', 'open'],
    pref: ['reply'],
    reply: ['send']
  };

  function winston(c) {
    var chat = c.t.chat;
    var log = add(c.body, el('div', 'demo-log pd-log'));
    log.setAttribute('role', 'log');
    log.setAttribute('aria-label', c.t.label);
    log.tabIndex = 0;

    function say(text, i) {
      var p = add(log, el('p', i === 0 ? 'me' : /\.pdf$/.test(text) ? 'file' : /^"/.test(text) ? 'draft' : null, text));
      p.style.animationDelay = i * 0.35 + 's';
    }

    function options(id) {
      var ids = FOLLOW[id] || COMMANDS;
      var labels = ids.map(function (k) { return chat[k][0]; });
      if (FOLLOW[id]) labels.push(c.t.more);
      offer(c.asks, labels, function (i) { if (ids[i]) ask(ids[i]); else options(); });
    }

    function ask(id) {
      if (COMMANDS.indexOf(id) >= 0) log.textContent = '';
      chat[id].forEach(function (text, i) {
        if (id === 'shot' && i === 1) {
          var page = add(log, quiet(el('p', 'shot')));
          for (var n = 0; n < 6; n++) add(page, el('span'));
        }
        say(text, i);
      });
      options(id);
      log.scrollTo({ top: log.scrollHeight, behavior: CALM ? 'auto' : 'smooth' });
    }

    ask('brief');
  }

  /* ---------- Deskmate: the four lines of every answer, and the documents behind it ---------- */

  var DOCS = ['employee-handbook.md', 'new-starter-onboarding.md', 'returns-and-refunds-policy-v1-4-FINAL.md', 'returns-and-refunds-policy-v2-0.md', 'rostering-and-leave.md', 'staff-purchase-and-discount.md', 'store-opening-closing.md', 'workplace-health-safety.md'];
  var USED = [4, 3, 6, -1];
  var OLDER = [-1, 2, -1, -1];

  function deskmate(c) {
    var shelf = add(c.body, quiet(el('div', 'pd-shelf')));
    var docs = DOCS.map(function (name) {
      var d = add(shelf, el('span'));
      d.title = name;
      return d;
    });
    var log = add(c.body, el('div', 'demo-log'));
    log.setAttribute('role', 'log');
    log.setAttribute('aria-label', c.t.label);

    function ask(i) {
      var a = c.t.asks[i];
      docs.forEach(function (d, n) { d.className = n === USED[i] ? 'used' : n === OLDER[i] ? 'old' : ''; });
      log.textContent = '';
      add(log, el('p', 'me', a[1]));
      if (a.length === 3) {
        add(log, el('p', null, a[2]));
      } else {
        var dl = add(log, el('dl', 'pd-answer'));
        c.t.rows.forEach(function (label, n) {
          var row = add(dl, el('div'));
          add(row, el('dt', null, label));
          add(row, el('dd', null, a[n + 2]));
        });
      }
      press(list, i);
    }

    var list = offer(c.asks, c.t.asks.map(function (a) { return a[0]; }), ask);
    ask(1);
  }

  /* ---------- Starter kit: four questions, one for each template in the pack ---------- */

  var COVERS = ['sme-it-onboarding-offboarding-checklist', 'sme-security-incident-response-runbook', 'sme-vendor-risk-assessment-matrix', 'sme-security-awareness-poster-pack'];

  function kit(c) {
    var t = c.t;
    var at;
    var gaps;
    var dots = add(c.body, quiet(el('div', 'pd-dots')));
    var say = add(c.body, live('pd-big'));
    var found = add(c.body, el('ul', 'pd-found'));

    function show() {
      dots.textContent = '';
      t.q.forEach(function (q, i) { add(dots, el('span', i === at ? 'now' : i > at ? null : gaps.indexOf(i) < 0 ? 'good' : 'bad')); });
      found.textContent = '';
      c.bots.forEach(function (bot, i) { bot.className = i >= at ? '' : gaps.indexOf(i) < 0 ? 'rest' : 'up'; });
      if (at < t.q.length) {
        c.tag.textContent = fill(t.step, { n: at + 1 });
        say.textContent = t.q[at];
        offer(c.asks, [t.yes, t.no], function (i) {
          if (i) gaps.push(at);
          at++;
          show();
        });
        return;
      }
      c.tag.textContent = t.tag;
      say.textContent = fill(t.end[Math.min(gaps.length, 2)], { n: gaps.length });
      gaps.forEach(function (g) {
        var p = S.productBySlug(COVERS[g]);
        if (!p) return;
        var a = add(add(found, el('li')), el('a', null, p.name));
        a.href = 'product.html#' + p.slug;
      });
      offer(c.asks, [t.again], function () { c.loose(); start(); });
    }

    function start() { at = 0; gaps = []; show(); }
    start();
  }

  /* ---------- Runbook: the first moves for each incident ---------- */

  function runbook(c) {
    var t = c.t;
    var head = add(c.body, el('div', 'pd-hour'));
    var ring = add(head, quiet(el('span', 'pd-ring')));
    var words = add(head, el('div'));
    add(words, el('span', 'pd-small', t.hour));
    var name = add(words, el('b'));
    var steps = add(c.body, el('div', 'pd-steps'));
    var next = add(c.body, live('pd-line'));

    function show(i) {
      var it = t.items[i];
      var boxes = [];
      function count() {
        var n = boxes.filter(function (b) { return b.getAttribute('aria-pressed') === 'true'; }).length;
        ring.style.setProperty('--part', n / boxes.length);
        ring.textContent = n + '/' + boxes.length;
        next.textContent = n === boxes.length ? t.done + ' ' + it[4] : t.tip;
        if (n === boxes.length) react(c, true);
      }
      name.textContent = it[1];
      steps.textContent = '';
      [it[2], it[3]].forEach(function (text) {
        var b = button('pd-tick', null, function () {
          b.setAttribute('aria-pressed', String(b.getAttribute('aria-pressed') !== 'true'));
          count();
        });
        b.setAttribute('aria-pressed', 'false');
        add(add(b, quiet(el('span', 'box'))), icon('tick'));
        add(b, el('span', null, text));
        boxes.push(add(steps, b));
      });
      count();
      press(list, i);
    }

    var list = offer(c.asks, t.items.map(function (it) { return it[0]; }), show);
    show(0);
  }

  /* ---------- Onboarding and offboarding: the access matrix as doors ---------- */

  /* email, business app, finance system, admin access, remote access, customer data */
  var ACCESS = [
    ['yes', 'yes', 'no', 'no', 'no', 'view'],
    ['yes', 'yes', 'view', 'no', 'yes', 'full'],
    ['yes', 'yes', 'full', 'no', 'no', 'no'],
    ['yes', 'some', 'no', 'no', 'no', 'no']
  ];

  function doors(c) {
    var t = c.t;
    var role = 0;
    var now = [];
    var leaving = false;
    var say = add(c.body, live('pd-line first'));
    var grid = add(c.body, el('div', 'pd-doors'));
    var tiles = t.doors.map(function (name, i) {
      var b = add(grid, button('pd-door', null, function () {
        now[i] = 'no';
        draw();
        var open = tiles.filter(function (x) { return !x.disabled; })[0];
        if (!open) react(c, true);
        (open || list[role]).focus({ preventScroll: true });
      }));
      add(add(b, quiet(el('span', 'frame'))), el('span', 'leaf'));
      add(b, el('span', 'name', name));
      add(b, el('span', 'state'));
      return b;
    });

    function draw() {
      var open = now.filter(function (x) { return x !== 'no'; }).length;
      tiles.forEach(function (b, i) {
        b.classList.toggle('open', now[i] !== 'no');
        b.disabled = !leaving || now[i] === 'no';
        b.lastChild.textContent = t.state[now[i]];
      });
      say.textContent = !leaving ? fill(t.start, { role: t.roles[role], n: open }) : open ? fill(t.leaving, { n: open }) : t.done;
      press(list, leaving ? 4 : role);
    }

    var list = offer(c.asks, t.roles.concat(t.leave), function (i) {
      leaving = i === 4;
      if (!leaving) role = i;
      now = ACCESS[role].slice();
      draw();
    });
    list[4].className = 'hot';
    now = ACCESS[role].slice();
    draw();
  }

  /* ---------- Vendor matrix: the weighted score and tiers from the Scoring Guide sheet ---------- */

  var WEIGHTS = [0.35, 0.25, 0.25, 0.15];
  var TIER_FROM = [1, 2, 3.5, 4.5];
  var VENDORS = [[4, 4, 2, 4], [4, 5, 5, 4], [1, 1, 2, 1]];

  function vendor(c) {
    var t = c.t;
    var rating = [];
    var say;
    var groups = t.names.map(function (name, f) {
      var row = add(c.body, el('div', 'pd-rate'));
      add(row, quiet(el('span', null, name)));
      var set = add(row, el('div'));
      set.setAttribute('role', 'radiogroup');
      set.setAttribute('aria-label', name);
      return [1, 2, 3, 4, 5].map(function (n) {
        var b = add(set, button(null, String(n), function () { rate(f, n, true); }));
        b.setAttribute('role', 'radio');
        b.setAttribute('aria-label', n + ': ' + t.means[f][n - 1]);
        b.addEventListener('keydown', function (e) {
          var step = { ArrowRight: 1, ArrowUp: 1, ArrowLeft: -1, ArrowDown: -1 }[e.key];
          if (!step) return;
          e.preventDefault();
          var to = Math.min(5, Math.max(1, rating[f] + step));
          rate(f, to, true);
          groups[f][to - 1].focus();
        });
        return b;
      });
    });
    say = add(c.body, el('p', 'pd-line'));
    var result = add(c.body, el('div', 'pd-result'));
    var bar = add(result, quiet(el('div', 'pd-gauge')));
    for (var i = 0; i < 4; i++) add(bar, el('span'));
    var pin = add(bar, el('i'));
    var out = add(result, live('pd-out'));
    var tier = add(out, el('b'));
    var todo = add(out, el('span'));

    function rate(f, n, byHand) {
      rating[f] = n;
      if (byHand) {
        say.textContent = t.names[f] + ' ' + n + ': ' + t.means[f][n - 1] + '.';
        press(list, -1);
      }
      draw();
    }

    function draw() {
      groups.forEach(function (set, f) {
        set.forEach(function (b, n) {
          var on = n + 1 === rating[f];
          b.setAttribute('aria-checked', String(on));
          b.tabIndex = on ? 0 : -1;
          b.classList.toggle('in', n + 1 <= rating[f]);
        });
      });
      var score = Math.round(rating.reduce(function (sum, r, f) { return sum + r * WEIGHTS[f]; }, 0) * 100) / 100;
      var level = 0;
      TIER_FROM.forEach(function (from, n) { if (score >= from) level = n; });
      pin.style.left = (score - 1) / 4 * 100 + '%';
      result.setAttribute('data-tier', level);
      tier.textContent = score.toLocaleString(S.lang, { minimumFractionDigits: 2 }) + ' ' + t.tiers[level];
      todo.textContent = t.todo[level];
    }

    function choose(i) {
      rating = VENDORS[i].slice();
      say.textContent = t.tip;
      press(list, i);
      draw();
    }

    var list = offer(c.asks, t.vendors, choose);
    choose(0);
  }

  /* ---------- Poster pack: the twelve posters, opening on this month's ---------- */

  function poster(c) {
    var t = c.t;
    var at = new Date().getMonth();
    var wall = add(c.body, el('div', 'pd-wall'));
    add(wall, step(-1, t.prev, 'back'));
    var sheet = add(wall, el('div', 'pd-sheet'));
    var img = add(sheet, picture(file(at), 400, 565));
    add(wall, step(1, t.next, 'next'));
    var name = add(c.body, live('pd-line mid'));

    function step(by, label, name) {
      var b = button('pd-arrow', null, function () { show((at + by + 12) % 12); });
      b.setAttribute('aria-label', label);
      add(b, icon(name));
      return b;
    }

    function month(i) {
      var m = new Date(2027, i, 1).toLocaleDateString(window.I18n ? window.I18n.locale : 'en-AU', { month: 'long' });
      return m.charAt(0).toUpperCase() + m.slice(1);
    }

    function file(i) { return 'poster-' + (i < 9 ? '0' : '') + (i + 1) + '.webp'; }

    function show(i) {
      at = i;
      img.src = 'img/' + file(i);
      replay(sheet, 'turn');
      name.textContent = t.names[i];
      c.tag.textContent = month(i);
      press(list, i);
      new Image().src = 'img/' + file((i + 1) % 12);
    }

    c.asks.classList.add('pd-months');
    var list = offer(c.asks, t.names.map(function (n, i) { return String(i + 1); }), show);
    list.forEach(function (b, i) { b.setAttribute('aria-label', i + 1 + ', ' + month(i) + ': ' + t.names[i]); });
    show(at);
  }

  /* ---------- AI policy: the colour guide as a game ---------- */

  var COLOUR_OF = [0, 1, 2, 3, 1, 2];

  function colours(c) {
    var t = c.t;
    var order;
    var at;
    var marks;
    var dots = add(c.body, quiet(el('div', 'pd-dots')));
    var paper = add(c.body, el('div', 'pd-paper'));
    var thing = add(paper, live('pd-big'));
    var say = add(c.body, live('pd-line'));

    function show() {
      var done = at === order.length;
      dots.textContent = '';
      order.forEach(function (x, i) { add(dots, el('span', marks[i] || (i === at ? 'now' : null))); });
      paper.removeAttribute('data-colour');
      replay(paper, 'turn');
      if (done) {
        thing.textContent = fill(t.end, { n: marks.filter(function (m) { return m === 'good'; }).length });
        say.textContent = t.after;
        c.asks.classList.remove('pd-lights');
        offer(c.asks, [t.again], start);
        return;
      }
      thing.textContent = t.items[order[at]];
      say.textContent = t.tip;
      c.asks.classList.add('pd-lights');
      offer(c.asks, t.colours.map(function (x) { return x[0]; }), answer).forEach(function (b, i) {
        b.setAttribute('data-colour', i);
        add(b, el('small', null, t.colours[i][1]));
      });
    }

    function answer(i) {
      var right = COLOUR_OF[order[at]];
      marks[at] = i === right ? 'good' : 'bad';
      react(c, i === right);
      dots.children[at].className = marks[at];
      paper.setAttribute('data-colour', right);
      say.textContent = fill(i === right ? t.right : t.wrong, { c: t.colours[right][0], r: t.rules[right] });
      c.asks.classList.remove('pd-lights');
      offer(c.asks, [t.next], function () { at++; show(); });
    }

    function start() { order = shuffled(COLOUR_OF.map(function (x, i) { return i; })); at = 0; marks = []; show(); }
    start();
  }

  /* ---------- Essential Eight: the overall level is the lowest of the eight ---------- */

  function eight(c) {
    var t = c.t;
    var START = [1, 1, 2, 1, 0, 1, 0, 0];
    var now = START.slice();
    var last = 0;
    var top = add(c.body, el('div', 'pd-level'));
    var badge = add(top, el('b'));
    var words = add(top, live('pd-line'));
    var rows = t.names.map(function (name, i) {
      var b = add(c.body, button('pd-row', null, function () { now[i] = (now[i] + 1) % 3; draw(); }));
      add(b, el('span', 'name', name));
      add(b, quiet(el('i')));
      add(b, quiet(el('i')));
      add(b, el('span', 'state'));
      return b;
    });

    function draw(tip) {
      var low = Math.min.apply(null, now);
      badge.textContent = t.overall + ': ' + fill(t.level, { n: low });
      top.setAttribute('data-level', low);
      if (low > last) react(c, true);
      last = low;
      var gap = -1;
      now.forEach(function (n, i) { if (gap < 0 && n === low) gap = i; });
      words.textContent = tip === true ? t.rule + ' ' + t.tip : low === 2 ? t.l2 : low === 1 ? t.l1 : fill(t.first, { x: t.names[gap] });
      rows.forEach(function (b, i) {
        b.setAttribute('data-level', now[i]);
        b.classList.toggle('low', now[i] === 0);
        b.lastChild.textContent = fill(t.level, { n: now[i] });
      });
    }

    offer(c.asks, [t.all, t.reset], function (i) {
      now = i ? START.slice() : now.map(function (n) { return Math.max(n, 1); });
      draw(!!i);
    });
    draw(true);
  }

  /* ---------- Math Kingdom: three hits before the dragon reaches the castle ---------- */

  function math(c) {
    var t = c.t;
    var mode = 0;
    var typed;
    var hits;
    var near;
    var q;
    var over;
    /* the battle is on top of the card: the castle stands on its edge and the dragon is the one behind it */
    var field = quiet(el('div', 'pd-field'));
    c.root.insertBefore(field, c.card);
    add(field, picture('castle.svg', 150, 132));
    var ball = add(field, el('span', 'ball'));
    var board = add(c.body, el('div', 'pd-board-sum'));
    var hearts = add(board, quiet(el('span', 'hearts')));
    var sum = add(board, live('pd-sum'));
    var score = add(board, quiet(el('span', 'hits')));
    for (var i = 0; i < 3; i++) { add(hearts, icon('heart')); add(score, el('i')); }
    var say = add(c.body, live('pd-line mid'));
    var pad = add(c.body, el('div', 'pd-pad'));
    ['7', '8', '9', 'del', '4', '5', '6', '0', '1', '2', '3', 'fire'].forEach(function (k) {
      var b = add(pad, button(k.length > 1 ? k : null, k === 'del' ? null : k === 'fire' ? t.fire : k, function () { key(k); }));
      if (k === 'del') { b.setAttribute('aria-label', t.del); add(b, icon('erase')); }
    });

    function ask() {
      var a;
      var b;
      if (mode) {
        a = between(2, 5);
        b = between(2, 8);
        q = { text: a + ' ' + TIMES + ' ' + b, answer: a * b };
      } else if (Math.random() < 0.5) {
        a = between(3, 14);
        b = between(2, 20 - a);
        q = { text: a + ' + ' + b, answer: a + b };
      } else {
        a = between(6, 20);
        b = between(1, a - 1);
        q = { text: a + ' ' + MINUS + ' ' + b, answer: a - b };
      }
      typed = '';
      draw();
    }

    function draw() {
      sum.textContent = q.text + ' = ' + (typed || '?');
      for (var i = 0; i < 3; i++) {
        hearts.children[i].classList.toggle('out', i >= 3 - near);
        score.children[i].className = i < hits ? 'in' : '';
      }
      c.root.style.setProperty('--near', near);
    }

    function key(k) {
      if (over) return;
      if (k === 'del') typed = typed.slice(0, -1);
      else if (k !== 'fire') typed = typed.length < 2 ? typed + k : typed;
      else if (typed) return shoot();
      draw();
    }

    function shoot() {
      if (Number(typed) === q.answer) {
        hits++;
        replay(ball, 'fly');
        if (hits === 3) return finish(t.win, 'won');
        replay(c.bots[0], 'ouch');
        say.textContent = fill(t.hit, { n: 3 - hits });
      } else {
        near++;
        if (near === 3) return finish(t.lose, 'lost');
        say.textContent = fill(t.miss, { q: q.text, a: q.answer });
      }
      ask();
    }

    function finish(words, cls) {
      over = true;
      draw();
      sum.textContent = words;
      say.textContent = '';
      c.root.classList.add(cls);
      pad.classList.add('off');
      Array.prototype.forEach.call(pad.children, function (b) { b.disabled = true; });
      list = offer(c.asks, [t.again].concat(t.modes), function (i) { start(i ? i - 1 : mode); });
      list[0].className = 'hot';
      if (c.body.contains(document.activeElement) || document.activeElement === document.body) list[0].focus({ preventScroll: true });
    }

    function start(m) {
      mode = m;
      hits = 0;
      near = 0;
      over = false;
      c.root.classList.remove('won', 'lost');
      pad.classList.remove('off');
      Array.prototype.forEach.call(pad.children, function (b) { b.disabled = false; });
      say.textContent = t.tip;
      if (list.length !== 2) list = offer(c.asks, t.modes, start);
      press(list, mode);
      ask();
    }

    /* On a keyboard: type the number, then Enter fires. */
    var typing = false;
    c.root.addEventListener('keydown', function (e) {
      if (over || e.ctrlKey || e.metaKey || e.altKey) return;
      if (/^[0-9]$/.test(e.key)) { typing = true; key(e.key); }
      else if (e.key === 'Backspace') key('del');
      else if (e.key === 'Enter' && typing && typed) { typing = false; key('fire'); }
      else return;
      e.preventDefault();
    });
    var list = offer(c.asks, t.modes, start);
    start(0);
  }

  /* ---------- Koko's Quest: three doors, with questions from the game ---------- */

  var SPELL = 'Which word is spelled correctly?';
  var KOKO = [
    [
      [SPELL, ['fich', 'fish', 'fesh'], 1],
      [SPELL, ['rane', 'rain', 'ren'], 1],
      [SPELL, ['caik', 'kake', 'cake'], 2],
      ['Choose the correct word: The dog ___ fast.', ['run', 'runs', 'running'], 1],
      ['Which one is a question?', ['Where is my hat?', 'Where is my hat.', 'where is my hat'], 0],
      ['Choose the correct word: We ___ happy.', ['is', 'are', 'am'], 1]
    ],
    [
      [SPELL, ['becuase', 'because', 'becos'], 1],
      [SPELL, ['freind', 'frend', 'friend'], 2],
      [SPELL, ['beautiful', 'beutiful', 'beautifull'], 0],
      ['Choose the correct word: Yesterday we ___ to the park.', ['go', 'went', 'gone'], 1],
      ['Choose the correct word: There are three ___.', ['childs', 'children', 'childrens'], 1],
      ['Choose the correct word: This book is ___ than that one.', ['gooder', 'better', 'more good'], 1]
    ],
    [
      [SPELL, ['neccessary', 'necessary', 'necesary'], 1],
      [SPELL, ['definately', 'definitly', 'definitely'], 2],
      [SPELL, ['occasion', 'ocassion', 'occassion'], 0],
      ['Choose the correct word: The team celebrated ___ victory.', ["it's", 'its', "its'"], 1],
      ['Choose the correct word: ___ going to the beach tomorrow.', ['Their', 'There', "They're"], 2],
      ['Choose the correct word: Neither of the boys ___ finished.', ['have', 'has', 'having'], 1]
    ]
  ];

  function koko(c) {
    var t = c.t;
    var tier = 0;
    var at;
    var round;
    var jungle = add(c.body, quiet(el('div', 'pd-gates')));
    var gates = [0, 1, 2].map(function () {
      var gate = add(jungle, el('span', 'gate'));
      add(gate, picture('banana.svg', 60, 60));
      add(gate, el('span', 'leaf'));
      return gate;
    });
    var ask = add(c.body, live('pd-sum small'));
    var options = add(c.body, el('div', 'pd-options'));
    var say = add(c.body, live('pd-line mid'));

    function show() {
      gates.forEach(function (g, i) {
        g.classList.toggle('open', i < at);
        g.classList.toggle('now', i === at);
      });
      var done = at === 3;
      ask.lang = options.lang = done ? S.lang : 'en-AU';
      if (done) {
        ask.textContent = t.end;
        say.textContent = '';
        offer(options, [t.again], function () { start(tier); })[0].className = 'hot';
        return;
      }
      var q = round[at];
      ask.textContent = q[0];
      var made = offer(options, q[1], function (i) {
        if (i === q[2]) {
          at++;
          react(c, true);
          say.textContent = t.open;
          show();
          return;
        }
        var held = document.activeElement === made[i];
        made[i].className = 'bad';
        made[i].disabled = true;
        say.textContent = t.wrong;
        react(c, false);
        if (held) made[q[2]].focus({ preventScroll: true });
      });
    }

    function start(i) {
      tier = i;
      at = 0;
      round = shuffled(KOKO[tier]).slice(0, 3);
      say.textContent = t.tip;
      press(list, tier);
      show();
    }

    var list = offer(c.asks, t.tiers, start);
    start(0);
  }

  /* ---------- Robot Bit: the first level, played by the rules of the game ---------- */

  var BOARD = { tiles: ['0,0', '1,0', '2,0', '2,1'], pins: ['2,0', '2,1'], start: [0, 0, 1], best: 4, max: 6 };
  var HEADING = [[0, -1], [1, 0], [0, 1], [-1, 0]];

  function bit(c) {
    var t = c.t;
    var cards = [];
    var busy = false;
    var runs = 0;
    var board = add(c.body, quiet(el('div', 'pd-board')));
    BOARD.tiles.forEach(function (key) {
      var tile = add(board, el('span', 'tile' + (BOARD.pins.indexOf(key) < 0 ? '' : ' pin')));
      tile.setAttribute('data-at', key);
      tile.style.setProperty('--x', key.charAt(0));
      tile.style.setProperty('--y', key.charAt(2));
    });
    var robot = add(board, el('span', 'robot'));
    add(robot, el('i'));
    add(robot, picture('bot-bit.svg', 440, 414));
    var say = add(c.body, live('pd-line mid'));
    var rail = add(c.body, el('div', 'pd-rail'));
    var pal = add(c.body, el('div', 'pd-cards'));
    var tools = [0, 1, 2].map(function (op) {
      return add(pal, card(op, t.ops[op], function () {
        if (busy || cards.length === BOARD.max) return;
        cards.push(op);
        home();
        draw();
      }));
    });
    var turn = 0;

    function card(op, label, onClick) {
      var b = button('op' + op, null, onClick);
      add(b, icon(['up', 'left', 'right'][op]));
      if (label) add(b, el('span', null, label));
      return b;
    }

    function place(x, y, face) {
      robot.style.setProperty('--x', x);
      robot.style.setProperty('--y', y);
      robot.style.setProperty('--turn', face * 90 + 'deg');
    }

    function home() {
      turn = BOARD.start[2];
      place(BOARD.start[0], BOARD.start[1], turn);
      robot.classList.remove('zap', 'glad');
      Array.prototype.forEach.call(board.querySelectorAll('.pin'), function (p) { p.classList.remove('got'); });
    }

    function draw(bad) {
      rail.textContent = '';
      for (var i = 0; i < BOARD.max; i++) {
        if (cards[i] === undefined) { add(rail, quiet(el('span', 'slot'))); continue; }
        add(rail, slot(i, bad));
      }
    }

    function slot(i, bad) {
      var b = card(cards[i], null, function () {
        if (busy) return;
        cards.splice(i, 1);
        home();
        draw();
        say.textContent = t.tip;
        var near = rail.querySelectorAll('button');
        (near[Math.min(i, near.length - 1)] || tools[0]).focus({ preventScroll: true });
      });
      b.setAttribute('aria-label', fill(t.slot, { n: i + 1, op: t.ops[cards[i]] }));
      if (i === bad) b.classList.add('bad');
      return b;
    }

    function play() {
      if (busy) return;
      if (!cards.length) { say.textContent = t.empty; return; }
      var x = BOARD.start[0];
      var y = BOARD.start[1];
      var left = BOARD.pins.slice();
      var run = ++runs;
      busy = true;
      home();
      draw();
      say.textContent = '';
      (function next(i) {
        if (run !== runs) return;
        if (!left.length) return stop(fill(t.win, { n: cards.length }) + ' ' + (cards.length <= BOARD.best ? t.best : fill(t.shorter, { n: BOARD.best })), 'glad');
        if (i === cards.length) return stop(t.left);
        press(Array.prototype.slice.call(rail.querySelectorAll('button')), i);
        if (cards[i] === 0) {
          var to = HEADING[(turn % 4 + 4) % 4];
          x += to[0];
          y += to[1];
          place(x, y, turn);
          if (BOARD.tiles.indexOf(x + ',' + y) < 0) {
            return later(board, 420, function () {
              if (run !== runs) return;
              stop(fill(t.fall, { n: i + 1 }), 'zap');
              draw(i);
            });
          }
          var got = left.indexOf(x + ',' + y);
          if (got >= 0) {
            left.splice(got, 1);
            board.querySelector('[data-at="' + x + ',' + y + '"]').classList.add('got');
          }
        } else {
          turn += cards[i] === 1 ? -1 : 1;
          place(x, y, turn);
        }
        later(board, 480, function () { next(i + 1); });
      })(0);
    }

    function stop(words, cls) {
      busy = false;
      say.textContent = words;
      if (cls) { robot.classList.add(cls); react(c, cls === 'glad'); }
    }

    var list = offer(c.asks, [t.run, t.clear], function (i) {
      if (!i) return play();
      runs++;
      busy = false;
      cards = [];
      home();
      draw();
      say.textContent = t.tip;
    });
    list[0].className = 'hot';
    home();
    draw();
    say.textContent = t.tip;
  }

  /* ---------- who stands behind the card, and on which sun ---------- */

  var CAST = {
    'winston-build-guide': { run: winston, is: 'winston', sun: 'flame', bots: ['winston'] },
    'deskmate': { run: deskmate, is: 'deskmate', sun: 'teal', bots: ['deskmate'] },
    'sme-security-starter-kit': { run: kit, is: 'kit', sun: 'sage', bots: ['onboarding', 'runbook', 'vendor', 'poster'] },
    'sme-security-incident-response-runbook': { run: runbook, is: 'runbook', sun: 'sage', bots: ['runbook'] },
    'sme-it-onboarding-offboarding-checklist': { run: doors, is: 'doors', sun: 'teal', bots: ['onboarding'] },
    'sme-vendor-risk-assessment-matrix': { run: vendor, is: 'vendor', sun: 'sage', bots: ['vendor'] },
    'sme-security-awareness-poster-pack': { run: poster, is: 'poster', sun: 'teal', bots: ['poster'] },
    'sme-ai-usage-policy-tool-vetting-kit': { run: colours, is: 'colours', sun: 'flame', bots: ['ai'] },
    'sme-essential-eight-quick-start-kit': { run: eight, is: 'eight', sun: 'teal', bots: ['eight'] },
    'math-kingdom': { run: math, is: 'math', sun: 'teal', bots: ['dragon'] },
    'kokos-quest': { run: koko, is: 'koko', sun: 'sage', bots: ['koko'] },
    'robot-bit': { run: bit, is: 'bit', sun: 'teal', bots: ['bit'] }
  };

  /* Turning a phone changes every height, so the card on the page finds its own again. */
  var loose = null;
  var width = window.innerWidth;
  window.addEventListener('resize', function () {
    if (window.innerWidth === width) return;
    width = window.innerWidth;
    if (loose) loose();
  });

  function build(p) {
    var cast = CAST[p.slug];
    if (!cast) return null;
    var all = window.I18N_DEMOS && window.I18N_DEMOS[S.lang];
    var t = pick(TEXT[p.slug], all && all[p.slug]);
    var root = el('div', 'demo pd is-' + cast.is + ' sun-' + cast.sun);
    if (!all || !all[p.slug]) root.lang = 'en';
    root.setAttribute('role', 'group');
    root.setAttribute('aria-label', t.label);
    add(root, quiet(el('span', 'demo-sun')));
    var stage = add(root, quiet(el('div', 'demo-bot')));
    var bots = cast.bots.map(function (name) { return add(stage, picture('bot-' + name + '.svg', 440, 414)); });
    var card = add(root, el('div', 'demo-card'));
    var top = add(card, el('p', 'demo-top'));
    add(top, el('b', null, t.title));
    var tag = add(top, el('span', 'demo-tag', t.tag || ''));
    var body = add(card, el('div', 'pd-body'));
    var asks = add(card, el('div', 'demo-asks'));
    /* While someone plays, the card keeps the greatest height it has had, so the buttons under a finger
       and the page below stay where they are. */
    var tallest = 0;
    loose = function () { tallest = 0; card.style.minHeight = ''; };
    root.addEventListener('click', function () {
      tallest = Math.max(tallest, card.offsetHeight);
      card.style.minHeight = tallest + 'px';
    }, true);
    cast.run({ t: t, root: root, card: card, body: body, asks: asks, tag: tag, bots: bots, loose: loose });
    add(root, el('p', 'demo-note', t.note));
    return root;
  }

  window.Demos = { build: build, text: TEXT };
})();
