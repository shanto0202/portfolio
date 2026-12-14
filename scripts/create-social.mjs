import { chromium } from '@playwright/test';
import { readdir } from 'node:fs/promises';

const font = (await readdir('dist/_astro')).find(file => /^archivo-latin-wght-normal.*\.woff2$/.test(file));
if (!font) throw new Error('Build first so the self-hosted font is available.');
const browser = await chromium.launch({ channel: 'chrome', headless: true });
const page = await browser.newPage({ viewport: { width: 1200, height: 630 }, deviceScaleFactor: 1 });
await page.goto('http://127.0.0.1:4321/');
await page.setContent(`<!doctype html><html lang="en"><head><meta charset="utf-8"><style>
@font-face{font-family:Archivo;src:url('http://127.0.0.1:4321/_astro/${font}') format('woff2');font-weight:100 900;font-display:swap}
*{box-sizing:border-box}body{margin:0;background:#f6f5f0;color:#222722;font-family:Archivo,Arial,sans-serif;width:1200px;height:630px;padding:56px 64px;position:relative}.brand{font-size:26px;font-weight:600;letter-spacing:-1px}.brand span{color:#244fd2}.rule{height:1px;background:#d6d8cf;margin-top:28px}h1{font-size:86px;line-height:1.03;font-weight:500;letter-spacing:-5px;max-width:1000px;margin:55px 0 0}.bottom{display:flex;justify-content:space-between;align-items:center;position:absolute;left:64px;right:64px;bottom:50px;font-size:19px;color:#626660}.blue{background:#244fd2;color:white;padding:13px 23px;border-radius:4px;font-size:17px}
</style></head><body><div class="brand">Shaharia Rahman Santo<span>.</span></div><div class="rule"></div><h1>Websites & landing pages.<br>A thoughtful build.</h1><div class="bottom"><span>For small businesses, founders & agencies.</span><span class="blue">Explore my work</span></div></body></html>`);
await page.evaluate(() => document.fonts.ready);
await page.screenshot({ path: 'public/social-preview.png' });
console.log('Created public/social-preview.png (1200 × 630).');
await browser.close();
