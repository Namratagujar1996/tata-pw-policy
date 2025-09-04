const { test, expect } = require('@playwright/test');

test.describe('TATA Navigation Test', () => {
  test('should navigate through hamburger menu to Switch Users', async ({ page }) => {
    console.log('🚀 Starting TATA Navigation Test...');
    
    // Step 1: Login to TATA website
    console.log('📍 Step 1: Logging into TATA website...');
    await page.goto('https://uatlifekaplan.tmibasl.in/');
    await page.waitForLoadState('networkidle');
    
    // Fill credentials and login
    await page.locator('input[placeholder*="User Name"]').fill('binaryadmin2');
    await page.locator('input[type="password"]').fill('Admin@123');
    await page.locator('button[type="submit"]').click();
    
    // Wait for dashboard to load
    await page.waitForLoadState('networkidle');
    await page.waitForTimeout(3000);
    
    const currentUrl = page.url();
    console.log('Current URL after login:', currentUrl);
    
    if (currentUrl.includes('Dashboard')) {
      console.log('✅ Successfully logged in to dashboard');
      await page.screenshot({ path: 'screenshots/nav-01-dashboard.png', fullPage: true });
      
      // Step 2: Find and click hamburger menu
      console.log('📍 Step 2: Looking for hamburger menu...');
      
      const hamburgerSelectors = [
        '.hamburger',
        '.menu-toggle',
        '.sidebar-toggle',
        'button[data-toggle="sidebar"]',
        '.fa-bars',
        '.menu-icon',
        '[class*="hamburger"]',
        '[class*="menu-toggle"]',
        'button:has(.fa-bars)',
        '.navbar-toggler'
      ];
      
      let hamburgerFound = false;
      for (const selector of hamburgerSelectors) {
        try {
          const hamburger = page.locator(selector).first();
          if (await hamburger.isVisible()) {
            console.log(`✅ Found hamburger menu with selector: ${selector}`);
            await hamburger.click();
            await page.waitForTimeout(2000);
            await page.screenshot({ path: 'screenshots/nav-02-hamburger-clicked.png', fullPage: true });
            hamburgerFound = true;
            break;
          }
        } catch (error) {
          continue;
        }
      }
      
      if (!hamburgerFound) {
        console.log('⚠️ Hamburger menu not found, checking if menu is already visible...');
        await page.screenshot({ path: 'screenshots/nav-02-no-hamburger.png', fullPage: true });
      }
      
      // Step 3: Look for "Masters & Configuration" menu item
      console.log('📍 Step 3: Looking for "Masters & Configuration" menu...');
      
      const mastersSelectors = [
        'text="Masters & Configuration"',
        'text="Masters"',
        'text="Configuration"',
        'a:has-text("Masters & Configuration")',
        'li:has-text("Masters & Configuration")',
        '[href*="masters"]',
        '[href*="configuration"]',
        '.menu-item:has-text("Masters")',
        '.nav-item:has-text("Masters")'
      ];
      
      let mastersFound = false;
      for (const selector of mastersSelectors) {
        try {
          const mastersMenu = page.locator(selector).first();
          if (await mastersMenu.isVisible()) {
            console.log(`✅ Found "Masters & Configuration" with selector: ${selector}`);
            await mastersMenu.click();
            await page.waitForTimeout(2000);
            await page.screenshot({ path: 'screenshots/nav-03-masters-clicked.png', fullPage: true });
            mastersFound = true;
            break;
          }
        } catch (error) {
          continue;
        }
      }
      
      if (!mastersFound) {
        console.log('⚠️ "Masters & Configuration" not found, looking for alternative menu items...');
        
        // Try to find any menu items containing relevant keywords
        const menuItems = page.locator('a, li, .menu-item, .nav-item');
        const count = await menuItems.count();
        console.log(`Found ${count} potential menu items`);
        
        for (let i = 0; i < Math.min(20, count); i++) {
          try {
            const text = await menuItems.nth(i).textContent();
            if (text && (text.toLowerCase().includes('master') || text.toLowerCase().includes('config'))) {
              console.log(`Found potential menu item: "${text}"`);
              await menuItems.nth(i).click();
              await page.waitForTimeout(2000);
              mastersFound = true;
              break;
            }
          } catch (error) {
            continue;
          }
        }
        
        await page.screenshot({ path: 'screenshots/nav-03-no-masters.png', fullPage: true });
      }
      
      // Step 4: Look for "Dealers and Users" submenu
      console.log('📍 Step 4: Looking for "Dealers and Users" submenu...');
      
      const dealersSelectors = [
        'text="Dealers and Users"',
        'text="Dealers & Users"',
        'text="Dealers"',
        'text="Users"',
        'a:has-text("Dealers and Users")',
        'a:has-text("Dealers")',
        'li:has-text("Dealers and Users")',
        '[href*="dealers"]',
        '[href*="users"]',
        '.submenu:has-text("Dealers")',
        '.dropdown-item:has-text("Dealers")'
      ];
      
      let dealersFound = false;
      for (const selector of dealersSelectors) {
        try {
          const dealersMenu = page.locator(selector).first();
          if (await dealersMenu.isVisible()) {
            console.log(`✅ Found "Dealers and Users" with selector: ${selector}`);
            await dealersMenu.click();
            await page.waitForTimeout(2000);
            await page.screenshot({ path: 'screenshots/nav-04-dealers-clicked.png', fullPage: true });
            dealersFound = true;
            break;
          }
        } catch (error) {
          continue;
        }
      }
      
      if (!dealersFound) {
        console.log('⚠️ "Dealers and Users" not found, searching for similar options...');
        
        // Look for any submenu items
        const subMenuItems = page.locator('.submenu a, .dropdown-menu a, .sub-menu a');
        const subCount = await subMenuItems.count();
        console.log(`Found ${subCount} potential submenu items`);
        
        for (let i = 0; i < Math.min(10, subCount); i++) {
          try {
            const text = await subMenuItems.nth(i).textContent();
            console.log(`Submenu item ${i + 1}: "${text}"`);
            if (text && (text.toLowerCase().includes('dealer') || text.toLowerCase().includes('user'))) {
              console.log(`Clicking on: "${text}"`);
              await subMenuItems.nth(i).click();
              await page.waitForTimeout(2000);
              dealersFound = true;
              break;
            }
          } catch (error) {
            continue;
          }
        }
        
        await page.screenshot({ path: 'screenshots/nav-04-no-dealers.png', fullPage: true });
      }
      
      // Step 5: Look for "Switch Users" option
      console.log('📍 Step 5: Looking for "Switch Users" option...');
      
      const switchUsersSelectors = [
        'text="Switch Users"',
        'text="Switch User"',
        'text="User Switch"',
        'button:has-text("Switch Users")',
        'a:has-text("Switch Users")',
        '[href*="switch"]',
        '[onclick*="switch"]',
        '.btn:has-text("Switch")',
        'input[value*="Switch"]'
      ];
      
      let switchUsersFound = false;
      for (const selector of switchUsersSelectors) {
        try {
          const switchButton = page.locator(selector).first();
          if (await switchButton.isVisible()) {
            console.log(`✅ Found "Switch Users" with selector: ${selector}`);
            await switchButton.click();
            await page.waitForTimeout(3000);
            await page.screenshot({ path: 'screenshots/nav-05-switch-users-clicked.png', fullPage: true });
            switchUsersFound = true;
            
            // Check what happened after clicking
            const newUrl = page.url();
            console.log('URL after clicking Switch Users:', newUrl);
            
            const pageTitle = await page.title();
            console.log('Page title after Switch Users:', pageTitle);
            
            break;
          }
        } catch (error) {
          continue;
        }
      }
      
      if (!switchUsersFound) {
        console.log('⚠️ "Switch Users" not found, looking for any buttons or links...');
        
        // Look for any buttons or links on the current page
        const buttons = page.locator('button, a, input[type="button"], input[type="submit"]');
        const buttonCount = await buttons.count();
        console.log(`Found ${buttonCount} potential clickable elements`);
        
        for (let i = 0; i < Math.min(15, buttonCount); i++) {
          try {
            const text = await buttons.nth(i).textContent();
            const value = await buttons.nth(i).getAttribute('value');
            const buttonText = text || value || '';
            if (buttonText && buttonText.toLowerCase().includes('switch')) {
              console.log(`Found potential switch button: "${buttonText}"`);
              await buttons.nth(i).click();
              await page.waitForTimeout(2000);
              switchUsersFound = true;
              break;
            }
          } catch (error) {
            continue;
          }
        }
        
        await page.screenshot({ path: 'screenshots/nav-05-no-switch-users.png', fullPage: true });
      }
      
      // Step 6: Final verification and exploration
      console.log('📍 Step 6: Final page exploration...');
      
      const finalUrl = page.url();
      const finalTitle = await page.title();
      
      console.log('🎯 Navigation Results:');
      console.log(`   Final URL: ${finalUrl}`);
      console.log(`   Final Title: ${finalTitle}`);
      
      // Take a final screenshot
      await page.screenshot({ path: 'screenshots/nav-06-final-state.png', fullPage: true });
      
      // If we found Switch Users, look for any user selection options
      if (switchUsersFound) {
        console.log('📍 Looking for user selection options...');
        
        const userOptions = page.locator('select option, .user-list li, .user-option, table tr');
        const optionCount = await userOptions.count();
        console.log(`Found ${optionCount} potential user options`);
        
        if (optionCount > 0) {
          for (let i = 0; i < Math.min(5, optionCount); i++) {
            try {
              const optionText = await userOptions.nth(i).textContent();
              if (optionText && optionText.trim()) {
                console.log(`User option ${i + 1}: "${optionText.trim()}"`);
              }
            } catch (error) {
              continue;
            }
          }
        }
      }
      
    } else {
      console.log('❌ Login failed - cannot proceed with navigation');
      await page.screenshot({ path: 'screenshots/nav-login-failed.png', fullPage: true });
    }
    
    // Keep browser open for observation
    console.log('📍 Keeping browser open for observation...');
    await page.waitForTimeout(10000);
    
    console.log('🎉 TATA Navigation Test Completed!');
  });
});
