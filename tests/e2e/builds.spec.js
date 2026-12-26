import { expect, test } from '@playwright/test';
import { BUILDS, FEATURED_BUILDS, OTHER_BUILDS } from '../../src/data/builds.js';
import { mockExternalServices } from './support/network.js';

const canonical = 'https://buildwithjospeed.vercel.app/builds';
const title = "Things I'm Building | Joseph Onifade";
const card = 'https://buildwithjospeed.vercel.app/share/builds.jpg';
const folio = (count) => String(count).padStart(2, '0');

test.beforeEach(mockExternalServices);

test('Builds in the masthead opens a separate, grouped directory; a case leads back to its entry', async ({ page, isMobile }) => {
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await page.goto('/');
  if (isMobile) await page.getByRole('button', { name: 'Open menu' }).click();
  const nav = page.getByRole('navigation', { name: isMobile ? 'Mobile navigation' : 'Primary navigation' });
  await nav.getByRole('link', { name: 'Builds', exact: true }).click();
  await expect(page).toHaveURL(/\/builds$/);
  await expect(page).toHaveTitle(title);
  await expect(page.getByRole('heading', { level: 1, name: "Things I'm building." })).toBeFocused();
  await expect(page.locator('link[rel="canonical"]')).toHaveAttribute('href', canonical);
  await expect(page.locator('.builds-running-head')).toContainText(`${folio(BUILDS.length)} entries`);
  for (const [section, entries] of [['#ventures', FEATURED_BUILDS], ['#projects-and-experiments', OTHER_BUILDS]]) {
    expect(await page.locator(`${section} article`).evaluateAll((articles) => articles.map((a) => a.id))).toEqual(entries.map((b) => b.slug));
  }
  const contents = page.getByRole('navigation', { name: 'In this directory' });
  await contents.getByRole('link', { name: /Projects & experiments/ }).click();
  await expect(page.locator('#other-builds-title')).toBeFocused();
  await page.keyboard.press('Tab');
  const revive = page.locator('#revive-touch');
  await expect(revive).toContainText('Client project');
  await expect(revive).toContainText('Solo full-stack developer');
  const study = revive.getByRole('link', { name: /Revive Touch case study/ });
  await expect(study).toBeFocused();
  await study.press('Enter');
  await expect(page.locator('#case-title')).toHaveText('Revive Touch');
  await expect(page.locator('meta[property="og:image"]')).not.toHaveAttribute('content', card);
  await page.getByRole('link', { name: 'Back to builds' }).click();
  await expect(page).toHaveURL(/\/builds#revive-touch$/);
  await expect(revive.getByRole('heading')).toBeFocused();
  await expect(page.locator('meta[property="og:image"]')).toHaveAttribute('content', card);
});

test('venture hit areas open the product, case study and separate repositories, without inventing destinations', async ({ page, context }) => {
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await page.goto('/builds');
  const ventures = page.locator('#ventures');
  const mode = ventures.locator('#modeleap');
  await expect(mode.getByRole('link')).toHaveCount(1);
  await expect(mode.getByRole('link')).toHaveAccessibleName('Visit MODELEAP at modeleap.co (opens in a new tab)');
  await expect(mode).toContainText('Building');
  for (const [slug, url, role, status] of [
    ['modeleap', 'https://modeleap.co', 'Founder & Solo Builder', 'Building'],
    ['quivellox', 'https://github.com/JosephOnifade1/quivellox', 'Founder & Builder', 'In Development'],
    ['borynx', 'https://github.com/JosephOnifade1/freelancer-s-hub', 'Founder & Solo Builder', 'In Development'],
    ['crowline', 'https://crowline.site', 'Founder & Solo Builder', 'Live'],
  ]) {
    const item = ventures.locator(`#${slug}`);
    await expect(item.locator('.venture-facts dd').first()).toHaveText(role);
    await expect(item.locator('.build-stage')).toHaveText(status);
    const hasCase = slug === 'quivellox' || slug === 'borynx';
    if (hasCase) {
      await expect(item.locator('figcaption')).toContainText('Sample data');
    } else {
      await expect(item.getByRole('link')).toHaveCount(slug === 'crowline' ? 2 : 1);
    }
    const external = item.locator('a[target="_blank"]');
    await expect(external).toHaveAttribute('href', url);
    // Exercise the actual hit target. Network availability of these sites is
    // checked separately; the test suite must not depend on third parties.
    await context.route(new URL(url).href, (r) => r.fulfill({ contentType: 'text/html', body: 'Test destination' }));
    const [tab] = await Promise.all([
      context.waitForEvent('page'),
      hasCase ? external.click() : item.click({ position: { x: 12, y: 12 } }),
    ]);
    await expect(tab).toHaveURL(new URL(url).href);
    expect(await tab.evaluate(() => window.opener === null)).toBe(true);
    await tab.close();
  }
  await ventures.locator('#quivellox').click({ position: { x: 12, y: 12 } });
  await expect(page).toHaveURL(/\/case-study\/quivellox$/);
  await page.goBack();
  await expect(page).toHaveURL(/\/builds$/);
  await expect(page.locator('#fiverr-scout a, #ai-strategy-coach a')).toHaveCount(2);
  expect(await page.locator('main a').evaluateAll((links) => links.every((a) => a.href && a.getAttribute('href') !== '#'))).toBe(true);
});

test.describe('the founder directory without JavaScript', () => {
  test.use({ javaScriptEnabled: false });

  test('a homepage link, direct visit and refresh serve the entries and a crawler-ready X card', async ({ page, request }) => {
    await page.goto('/#projects');
    await page.locator('#projects').getByRole('link', { name: /browse the founder directory/i }).click();
    await expect(page).toHaveTitle(title);
    const visit = await page.goto('/builds?utm_source=x');
    expect(visit.status()).toBe(200);
    const refreshed = await page.reload();
    expect(refreshed.status()).toBe(200);
    await expect(page.locator('main h1')).toHaveText("Things I'm building.");
    await expect(page.locator('main article')).toHaveCount(BUILDS.length);
    await expect(page.locator('link[rel="canonical"]')).toHaveAttribute('href', canonical);
    const description = 'Explore startups, AI products, software experiments and projects built by Joseph Onifade.';
    for (const [tag, content] of [
      ['name="description"', description], ['property="og:title"', title], ['property="og:url"', canonical],
      ['property="og:description"', description], ['property="og:image"', card], ['name="twitter:image"', card],
      ['name="twitter:card"', 'summary_large_image'], ['name="twitter:title"', title],
    ]) await expect(page.locator(`head meta[${tag}]`)).toHaveAttribute('content', content);
    const data = JSON.parse(await page.locator('script[type="application/ld+json"]').textContent());
    expect(data['@type']).toBe('CollectionPage');
    expect(data.mainEntity.numberOfItems).toBe(BUILDS.length);
    expect(data.mainEntity.itemListElement).toContainEqual(expect.objectContaining({ name: 'Crowline', url: `${canonical}#crowline` }));
    const crowline = page.locator('#ventures #crowline').getByRole('link', { name: /Visit Crowline at crowline\.site/ });
    await expect(crowline).toHaveAttribute('href', 'https://crowline.site');
    const image = await request.get(new URL(card).pathname);
    expect(image.status()).toBe(200);
    expect(image.headers()['content-type']).toContain('image/jpeg');
    expect(await page.locator('main img').evaluateAll((images) => images.every((i) => i.complete && i.naturalWidth > 0))).toBe(true);
    const primary = page.getByRole('navigation', { name: 'Primary navigation' });
    await expect(primary.getByRole('link', { name: 'Builds', current: 'page' })).toBeInViewport();
    await page.locator('#borynx').getByRole('link', { name: /Borynx case study/ }).click();
    await expect(page.locator('main h1')).toHaveText('Borynx');
    await expect(page.locator('.work-facts dd').first()).toHaveText('Founder & Solo Builder');
    await page.goBack();
    await expect(page.locator('main article')).toHaveCount(BUILDS.length);
  });
});
