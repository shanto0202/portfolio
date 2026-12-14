import { test, expect } from '@playwright/test';
import AxeBuilder from '@axe-core/playwright';
import { mkdir } from 'node:fs/promises';
import { projects, links, contact } from '../src/data/content';

const routes = ['/', ...projects.map(p => `/work/${p.slug}/`)];
const widths = [360, 375, 768, 1024, 1440, 1920];

for (const width of widths) {
  test(`homepage layout, images and runtime at ${width}px`, async ({ page }) => {
    const errors: string[] = [];
    page.on('pageerror', error => errors.push(error.message));
    page.on('response', response => {
      if (response.url().startsWith('http://127.0.0.1:4321') && response.status() >= 400) errors.push(`${response.status()} ${response.url()}`);
    });
    await page.setViewportSize({ width, height: 1000 });
    await page.goto('/');
    await expect(page.getByRole('heading', { level: 1 })).toContainText('Websites and landing pages');
    for (const image of await page.locator('main img').all()) {
      await image.scrollIntoViewIfNeeded();
      await expect(image).toBeVisible();
      await expect.poll(() => image.evaluate((img: HTMLImageElement) => img.complete && img.naturalWidth > 0)).toBe(true);
    }
    expect(await page.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth)).toBe(true);
    expect(errors).toEqual([]);
    await page.evaluate(() => window.scrollTo({ top: 0, behavior: 'instant' }));
    if ([360, 768, 1440].includes(width)) {
      await mkdir('qa/screenshots', { recursive: true });
      await page.screenshot({ path: `qa/screenshots/home-${width}.jpg`, fullPage: true, quality: 75, animations: 'disabled' });
    }
  });
}

for (const project of projects) {
  for (const width of [360, 768, 1440]) {
    test(`${project.slug}: case study and images at ${width}px`, async ({ page }) => {
      await page.setViewportSize({ width, height: 1000 });
      const response = await page.goto(`/work/${project.slug}/`);
      expect(response?.status()).toBe(200);
      await expect(page.getByRole('heading', { level: 1 })).toHaveText(project.name);
      for (const label of ['The brief', 'The decisions', 'Try it yourself']) await expect(page.getByRole('heading', { name: label, exact: true })).toBeVisible();
      await expect(page.getByRole('link', { name: 'Live demo', exact: false }).first()).toHaveAttribute('href', project.live);
      await expect(page.getByRole('link', { name: 'View on Contra', exact: false })).toHaveAttribute('href', project.contra);
      for (const image of await page.locator('main img').all()) {
        await image.scrollIntoViewIfNeeded();
        await expect.poll(() => image.evaluate((img: HTMLImageElement) => img.complete && img.naturalWidth > 0)).toBe(true);
        await expect(image).toHaveAttribute('alt', /.+/);
      }
      expect(await page.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth)).toBe(true);
      if (width === 1440) {
        await page.evaluate(() => window.scrollTo({ top: 0, behavior: 'instant' }));
        await mkdir('qa/screenshots', { recursive: true });
        await page.screenshot({ path: `qa/screenshots/${project.slug}-${width}.jpg`, fullPage: true, quality: 70, animations: 'disabled' });
      }
    });
  }
}

test('navigation, project links and contact destinations', async ({ page, request }) => {
  await page.goto('/');
  for (const label of ['Work', 'Services', 'About', 'Contact']) {
    await page.getByRole('navigation', { name: 'Main navigation' }).getByRole('link', { name: label, exact: true }).click();
    await expect(page).toHaveURL(new RegExp(`#${label.toLowerCase()}$`));
  }
  const contactLinks = page.locator(`a[href="${links.contra}"]`);
  expect(await contactLinks.count()).toBeGreaterThanOrEqual(4);
  await expect(page.locator('#contact').getByRole('link', { name: /Discuss a project on Contra/ })).toHaveAttribute('href', links.contra);
  await expect(page.locator('#contact').getByRole('link', { name: /Prefer LinkedIn/ })).toHaveAttribute('href', links.linkedin);
  expect(await page.locator('form, a[href^="mailto:"], a[href^="tel:"], a[href*="fiverr.com"]').count()).toBe(0);
  expect(await page.locator('.project-card').count()).toBe(4);
  const hrefs = await page.locator('a[href]').evaluateAll(els => [...new Set(els.map(e => e.getAttribute('href')!))]);
  for (const href of hrefs.filter(href => href.startsWith('/'))) expect((await request.get(href.split('#')[0] || '/')).status()).toBe(200);
  for (const href of hrefs.filter(href => href.startsWith('#'))) expect(await page.locator(href).count()).toBe(1);
  for (const project of projects) {
    await expect(page.locator(`.project-card a[href="${project.live}"]`)).toHaveCount(1);
    await expect(page.locator(`.project-card a[href="${project.contra}"]`)).toHaveCount(1);
  }
});

