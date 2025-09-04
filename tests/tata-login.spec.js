const { test, expect } = require('@playwright/test');
const TataLoginPage = require('./pages/TataLoginPage');
const TataDashboardPage = require('./pages/TataDashboardPage');
const credentials = require('./data/tataCredentials.json');

test.describe('TATA Insurance Login Tests', () => {
  let loginPage;
  let dashboardPage;

  test.beforeEach(async ({ page }) => {
    loginPage = new TataLoginPage(page);
    dashboardPage = new TataDashboardPage(page);
    
    // Navigate to login page
    await loginPage.goto();
  });

  test.describe('Login Page Verification', () => {
    test('should load login page with all required elements', async ({ page }) => {
      // Verify page title
      const title = await loginPage.getPageTitle();
      expect(title).toBeTruthy();

      // Verify essential page elements
      const elements = await loginPage.verifyPageElements();
      
      expect(elements.hasUsernameField, 'Username field should be present').toBe(true);
      expect(elements.hasPasswordField, 'Password field should be present').toBe(true);
      expect(elements.hasLoginButton, 'Login button should be present').toBe(true);
      expect(elements.hasWelcomeText, 'Welcome text should be present').toBe(true);

      // Take screenshot for verification
      await loginPage.takeScreenshotWithTimestamp('login-page-loaded');
    });

    test('should display correct company information', async ({ page }) => {
      const isValidCompanyInfo = await loginPage.validateCompanyInfo();
      expect(isValidCompanyInfo, 'Company information should be correctly displayed').toBe(true);
    });

    test('should have working forgot password link', async ({ page }) => {
      await loginPage.clickForgotPassword();
      
      // Wait for navigation or modal
      await page.waitForTimeout(2000);
      
      // Take screenshot to verify forgot password action
      await loginPage.takeScreenshotWithTimestamp('forgot-password-clicked');
    });
  });

  test.describe('Valid Login Tests', () => {
    test('should login successfully with admin credentials', async ({ page }) => {
      // Perform login
      await loginPage.loginAsAdmin();
      
      // Wait for login process to complete
      await page.waitForTimeout(3000);
      
      // Verify login success
      const isLoginSuccessful = await loginPage.isLoginSuccessful();
      expect(isLoginSuccessful, 'Login should be successful with admin credentials').toBe(true);
      
      // If login successful, verify dashboard
      if (isLoginSuccessful) {
        await dashboardPage.waitForDashboardToLoad();
        const isOnDashboard = await dashboardPage.isOnDashboard();
        expect(isOnDashboard, 'Should be redirected to dashboard after login').toBe(true);
        
        // Take screenshot of successful login
        await dashboardPage.takeDashboardScreenshot('successful-login');
      } else {
        // Take screenshot of login failure for debugging
        await loginPage.takeScreenshotWithTimestamp('login-failed');
        
        // Check for error messages
        const hasError = await loginPage.isErrorMessageVisible();
        if (hasError) {
          const errorMessage = await loginPage.getErrorMessage();
          console.log('Login error message:', errorMessage);
        }
      }
    });

    test('should handle login with manual credentials', async ({ page }) => {
      const adminUser = credentials.users.admin;
      
      // Manual login steps for better control
      await loginPage.fillUsername(adminUser.username);
      await loginPage.fillPassword(adminUser.password);
      
      // Take screenshot before clicking login
      await loginPage.takeScreenshotWithTimestamp('before-login-click');
      
      await loginPage.clickLogin();
      
      // Wait and verify
      await page.waitForTimeout(5000);
      
      const isSuccessful = await loginPage.isLoginSuccessful();
      
      if (isSuccessful) {
        await dashboardPage.waitForDashboardToLoad();
        await dashboardPage.takeDashboardScreenshot('manual-login-success');
      } else {
        await loginPage.takeScreenshotWithTimestamp('manual-login-failed');
      }
      
      expect(isSuccessful, 'Manual login should be successful').toBe(true);
    });
  });

  test.describe('Invalid Login Tests', () => {
    test('should fail with invalid credentials', async ({ page }) => {
      const testResults = await loginPage.testInvalidCredentials();
      
      // Verify each invalid login attempt failed as expected
      for (const result of testResults) {
        expect(result.passed, `${result.testCase} should fail`).toBe(true);
        console.log(`✓ ${result.testCase}: ${result.passed ? 'PASSED' : 'FAILED'}`);
      }
      
      // Take screenshot of final state
      await loginPage.takeScreenshotWithTimestamp('invalid-credentials-tested');
    });

    test('should show error message for wrong password', async ({ page }) => {
      await loginPage.login('binaryadmin2', 'WrongPassword123');
      
      await page.waitForTimeout(3000);
      
      const isSuccessful = await loginPage.isLoginSuccessful();
      const hasError = await loginPage.isErrorMessageVisible();
      
      expect(isSuccessful, 'Login should fail with wrong password').toBe(false);
      
      if (hasError) {
        const errorMessage = await loginPage.getErrorMessage();
        console.log('Error message for wrong password:', errorMessage);
      }
      
      await loginPage.takeScreenshotWithTimestamp('wrong-password-error');
    });

    test('should handle empty credentials', async ({ page }) => {
      await loginPage.login('', '');
      
      await page.waitForTimeout(2000);
      
      const isSuccessful = await loginPage.isLoginSuccessful();
      expect(isSuccessful, 'Login should fail with empty credentials').toBe(false);
      
      await loginPage.takeScreenshotWithTimestamp('empty-credentials');
    });
  });

  test.describe('Login Form Interactions', () => {
    test('should clear and refill login form', async ({ page }) => {
      // Fill form first time
      await loginPage.fillUsername('testuser');
      await loginPage.fillPassword('testpass');
      
      // Clear form
      await loginPage.clearLoginForm();
      
      // Verify form is cleared
      const usernameValue = await page.inputValue(loginPage.selectors.usernameField);
      const passwordValue = await page.inputValue(loginPage.selectors.passwordField);
      
      expect(usernameValue, 'Username field should be empty after clear').toBe('');
      expect(passwordValue, 'Password field should be empty after clear').toBe('');
      
      // Refill with correct credentials
      await loginPage.loginAsAdmin();
      
      await page.waitForTimeout(3000);
      const isSuccessful = await loginPage.isLoginSuccessful();
      
      if (isSuccessful) {
        await dashboardPage.takeDashboardScreenshot('form-clear-refill-success');
      }
    });

    test('should handle special characters in credentials', async ({ page }) => {
      // Test with special characters
      await loginPage.login('admin@test.com', 'Pass@123#$%');
      
      await page.waitForTimeout(3000);
      
      const isSuccessful = await loginPage.isLoginSuccessful();
      expect(isSuccessful, 'Login should handle special characters').toBe(false);
      
      await loginPage.takeScreenshotWithTimestamp('special-characters-test');
    });
  });

  test.describe('Message Dialogs and Notifications', () => {
    test('should handle data saved messages', async ({ page }) => {
      // Login first
      await loginPage.loginAsAdmin();
      await page.waitForTimeout(3000);
      
      // Check for data saved message
      const hasDataSavedMessage = await loginPage.isDataSavedMessageVisible();
      
      if (hasDataSavedMessage) {
        await loginPage.handleMessageDialog();
        await loginPage.takeScreenshotWithTimestamp('data-saved-message-handled');
      }
      
      // Continue with dashboard verification
      if (await loginPage.isLoginSuccessful()) {
        await dashboardPage.waitForDashboardToLoad();
        await dashboardPage.handleNotifications();
      }
    });
  });

  test.describe('Browser and Network Conditions', () => {
    test('should handle slow network conditions', async ({ page }) => {
      // Simulate slow network
      await page.route('**/*', route => {
        setTimeout(() => route.continue(), 1000); // 1 second delay
      });
      
      await loginPage.loginAsAdmin();
      
      // Increase wait time for slow network
      await page.waitForTimeout(8000);
      
      const isSuccessful = await loginPage.isLoginSuccessful();
      
      if (isSuccessful) {
        await dashboardPage.waitForDashboardToLoad();
        await dashboardPage.takeDashboardScreenshot('slow-network-login');
      } else {
        await loginPage.takeScreenshotWithTimestamp('slow-network-failed');
      }
    });

    test('should work with different viewport sizes', async ({ page }) => {
      // Test mobile viewport
      await page.setViewportSize({ width: 375, height: 667 });
      await page.reload();
      
      await loginPage.waitForLoginPageToLoad();
      await loginPage.takeScreenshotWithTimestamp('mobile-viewport-login');
      
      await loginPage.loginAsAdmin();
      await page.waitForTimeout(3000);
      
      const isSuccessful = await loginPage.isLoginSuccessful();
      
      if (isSuccessful) {
        await dashboardPage.takeDashboardScreenshot('mobile-viewport-dashboard');
      }
      
      // Test tablet viewport
      await page.setViewportSize({ width: 768, height: 1024 });
      await page.reload();
      
      await loginPage.waitForLoginPageToLoad();
      await loginPage.takeScreenshotWithTimestamp('tablet-viewport-login');
    });
  });

  test.afterEach(async ({ page }, testInfo) => {
    // Take screenshot on test failure
    if (testInfo.status !== testInfo.expectedStatus) {
      const screenshot = await page.screenshot();
      await testInfo.attach('screenshot', { body: screenshot, contentType: 'image/png' });
    }
    
    // Logout if on dashboard
    try {
      if (await dashboardPage.isOnDashboard()) {
        await dashboardPage.logout();
      }
    } catch (error) {
      console.log('Logout cleanup error:', error.message);
    }
  });
});
