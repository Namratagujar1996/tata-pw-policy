const { test, expect } = require('@playwright/test');

test.describe('Authentication Tests', () => {
  test.describe('Login Functionality', () => {
    test('should login with valid credentials', async ({ page }) => {
      await page.goto('/login');
      
      // Fill login form
      await page.fill('[data-testid="email"], input[name="email"], input[type="email"]', process.env.TEST_USER_EMAIL || 'test@example.com');
      await page.fill('[data-testid="password"], input[name="password"], input[type="password"]', process.env.TEST_USER_PASSWORD || 'password123');
      
      // Submit form
      await page.click('[data-testid="login-button"], button[type="submit"], .login-btn');
      
      // Wait for redirect to dashboard or home
      await page.waitForURL(/dashboard|home|profile/, { timeout: 10000 });
      
      // Verify successful login
      await expect(page.locator('.user-menu, .profile-dropdown, [data-testid="user-menu"]')).toBeVisible();
    });

    test('should show error with invalid credentials', async ({ page }) => {
      await page.goto('/login');
      
      // Fill with invalid credentials
      await page.fill('[data-testid="email"], input[name="email"], input[type="email"]', 'invalid@example.com');
      await page.fill('[data-testid="password"], input[name="password"], input[type="password"]', 'wrongpassword');
      
      // Submit form
      await page.click('[data-testid="login-button"], button[type="submit"], .login-btn');
      
      // Check for error message
      await expect(page.locator('.error-message, .alert-danger, [data-testid="error"]')).toBeVisible();
    });

    test('should validate required fields', async ({ page }) => {
      await page.goto('/login');
      
      // Try to submit empty form
      await page.click('[data-testid="login-button"], button[type="submit"], .login-btn');
      
      // Check for validation messages
      const emailValidation = page.locator('input[name="email"]:invalid, .email-error');
      const passwordValidation = page.locator('input[name="password"]:invalid, .password-error');
      
      await expect(emailValidation.or(passwordValidation)).toBeVisible();
    });
  });

  test.describe('Registration Functionality', () => {
    test('should register new user with valid data', async ({ page }) => {
      await page.goto('/register');
      
      const timestamp = Date.now();
      const testEmail = `test${timestamp}@example.com`;
      
      // Fill registration form
      await page.fill('[data-testid="name"], input[name="name"]', 'Test User');
      await page.fill('[data-testid="email"], input[name="email"]', testEmail);
      await page.fill('[data-testid="password"], input[name="password"]', 'Password123!');
      await page.fill('[data-testid="confirm-password"], input[name="confirmPassword"]', 'Password123!');
      
      // Submit form
      await page.click('[data-testid="register-button"], button[type="submit"], .register-btn');
      
      // Wait for success or redirect
      await expect(page.locator('.success-message, .alert-success')).toBeVisible({ timeout: 10000 });
    });

    test('should validate password confirmation', async ({ page }) => {
      await page.goto('/register');
      
      // Fill form with mismatched passwords
      await page.fill('[data-testid="name"], input[name="name"]', 'Test User');
      await page.fill('[data-testid="email"], input[name="email"]', 'test@example.com');
      await page.fill('[data-testid="password"], input[name="password"]', 'Password123!');
      await page.fill('[data-testid="confirm-password"], input[name="confirmPassword"]', 'DifferentPassword');
      
      // Submit form
      await page.click('[data-testid="register-button"], button[type="submit"], .register-btn');
      
      // Check for password mismatch error
      await expect(page.locator('.password-error, .error-message')).toBeVisible();
    });
  });

  test.describe('Logout Functionality', () => {
    test.use({ storageState: 'tests/auth/user-auth.json' });

    test('should logout successfully', async ({ page }) => {
      await page.goto('/dashboard');
      
      // Click logout button
      await page.click('[data-testid="logout"], .logout-btn, .user-menu .logout');
      
      // Verify redirect to login page
      await page.waitForURL(/login/, { timeout: 10000 });
      
      // Verify user is logged out
      await expect(page.locator('.login-form, [data-testid="login-form"]')).toBeVisible();
    });
  });

  test.describe('Protected Routes', () => {
    test('should redirect to login when accessing protected route without auth', async ({ page }) => {
      await page.goto('/dashboard');
      
      // Should be redirected to login
      await page.waitForURL(/login/, { timeout: 10000 });
      await expect(page.locator('.login-form, [data-testid="login-form"]')).toBeVisible();
    });

    test.use({ storageState: 'tests/auth/user-auth.json' });

    test('should access protected route when authenticated', async ({ page }) => {
      await page.goto('/dashboard');
      
      // Should stay on dashboard
      await expect(page).toHaveURL(/dashboard/);
      await expect(page.locator('.dashboard, [data-testid="dashboard"]')).toBeVisible();
    });
  });
});
