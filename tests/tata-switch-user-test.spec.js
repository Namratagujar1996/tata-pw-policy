const { test, expect } = require('@playwright/test');

test.describe('TATA Switch User Functionality', () => {
  test('should navigate to Switch User and interact with the page', async ({ page }) => {
    console.log('🚀 Starting TATA Switch User Test...');
    
    // Step 1: Login and navigate to Switch User page
    console.log('📍 Step 1: Logging in and navigating to Switch User...');
    await page.goto('https://uatlifekaplan.tmibasl.in/');
    await page.waitForLoadState('networkidle');
    
    // Login
    await page.locator('input[placeholder*="User Name"]').fill('binaryadmin2');
    await page.locator('input[type="password"]').fill('Admin@123');
    await page.locator('button[type="submit"]').click();
    await page.waitForLoadState('networkidle');
    await page.waitForTimeout(3000);
    
    console.log('✅ Logged in successfully');
    
    // Navigate to Switch User
    await page.locator('.fa-bars').first().click(); // Hamburger menu
    await page.waitForTimeout(1000);
    
    await page.locator('text="Master & Configuration"').first().click();
    await page.waitForTimeout(1000);
    
    await page.locator('text="Dealers & Users"').first().click();
    await page.waitForTimeout(1000);
    
    await page.locator('text="Switch User"').first().click();
    await page.waitForLoadState('networkidle');
    await page.waitForTimeout(2000);
    
    console.log('✅ Navigated to Switch User page');
    await page.screenshot({ path: 'screenshots/switch-01-page-loaded.png', fullPage: true });
    
    // Step 2: Explore the Switch User page
    console.log('📍 Step 2: Exploring Switch User page elements...');
    
    const currentUrl = page.url();
    const pageTitle = await page.title();
    console.log('Switch User URL:', currentUrl);
    console.log('Switch User Title:', pageTitle);
    
    // Look for form elements on the Switch User page
    const formElements = [
      'select',
      'input[type="text"]',
      'input[type="search"]',
      'button',
      'table',
      '.form-control',
      '.dropdown',
      '.search-box'
    ];
    
    for (const element of formElements) {
      try {
        const count = await page.locator(element).count();
        if (count > 0) {
          console.log(`✅ Found ${count} ${element} element(s)`);
          
          // If it's a select dropdown, check options
          if (element === 'select') {
            for (let i = 0; i < Math.min(3, count); i++) {
              const options = await page.locator(element).nth(i).locator('option').count();
              console.log(`   Select ${i + 1} has ${options} options`);
              
              if (options > 1) {
                const firstOptionText = await page.locator(element).nth(i).locator('option').nth(1).textContent();
                console.log(`   First option: "${firstOptionText}"`);
              }
            }
          }
          
          // If it's a table, check for data
          if (element === 'table') {
            const rows = await page.locator('table tr').count();
            console.log(`   Table has ${rows} rows`);
            
            if (rows > 1) {
              for (let i = 1; i <= Math.min(5, rows - 1); i++) {
                try {
                  const rowText = await page.locator('table tr').nth(i).textContent();
                  console.log(`   Row ${i}: "${rowText?.trim().substring(0, 100)}"`);
                } catch (error) {
                  console.log(`   Row ${i}: Could not read`);
                }
              }
            }
          }
        }
      } catch (error) {
        console.log(`⚠️ Error checking ${element}:`, error.message);
      }
    }
    
    // Step 3: Look for search or filter functionality
    console.log('📍 Step 3: Looking for search/filter functionality...');
    
    const searchElements = [
      'input[placeholder*="search" i]',
      'input[placeholder*="filter" i]',
      'input[type="search"]',
      '.search-input',
      '.filter-input',
      '#search',
      '#filter'
    ];
    
    let searchFound = false;
    for (const selector of searchElements) {
      try {
        const searchElement = page.locator(selector).first();
        if (await searchElement.isVisible()) {
          console.log(`✅ Found search element: ${selector}`);
          
          // Try to use the search
          await searchElement.fill('test');
          await page.waitForTimeout(1000);
          await page.screenshot({ path: 'screenshots/switch-02-search-test.png', fullPage: true });
          
          // Clear the search
          await searchElement.clear();
          await page.waitForTimeout(1000);
          
          searchFound = true;
          break;
        }
      } catch (error) {
        continue;
      }
    }
    
    if (!searchFound) {
      console.log('⚠️ No search functionality found');
    }
    
    // Step 4: Look for user selection and switching functionality
    console.log('📍 Step 4: Looking for user selection options...');
    
    // Check for dropdowns with users
    const userDropdowns = page.locator('select');
    const dropdownCount = await userDropdowns.count();
    
    if (dropdownCount > 0) {
      console.log(`Found ${dropdownCount} dropdown(s) - checking for users...`);
      
      for (let i = 0; i < dropdownCount; i++) {
        try {
          const dropdown = userDropdowns.nth(i);
          const options = await dropdown.locator('option').count();
          
          if (options > 1) {
            console.log(`Dropdown ${i + 1} has ${options} options`);
            
            // Get all option texts
            for (let j = 1; j < Math.min(6, options); j++) {
              const optionText = await dropdown.locator('option').nth(j).textContent();
              console.log(`   Option ${j}: "${optionText}"`);
            }
            
            // Try selecting a different user
            if (options > 2) {
              console.log(`Selecting option 2 from dropdown ${i + 1}...`);
              await dropdown.selectOption({ index: 2 });
              await page.waitForTimeout(2000);
              await page.screenshot({ path: `screenshots/switch-03-user-selected-${i}.png`, fullPage: true });
            }
          }
        } catch (error) {
          console.log(`Error with dropdown ${i + 1}:`, error.message);
        }
      }
    }
    
    // Step 5: Look for buttons to execute the switch
    console.log('📍 Step 5: Looking for switch/submit buttons...');
    
    const switchButtons = [
      'button:has-text("Switch")',
      'button:has-text("Submit")',
      'button:has-text("Apply")',
      'button:has-text("Change")',
      'input[type="submit"]',
      'input[value*="Switch"]',
      '.btn-primary',
      '.btn-success'
    ];
    
    let buttonFound = false;
    for (const selector of switchButtons) {
      try {
        const button = page.locator(selector).first();
        if (await button.isVisible()) {
          const buttonText = await button.textContent();
          console.log(`✅ Found button: "${buttonText}" with selector: ${selector}`);
          
          // Click the button
          await button.click();
          await page.waitForTimeout(3000);
          await page.screenshot({ path: 'screenshots/switch-04-button-clicked.png', fullPage: true });
          
          // Check if anything changed
          const newUrl = page.url();
          console.log('URL after button click:', newUrl);
          
          buttonFound = true;
          break;
        }
      } catch (error) {
        continue;
      }
    }
    
    if (!buttonFound) {
      console.log('⚠️ No switch/submit buttons found');
    }
    
    // Step 6: Check for any alerts or confirmation dialogs
    console.log('📍 Step 6: Checking for alerts or confirmations...');
    
    // Handle any alerts that might appear
    page.on('dialog', async dialog => {
      console.log(`Alert appeared: ${dialog.message()}`);
      await dialog.accept();
    });
    
    // Look for modal dialogs or success messages
    const messageElements = [
      '.alert',
      '.success',
      '.error',
      '.message',
      '.notification',
      '.modal',
      '.popup'
    ];
    
    for (const element of messageElements) {
      try {
        const messages = page.locator(element);
        const count = await messages.count();
        
        if (count > 0) {
          for (let i = 0; i < count; i++) {
            const messageText = await messages.nth(i).textContent();
            if (messageText && messageText.trim()) {
              console.log(`Message found: "${messageText.trim()}"`);
            }
          }
        }
      } catch (error) {
        continue;
      }
    }
    
    // Step 7: Final state capture
    console.log('📍 Step 7: Capturing final state...');
    
    const finalUrl = page.url();
    const finalTitle = await page.title();
    
    console.log('🎯 Switch User Test Results:');
    console.log(`   Final URL: ${finalUrl}`);
    console.log(`   Final Title: ${finalTitle}`);
    
    await page.screenshot({ path: 'screenshots/switch-05-final-state.png', fullPage: true });
    
    // Keep browser open for observation
    console.log('📍 Keeping browser open for observation...');
    await page.waitForTimeout(8000);
    
    console.log('🎉 TATA Switch User Test Completed!');
  });
  
  test('should test user switching with different approaches', async ({ page }) => {
    console.log('🚀 Testing alternative user switching approaches...');
    
    // Direct navigation to Switch User page
    await page.goto('https://uatlifekaplan.tmibasl.in/');
    await page.waitForLoadState('networkidle');
    
    // Login
    await page.locator('input[placeholder*="User Name"]').fill('binaryadmin2');
    await page.locator('input[type="password"]').fill('Admin@123');
    await page.locator('button[type="submit"]').click();
    await page.waitForLoadState('networkidle');
    await page.waitForTimeout(3000);
    
    // Direct navigation to Switch User URL
    console.log('📍 Navigating directly to Switch User URL...');
    await page.goto('https://uatlifekaplan.tmibasl.in//Master/User/SwitchUser');
    await page.waitForLoadState('networkidle');
    await page.waitForTimeout(2000);
    
    await page.screenshot({ path: 'screenshots/direct-switch-user.png', fullPage: true });
    
    // Try different interaction patterns
    console.log('📍 Testing different interaction patterns...');
    
    // Pattern 1: Look for tables with clickable rows
    const tableRows = page.locator('table tr');
    const rowCount = await tableRows.count();
    
    if (rowCount > 1) {
      console.log(`Found table with ${rowCount} rows, testing row clicks...`);
      
      for (let i = 1; i < Math.min(4, rowCount); i++) {
        try {
          const row = tableRows.nth(i);
          const rowText = await row.textContent();
          console.log(`Testing row ${i}: "${rowText?.trim().substring(0, 50)}"`);
          
          // Try clicking the row
          await row.click();
          await page.waitForTimeout(1000);
          
          // Check for any changes
          const currentUrl = page.url();
          console.log(`After clicking row ${i}, URL: ${currentUrl}`);
          
        } catch (error) {
          console.log(`Error clicking row ${i}:`, error.message);
        }
      }
    }
    
    await page.screenshot({ path: 'screenshots/alternative-approach.png', fullPage: true });
    
    console.log('✅ Alternative approach testing completed');
  });
});
