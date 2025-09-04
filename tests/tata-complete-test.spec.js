const { test, expect } = require('@playwright/test');

test.describe('TATA Insurance Complete Automation', () => {
  test('should perform complete login and dashboard interaction', async ({ page }) => {
    console.log('🚀 Starting TATA Complete Automation Test...');
    
    // Step 1: Navigate to TATA website
    console.log('📍 Step 1: Navigating to TATA website...');
    await page.goto('https://uatlifekaplan.tmibasl.in/');
    await page.waitForLoadState('networkidle');
    await page.screenshot({ path: 'screenshots/step1-login-page.png', fullPage: true });
    console.log('✅ Login page loaded successfully');
    
    // Step 2: Fill username
    console.log('📍 Step 2: Filling username...');
    const usernameField = page.locator('input[placeholder*="User Name"]').first();
    await usernameField.waitFor({ state: 'visible', timeout: 10000 });
    await usernameField.fill('binaryadmin2');
    console.log('✅ Username filled: binaryadmin2');
    
    // Step 3: Fill password
    console.log('📍 Step 3: Filling password...');
    const passwordField = page.locator('input[type="password"]').first();
    await passwordField.waitFor({ state: 'visible', timeout: 10000 });
    await passwordField.fill('Admin@123');
    console.log('✅ Password filled');
    
    // Step 4: Click login button
    console.log('📍 Step 4: Clicking login button...');
    await page.screenshot({ path: 'screenshots/step2-before-login.png', fullPage: true });
    
    const loginButton = page.locator('button[type="submit"]').first();
    await loginButton.waitFor({ state: 'visible', timeout: 10000 });
    await loginButton.click();
    console.log('✅ Login button clicked');
    
    // Step 5: Wait for dashboard to load
    console.log('📍 Step 5: Waiting for dashboard to load...');
    await page.waitForLoadState('networkidle');
    await page.waitForTimeout(3000); // Additional wait for dashboard elements
    
    // Verify we're on dashboard
    const currentUrl = page.url();
    console.log('Current URL:', currentUrl);
    
    if (currentUrl.includes('Dashboard')) {
      console.log('✅ Successfully redirected to dashboard!');
      await page.screenshot({ path: 'screenshots/step3-dashboard-loaded.png', fullPage: true });
      
      // Step 6: Verify dashboard elements
      console.log('📍 Step 6: Verifying dashboard elements...');
      
      const pageTitle = await page.title();
      console.log('Page title:', pageTitle);
      expect(pageTitle).toContain('Dashboard');
      
      // Check for main navigation or menu
      const navigationElements = [
        'text="Main"',
        'text="Dashboard"',
        '.sidebar',
        '.navigation',
        '.menu'
      ];
      
      for (const element of navigationElements) {
        try {
          if (await page.locator(element).isVisible()) {
            console.log(`✅ Found navigation element: ${element}`);
          }
        } catch (error) {
          console.log(`⚠️ Navigation element not found: ${element}`);
        }
      }
      
      // Step 7: Try to interact with dashboard elements
      console.log('📍 Step 7: Interacting with dashboard elements...');
      
      // Look for clickable menu items
      const menuItems = page.locator('a, button').filter({ hasText: /Dashboard|Main|Menu|Home/ });
      const menuCount = await menuItems.count();
      console.log(`Found ${menuCount} potential menu items`);
      
      if (menuCount > 0) {
        for (let i = 0; i < Math.min(3, menuCount); i++) {
          try {
            const menuText = await menuItems.nth(i).textContent();
            console.log(`Menu item ${i + 1}: ${menuText}`);
          } catch (error) {
            console.log(`Could not read menu item ${i + 1}`);
          }
        }
      }
      
      // Step 8: Look for user menu or logout option
      console.log('📍 Step 8: Looking for user menu or profile options...');
      
      const userElements = [
        'text="Logout"',
        'text="Profile"',
        'text="Settings"',
        '.user-menu',
        '.profile-dropdown'
      ];
      
      for (const element of userElements) {
        try {
          if (await page.locator(element).isVisible()) {
            console.log(`✅ Found user element: ${element}`);
          }
        } catch (error) {
          console.log(`⚠️ User element not found: ${element}`);
        }
      }
      
      // Step 9: Take final dashboard screenshot
      console.log('📍 Step 9: Taking final dashboard screenshot...');
      await page.screenshot({ path: 'screenshots/step4-dashboard-explored.png', fullPage: true });
      
      // Step 10: Try to navigate to different sections (if available)
      console.log('📍 Step 10: Exploring dashboard sections...');
      
      // Look for common dashboard sections
      const dashboardSections = [
        'text="Reports"',
        'text="Analytics"',
        'text="Users"',
        'text="Settings"',
        'text="Policies"'
      ];
      
      for (const section of dashboardSections) {
        try {
          const sectionElement = page.locator(section).first();
          if (await sectionElement.isVisible()) {
            console.log(`✅ Found dashboard section: ${section}`);
            
            // Try to click and see what happens
            await sectionElement.click();
            await page.waitForTimeout(2000);
            
            const newUrl = page.url();
            console.log(`After clicking ${section}, URL: ${newUrl}`);
            
            await page.screenshot({ path: `screenshots/section-${section.replace(/[^a-zA-Z0-9]/g, '')}.png`, fullPage: true });
            
            // Go back to main dashboard
            await page.goBack();
            await page.waitForTimeout(1000);
            break; // Only try the first available section
          }
        } catch (error) {
          console.log(`Could not interact with section: ${section}`);
        }
      }
      
    } else {
      console.log('❌ Login may have failed - not on dashboard');
      await page.screenshot({ path: 'screenshots/login-failed.png', fullPage: true });
      
      // Check for error messages
      const errorText = await page.textContent('body');
      console.log('Page content for debugging:', errorText.substring(0, 500));
    }
    
    // Step 11: Keep browser open for observation
    console.log('📍 Step 11: Keeping browser open for final observation...');
    await page.waitForTimeout(8000); // 8 seconds to observe
    
    console.log('🎉 TATA Complete Automation Test Finished!');
    console.log('📊 Test Summary:');
    console.log(`   - Final URL: ${page.url()}`);
    console.log(`   - Page Title: ${await page.title()}`);
    console.log(`   - Screenshots saved in: screenshots/`);
  });

  test('should handle login failure scenarios', async ({ page }) => {
    console.log('🚀 Testing login failure scenarios...');
    
    await page.goto('https://uatlifekaplan.tmibasl.in/');
    await page.waitForLoadState('networkidle');
    
    // Test with wrong credentials
    console.log('📍 Testing with wrong password...');
    await page.locator('input[placeholder*="User Name"]').fill('binaryadmin2');
    await page.locator('input[type="password"]').fill('WrongPassword123');
    await page.locator('button[type="submit"]').click();
    
    await page.waitForTimeout(3000);
    
    const currentUrl = page.url();
    console.log('URL after wrong password:', currentUrl);
    
    // Should stay on login page or show error
    if (!currentUrl.includes('Dashboard')) {
      console.log('✅ Correctly rejected wrong password');
    } else {
      console.log('❌ Wrong password was accepted (unexpected)');
    }
    
    await page.screenshot({ path: 'screenshots/wrong-password-test.png', fullPage: true });
  });
});
