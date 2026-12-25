/* Shared helpers for the blog lists, the home previews, the post page and the product pages.
   Reads window.BLOG_POSTS from posts.js and window.PRODUCTS from products-data.js.
   In Vietnamese and Spanish it swaps in the translations (post.tr in posts.js, products-vi.js and
   products-es.js) and falls back to English for anything that is missing or no longer matches the
   English structure, so a half-finished translation never shows wrong content.
   Builds everything with textContent, never innerHTML. */
(function () {
  var I = window.I18n || {
    lang: 'en',
    locale: 'en-AU',
    t: function (key, fallback) { return fallback === undefined ? key : fallback; }
  };
  var DOT = String.fromCharCode(183);

  function t(key, fallback) { return I.t(key, fallback); }

  /* A page opened by following a link should start at the top, even if the viewer keeps the old scroll offset.
     Skipped when the address points at an element on the page (products.html#sme). */
  (function startAtTop() {
    var id = (location.hash || '').replace(/^#/, '');
    var target = null;
    try { target = id ? document.getElementById(decodeURIComponent(id)) : null; } catch (e) {}
    if (target) return;
    try { window.scrollTo({ top: 0, left: 0, behavior: 'instant' }); }
    catch (e) { try { window.scrollTo(0, 0); } catch (e2) {} }
  })();

  function typeOf(post) {
    return post && post.type === 'news' ? 'news' : 'blog';
  }

  function typeLabel(type) {
    return type === 'news' ? t('type.news', 'AI & ICT security news') : t('type.blog', 'Personal blog');
  }

  /* ---------- translations ---------- */

  function copyOf(o) {
    var c = {};
    for (var k in o) if (Object.prototype.hasOwnProperty.call(o, k)) c[k] = o[k];
    return c;
  }

  /* Prices are written as {price} and {was} in the translations and filled in from the product,
     so a price change in products-data.js reaches every language. Returns null if a price is missing. */
  function expand(s, p) {
    var ok = true;
    var out = String(s).replace(/\{(price|was)\}/g, function (m, k) {
      if (!p[k]) { ok = false; return m; }
      return p[k];
    });
    return ok ? out : null;
  }

  /* The translated string if there is one, otherwise the English string. */
  function pick(tr, en, p) {
    if (typeof tr !== 'string' || !tr || typeof en !== 'string') return en;
    var x = expand(tr, p);
    return x === null ? en : x;
  }

  /* Lists are used only when they have the same number of entries as the English list. */
  function pickList(tr, en, p) {
    if (!Array.isArray(en) || !Array.isArray(tr) || tr.length !== en.length) return en;
    return en.map(function (e, i) { return pick(tr[i], e, p); });
  }

  function pickPairs(tr, en, p) {
    if (!Array.isArray(en) || !Array.isArray(tr) || tr.length !== en.length) return en;
    return en.map(function (e, i) {
      var x = tr[i];
      return Array.isArray(x) ? [pick(x[0], e[0], p), pick(x[1], e[1], p)] : e;
    });
  }

  function localizeSection(sec, tr, p) {
    if (!tr || typeof tr !== 'object') return sec;
    var out = copyOf(sec);
    out.h = pick(tr.h, sec.h, p);
    if (sec.p) out.p = pickList(tr.p, sec.p, p);
    if (sec.steps) out.steps = pickList(tr.steps, sec.steps, p);
    if (sec.pairs) out.pairs = pickPairs(tr.pairs, sec.pairs, p);
    if (sec.list) out.list = pickList(tr.list, sec.list, p);
    if (sec.notH) out.notH = pick(tr.notH, sec.notH, p);
    if (sec.notList) out.notList = pickList(tr.notList, sec.notList, p);
    if (sec.after) out.after = pick(tr.after, sec.after, p);
    if (Array.isArray(sec.items)) {
      var same = Array.isArray(tr.items) && tr.items.length === sec.items.length;
      out.items = sec.items.map(function (it, i) {
        var c = copyOf(it);
        if (same && tr.items[i]) c.blurb = pick(tr.items[i].blurb, it.blurb, p);
        return c;
      });
    }
    return out;
  }

  function localizeProduct(p) {
    if (I.lang === 'en') return p;
    var all = window.I18N_PRODUCTS && window.I18N_PRODUCTS[I.lang];
    var tr = all && all[p.slug];
    var out = copyOf(p);
    if (!tr || typeof tr !== 'object') { out.untranslated = true; return out; }
    ['short', 'tagline', 'card', 'row', 'soonNote'].forEach(function (k) {
      if (p[k] !== undefined) out[k] = pick(tr[k], p[k], p);
    });
    if (p.intro) out.intro = pickList(tr.intro, p.intro, p);
    if (p.facts) out.facts = pickPairs(tr.facts, p.facts, p);
    if (Array.isArray(p.sections)) {
      var same = Array.isArray(tr.sections) && tr.sections.length === p.sections.length;
      out.sections = p.sections.map(function (sec, i) { return localizeSection(sec, same ? tr.sections[i] : null, p); });
    }
    if (p.cta) {
      var c = copyOf(p.cta);
      var tc = tr.cta && typeof tr.cta === 'object' ? tr.cta : {};
      ['label', 'rowLabel', 'url', 'note'].forEach(function (k) {
        if (p.cta[k] !== undefined) c[k] = pick(tc[k], p.cta[k], p);
      });
      out.cta = c;
    }
    return out;
  }

  /* Body items (see posts.js): a string is a paragraph; an object is a subheading { h }, a list { ul } or
     { ol }, a table { table: { head, rows } } or a picture { fig, ... }. kindOf names what an item is. */
  function kindOf(x) {
    if (typeof x === 'string') return 'p';
    if (!x || typeof x !== 'object') return '';
    if (x.h) return 'h';
    if (Array.isArray(x.ul)) return 'ul';
    if (Array.isArray(x.ol)) return 'ol';
    if (x.table && typeof x.table === 'object') return 'table';
    if (x.fig) return 'fig';
    return '';
  }

  /* A translated body must match the English one item for item: the same kinds, and the same number of
     list entries, table columns and table rows. */
  function sameBody(tr, en) {
    en = Array.isArray(en) ? en : [];
    if (!Array.isArray(tr) || tr.length !== en.length) return false;
    for (var i = 0; i < en.length; i++) {
      var k = kindOf(en[i]);
      if (!k || kindOf(tr[i]) !== k) return false;
      if (k === 'ul' || k === 'ol') {
        if (tr[i][k].length !== en[i][k].length) return false;
      } else if (k === 'table') {
        var a = tr[i].table;
        var b = en[i].table;
        if (!Array.isArray(a.head) || !Array.isArray(a.rows) || !Array.isArray(b.head) || !Array.isArray(b.rows)) return false;
        if (a.head.length !== b.head.length || a.rows.length !== b.rows.length) return false;
        for (var j = 0; j < b.rows.length; j++) {
          if (!Array.isArray(a.rows[j]) || !Array.isArray(b.rows[j]) || a.rows[j].length !== b.rows[j].length) return false;
        }
      }
    }
    return true;
  }

  function localizePost(post) {
    var tr = post.tr && post.tr[I.lang];
    var out = copyOf(post);
    out.subject = post.tag; /* the English tag, which picks the picture of a post that has none */
    if (I.lang === 'en') return out;
    if (!tr || typeof tr !== 'object' || !tr.title || !sameBody(tr.body, post.body)) {
      out.untranslated = true;
      return out;
    }
    out.title = tr.title;
    if (post.summary && tr.summary) out.summary = tr.summary;
    if (post.tag && tr.tag) out.tag = tr.tag;
    out.body = tr.body.map(function (item, i) {
      var en = post.body[i];
      if (kindOf(en) !== 'fig') return item;
      /* A translated picture keeps the English file and sizes unless the translation names its own. */
      var c = copyOf(en);
      ['fig', 'mob', 'alt', 'cap'].forEach(function (k) {
        if (typeof item[k] === 'string' && item[k]) c[k] = item[k];
      });
      ['size', 'msize'].forEach(function (k) {
        if (sizeOf(item[k])) c[k] = item[k];
      });
      return c;
    });
    return out;
  }

  /* ---------- post body ---------- */

  /* Text with **bold** runs: split on the markers and build <strong> nodes. Markers that do not pair up
     are shown as written. */
  function richText(node, text) {
    var s = String(text);
    var parts = s.split('**');
    if (parts.length % 2 === 0) {
      node.appendChild(document.createTextNode(s));
      return node;
    }
    parts.forEach(function (part, i) {
      if (!part) return;
      node.appendChild(i % 2 ? el('strong', null, part) : document.createTextNode(part));
    });
    return node;
  }

  /* Pictures come from the site's own img/ folder only. */
  function safeImage(p) {
    var s = String(p || '');
    return /^img\/[A-Za-z0-9._-]+\.(?:svg|png|jpe?g|webp|gif)$/i.test(s) ? s : null;
  }

  function sizeOf(a) {
    return Array.isArray(a) && a[0] > 0 && a[1] > 0 ? [Math.round(a[0]), Math.round(a[1])] : null;
  }

  /* { fig: "img/x.svg", size: [w, h], mob: "img/x-mobile.svg", msize: [w, h], alt: "...", cap: "..." }
     mob is an optional layout for narrow screens (700px or less). */
  function figureNode(item) {
    var src = safeImage(item.fig);
    if (!src) return null;
    var fig = el('figure');
    var pic = el('picture');
    var small = safeImage(item.mob);
    if (small) {
      var source = document.createElement('source');
      source.setAttribute('media', '(max-width: 720px)');
      source.setAttribute('srcset', small);
      var ms = sizeOf(item.msize);
      if (ms) { source.setAttribute('width', ms[0]); source.setAttribute('height', ms[1]); }
      pic.appendChild(source);
      fig.className = 'has-mobile';
    }
    var img = document.createElement('img');
    img.src = src;
    img.alt = typeof item.alt === 'string' ? item.alt : '';
    var sz = sizeOf(item.size);
    if (sz) { img.setAttribute('width', sz[0]); img.setAttribute('height', sz[1]); }
    pic.appendChild(img);
    fig.appendChild(pic);
    if (item.cap) fig.appendChild(el('figcaption', null, item.cap));
    return fig;
  }

  /* { table: { head: ["A", "B"], rows: [["row title", "cell"]] } }. The first cell of each row is its title.
     On narrow screens each row turns into a small card; data-label carries the column name for that layout. */
  function tableNode(tb) {
    var head = Array.isArray(tb.head) ? tb.head : [];
    var rows = Array.isArray(tb.rows) ? tb.rows : [];
    var wrap = el('div', 'table-wrap');
    var table = el('table');
    table.setAttribute('role', 'table');
    if (head.length) {
      var thead = el('thead');
      var hr = el('tr');
      hr.setAttribute('role', 'row');
      head.forEach(function (h) {
        var th = el('th', null, h);
        th.setAttribute('scope', 'col');
        th.setAttribute('role', 'columnheader');
        hr.appendChild(th);
      });
      thead.appendChild(hr);
      table.appendChild(thead);
    }
    var tbody = el('tbody');
    rows.forEach(function (r) {
      if (!Array.isArray(r)) return;
      var tr = el('tr');
      tr.setAttribute('role', 'row');
      r.forEach(function (cell, i) {
        var td;
        if (i === 0) {
          td = el('th');
          td.setAttribute('scope', 'row');
          td.setAttribute('role', 'rowheader');
        } else {
          td = el('td');
          td.setAttribute('role', 'cell');
          if (head[i]) td.setAttribute('data-label', head[i]);
        }
        tr.appendChild(richText(td, cell));
      });
      tbody.appendChild(tr);
    });
    table.appendChild(tbody);
    wrap.appendChild(table);
    return wrap;
  }

  /* One body item as a DOM node, or null if it is not a known kind. */
  function bodyNode(item) {
    var k = kindOf(item);
    if (k === 'p') return richText(el('p'), item);
    if (k === 'h') return el('h2', null, item.h);
    if (k === 'ul' || k === 'ol') {
      var list = el(k);
      item[k].forEach(function (li) { list.appendChild(richText(el('li'), li)); });
      return list;
    }
    if (k === 'table') return tableNode(item.table);
    if (k === 'fig') return figureNode(item);
    return null;
  }

  /* ---------- data ---------- */

  function allPosts() {
    var raw = Array.isArray(window.BLOG_POSTS) ? window.BLOG_POSTS : [];
    return raw
      .filter(function (p) { return p && p.slug && p.title; })
      .sort(function (a, b) {
        var da = String(a.date || '');
        var db = String(b.date || '');
        return da < db ? 1 : da > db ? -1 : 0;
      })
      .map(localizePost);
  }

  /* Products that are switched off ("off") are hidden everywhere: lists, product pages, related cards. */
  function products() {
    var raw = Array.isArray(window.PRODUCTS) ? window.PRODUCTS : [];
    return raw
      .filter(function (p) { return p && p.slug && p.name && p.status !== 'off'; })
      .map(localizeProduct);
  }

  function productBySlug(slug) {
    return products().filter(function (p) { return p.slug === slug; })[0];
  }

  /* kind and audience stay in English in the data ("Personal" and "SME" also decide the lists);
     these give the words to show. */
  function kindText(p) { return t('kind:' + p.kind, p.kind); }
  function audienceText(p) { return t('aud:' + p.audience, p.audience); }

  function priceText(p) {
    if (p.status === 'soon') return t('status.soon', 'Coming soon');
    if (p.status === 'free') return t('price.free', 'Free');
    return p.price || '';
  }

  function formatDate(iso) {
    var s = String(iso || '');
    var d = new Date(s + 'T00:00:00');
    if (isNaN(d.getTime())) return s;
    return d.toLocaleDateString(I.locale || 'en-AU', { year: 'numeric', month: 'short', day: 'numeric' });
  }

  function el(tag, cls, text) {
    var n = document.createElement(tag);
    if (cls) n.className = cls;
    if (text !== undefined && text !== null) n.textContent = text;
    return n;
  }

  function safeUrl(u) {
    var s = String(u || '');
    return /^https?:\/\//i.test(s) ? s : null;
  }

  /* ---------- posts in a list ---------- */

  /* The picture that stands for a post: the first one in its text, else a picture for its subject. Lists use
     its small copy, name-s.webp (see posts.js); without one they show the full size file. */
  var SUBJECT_PICTURES = { 'AI Security': 'ai-security', 'Security lessons': 'lesson', 'Weekly digest': 'digest', 'Analysis': 'analysis', 'Build log': 'build-log' };

  function pictureNode(post, big) {
    var fig = (post.body || []).filter(function (b) { return kindOf(b) === 'fig'; })[0];
    var full = (fig && safeImage(fig.fig)) || 'img/topic-' + (SUBJECT_PICTURES[post.subject] || 'digest') + '.webp';
    /* an svg is a diagram on a clear background: it is shown whole, a painted picture fills its frame */
    var img = el('img', 'post-pic' + (/\.svg$/i.test(full) ? ' diagram' : ''));
    img.alt = '';
    img.width = big ? 1280 : 480;
    img.height = big ? 720 : 270;
    img.loading = 'lazy';
    img.decoding = 'async';
    if (!big) img.addEventListener('error', function () { img.src = full; }, { once: true });
    img.src = big ? full : full.replace(/\.webp$/i, '-s.webp');
    return img;
  }

  function rowNode(post, cls) {
    var row = el('div', 'post-row ' + cls);
    if (post.untranslated && I.lang !== 'en') row.setAttribute('lang', 'en');
    return row;
  }

  function titleNode(post) {
    var h3 = el('h3');
    var a = el('a', 'hit', post.title);
    a.href = 'post.html#' + encodeURIComponent(post.slug);
    h3.appendChild(a);
    return h3;
  }

  /* look: none for the blog page, "compact" for a short row, "card" for a card with its picture on top. */
  function postRow(post, look) {
    var card = look === 'card';
    var row = rowNode(post, card ? 'post-card' : 'with-pic' + (look === 'compact' ? ' compact' : ''));
    row.appendChild(pictureNode(post, card));
    row.appendChild(el('p', 'meta', formatDate(post.date) + (post.tag ? '  ' + DOT + '  ' + post.tag : '')));
    row.appendChild(titleNode(post));
    if (post.summary) row.appendChild(el('p', 'summary', post.summary));
    return row;
  }

  /* A digest on the home page: its date as a calendar leaf, and what is in it. The titles differ only by
     their date, so the leaf and the summary are what shows, and the title is there for screen readers. */
  function newsRow(post) {
    var row = rowNode(post, 'news-row');
    var d = new Date(post.date + 'T00:00:00');
    var leaf = el('time', 'meta leaf');
    leaf.setAttribute('datetime', post.date);
    leaf.appendChild(el('b', null, String(d.getDate())));
    leaf.appendChild(document.createTextNode(' '));
    leaf.appendChild(el('span', null, d.toLocaleDateString(I.locale || 'en-AU', { month: 'short' })));
    row.appendChild(leaf);
    var h3 = titleNode(post);
    row.appendChild(h3);
    if (post.summary) {
      h3.firstChild.textContent = '';
      h3.firstChild.appendChild(el('span', 'sr-only', post.title));
      row.appendChild(el('p', 'summary', post.summary));
    }
    return row;
  }

  function emptyState(eyebrow, text) {
    var box = el('div', 'empty-state');
    box.appendChild(el('p', 'eyebrow', eyebrow));
    box.appendChild(el('p', null, text));
    return box;
  }

  window.Site = {
    lang: I.lang,
    t: t,
    typeOf: typeOf,
    typeLabel: typeLabel,
    allPosts: allPosts,
    products: products,
    productBySlug: productBySlug,
    kindText: kindText,
    audienceText: audienceText,
    priceText: priceText,
    formatDate: formatDate,
    el: el,
    safeUrl: safeUrl,
    postRow: postRow,
    newsRow: newsRow,
    bodyNode: bodyNode,
    emptyState: emptyState,
    dot: DOT
  };
})();
