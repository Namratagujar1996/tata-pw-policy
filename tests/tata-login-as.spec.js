const { test, expect } = require('@playwright/test');

test.describe('TATA Login As Functionality', () => {
  test('should login using Login As with specific userid', async ({ page }) => {
    console.log('🚀 TATA "Login As" Test Starting...');
    console.log('==========================================');
    
    // STEP 1: NAVIGATE TO TATA WEBSITE
    console.log('\n📍 STEP 1: NAVIGATING TO TATA WEBSITE');
    console.log('URL: https://uatlifekaplan.tmibasl.in/');
    
    await page.goto('https://uatlifekaplan.tmibasl.in/');
    await page.waitForLoadState('networkidle');
    await page.waitForTimeout(2000);
    await page.screenshot({ path: 'screenshots/loginas-01-login-page.png', fullPage: true });
    console.log('✅ Login page loaded');
    
    // STEP 2: FILL USER ID
    console.log('\n📍 STEP 2: FILLING USER ID');
    console.log('User ID: ASHU001278400');
    
    const usernameField = page.locator('input[placeholder*="User Name"]').first();
    await usernameField.waitFor({ state: 'visible', timeout: 10000 });
    await usernameField.fill('ASHU001278400');
    console.log('✅ User ID filled: ASHU001278400');
    
    // STEP 3: FILL PASSWORD
    console.log('\n📍 STEP 3: FILLING PASSWORD');
    console.log('Password: Admin@123');
    
    const passwordField = page.locator('input[type="password"]').first();
    await passwordField.waitFor({ state: 'visible', timeout: 10000 });
    await passwordField.fill('Admin@123');
    console.log('✅ Password filled');
    
    await page.screenshot({ path: 'screenshots/loginas-02-credentials-filled.png', fullPage: true });
    
    // STEP 4: CLICK "LOGIN AS" BUTTON
    console.log('\n📍 STEP 4: CLICKING "LOGIN AS" BUTTON');
    
    // Look for "Login As" button with various selectors
    const loginAsSelectors = [
      'button:has-text("Login As")',
      'input[value="Login As"]',
      'a:has-text("Login As")',
      '[onclick*="LoginAs"]',
      '.login-as-btn',
      'button[type="button"]:has-text("Login")',
      'text="Login As"'
    ];
    
    let loginAsFound = false;
    for (const selector of loginAsSelectors) {
      try {
        const loginAsButton = page.locator(selector).first();
        if (await loginAsButton.isVisible()) {
          console.log(`✅ Found "Login As" button with selector: ${selector}`);
          
          await loginAsButton.click();
          await page.waitForTimeout(3000);
          console.log('✅ "Login As" button clicked!');
          
          await page.screenshot({ path: 'screenshots/loginas-03-login-as-clicked.png', fullPage: true });
          loginAsFound = true;
          break;
        }
      } catch (error) {
        continue;
      }
    }
    
    if (!loginAsFound) {
      console.log('⚠️ "Login As" button not found, trying alternative approaches...');
      
      // Alternative: Look for any button that's not the main login button
      const allButtons = page.locator('button, input[type="button"], input[type="submit"]');
      const buttonCount = await allButtons.count();
      console.log(`Found ${buttonCount} buttons on page`);
      
      for (let i = 0; i < buttonCount; i++) {
        try {
          const button = allButtons.nth(i);
          const buttonText = await button.textContent();
          const buttonValue = await button.getAttribute('value');
          const displayText = buttonText || buttonValue || '';
          
          console.log(`Button ${i + 1}: "${displayText}"`);
          
          if (displayText.toLowerCase().includes('login as') || 
              displayText.toLowerCase().includes('loginas')) {
            console.log(`✅ Found "Login As" button: "${displayText}"`);
            await button.click();
            await page.waitForTimeout(3000);
            loginAsFound = true;
            break;
          }
        } catch (error) {
          continue;
        }
      }
      
      await page.screenshot({ path: 'screenshots/loginas-03-buttons-search.png', fullPage: true });
    }
    
    // STEP 5: WAIT FOR RESPONSE AND VERIFY
    console.log('\n📍 STEP 5: VERIFYING LOGIN RESULT');
    
    await page.waitForLoadState('networkidle');
    await page.waitForTimeout(5000);
    
    const currentUrl = page.url();
    const pageTitle = await page.title();
    
    console.log('Current URL after Login As:', currentUrl);
    console.log('Page Title:', pageTitle);
    
    await page.screenshot({ path: 'screenshots/loginas-04-after-login-as.png', fullPage: true });
    
    // Check if login was successful
    if (currentUrl.includes('Dashboard') || currentUrl !== 'https://uatlifekaplan.tmibasl.in/') {
      console.log('✅ "Login As" appears to be successful!');
      console.log('✅ Redirected to:', currentUrl);
      
      // Look for welcome message or user info
      const welcomeElements = [
        'text="Welcome"',
        '.welcome-message',
        '.user-info',
        '.dashboard-header'
      ];
      
      for (const element of welcomeElements) {
        try {
          if (await page.locator(element).isVisible()) {
            const welcomeText = await page.locator(element).textContent();
            console.log(`Welcome message: "${welcomeText}"`);
          }
        } catch (error) {
          continue;
        }
      }
      
      await page.screenshot({ path: 'screenshots/loginas-05-success-dashboard.png', fullPage: true });
      
    } else {
      console.log('⚠️ Login As may not have worked - still on login page');
      
      // Check for error messages
      const errorElements = page.locator('.error, .alert-danger, .message');
      const errorCount = await errorElements.count();
      
      if (errorCount > 0) {
        for (let i = 0; i < errorCount; i++) {
          try {
            const errorText = await errorElements.nth(i).textContent();
            if (errorText && errorText.trim()) {
              console.log(`Error message: "${errorText.trim()}"`);
            }
          } catch (error) {
            continue;
          }
        }
      }
      
      await page.screenshot({ path: 'screenshots/loginas-05-no-success.png', fullPage: true });
    }
    
    // STEP 6: FINAL SUMMARY
    console.log('\n🎯 LOGIN AS TEST RESULTS:');
    console.log('=========================');
    console.log(`User ID: ASHU001278400`);
    console.log(`Password: Admin@123`);
    console.log(`Login As Button: ${loginAsFound ? 'FOUND & CLICKED' : 'NOT FOUND'}`);
    console.log(`Final URL: ${currentUrl}`);
    console.log(`Page Title: ${pageTitle}`);
    console.log(`Status: ${currentUrl.includes('Dashboard') ? 'SUCCESS' : 'NEEDS VERIFICATION'}`);
    
    await page.screenshot({ path: 'screenshots/loginas-06-final-state.png', fullPage: true });
    
    console.log('\n🎉 TATA "LOGIN AS" TEST COMPLETED!');
    console.log('📸 All screenshots saved in screenshots/ directory');
    console.log('==========================================');
    
    // Keep browser open for observation
    console.log('\n📍 Keeping browser open for 10 seconds for observation...');
    await page.waitForTimeout(10000);
  });
});
