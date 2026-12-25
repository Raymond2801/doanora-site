"""Arcade check. Usage: python3 -I arcade-check.py SITE_DIR
Checks nav on all pages at several widths/languages, the Arcade page and its pictures, every link to
Robot Bit, plays all four games, and makes sure every visit starts a fresh game: the next visitor on
the same browser may be someone else."""
import os, sys
from playwright.sync_api import sync_playwright
SITE = os.path.abspath(sys.argv[1]); BASE = 'file://' + SITE + '/'
fails = []; n = 0
def check(ok, label, d=''):
    global n; n += 1
    if not ok: fails.append(label)
    print(('PASS ' if ok else 'FAIL ') + label + ((' | ' + str(d)) if d != '' else ''))
def open_page(b, rel, w=1280, h=900):
    ctx = b.new_context(viewport={'width': w, 'height': h}); p = ctx.new_page(); errs = []
    p.on('pageerror', lambda e: errs.append(str(e)[:160]))
    p.on('console', lambda m: errs.append(m.text[:160]) if m.type == 'error' and 'Failed to load' not in m.text else None)
    p.route('**/*', lambda r: r.continue_() if r.request.url.startswith('file:') else r.abort())
    p.goto(BASE + rel); p.wait_for_timeout(200); return ctx, p, errs
def address(page, lang):
    page, _, slug = page.partition('#')
    return page + ('' if lang == 'en' else '?lang=' + lang) + ('#' + slug if slug else '')
# What each game must show when it opens, and the saves that versions before 2026-12-23 left on the device
FRESH = {
    'zen-garden.html': ('[__zen.sandCount(), __zen.objects()]', [0, 0],
                        {'rd-zen-garden-v1': '{"v":1}', 'rd-zen-garden-v2': '{"v":2,"s":"' + 'VVVV' * 1012 + '","o":[["s",90,80,0]]}'}),
    'koi-pond.html': ('[__koi.fish(), document.getElementById("koi").textContent]', [5, 'Koi: 5'],
                      {'rd-koi-pond-v1': '{"v":1,"n":8}'}),
    'nonogram.html': ('[__nono.current(), document.querySelectorAll(".cell.f, .cell.x, .pick.done").length]', ['heart', 0],
                      {'rd-nonogram-v1': '{"solved":{"heart":1},"cur":"tree","grids":{"tree":"0010001110111110010000100"}}'}),
    'phishing-hunter.html': ('[document.querySelector(".win-title span").textContent, /best score/i.test(document.getElementById("desk").textContent)]', ['WELCOME.EXE', False],
                             {'rd-phishing-hunter-v1': '875'}),
}
def fresh(p, page): return p.evaluate(FRESH[page][0]) == FRESH[page][1]
def nothing_stored(p): return p.evaluate('localStorage.length + sessionStorage.length') == 0
def check_reset(p, page, game):
    """Call after playing: the page now holds a used game, which must not reach the next visit."""
    p.wait_for_timeout(800)
    check(not fresh(p, page) and nothing_stored(p), game + ': playing stores nothing on the device')
    p.evaluate("dispatchEvent(new PageTransitionEvent('pageshow', { persisted: true }))"); p.wait_for_timeout(500)
    check(fresh(p, page), game + ': coming back with the Back button starts a fresh game')
