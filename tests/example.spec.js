const { test, expect } = require('@playwright/test');

test.describe('Example Test Suite', () => {
  test.beforeEach(async ({ page }) => {
    // Navigate to the application before each test
    await page.goto('/');
  });

  test('should load the homepage', async ({ page }) => {
    // Check if the page title contains expected text
    await expect(page).toHaveTitle(/Home|Welcome|Dashboard/);
    
    // Check if the page is loaded properly
    await expect(page.locator('body')).toBeVisible();
  });

  test('should have working navigation', async ({ page }) => {
    // Example: Test navigation links
    const aboutLink = page.locator('a[href*="about"]').first();
    if (await aboutLink.isVisible()) {
      await aboutLink.click();
      await expect(page).toHaveURL(/.*about.*/);
    }
  });

  test('should handle form submission', async ({ page }) => {
    // Example: Test a contact form
    const contactForm = page.locator('form').first();
    
    if (await contactForm.isVisible()) {
      await page.fill('input[name="name"]', 'Test User');
      await page.fill('input[name="email"]', 'test@example.com');
      await page.fill('textarea[name="message"]', 'This is a test message');
      
      await page.click('button[type="submit"]');
      
      // Wait for success message or redirect
      await expect(page.locator('.success-message, .alert-success')).toBeVisible({ timeout: 10000 });
    }
  });

  test('should be responsive', async ({ page }) => {
    // Test mobile viewport
    await page.setViewportSize({ width: 375, height: 667 });
    await page.reload();
    
    // Check if mobile menu exists
    const mobileMenu = page.locator('.mobile-menu, .hamburger, [data-testid="mobile-menu"]');
    if (await mobileMenu.isVisible()) {
      await mobileMenu.click();
      await expect(page.locator('.mobile-nav, .nav-menu')).toBeVisible();
    }
  });

  test('should handle search functionality', async ({ page }) => {
    // Example: Test search feature
    const searchInput = page.locator('input[type="search"], input[placeholder*="search" i]').first();
    
    if (await searchInput.isVisible()) {
      await searchInput.fill('test query');
      await page.keyboard.press('Enter');
      
      // Wait for search results
      await page.waitForLoadState('networkidle');
      
      // Check if results are displayed
      const results = page.locator('.search-results, .results, [data-testid="search-results"]');
      await expect(results).toBeVisible({ timeout: 10000 });
    }
  });
});
