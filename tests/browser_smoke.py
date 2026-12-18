from playwright.sync_api import sync_playwright
from pathlib import Path
import os
import threading,http.server,functools
p=Path(__file__).resolve().parents[1]; server=http.server.ThreadingHTTPServer(('127.0.0.1',0),functools.partial(http.server.SimpleHTTPRequestHandler,directory=str(p))); threading.Thread(target=server.serve_forever,daemon=True).start(); base=f'http://127.0.0.1:{server.server_port}/'
with sync_playwright() as w:
 b=w.chromium.launch(executable_path=os.environ.get("CHROMIUM")); page=b.new_page(viewport={'width':1440,'height':900}); errors=[];page.on('pageerror',lambda e:errors.append(str(e)));page.on('response',lambda r:errors.append(str(r.status)+' '+r.url) if r.status>=400 else None)
 for f in sorted(p.rglob('*.html')):
  page.goto(base+f.relative_to(p).as_posix(),wait_until='networkidle');assert page.locator('h1').count();print('loaded',f.relative_to(p))
 page.goto(base);page.locator('[data-search]').click();page.locator('input[type=search]').fill('Crisanta');assert 'Crisanta' in page.locator('#seek-results').inner_text();page.keyboard.press('Enter');assert page.locator('#dossier').evaluate('(e)=>e.open');page.keyboard.press('Escape');page.locator('[data-filter=b2]').click();assert page.locator('[data-kind=b1]:visible').count()==0;print('search, dossier, filter passed')
 page.goto(base+'arsenal.html'); boxes=page.locator('[data-power]'); [boxes.nth(i).check() for i in range(3)];assert page.locator('#compare-rows .bar').count()==3;assert boxes.nth(3).is_disabled();print('comparison passed')
 page.goto(base+'map.html');
 for a in page.locator('[data-place]').all():
  a.click();assert page.locator('#place h2').inner_text()==a.text_content().strip()
 print('8 map locations passed')
 page.goto(base+'journal.html');page.locator('input[name=name]').fill('Demo');page.locator('form button').click();page.locator('input[name=title]').fill('Test note');page.locator('textarea').fill('Synthetic example');page.locator('form button').click();page.reload();assert page.get_by_text('Synthetic example',exact=True).count()==1;print('journal persistence passed')
 for name in ['index','bestiary','map','arsenal']:
  page.goto(base+name+'.html');page.evaluate('document.fonts.ready');page.screenshot(path=str(p/'docs'/f'{name}.png'))
 page.set_viewport_size({'width':390,'height':844});page.goto(base);page.locator('[data-menu]').click();assert page.locator('.nav').evaluate('(e)=>e.classList.contains("open")');print('mobile menu passed');print('errors',errors);assert not errors
