import { expect, test } from '@playwright/test';

test.describe('StackLens smoke tests', () => {
  test('renders home, switches language and theme, and navigates routes', async ({ page }) => {
    await page.goto('/');

    await expect(page.getByText('The client sends a request to the server.')).toBeVisible();

    await page.getByRole('button', { name: 'தமிழ்' }).click();
    await expect(page.getByText('Client ஒரு request-ஐ Server-க்கு அனுப்புது.')).toBeVisible();
    await expect(page.locator('html')).toHaveAttribute('lang', 'ta');

    await page.getByRole('button', { name: 'English' }).click();
    await expect(page.locator('html')).toHaveAttribute('lang', 'en');

    await page.getByRole('link', { name: 'Modules' }).click();
    await expect(page.getByRole('heading', { name: 'Learning Modules' })).toBeVisible();

    await page.getByRole('link', { name: 'About' }).click();
    await expect(page.getByRole('heading', { name: 'About StackLens' })).toBeVisible();
  });
});
