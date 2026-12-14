"""Capture the owner's supplied portfolio demos. No third-party stock imagery."""
import json
from pathlib import Path
from playwright.sync_api import sync_playwright

ROOT = Path(__file__).resolve().parents[1]
OUT = ROOT / 'qa' / 'source-captures'
OUT.mkdir(parents=True, exist_ok=True)
DEMOS = {
    'saas': 'https://astonishingmoxie.netlify.app/',
    'gym': 'https://gymregulation.netlify.app/',
    'shoe': 'https://shoetie.netlify.app/',
    'rail': 'https://ferrovia-ten.vercel.app/',
}

with sync_playwright() as p:
    browser = p.chromium.launch(headless=True, channel='chrome')
    page = browser.new_page(viewport={'width': 1440, 'height': 1000}, device_scale_factor=1)
    records = []
    for name, url in DEMOS.items():
        try:
            response = page.goto(url, wait_until='networkidle', timeout=90000)
            page.wait_for_timeout(6000)
            page.screenshot(path=str(OUT / f'{name}-hero.png'))
            (OUT / f'{name}-text.txt').write_text(page.locator('body').inner_text(), encoding='utf-8')
            controls = page.locator('button, a, input, select').evaluate_all(
                '(els) => els.map(e => ({tag: e.tagName, text: (e.innerText || e.getAttribute("aria-label") || "").slice(0,100), href: e.getAttribute("href")}))'
            )
            records.append({'name': name, 'url': page.url, 'status': response.status if response else None, 'title': page.title(), 'controls': controls})
        except Exception as e:
            records.append({'name': name, 'error': str(e)})
    (OUT / 'inspection.json').write_text(json.dumps(records, indent=2), encoding='utf-8')
    print(json.dumps([{k: v for k, v in r.items() if k != 'controls'} for r in records], indent=2))
    browser.close()
