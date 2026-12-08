import { test, expect } from '@playwright/test';
import AxeBuilder from '@axe-core/playwright';

test('pages load with images, no overflow and no accessibility violations', async ({ page }) => {
  const errors: string[] = [];
  page.on('pageerror', error => errors.push(error.message));
  // Audit final colours, not frames captured halfway through an entrance fade.
  await page.emulateMedia({ reducedMotion: 'reduce' });
  for (const route of ['/', '/stays/aiva-hillstay/', '/stays/etern-home-stay/', '/contact/', '/privacy/']) {
    await page.goto(route);
    await expect(page.locator('h1')).toBeVisible();
    await page.evaluate(() => document.fonts.ready);
    expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(true);
    const images = page.locator('main img:not(dialog img)');
    for (const image of await images.all()) { await image.scrollIntoViewIfNeeded(); await expect(image).toHaveJSProperty('complete', true); expect(await image.evaluate((img: HTMLImageElement) => img.naturalWidth)).toBeGreaterThan(0); }
    const results = await new AxeBuilder({ page }).withTags(['wcag2a', 'wcag2aa', 'wcag21aa']).analyze();
    expect(results.violations).toEqual([]);
  }
  expect(errors).toEqual([]);
});

test('stay gallery lightbox works with keyboard and restores focus', async ({ page }) => {
  await page.goto('/stays/etern-home-stay/');
  await expect(page.locator('.gallery-open')).toHaveCount(13);
  const first = page.locator('.gallery-open').first();
  await first.click();
  await expect(page.getByRole('dialog')).toBeVisible();
  const oldCaption = await page.locator('#lightbox-caption').textContent();
  await page.keyboard.press('ArrowRight');
  await expect(page.locator('#lightbox-caption')).not.toHaveText(oldCaption!);
  await page.keyboard.press('Escape');
  await expect(page.getByRole('dialog')).not.toBeVisible();
  await expect(first).toBeFocused();
});

test('mobile navigation opens and closes using Escape', async ({ page }, testInfo) => {
  test.skip(!testInfo.project.name.startsWith('mobile'));
  await page.goto('/');
  const menu = page.getByRole('button', { name: 'Open menu' });
  await menu.click();
  await expect(page.getByRole('navigation', { name: 'Mobile navigation' })).toBeVisible();
  await page.keyboard.press('Escape');
  await expect(page.getByRole('navigation', { name: 'Mobile navigation' })).not.toBeVisible();
  await menu.click();
  await page.getByRole('navigation', { name: 'Mobile navigation' }).getByRole('link', { name: 'Our stays' }).click();
  await expect(page).toHaveURL(/#stays/);
});

test('core property content works without JavaScript', async ({ browser }) => {
  const context = await browser.newContext({ javaScriptEnabled: false, viewport: { width: 390, height: 844 } });
  const page = await context.newPage();
  await page.goto('http://127.0.0.1:4321/stays/aiva-hillstay/');
  await expect(page.getByRole('heading', { level: 1 })).toBeVisible();
  await expect(page.getByRole('link', { name: 'Our stays', exact: true }).first()).toBeVisible();
  await context.close();
});

test('enquiry panel builds the WhatsApp message from the visitor’s choices', async ({ page }) => {
  await page.goto('/stays/etern-home-stay/');
  await page.getByRole('link', { name: 'Wi-Fi' }).click();
  const panel = page.getByRole('dialog', { name: 'Enquire on WhatsApp' });
  await expect(panel).toBeVisible();
  await expect(panel.getByRole('radio', { name: 'Home Stay, Kochi' })).toBeChecked();
  await expect(panel.getByRole('checkbox', { name: 'Wi-Fi' })).toBeChecked();
  await panel.getByLabel('Check-in', { exact: true }).fill('2030-01-10');
  await panel.getByLabel('Check-out', { exact: true }).fill('2030-01-12');
  await panel.getByRole('combobox', { name: 'Guests' }).selectOption('2');
  await panel.getByLabel('Add your own message (optional)').fill('We arrive late & travel by train.');
  const send = panel.getByRole('link', { name: 'Open WhatsApp' });
  const message = new URL((await send.getAttribute('href'))!).searchParams.get('text');
  expect(message).toContain('Etern Home Stay');
  expect(message).toContain('Check-in: 10 Jan 2030');
  expect(message).toContain('Check-out: 12 Jan 2030');
  expect(message).toContain('Guests: 2');
  expect(message).toContain('Wi-Fi');
  expect(message).toContain('We arrive late & travel by train.');
  const results = await new AxeBuilder({ page }).include('#enquiry').withTags(['wcag2a', 'wcag2aa', 'wcag21aa']).analyze();
  expect(results.violations).toEqual([]);
  await page.keyboard.press('Escape');
  await expect(panel).not.toBeVisible();
});

test('home gallery shows every stay, filters photographs and the viewer follows the filter', async ({ page }) => {
  await page.goto('/');
  await expect(page.locator('#gallery .photo')).toHaveCount(14);
  await expect(page.locator('#gallery').getByRole('heading', { name: 'AIVA Hillstay' })).toBeVisible();
  await page.getByRole('button', { name: 'Rooms', exact: true }).click();
  const shown = page.locator('.masonry .photo:visible');
  await expect(shown).toHaveCount(4);
  await shown.first().locator('a').click();
  await expect(page.locator('.lightbox [data-count]')).toHaveText('1 of 4');
});
