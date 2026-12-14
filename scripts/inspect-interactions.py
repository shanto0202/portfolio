import json
from pathlib import Path
from playwright.sync_api import sync_playwright

ROOT = Path(__file__).resolve().parents[1]
OUT = ROOT / 'qa' / 'source-captures'
OUT.mkdir(parents=True, exist_ok=True)
with sync_playwright() as p:
    browser = p.chromium.launch(channel='chrome', headless=True)
    page = browser.new_page(viewport={'width': 1440, 'height': 1000}, device_scale_factor=1)
    records = []
    for name, url, section in [
        ('saas-demo', 'https://astonishingmoxie.netlify.app/', '#demo'),
        ('gym-programs', 'https://gymregulation.netlify.app/', '#timetable'),
        ('shoe-colors', 'https://shoetie.netlify.app/', '#colourways'),
        ('rail-hero', 'https://ferrovia-ten.vercel.app/', None),
        ('fiverr', 'https://www.fiverr.com/shahariar06', None),
        ('contra', 'https://contra.com/shahariar_rahman_shanto_sefupdh1/work', None),
    ]:
        try:
            response = page.goto(url, wait_until='domcontentloaded', timeout=45000)
            page.wait_for_timeout(9000)
            if section:
                page.locator(section).scroll_into_view_if_needed()
                page.wait_for_timeout(2500)
                page.evaluate('(selector) => window.scrollTo(0, document.querySelector(selector).getBoundingClientRect().top + window.scrollY - 110)', section)
                page.wait_for_timeout(1500)
            page.screenshot(path=str(OUT / f'{name}.png'))
            (OUT / f'{name}-text.txt').write_text(page.locator('body').inner_text(), encoding='utf-8')
            data = page.locator('button, input, select, [role="tab"]').evaluate_all('(els) => els.map(e => ({tag:e.tagName,id:e.id,type:e.type, name:e.getAttribute("name"), text:(e.innerText||e.getAttribute("aria-label")||e.getAttribute("placeholder")||"").slice(0,120)}))')
            records.append({'name':name,'status':response.status if response else None,'title':page.title(),'url':page.url,'controls':data})
        except Exception as e:
            records.append({'name':name,'error':str(e)})
        print(json.dumps({k:v for k,v in records[-1].items() if k!='controls'}), flush=True)
    (OUT/'interactions.json').write_text(json.dumps(records,indent=2),encoding='utf-8')
    browser.close()
