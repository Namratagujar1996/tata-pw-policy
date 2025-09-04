const { test, expect } = require('@playwright/test');

test.describe('TATA ASHU Login - Final Test', () => {
  test('should successfully login with ASHU001278400 and verify dashboard access', async ({ page }) => {
    console.log('🚀 TATA ASHU001278400 Final Login Test');
    console.log('==========================================');
    
    // STEP 1: LOGIN WITH ASHU CREDENTIALS
    console.log('\n📍 STEP 1: LOGGING IN WITH ASHU001278400');
    console.log('User ID: ASHU001278400');
    console.log('Password: Admin@123');
    
    await page.goto('https://uatlifekaplan.tmibasl.in/');
    await page.waitForLoadState('networkidle');
    await page.waitForTimeout(2000);
    
    // Fill credentials
    await page.locator('input[placeholder*="User Name"]').fill('ASHU001278400');
    await page.locator('input[type="password"]').fill('Admin@123');
    
    await page.screenshot({ path: 'screenshots/ashu-01-credentials.png', fullPage: true });
    console.log('✅ Credentials filled');
    
    // Click Login button
    const loginButton = page.locator('button:has-text("Login")').first();
    await loginButton.click();
    console.log('✅ Login button clicked');
    
    // STEP 2: WAIT FOR DASHBOARD TO LOAD
    console.log('\n📍 STEP 2: WAITING FOR DASHBOARD TO LOAD');
    
    await page.waitForLoadState('networkidle');
    await page.waitForTimeout(5000); // Give extra time for dashboard to fully load
    
    const currentUrl = page.url();
    const pageTitle = await page.title();
    
    console.log('Current URL:', currentUrl);
    console.log('Page Title:', pageTitle);
    
    await page.screenshot({ path: 'screenshots/ashu-02-after-login.png', fullPage: true });
    
    // STEP 3: VERIFY DASHBOARD ACCESS
    console.log('\n📍 STEP 3: VERIFYING DASHBOARD ACCESS');
    
    if (currentUrl.includes('dashboard') || currentUrl.includes('TMIBASLAPP')) {
      console.log('✅ SUCCESS! Dashboard URL detected');
      console.log('✅ Login with ASHU001278400 was successful!');
      
      // Wait for dashboard elements to load
      await page.waitForTimeout(3000);
      
      // Take screenshot of the dashboard
      await page.screenshot({ path: 'screenshots/ashu-03-dashboard-loaded.png', fullPage: true });
      
      // STEP 4: EXPLORE DASHBOARD FEATURES
      console.log('\n📍 STEP 4: EXPLORING DASHBOARD FEATURES');
      
      // Look for navigation or menu elements
      const navElements = [
        '.navbar',
        '.sidebar',
        '.menu',
        '.navigation',
        '[role="navigation"]',
        '.header',
        '.top-bar'
      ];
      
      for (const element of navElements) {
        try {
          const count = await page.locator(element).count();
          if (count > 0) {
            console.log(`✅ Found ${count} ${element} navigation element(s)`);
          }
        } catch (error) {
          continue;
        }
      }
      
      // Look for user information
      const userElements = [
        '.user-info',
        '.profile',
        '.username',
        '.welcome',
        '[class*="user"]',
        '[class*="profile"]'
      ];
      
      for (const element of userElements) {
        try {
          const userElement = page.locator(element).first();
          if (await userElement.isVisible()) {
            const userText = await userElement.textContent();
            if (userText && userText.trim()) {
              console.log(`User info found: "${userText.trim()}"`);
            }
          }
        } catch (error) {
          continue;
        }
      }
      
      // Check for dashboard widgets or content
      const contentElements = [
        '.widget',
        '.card',
        '.panel',
        '.dashboard-item',
        '.content',
        '.main-content'
      ];
      
      for (const element of contentElements) {
        try {
          const count = await page.locator(element).count();
          if (count > 0) {
            console.log(`✅ Found ${count} ${element} content element(s)`);
          }
        } catch (error) {
          continue;
        }
      }
      
      await page.screenshot({ path: 'screenshots/ashu-04-dashboard-explored.png', fullPage: true });
      
      // STEP 5: TEST DASHBOARD FUNCTIONALITY
      console.log('\n📍 STEP 5: TESTING DASHBOARD FUNCTIONALITY');
      
      // Look for clickable menu items or buttons
      const clickableItems = page.locator('a, button, [role="button"]');
      const clickableCount = await clickableItems.count();
      console.log(`Found ${clickableCount} clickable elements on dashboard`);
      
      // Try to click on some dashboard elements (first few safe ones)
      for (let i = 0; i < Math.min(5, clickableCount); i++) {
        try {
          const item = clickableItems.nth(i);
          const text = await item.textContent();
          const href = await item.getAttribute('href');
          
          if (text && text.trim() && text.length < 50) {
            console.log(`Clickable item ${i + 1}: "${text.trim()}"`);
            
            // If it looks like a safe menu item, try clicking
            if (text.toLowerCase().includes('home') || 
                text.toLowerCase().includes('dashboard') ||
                text.toLowerCase().includes('profile')) {
              console.log(`  → Trying to click: "${text.trim()}"`);
              await item.click();
              await page.waitForTimeout(2000);
              
              const newUrl = page.url();
              console.log(`  → New URL: ${newUrl}`);
              
              // Take screenshot after click
              await page.screenshot({ path: `screenshots/ashu-05-clicked-${i}.png`, fullPage: true });
              break; // Only click one item
            }
          }
        } catch (error) {
          continue;
        }
      }
      
    } else {
      console.log('❌ Dashboard not detected - login may have failed');
      
      // Check for error messages
      const bodyText = await page.textContent('body');
      console.log('Page content:', bodyText.substring(0, 300));
      
      await page.screenshot({ path: 'screenshots/ashu-03-login-failed.png', fullPage: true });
    }
    
    // STEP 6: FINAL SUMMARY
    console.log('\n🎯 ASHU LOGIN TEST FINAL RESULTS:');
    console.log('=================================');
    
    const finalUrl = page.url();
    const finalTitle = await page.title();
    
    console.log(`✅ User ID: ASHU001278400`);
    console.log(`✅ Password: Admin@123`);
    console.log(`✅ Login Method: Regular Login Button`);
    console.log(`✅ Final URL: ${finalUrl}`);
    console.log(`✅ Final Title: ${finalTitle}`);
    
    const loginSuccess = finalUrl.includes('dashboard') || finalUrl.includes('TMIBASLAPP');
    console.log(`✅ Login Status: ${loginSuccess ? 'SUCCESS ✅' : 'FAILED ❌'}`);
    
    if (loginSuccess) {
      console.log(`✅ Dashboard Type: ${finalUrl.includes('TMIBASLAPP') ? 'TMIBASL Application' : 'Standard Dashboard'}`);
    }
    
    await page.screenshot({ path: 'screenshots/ashu-06-final-state.png', fullPage: true });
    
    // Verify with assertions
    expect(loginSuccess, 'Should successfully login with ASHU001278400').toBe(true);
    expect(finalTitle).toBeTruthy();
    
    console.log('\n🎉 ASHU001278400 LOGIN TEST COMPLETED SUCCESSFULLY!');
    console.log('📸 Screenshots saved: ashu-01 through ashu-06');
    console.log('==========================================');
    
    // Keep browser open for final observation
    console.log('\n📍 Keeping browser open for 8 seconds for final observation...');
    await page.waitForTimeout(8000);
  });
});
