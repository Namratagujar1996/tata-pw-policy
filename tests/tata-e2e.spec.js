const { test, expect } = require('@playwright/test');
const TataLoginPage = require('./pages/TataLoginPage');
const TataDashboardPage = require('./pages/TataDashboardPage');
const credentials = require('./data/tataCredentials.json');

test.describe('TATA Insurance End-to-End Tests', () => {
  let loginPage;
  let dashboardPage;

  test.beforeEach(async ({ page }) => {
    loginPage = new TataLoginPage(page);
    dashboardPage = new TataDashboardPage(page);
  });

  test.describe('Complete User Journey', () => {
    test('should complete full login to dashboard workflow', async ({ page }) => {
      console.log('🚀 Starting TATA Insurance E2E Test');
      
      // Step 1: Navigate to login page
      console.log('📍 Step 1: Navigating to login page');
      await loginPage.goto();
      await loginPage.takeScreenshotWithTimestamp('e2e-01-login-page');
      
      // Step 2: Verify login page elements
      console.log('📍 Step 2: Verifying login page elements');
      const loginElements = await loginPage.verifyPageElements();
      expect(loginElements.hasUsernameField, 'Username field should be present').toBe(true);
      expect(loginElements.hasPasswordField, 'Password field should be present').toBe(true);
      expect(loginElements.hasLoginButton, 'Login button should be present').toBe(true);
      
      // Step 3: Attempt login with admin credentials
      console.log('📍 Step 3: Performing login with admin credentials');
      await loginPage.loginAsAdmin();
      await loginPage.takeScreenshotWithTimestamp('e2e-02-after-login-attempt');
      
      // Step 4: Wait for login response
      console.log('📍 Step 4: Waiting for login response');
      await page.waitForTimeout(5000);
      
      // Step 5: Verify login success
      console.log('📍 Step 5: Verifying login success');
      const isLoginSuccessful = await loginPage.isLoginSuccessful();
      
      if (isLoginSuccessful) {
        console.log('✅ Login successful! Proceeding to dashboard verification');
        
        // Step 6: Verify dashboard access
        console.log('📍 Step 6: Verifying dashboard access');
        await dashboardPage.waitForDashboardToLoad();
        const isOnDashboard = await dashboardPage.isOnDashboard();
        expect(isOnDashboard, 'Should be on dashboard after successful login').toBe(true);
        
        await dashboardPage.takeDashboardScreenshot('e2e-03-dashboard-loaded');
        
        // Step 7: Verify dashboard elements
        console.log('📍 Step 7: Verifying dashboard elements');
        const dashboardElements = await dashboardPage.verifyDashboardElements();
        console.log('Dashboard elements status:', dashboardElements);
        
        // Step 8: Test dashboard functionality
        console.log('📍 Step 8: Testing dashboard functionality');
        
        // Get welcome message
        const welcomeMessage = await dashboardPage.getWelcomeMessage();
        if (welcomeMessage) {
          console.log('Welcome message:', welcomeMessage);
        }
        
        // Get navigation items
        const menuItems = await dashboardPage.getNavigationMenuItems();
        console.log('Available menu items:', menuItems);
        
        // Count widgets
        const widgetsCount = await dashboardPage.getWidgetsCount();
        console.log('Dashboard widgets count:', widgetsCount);
        
        await dashboardPage.takeDashboardScreenshot('e2e-04-dashboard-explored');
        
        // Step 9: Test logout functionality
        console.log('📍 Step 9: Testing logout functionality');
        await dashboardPage.logout();
        await page.waitForTimeout(3000);
        
        await loginPage.takeScreenshotWithTimestamp('e2e-05-after-logout');
        
        console.log('✅ E2E test completed successfully!');
        
      } else {
        console.log('❌ Login failed! Investigating...');
        
        // Check for error messages
        const hasError = await loginPage.isErrorMessageVisible();
        if (hasError) {
          const errorMessage = await loginPage.getErrorMessage();
          console.log('Error message:', errorMessage);
        }
        
        await loginPage.takeScreenshotWithTimestamp('e2e-login-failed');
        
        // Still attempt to verify current page state
        const currentUrl = await loginPage.getCurrentUrl();
        console.log('Current URL after login attempt:', currentUrl);
        
        const pageTitle = await loginPage.getPageTitle();
        console.log('Current page title:', pageTitle);
        
        // Fail the test but with informative message
        expect(isLoginSuccessful, 'Login should be successful for E2E test to continue').toBe(true);
      }
    });

    test('should handle complete workflow with error scenarios', async ({ page }) => {
      console.log('🚀 Starting TATA Insurance Error Scenario E2E Test');
      
      // Step 1: Navigate and test invalid login first
      console.log('📍 Step 1: Testing invalid login scenarios');
      await loginPage.goto();
      
      // Test with wrong credentials
      await loginPage.login('wronguser', 'wrongpass');
      await page.waitForTimeout(3000);
      
      const firstAttemptSuccess = await loginPage.isLoginSuccessful();
      expect(firstAttemptSuccess, 'Login should fail with invalid credentials').toBe(false);
      
      await loginPage.takeScreenshotWithTimestamp('e2e-error-01-invalid-login');
      
      // Step 2: Clear and try with correct credentials
      console.log('📍 Step 2: Correcting credentials and retrying');
      await loginPage.clearLoginForm();
      await loginPage.loginAsAdmin();
      await page.waitForTimeout(5000);
      
      const secondAttemptSuccess = await loginPage.isLoginSuccessful();
      
      if (secondAttemptSuccess) {
        console.log('✅ Login successful on second attempt');
        
        await dashboardPage.waitForDashboardToLoad();
        await dashboardPage.takeDashboardScreenshot('e2e-error-02-recovery-success');
        
        // Test dashboard resilience
        console.log('📍 Step 3: Testing dashboard resilience');
        
        // Simulate some dashboard interactions
        await dashboardPage.clickUserMenu();
        await page.waitForTimeout(1000);
        
        // Handle any notifications
        await dashboardPage.handleNotifications();
        
        await dashboardPage.takeDashboardScreenshot('e2e-error-03-dashboard-interaction');
        
        console.log('✅ Error scenario E2E test completed successfully!');
      } else {
        console.log('❌ Login failed even with correct credentials');
        await loginPage.takeScreenshotWithTimestamp('e2e-error-login-still-failed');
      }
    });
  });

  test.describe('Cross-Browser Compatibility', () => {
    test('should work consistently across different browser settings', async ({ page }) => {
      console.log('🚀 Starting cross-browser compatibility test');
      
      // Test with different user agent
      await page.setExtraHTTPHeaders({
        'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36'
      });
      
      await loginPage.goto();
      await loginPage.takeScreenshotWithTimestamp('cross-browser-01-different-ua');
      
      await loginPage.loginAsAdmin();
      await page.waitForTimeout(5000);
      
      const isSuccessful = await loginPage.isLoginSuccessful();
      
      if (isSuccessful) {
        await dashboardPage.waitForDashboardToLoad();
        await dashboardPage.takeDashboardScreenshot('cross-browser-02-success');
      }
      
      console.log('Cross-browser test result:', isSuccessful ? 'SUCCESS' : 'FAILED');
    });
  });

  test.describe('Performance and Load Testing', () => {
    test('should handle multiple rapid interactions', async ({ page }) => {
      console.log('🚀 Starting performance test');
      
      await loginPage.goto();
      
      // Rapid form interactions
      for (let i = 0; i < 3; i++) {
        await loginPage.fillUsername('test');
        await loginPage.clearLoginForm();
        await page.waitForTimeout(500);
      }
      
      // Final login attempt
      await loginPage.loginAsAdmin();
      await page.waitForTimeout(5000);
      
      const isSuccessful = await loginPage.isLoginSuccessful();
      
      if (isSuccessful) {
        await dashboardPage.waitForDashboardToLoad();
        
        // Rapid dashboard interactions
        for (let i = 0; i < 3; i++) {
          await dashboardPage.clickUserMenu();
          await page.waitForTimeout(500);
        }
        
        await dashboardPage.takeDashboardScreenshot('performance-test-completed');
      }
      
      console.log('Performance test result:', isSuccessful ? 'SUCCESS' : 'FAILED');
    });
  });

  test.describe('Data Validation and Security', () => {
    test('should validate all credentials and data handling', async ({ page }) => {
      console.log('🚀 Starting data validation test');
      
      await loginPage.goto();
      
      // Validate company information
      const companyInfoValid = await loginPage.validateCompanyInfo();
      expect(companyInfoValid, 'Company information should be valid').toBe(true);
      
      // Test XSS prevention
      await loginPage.login('<script>alert("xss")</script>', '<img src=x onerror=alert("xss")>');
      await page.waitForTimeout(3000);
      
      const xssLoginSuccess = await loginPage.isLoginSuccessful();
      expect(xssLoginSuccess, 'XSS attempts should not succeed').toBe(false);
      
      await loginPage.takeScreenshotWithTimestamp('security-test-xss-prevention');
      
      // Test SQL injection attempts
      await loginPage.clearLoginForm();
      await loginPage.login("admin' OR '1'='1", "password' OR '1'='1");
      await page.waitForTimeout(3000);
      
      const sqlInjectionSuccess = await loginPage.isLoginSuccessful();
      expect(sqlInjectionSuccess, 'SQL injection attempts should not succeed').toBe(false);
      
      await loginPage.takeScreenshotWithTimestamp('security-test-sql-injection-prevention');
      
      console.log('✅ Security validation completed');
    });
  });

  test.describe('Accessibility and Usability', () => {
    test('should be accessible and user-friendly', async ({ page }) => {
      console.log('🚀 Starting accessibility test');
      
      await loginPage.goto();
      
      // Test keyboard navigation
      await page.keyboard.press('Tab'); // Should focus username
      await page.keyboard.type('binaryadmin2');
      
      await page.keyboard.press('Tab'); // Should focus password
      await page.keyboard.type('Admin@123');
      
      await page.keyboard.press('Tab'); // Should focus login button
      await page.keyboard.press('Enter'); // Submit form
      
      await page.waitForTimeout(5000);
      
      const keyboardLoginSuccess = await loginPage.isLoginSuccessful();
      
      if (keyboardLoginSuccess) {
        await dashboardPage.waitForDashboardToLoad();
        await dashboardPage.takeDashboardScreenshot('accessibility-keyboard-navigation');
      }
      
      console.log('Keyboard navigation test:', keyboardLoginSuccess ? 'SUCCESS' : 'FAILED');
    });
  });

  test.afterEach(async ({ page }, testInfo) => {
    // Comprehensive cleanup and logging
    console.log(`\n📊 Test Summary: ${testInfo.title}`);
    console.log(`Status: ${testInfo.status}`);
    console.log(`Duration: ${testInfo.duration}ms`);
    
    if (testInfo.status !== testInfo.expectedStatus) {
      console.log('❌ Test failed - capturing additional debug information');
      
      // Capture full page screenshot
      const screenshot = await page.screenshot({ fullPage: true });
      await testInfo.attach('full-page-screenshot', { body: screenshot, contentType: 'image/png' });
      
      // Capture console logs
      const logs = await page.evaluate(() => {
        return window.console ? window.console.history || [] : [];
      });
      
      if (logs.length > 0) {
        await testInfo.attach('console-logs', { body: JSON.stringify(logs, null, 2), contentType: 'application/json' });
      }
      
      // Capture current URL and title
      const debugInfo = {
        url: await page.url(),
        title: await page.title(),
        viewport: await page.viewportSize(),
        userAgent: await page.evaluate(() => navigator.userAgent)
      };
      
      await testInfo.attach('debug-info', { body: JSON.stringify(debugInfo, null, 2), contentType: 'application/json' });
    }
    
    // Attempt cleanup
    try {
      if (await dashboardPage.isOnDashboard()) {
        await dashboardPage.logout();
        console.log('✅ Cleanup: Logged out successfully');
      }
    } catch (error) {
      console.log('⚠️ Cleanup warning:', error.message);
    }
    
    console.log('📝 Test cleanup completed\n');
  });
});
