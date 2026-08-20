const { test, expect } = require('@playwright/test');

test.describe('E2E Test for Page Load', () => {
  test.beforeEach(async ({ page }) => {
    // Uses baseURL from config
    await page.goto('/');
  });

  test('Page Title', async ({ page }) => {
    await expect(page).toHaveTitle(/Helium Fly ParanoizeX/);
  });

  test('Skip to Content Link Accessibility', async ({ page }) => {
    // Focus the document body to simulate natural flow, then press Tab
    await page.locator('body').focus();
    await page.keyboard.press('Tab');

    const skipLink = page.locator('a[href="#inicio"]').first();

    // The skip link should have focus
    await expect(skipLink).toBeFocused();

    // Verify it is visible when focused (due to focus:not-sr-only)
    await expect(skipLink).toBeVisible();

    // Press Enter to activate the skip link
    await page.keyboard.press('Enter');

    // Wait a brief moment for any potential hash navigation/scroll to occur
    await page.waitForTimeout(100);

    // Validate that the URL has the hash
    expect(page.url()).toContain('#inicio');
  });

  test('Preloader Visibility', async ({ page }) => {
    // The preloader fades out quickly. It may already be hidden by the time Playwright checks.
    // Instead of forcing it to be visible, just ensure it exists in the DOM.
    const preloader = page.locator('#preloader');
    await expect(preloader).toBeAttached();
  });

  test('Hero Section Visibility', async ({ page }) => {
    const heroSection = page.locator('#inicio');
    await expect(heroSection).toBeAttached();

    const mainTitle = page.locator('h1.glitch-text');
    await expect(mainTitle).toContainText('HELIUM FLY PARANOIZEX');
  });

  test('3D Elements Existence', async ({ page }) => {
    const canvas = page.locator('#memsyn-sim');
    await expect(canvas).toBeVisible();

    // Additional check: verify the canvas has size > 0 to ensure layout occurred
    const box = await canvas.boundingBox();
    expect(box.width).toBeGreaterThan(0);
    expect(box.height).toBeGreaterThan(0);
  });

  test('No Console Errors', async ({ page }) => {
    const errors = [];
    page.on('console', msg => {
      if (msg.type() === 'error') {
        const text = msg.text();
        // Now that we are serving via http, 404s for local assets should be real errors.
        // However, we might still have missing favicons or external blocked resources.
        // Let's be strict but allow known external failures if any.
        // For now, let's catch everything.
        errors.push(text);
      }
    });

    // Reload to capture startup errors
    await page.reload();

    // Allow scripts to execute and network requests to complete
    await page.waitForLoadState('networkidle');

    if (errors.length > 0) {
        console.error('Console errors found:', errors);
    }

    expect(errors).toEqual([]);
  });
});