test('keyboard navigation and visible focus', async ({ page }) => {
  await page.goto('/');
  await page.keyboard.press('Tab');
  await expect(page.getByRole('link', { name: 'Skip to content' })).toBeFocused();
  await expect(page.getByRole('link', { name: 'Skip to content' })).toBeInViewport();
  await page.keyboard.press('Enter');
  await expect(page.locator('main')).toBeFocused();
  await page.goto('/');
  for (let i = 0; i < 7; i++) await page.keyboard.press('Tab');
  const focused = page.locator(':focus');
  await expect(focused).toHaveAttribute('href', links.contra);
  expect(await focused.evaluate(el => getComputedStyle(el).outlineStyle)).toBe('solid');
  await page.keyboard.press('Tab');
  await expect(page.getByRole('link', { name: 'View my work', exact: true })).toBeFocused();
  await page.keyboard.press('Enter');
  await expect(page).toHaveURL(/#work$/);
});

test('brief template copies and announces completion', async ({ page, context }) => {
  await context.grantPermissions(['clipboard-read', 'clipboard-write']);
  await page.goto('/#contact');
  await page.getByRole('button', { name: 'Copy brief template' }).click();
  await expect(page.locator('[data-copy-status]')).toContainText('Copied.');
  // Windows normalizes native clipboard line endings to CRLF.
  const copied = await page.evaluate(() => navigator.clipboard.readText());
  expect(copied.replace(/\r\n/g, '\n')).toBe(contact.briefTemplate);
});

test('brief template has an accessible fallback if clipboard is blocked', async ({ page }) => {
  await page.goto('/#contact');
  await page.evaluate(() => { navigator.clipboard.writeText = async () => { throw new Error('Clipboard permission denied'); }; });
  await page.getByRole('button', { name: 'Copy brief template' }).click();
  const template = page.getByRole('textbox', { name: 'Project brief template to copy' });
  await expect(template).toBeVisible();
  await expect(template).toBeFocused();
  await expect(template).toHaveValue(contact.briefTemplate);
  await expect(page.locator('[data-copy-status]')).toContainText('Select and copy');
});

test('navigation and content remain usable without JavaScript', async ({ browser }) => {
  const context = await browser.newContext({ javaScriptEnabled: false, viewport: { width: 360, height: 800 } });
  const page = await context.newPage();
  await page.goto('http://127.0.0.1:4321/');
  await expect(page.getByRole('navigation', { name: 'Main navigation' })).toBeVisible();
  await page.getByRole('link', { name: 'View my work', exact: true }).click();
  await expect(page).toHaveURL(/#work$/);
  await expect(page.getByRole('button', { name: 'Copy brief template' })).toHaveCount(0);
  await expect(page.locator('#contact').getByRole('link', { name: /Discuss a project on Contra/ })).toBeVisible();
  await context.close();
});

test('reduced motion is respected', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await page.goto('/');
  expect(await page.locator('html').evaluate(el => getComputedStyle(el).scrollBehavior)).toBe('auto');
  expect(await page.locator('.project-preview img').first().evaluate(el => getComputedStyle(el).transitionDuration)).toBe('0s');
});

for (const route of routes) {
  test(`WCAG A/AA automated audit: ${route}`, async ({ page }) => {
    await page.setViewportSize({ width: 1440, height: 1000 });
    await page.goto(route);
    const result = await new AxeBuilder({ page }).withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'wcag22aa']).analyze();
    expect(result.violations).toEqual([]);
  });
}

test('mobile WCAG A/AA automated audit', async ({ page }) => {
  await page.setViewportSize({ width: 360, height: 800 });
  await page.goto('/');
  const result = await new AxeBuilder({ page }).withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'wcag22aa']).analyze();
  expect(result.violations).toEqual([]);
});

test('metadata, public assets and custom 404', async ({ page, request }) => {
  await page.goto('/');
  await expect(page).toHaveTitle(/Shaharia Rahman Santo/);
  await expect(page.locator('meta[name="description"]')).toHaveAttribute('content', /small businesses/);
  await expect(page.locator('meta[property="og:image"]')).toHaveAttribute('content', /social-preview.png$/);
  for (const asset of ['/favicon.svg', '/social-preview.png', '/robots.txt', '/sitemap.xml']) expect((await request.get(asset)).status()).toBe(200);
  const response = await page.goto('/this-page-does-not-exist/');
  expect(response?.status()).toBe(404);
  await expect(page.getByRole('heading', { level: 1 })).toHaveText('This page tooka different turn.');
  await expect(page.getByRole('link', { name: /Back to the homepage/ })).toHaveAttribute('href', '/');
});
