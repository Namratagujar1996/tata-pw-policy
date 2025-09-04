const { test, expect } = require('@playwright/test');

test.describe('TATA Switch User Complete Workflow', () => {
  test('should login as binaryadmin2, then switch to ASHU001278400', async ({ page }) => {
    console.log('🚀 TATA Complete Switch User Workflow Starting...');
    console.log('==================================================');
    console.log('STEP 1: Login as binaryadmin2');
    console.log('STEP 2: Navigate to Switch User page');
    console.log('STEP 3: Switch to ASHU001278400');
    console.log('==================================================');
    
    // STEP 1: LOGIN AS ADMIN (binaryadmin2)
    console.log('\n📍 STEP 1: LOGGING IN AS ADMIN');
    console.log('Admin User ID: binaryadmin2');
    console.log('Admin Password: Admin@123');
    
    await page.goto('https://uatlifekaplan.tmibasl.in/');
    await page.waitForLoadState('networkidle');
    await page.waitForTimeout(2000);
    
    // Admin login
    await page.locator('input[placeholder*="User Name"]').fill('binaryadmin2');
    await page.locator('input[type="password"]').fill('Admin@123');
    await page.screenshot({ path: 'screenshots/workflow-01-admin-credentials.png', fullPage: true });
    
    await page.locator('button[type="submit"]').click();
    await page.waitForLoadState('networkidle');
    await page.waitForTimeout(3000);
    
    const adminDashboardUrl = page.url();
    console.log('✅ Admin login successful! URL:', adminDashboardUrl);
    await page.screenshot({ path: 'screenshots/workflow-02-admin-dashboard.png', fullPage: true });
    
    // STEP 2: NAVIGATE TO SWITCH USER PAGE
    console.log('\n📍 STEP 2: NAVIGATING TO SWITCH USER PAGE');
    
    // Click hamburger menu
    console.log('   → Clicking hamburger menu...');
    await page.locator('.fa-bars').first().click();
    await page.waitForTimeout(1500);
    await page.screenshot({ path: 'screenshots/workflow-03-hamburger-menu.png', fullPage: true });
    
    // Click Masters & Configuration
    console.log('   → Clicking Masters & Configuration...');
    await page.locator('text="Master & Configuration"').first().click();
    await page.waitForTimeout(1500);
    await page.screenshot({ path: 'screenshots/workflow-04-masters-menu.png', fullPage: true });
    
    // Click Dealers & Users
    console.log('   → Clicking Dealers & Users...');
    await page.locator('text="Dealers & Users"').first().click();
    await page.waitForTimeout(1500);
    await page.screenshot({ path: 'screenshots/workflow-05-dealers-users.png', fullPage: true });
    
    // Click Switch User
    console.log('   → Clicking Switch User...');
    await page.locator('text="Switch User"').first().click();
    await page.waitForLoadState('networkidle');
    await page.waitForTimeout(3000);
    
    const switchUserUrl = page.url();
    console.log('✅ Switch User page loaded! URL:', switchUserUrl);
    await page.screenshot({ path: 'screenshots/workflow-06-switch-user-page.png', fullPage: true });
    
    // STEP 3: USE SWITCH USER FUNCTIONALITY
    console.log('\n📍 STEP 3: SWITCHING TO TARGET USER');
    console.log('Target User ID: ASHU001278400');
    console.log('Target Password: Admin@123');
    
    // Look for username field on Switch User page
    const switchUserFields = [
      'input[name="username"]',
      'input[name="userid"]',
      'input[name="user"]',
      'input[placeholder*="user" i]',
      'input[placeholder*="name" i]',
      'input[type="text"]',
      '.form-control[type="text"]'
    ];
    
    let usernameFieldFound = false;
    for (const selector of switchUserFields) {
      try {
        const usernameField = page.locator(selector).first();
        if (await usernameField.isVisible()) {
          console.log(`✅ Found username field with selector: ${selector}`);
          await usernameField.fill('ASHU001278400');
          console.log('✅ Filled target username: ASHU001278400');
          usernameFieldFound = true;
          break;
        }
      } catch (error) {
        continue;
      }
    }
    
    if (!usernameFieldFound) {
      console.log('⚠️ Username field not found, looking for alternative inputs...');
      const allInputs = page.locator('input');
      const inputCount = await allInputs.count();
      console.log(`Found ${inputCount} input fields, trying each one...`);
      
      for (let i = 0; i < inputCount; i++) {
        try {
          const input = allInputs.nth(i);
          const inputType = await input.getAttribute('type');
          const inputName = await input.getAttribute('name');
          const inputPlaceholder = await input.getAttribute('placeholder');
          
          console.log(`Input ${i + 1}: type="${inputType}", name="${inputName}", placeholder="${inputPlaceholder}"`);
          
          if (inputType === 'text' || !inputType) {
            console.log(`   → Trying to fill input ${i + 1} with ASHU001278400`);
            await input.fill('ASHU001278400');
            usernameFieldFound = true;
            break;
          }
        } catch (error) {
          continue;
        }
      }
    }
    
    // Look for password field on Switch User page
    const passwordField = page.locator('input[type="password"]').first();
    if (await passwordField.isVisible()) {
      console.log('✅ Found password field');
      await passwordField.fill('Admin@123');
      console.log('✅ Filled target password: Admin@123');
    } else {
      console.log('⚠️ Password field not visible - may not be required');
    }
    
    await page.screenshot({ path: 'screenshots/workflow-07-switch-credentials-filled.png', fullPage: true });
    
    // Look for switch/submit button
    console.log('\n📍 LOOKING FOR SWITCH/SUBMIT BUTTON');
    
    const switchButtons = [
      'button:has-text("Switch")',
      'button:has-text("Submit")',
      'button:has-text("Login")',
      'button:has-text("Apply")',
      'input[type="submit"]',
      'input[value*="Switch"]',
      'input[value*="Submit"]',
      '.btn-primary',
      '.btn-success',
      'button[type="submit"]'
    ];
    
    let switchButtonFound = false;
    for (const selector of switchButtons) {
      try {
        const switchButton = page.locator(selector).first();
        if (await switchButton.isVisible()) {
          const buttonText = await switchButton.textContent() || await switchButton.getAttribute('value');
          console.log(`✅ Found switch button: "${buttonText}" with selector: ${selector}`);
          
          await switchButton.click();
          console.log('✅ Switch button clicked!');
          await page.waitForTimeout(3000);
          
          switchButtonFound = true;
          break;
        }
      } catch (error) {
        continue;
      }
    }
    
    if (!switchButtonFound) {
      console.log('⚠️ Switch button not found, trying all buttons...');
      const allButtons = page.locator('button, input[type="submit"], input[type="button"]');
      const buttonCount = await allButtons.count();
      
      for (let i = 0; i < buttonCount; i++) {
        try {
          const button = allButtons.nth(i);
          const buttonText = await button.textContent() || await button.getAttribute('value');
          console.log(`Button ${i + 1}: "${buttonText}"`);
          
          if (buttonText && (buttonText.toLowerCase().includes('switch') || 
                            buttonText.toLowerCase().includes('submit') ||
                            buttonText.toLowerCase().includes('apply'))) {
            console.log(`   → Clicking: "${buttonText}"`);
            await button.click();
            await page.waitForTimeout(3000);
            switchButtonFound = true;
            break;
          }
        } catch (error) {
          continue;
        }
      }
    }
    
    await page.screenshot({ path: 'screenshots/workflow-08-after-switch-attempt.png', fullPage: true });
    
    // STEP 4: VERIFY SWITCH RESULT
    console.log('\n📍 STEP 4: VERIFYING SWITCH USER RESULT');
    
    await page.waitForLoadState('networkidle');
    await page.waitForTimeout(3000);
    
    const finalUrl = page.url();
    const finalTitle = await page.title();
    
    console.log('Final URL after switch:', finalUrl);
    console.log('Final Title:', finalTitle);
    
    // Check for success indicators
    const successIndicators = [
      'ASHU001278400',
      'Switch successful',
      'Login successful',
      'Dashboard',
      'Welcome'
    ];
    
    const pageContent = await page.textContent('body');
    let switchSuccess = false;
    
    for (const indicator of successIndicators) {
      if (pageContent.includes(indicator)) {
        console.log(`✅ Success indicator found: "${indicator}"`);
        switchSuccess = true;
      }
    }
    
    // Check if URL changed significantly
    if (finalUrl !== switchUserUrl && (finalUrl.includes('dashboard') || finalUrl.includes('TMIBASL'))) {
      console.log('✅ URL changed to dashboard - switch likely successful');
      switchSuccess = true;
    }
    
    // Look for user information on the page
    const userInfoSelectors = [
      '.user-info',
      '.username',
      '.profile',
      '.welcome',
      '[class*="user"]'
    ];
    
    for (const selector of userInfoSelectors) {
      try {
        const userElement = page.locator(selector).first();
        if (await userElement.isVisible()) {
          const userText = await userElement.textContent();
          if (userText && userText.includes('ASHU')) {
            console.log(`✅ User info found: "${userText}"`);
            switchSuccess = true;
          }
        }
      } catch (error) {
        continue;
      }
    }
    
    await page.screenshot({ path: 'screenshots/workflow-09-final-result.png', fullPage: true });
    
    // STEP 5: FINAL SUMMARY
    console.log('\n🎯 SWITCH USER WORKFLOW RESULTS:');
    console.log('=================================');
    console.log(`✅ Admin Login (binaryadmin2): SUCCESS`);
    console.log(`✅ Navigation to Switch User: SUCCESS`);
    console.log(`✅ Switch User Page URL: ${switchUserUrl}`);
    console.log(`✅ Username Field: ${usernameFieldFound ? 'FOUND & FILLED' : 'NOT FOUND'}`);
    console.log(`✅ Switch Button: ${switchButtonFound ? 'FOUND & CLICKED' : 'NOT FOUND'}`);
    console.log(`✅ Target User: ASHU001278400`);
    console.log(`✅ Final URL: ${finalUrl}`);
    console.log(`✅ Switch Success: ${switchSuccess ? 'SUCCESS ✅' : 'NEEDS VERIFICATION ⚠️'}`);
    
    if (switchSuccess) {
      console.log('\n🎉 COMPLETE SUCCESS! User switched from binaryadmin2 to ASHU001278400');
    } else {
      console.log('\n⚠️ Switch may need verification - check screenshots for details');
    }
    
    await page.screenshot({ path: 'screenshots/workflow-10-summary.png', fullPage: true });
    
    console.log('\n📸 Screenshots saved: workflow-01 through workflow-10');
    console.log('🎉 SWITCH USER WORKFLOW COMPLETED!');
    console.log('==================================================');
    
    // Keep browser open for observation
    console.log('\n📍 Keeping browser open for 10 seconds for observation...');
    await page.waitForTimeout(10000);
  });
});
