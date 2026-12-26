import { expect, test } from '@playwright/test';
import { inquiryEndpoint, mockExternalServices } from './support/network.js';

const samples = [
  ['revive-touch', 'Revive Touch', '#demo', '#demo-title'],
  ['quivellox', 'Quivellox', '#sample-answer', '#sample-question'],
];
const note = 'Why Crowline sends applicants to the employer’s own site';

test.beforeEach(mockExternalServices);

for (const javaScriptEnabled of [true, false]) {
  test.describe(javaScriptEnabled ? 'enhanced founder and service paths' : 'native founder and service paths', () => {
    test.use({ javaScriptEnabled, reducedMotion: 'reduce' });

    test('the hero opens the founder shelf, and the product and its story are separate destinations', async ({ page }) => {
      await page.goto('/');
      await page.getByRole('link', { name: '3 Solo-built ventures' }).press('Enter');
      await expect(page).toHaveURL(/\/builds#ventures$/);
      const entry = page.locator('#crowline');
      await expect(entry.getByRole('link', { name: /Visit Crowline/ })).toHaveAttribute('href', 'https://crowline.site');
      const story = entry.getByRole('link', { name: note, exact: true });
      await expect(story).toHaveAttribute('href', '/blog/crowline-direct-applications');
      await story.click(); // Exercise its hit area above the stretched product link.
      await expect(page.getByRole('heading', { level: 1 })).toHaveText(note);
      const body = page.locator('.blog-prose');
      await expect(body).toContainText('not a submitted application');
      await expect(body.getByRole('img', { name: /Reservations Executive in Jaipur/ })).toBeVisible();
      await expect(body.getByRole('link', { name: 'Visit Crowline', exact: true })).toHaveAttribute('href', 'https://crowline.site');
      await body.getByRole('link', { name: /return to Crowline in my founder directory/ }).click();
      await expect(page).toHaveURL(/\/builds#crowline$/);
    });

    test('both client questions lead to their demos and a case-specific, optional inquiry reference', async ({ page }) => {
      await page.goto('/');
      await page.locator('#hero-sub').getByRole('link', { name: 'client projects' }).click();
      await expect(page).toHaveURL(/\/#work-with-me$/);
      for (const [slug, name, hash, title] of samples) {
        const service = page.locator(`#service-${slug}`);
        const demo = service.locator(`a[href="/case-study/${slug}${hash}"]`);
        await demo.press('Enter');
        await expect(page.locator(title)).toBeInViewport();
        if (javaScriptEnabled) {
          await expect(page.locator(title)).toBeFocused();
          await page.getByRole('link', { name: 'Back to work with me' }).click();
          await expect(service.getByRole('heading')).toBeFocused();
        } else {
          await page.goBack();
        }
        await service.getByRole('link', { name: `Discuss a similar project: ${name}` }).press('Enter');
        if (javaScriptEnabled) {
          await expect(page).toHaveURL(/\/#contact$/);
          await expect(page.locator('#contact-title')).toBeFocused();
          const form = page.locator('#contact form');
          await expect(form.locator('[name="reference"]')).toHaveValue(name);
          await form.getByRole('button', { name: `Remove ${name} reference` }).click();
          await expect(form.locator('[name="reference"]')).toHaveCount(0);
          // A fresh, explicit handoff from the same page can add the case again.
          await service.getByRole('link', { name: `Discuss a similar project: ${name}` }).click();
          await expect(form.locator('[name="reference"]')).toHaveValue(name);
        } else {
          await expect(page).toHaveURL(new RegExp(`/case-study/${slug}#case-inquiry$`));
          await page.locator('#case-inquiry summary').click();
          const form = page.locator('#case-inquiry form');
          await expect(form).toHaveAttribute('method', 'post');
          await expect(form).toHaveAttribute('action', inquiryEndpoint);
          await expect(form.getByRole('checkbox', { name: `Include reference: ${name}` })).toBeChecked();
          await page.goBack();
        }
      }
    });
  });
}
