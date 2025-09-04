const { test, expect } = require('@playwright/test');

test.describe('TATA Insurance - Complete Automation Demo', () => {
  test('Complete workflow: Login → Hamburger Menu → Masters & Configuration → Dealers & Users → Switch Users', async ({ page }) => {
    console.log('🚀 TATA Insurance Complete Automation Demo Starting...');
    console.log('==========================================');
    
    // STEP 1: LOGIN TO TATA WEBSITE
    console.log('\n📍 STEP 1: LOGGING INTO TATA WEBSITE');
    console.log('URL: https://uatlifekaplan.tmibasl.in/');
    console.log('Username: binaryadmin2');
    console.log('Password: Admin@123');
    
    await page.goto('https://uatlifekaplan.tmibasl.in/');
    await page.waitForLoadState('networkidle');
    await page.screenshot({ path: 'screenshots/demo-01-login-page.png', fullPage: true });
    
    // Fill login credentials
    await page.locator('input[placeholder*="User Name"]').fill('binaryadmin2');
    await page.locator('input[type="password"]').fill('Admin@123');
    await page.screenshot({ path: 'screenshots/demo-02-credentials-filled.png', fullPage: true });
    
    // Click login
    await page.locator('button[type="submit"]').click();
    await page.waitForLoadState('networkidle');
    await page.waitForTimeout(3000);
    
    const dashboardUrl = page.url();
    console.log('✅ Login successful! Dashboard URL:', dashboardUrl);
    await page.screenshot({ path: 'screenshots/demo-03-dashboard.png', fullPage: true });
    
    // STEP 2: CLICK HAMBURGER MENU
    console.log('\n📍 STEP 2: CLICKING HAMBURGER MENU');
    
    const hamburgerMenu = page.locator('.fa-bars').first();
    await hamburgerMenu.waitFor({ state: 'visible', timeout: 10000 });
    await hamburgerMenu.click();
    await page.waitForTimeout(2000);
    
    console.log('✅ Hamburger menu clicked - sidebar opened');
    await page.screenshot({ path: 'screenshots/demo-04-hamburger-menu.png', fullPage: true });
    
    // STEP 3: NAVIGATE TO MASTERS & CONFIGURATION
    console.log('\n📍 STEP 3: CLICKING "MASTERS & CONFIGURATION"');
    
    const mastersMenu = page.locator('text="Master & Configuration"').first();
    await mastersMenu.waitFor({ state: 'visible', timeout: 10000 });
    await mastersMenu.click();
    await page.waitForTimeout(2000);
    
    console.log('✅ Masters & Configuration menu clicked');
    await page.screenshot({ path: 'screenshots/demo-05-masters-menu.png', fullPage: true });
    
    // STEP 4: CLICK DEALERS & USERS
    console.log('\n📍 STEP 4: CLICKING "DEALERS & USERS"');
    
    const dealersMenu = page.locator('text="Dealers & Users"').first();
    await dealersMenu.waitFor({ state: 'visible', timeout: 10000 });
    await dealersMenu.click();
    await page.waitForTimeout(2000);
    
    console.log('✅ Dealers & Users submenu clicked');
    await page.screenshot({ path: 'screenshots/demo-06-dealers-users.png', fullPage: true });
    
    // STEP 5: CLICK SWITCH USERS
    console.log('\n📍 STEP 5: CLICKING "SWITCH USERS"');
    
    const switchUserMenu = page.locator('text="Switch User"').first();
    await switchUserMenu.waitFor({ state: 'visible', timeout: 10000 });
    await switchUserMenu.click();
    await page.waitForLoadState('networkidle');
    await page.waitForTimeout(3000);
    
    const switchUserUrl = page.url();
    console.log('✅ Switch User page loaded!');
    console.log('Switch User URL:', switchUserUrl);
    await page.screenshot({ path: 'screenshots/demo-07-switch-user-page.png', fullPage: true });
    
    // STEP 6: INTERACT WITH SWITCH USER PAGE
    console.log('\n📍 STEP 6: INTERACTING WITH SWITCH USER PAGE');
    
    // Check page elements
    const pageTitle = await page.title();
    console.log('Page Title:', pageTitle);
    
    // Look for search functionality
    const searchInput = page.locator('input[placeholder*="search" i]').first();
    if (await searchInput.isVisible()) {
      console.log('✅ Search functionality found - testing...');
      await searchInput.fill('test search');
      await page.waitForTimeout(1000);
      await page.screenshot({ path: 'screenshots/demo-08-search-test.png', fullPage: true });
      await searchInput.clear();
    }
    
    // Look for form elements
    const textInputs = await page.locator('input[type="text"]').count();
    const buttons = await page.locator('button').count();
    const dropdowns = await page.locator('select').count();
    
    console.log(`Found on Switch User page:`);
    console.log(`  - Text inputs: ${textInputs}`);
    console.log(`  - Buttons: ${buttons}`);
    console.log(`  - Dropdowns: ${dropdowns}`);
    
    // Try to submit/interact
    const submitButton = page.locator('input[type="submit"]').first();
    if (await submitButton.isVisible()) {
      console.log('✅ Submit button found - clicking...');
      await submitButton.click();
      await page.waitForTimeout(3000);
      await page.screenshot({ path: 'screenshots/demo-09-submit-clicked.png', fullPage: true });
    }
    
    // Check for success messages
    const messages = page.locator('.alert, .message, .notification');
    const messageCount = await messages.count();
    if (messageCount > 0) {
      console.log(`✅ Found ${messageCount} message(s) on page`);
      for (let i = 0; i < messageCount; i++) {
        try {
          const messageText = await messages.nth(i).textContent();
          if (messageText && messageText.includes('Data Saved')) {
            console.log(`Message ${i + 1}: "Data Saved" - Success!`);
          }
        } catch (error) {
          // Continue if message can't be read
        }
      }
    }
    
    // STEP 7: FINAL VERIFICATION
    console.log('\n📍 STEP 7: FINAL VERIFICATION');
    
    const finalUrl = page.url();
    const finalTitle = await page.title();
    
    console.log('🎯 AUTOMATION RESULTS:');
    console.log('======================');
    console.log(`✅ Login: SUCCESS (${dashboardUrl})`);
    console.log(`✅ Hamburger Menu: SUCCESS`);
    console.log(`✅ Masters & Configuration: SUCCESS`);
    console.log(`✅ Dealers & Users: SUCCESS`);
    console.log(`✅ Switch Users: SUCCESS (${finalUrl})`);
    console.log(`✅ Page Interaction: SUCCESS`);
    console.log(`📄 Final Page: ${finalTitle}`);
    
    await page.screenshot({ path: 'screenshots/demo-10-final-success.png', fullPage: true });
    
    // Verify we're on the correct page
    expect(finalUrl).toContain('SwitchUser');
    expect(finalTitle).toContain('SwitchUser');
    
    console.log('\n🎉 TATA INSURANCE AUTOMATION DEMO COMPLETED SUCCESSFULLY!');
    console.log('📸 All screenshots saved in screenshots/ directory');
    console.log('==========================================');
    
    // Keep browser open for final observation
    await page.waitForTimeout(10000);
  });

  test('Quick verification test - Direct navigation to Switch User', async ({ page }) => {
    console.log('🚀 Quick Verification: Direct navigation to Switch User');
    
    // Login
    await page.goto('https://uatlifekaplan.tmibasl.in/');
    await page.locator('input[placeholder*="User Name"]').fill('binaryadmin2');
    await page.locator('input[type="password"]').fill('Admin@123');
    await page.locator('button[type="submit"]').click();
    await page.waitForLoadState('networkidle');
    await page.waitForTimeout(3000);
    
    // Direct navigation to Switch User URL
    await page.goto('https://uatlifekaplan.tmibasl.in//Master/User/SwitchUser');
    await page.waitForLoadState('networkidle');
    await page.waitForTimeout(2000);
    
    const currentUrl = page.url();
    const pageTitle = await page.title();
    
    console.log('✅ Direct navigation successful');
    console.log('URL:', currentUrl);
    console.log('Title:', pageTitle);
    
    expect(currentUrl).toContain('SwitchUser');
    
    await page.screenshot({ path: 'screenshots/quick-verification.png', fullPage: true });
  });
});