with sync_playwright() as pw:
    b = pw.chromium.launch()
    pages = ['index.html', 'products.html', 'product.html#winston', 'product.html#robot-bit', 'blog.html', 'arcade.html']
    for lang in ('en', 'vi', 'es'):
        for w in (320, 375, 414, 768, 1280):
            for pg in pages:
                ctx, p, errs = open_page(b, address(pg, lang), w)
                ok = p.evaluate('document.documentElement.scrollWidth <= innerWidth + 1')
                check(ok and not errs, '%s %s %d: no overflow, no errors' % (lang, pg, w), errs[:1])
                ctx.close()
    ctx, p, errs = open_page(b, 'arcade.html')
    check(p.locator('a[href="zen-garden.html"]').count() >= 1 and p.locator('a[href="phishing-hunter.html"]').count() >= 1, 'arcade links to the adult games')
    check(p.locator('a[href="koi-pond.html"]').count() >= 1 and p.locator('a[href="nonogram.html"]').count() >= 1, 'arcade links to koi and nonogram')
    check(all(p.locator('a[href^="https://raymond2801.github.io/%s/"]' % g).count() == 1 for g in ('math-kingdom', 'kokos-quest', 'robot-bit')), 'arcade links to the three kids games')
    # Pictures further down load only when they come near the screen, so scroll to each one
    pics = p.evaluate('''async () => { const out = []; for (const i of document.querySelectorAll('.game-card img.thumb')) {
        i.scrollIntoView(); await i.decode().catch(() => 0); out.push([i.getAttribute('src'), i.naturalWidth / i.naturalHeight]); } return out; }''')
    check(len({src for src, ratio in pics}) == 8 and all(ratio == 1.6 for src, ratio in pics), 'eight different game pictures, and all of them load', pics if len(pics) != 8 else '')
    ctx.close()
    for lang, want in (('en', 'en'), ('vi', 'vi'), ('es', 'en')):
        for pg, links in (('arcade.html', 1), ('index.html', 1), ('products.html', 1), ('product.html#robot-bit', 2)):
            ctx, p, errs = open_page(b, address(pg, lang))
            found = p.eval_on_selector_all('a[href*="/robot-bit/"]', 'all => all.map(a => a.href)')
            check(found == ['https://raymond2801.github.io/robot-bit/?lang=' + want] * links, '%s %s opens Robot Bit in %s' % (lang, pg, want), found if len(found) != links else ''); ctx.close()
    for page, (state, start, old) in FRESH.items():
        ctx, p, errs = open_page(b, page)
        check(fresh(p, page), page + ': a new device starts fresh', p.evaluate(state))
        p.evaluate('old => { for (const k in old) localStorage.setItem(k, old[k]); }', old)
        p.reload(); p.wait_for_timeout(200)
        check(fresh(p, page) and nothing_stored(p), page + ': saves from earlier versions are ignored and deleted')
        check(not errs, page + ': no errors', errs[:2]); ctx.close()
    # Zen Garden
    ctx, p, errs = open_page(b, 'zen-garden.html')
    check(p.evaluate('typeof window.__zen') == 'object', 'zen hook')
    box = p.locator('#garden').bounding_box()
    p.mouse.move(box['x'] + 100, box['y'] + box['height'] * 0.7); p.mouse.down(); p.mouse.move(box['x'] + 300, box['y'] + box['height'] * 0.75, steps=8); p.mouse.up()
    p.wait_for_timeout(100)
    n_rake = p.evaluate('window.__zen.sandCount()')
    check(n_rake > 0, 'zen: raking changes sand')
    p.mouse.move(box['x'] + 200, box['y'] + 460); p.mouse.down(); p.mouse.move(box['x'] + 500, box['y'] + 480, steps=8); p.mouse.up()
    n_more = p.evaluate('window.__zen.sandCount()')
    p.click('#undo')
    check(p.evaluate('window.__zen.sandCount()') < n_more, 'zen: undo removes the last stroke')
    p.click('[data-tool="stone"]'); p.mouse.click(box['x'] + 300, box['y'] + 400)
    check(p.evaluate('window.__zen.objects()') == 1, 'zen: a stone can be placed')
    check_reset(p, 'zen-garden.html', 'zen')
    check(not errs, 'zen: no errors', errs[:2]); ctx.close()
    # Phishing Hunter
    ctx, p, errs = open_page(b, 'phishing-hunter.html')
    E = p.evaluate('window.PH_EMAILS')
    check(len(E) >= 20 and sum(1 for e in E if e['phish']) >= 10 and sum(1 for e in E if not e['phish']) >= 10, 'phish: enough messages of both kinds', len(E))
    check(all(('.example' in (e['addr'] or '.example')) for e in E), 'phish: all addresses are .example')
    p.click('text=START')
    for i in range(10):
        p.keyboard.press('s'); p.wait_for_timeout(40); p.keyboard.press('Enter'); p.wait_for_timeout(40)
    check('OF 10' in p.inner_text('#desk'), 'phish: round ends with result screen')
    check_reset(p, 'phishing-hunter.html', 'phish')
    check(not errs, 'phish: no errors', errs[:2]); ctx.close()
    # Koi Pond
    ctx, p, errs = open_page(b, 'koi-pond.html')
    check(p.evaluate('window.__koi.fish()') >= 3, 'koi: fish are swimming')
    box = p.locator('#pond').bounding_box(); sc = box['width'] / 192
    p.mouse.move(box['x'] + 100 * sc, box['y'] + 60 * sc); p.mouse.down(); p.mouse.move(box['x'] + 120 * sc, box['y'] + 70 * sc, steps=6); p.mouse.up()
    check(p.evaluate('window.__koi.food()') > 0, 'koi: feeding drops food')
    p.wait_for_timeout(5000)
    check(p.evaluate('window.__koi.eaten()') > 0, 'koi: fish eat the food')
    p.click('#koi')
    check(p.evaluate('window.__koi.fish()') == 6, 'koi: the button adds a fish')
    check_reset(p, 'koi-pond.html', 'koi')
    check(not errs, 'koi: no errors', errs[:2]); ctx.close()
    # Pixel Nonogram
    ctx, p, errs = open_page(b, 'nonogram.html')
    check(p.evaluate('window.__nono.puzzles()') == 13, 'nono: 13 puzzles')
    sol = p.evaluate('window.__nono.solution()'); m = len(sol[0]); cells = p.locator('.cell')
    for r in range(len(sol)):
        for c in range(m):
            if sol[r][c] == '1':
                a = cells.nth(r * m + c).bounding_box()
                p.mouse.click(a['x'] + a['width'] / 2, a['y'] + a['height'] / 2)
    p.wait_for_timeout(300)
    check(p.evaluate('window.__nono.solved()'), 'nono: clicking the solution solves the puzzle')
    p.click('#next'); p.locator('.pick').first.click()
    check(p.evaluate('window.__nono.solved()') and p.locator('.pick.done').count() == 1, 'nono: solved puzzles stay solved while the player moves between puzzles')
    check_reset(p, 'nonogram.html', 'nono')
    check(not errs, 'nono: no errors', errs[:2]); ctx.close()
    b.close()
print('%d checks, %d failed' % (n, len(fails)))
if fails: print('FAILED: ' + '; '.join(fails[:12])); sys.exit(1)
print('ARCADE OK')
