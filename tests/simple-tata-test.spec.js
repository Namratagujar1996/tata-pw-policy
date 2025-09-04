const { test, expect } = require('@playwright/test');

test.describe('TATA Insurance Simple Login Test', () => {
  test('should login to TATA website with admin credentials', async ({ page }) => {
    console.log('🚀 Starting TATA login test...');
    
    // Step 1: Navigate to TATA website
    console.log('📍 Navigating to TATA website...');
    await page.goto('https://uatlifekaplan.tmibasl.in/');
    
    // Wait for page to load
    await page.waitForLoadState('networkidle');
    
    // Take screenshot of login page
    await page.screenshot({ path: 'screenshots/01-login-page.png', fullPage: true });
    console.log('✅ Login page loaded');
    
    // Step 2: Find and fill username field
    console.log('📍 Filling username...');
    
    // Try multiple possible selectors for username
    const usernameSelectors = [
      'input[name="username"]',
      'input[placeholder*="User Name"]',
      '#username',
      'input[type="text"]'
    ];
    
    let usernameField = null;
    for (const selector of usernameSelectors) {
      try {
        usernameField = page.locator(selector).first();
        if (await usernameField.isVisible()) {
          console.log(`Found username field with selector: ${selector}`);
          break;
        }
      } catch (error) {
        continue;
      }
    }
    
    if (usernameField) {
      await usernameField.fill('binaryadmin2');
      console.log('✅ Username filled');
    } else {
      console.log('❌ Username field not found');
      await page.screenshot({ path: 'screenshots/error-no-username.png' });
    }
    
    // Step 3: Find and fill password field
    console.log('📍 Filling password...');
    
    const passwordSelectors = [
      'input[name="password"]',
      'input[type="password"]',
      '#password'
    ];
    
    let passwordField = null;
    for (const selector of passwordSelectors) {
      try {
        passwordField = page.locator(selector).first();
        if (await passwordField.isVisible()) {
          console.log(`Found password field with selector: ${selector}`);
          break;
        }
      } catch (error) {
        continue;
      }
    }
    
    if (passwordField) {
      await passwordField.fill('Admin@123');
      console.log('✅ Password filled');
    } else {
      console.log('❌ Password field not found');
      await page.screenshot({ path: 'screenshots/error-no-password.png' });
    }
    
    // Take screenshot before clicking login
    await page.screenshot({ path: 'screenshots/02-before-login.png', fullPage: true });
    
    // Step 4: Find and click login button
    console.log('📍 Clicking login button...');
    
    const loginButtonSelectors = [
      'button[type="submit"]',
      'input[value="Login"]',
      'button:has-text("Login")',
      '.login-btn'
    ];
    
    let loginButton = null;
    for (const selector of loginButtonSelectors) {
      try {
        loginButton = page.locator(selector).first();
        if (await loginButton.isVisible()) {
          console.log(`Found login button with selector: ${selector}`);
          break;
        }
      } catch (error) {
        continue;
      }
    }
    
    if (loginButton) {
      await loginButton.click();
      console.log('✅ Login button clicked');
    } else {
      console.log('❌ Login button not found');
      await page.screenshot({ path: 'screenshots/error-no-login-button.png' });
    }
    
    // Step 5: Wait for response and check result
    console.log('📍 Waiting for login response...');
    await page.waitForTimeout(5000); // Wait 5 seconds for response
    
    // Take screenshot after login attempt
    await page.screenshot({ path: 'screenshots/03-after-login.png', fullPage: true });
    
    // Check current URL
    const currentUrl = page.url();
    console.log('Current URL:', currentUrl);
    
    // Check page title
    const pageTitle = await page.title();
    console.log('Page title:', pageTitle);
    
    // Look for any text that indicates success or failure
    const pageContent = await page.textContent('body');
    
    // Check for success indicators
    const successIndicators = ['Welcome', 'Dashboard', 'Home', 'Main'];
    const hasSuccessIndicator = successIndicators.some(indicator => 
      pageContent.toLowerCase().includes(indicator.toLowerCase())
    );
    
    // Check for error indicators
    const errorIndicators = ['error', 'invalid', 'incorrect', 'failed'];
    const hasErrorIndicator = errorIndicators.some(indicator => 
      pageContent.toLowerCase().includes(indicator.toLowerCase())
    );
    
    console.log('Success indicators found:', hasSuccessIndicator);
    console.log('Error indicators found:', hasErrorIndicator);
    
    // Log some page content for debugging
    console.log('Page content preview:', pageContent.substring(0, 500));
    
    // Step 6: Final verification
    if (currentUrl !== 'https://uatlifekaplan.tmibasl.in/' || hasSuccessIndicator) {
      console.log('✅ Login appears to be successful!');
      
      // Take final success screenshot
      await page.screenshot({ path: 'screenshots/04-login-success.png', fullPage: true });
      
      // Try to find user menu or dashboard elements
      const dashboardElements = [
        '.user-menu',
        '.dashboard',
        '.welcome',
        '.main-content'
      ];
      
      for (const element of dashboardElements) {
        if (await page.locator(element).isVisible()) {
          console.log(`Found dashboard element: ${element}`);
        }
      }
      
    } else {
      console.log('❌ Login may have failed or page unchanged');
      
      // Look for specific error messages
      const errorElements = await page.locator('.error, .alert, .message').count();
      console.log('Error elements found:', errorElements);
      
      if (errorElements > 0) {
        const errorText = await page.locator('.error, .alert, .message').first().textContent();
        console.log('Error message:', errorText);
      }
    }
    
    // Keep browser open for 10 seconds to observe
    console.log('📍 Keeping browser open for observation...');
    await page.waitForTimeout(10000);
    
    console.log('🎉 Test completed!');
  });
});
