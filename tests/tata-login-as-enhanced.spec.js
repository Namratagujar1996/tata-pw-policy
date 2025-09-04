const { test, expect } = require('@playwright/test');

test.describe('TATA Login As Enhanced Test', () => {
  test('should test Login As functionality with userid ASHU001278400', async ({ page }) => {
    console.log('🚀 TATA Enhanced "Login As" Test Starting...');
    console.log('==========================================');
    
    // STEP 1: NAVIGATE AND FILL CREDENTIALS
    console.log('\n📍 STEP 1: NAVIGATING AND FILLING CREDENTIALS');
    await page.goto('https://uatlifekaplan.tmibasl.in/');
    await page.waitForLoadState('networkidle');
    await page.waitForTimeout(2000);
    
    // Fill the userid and password
    await page.locator('input[placeholder*="User Name"]').fill('ASHU001278400');
    await page.locator('input[type="password"]').fill('Admin@123');
    console.log('✅ Credentials filled: ASHU001278400 / Admin@123');
    
    await page.screenshot({ path: 'screenshots/enhanced-01-credentials.png', fullPage: true });
    
    // STEP 2: EXPLORE SSO USERS BUTTON
    console.log('\n📍 STEP 2: EXPLORING SSO USERS FUNCTIONALITY');
    
    const ssoButton = page.locator('text="SSO Users"').first();
    if (await ssoButton.isVisible()) {
      console.log('✅ Found "SSO Users" button - clicking to explore...');
      await ssoButton.click();
      await page.waitForTimeout(3000);
      
      await page.screenshot({ path: 'screenshots/enhanced-02-sso-users.png', fullPage: true });
      
      // Check if a modal or popup appeared
      const modal = page.locator('.modal, .popup, .dialog').first();
      if (await modal.isVisible()) {
        console.log('✅ SSO Users modal/popup appeared');
        
        // Look for user list or table
        const userTable = page.locator('table, .user-list, .sso-table');
        if (await userTable.isVisible()) {
          const rows = await page.locator('table tr, .user-item').count();
          console.log(`Found ${rows} user entries in SSO list`);
          
          // Look for our specific user
          const userRow = page.locator(`text="ASHU001278400"`).first();
          if (await userRow.isVisible()) {
            console.log('✅ Found ASHU001278400 in SSO user list!');
            
            // Look for "Login As" button next to the user
            const loginAsInTable = userRow.locator('..').locator('button:has-text("Login As"), a:has-text("Login As")').first();
            if (await loginAsInTable.isVisible()) {
              console.log('✅ Found "Login As" button next to user - clicking...');
              await loginAsInTable.click();
              await page.waitForTimeout(5000);
              
              await page.screenshot({ path: 'screenshots/enhanced-03-login-as-clicked.png', fullPage: true });
              
              const newUrl = page.url();
              console.log('URL after Login As:', newUrl);
              
              if (newUrl.includes('Dashboard')) {
                console.log('🎉 SUCCESS! Login As worked through SSO Users!');
                await page.screenshot({ path: 'screenshots/enhanced-04-success.png', fullPage: true });
                return; // Exit successfully
              }
            } else {
              // Try clicking on the user row itself
              console.log('Trying to click on user row...');
              await userRow.click();
              await page.waitForTimeout(3000);
              
              await page.screenshot({ path: 'screenshots/enhanced-03-user-row-click.png', fullPage: true });
            }
          } else {
            console.log('⚠️ ASHU001278400 not found in SSO user list');
            
            // Show available users
            for (let i = 0; i < Math.min(10, rows); i++) {
              try {
                const rowText = await page.locator('table tr, .user-item').nth(i).textContent();
                if (rowText && rowText.trim()) {
                  console.log(`User ${i + 1}: ${rowText.trim()}`);
                }
              } catch (error) {
                continue;
              }
            }
          }
        }
        
        // Close modal if it has a close button
        const closeButton = page.locator('.close, .btn-close, button:has-text("×")').first();
        if (await closeButton.isVisible()) {
          await closeButton.click();
          await page.waitForTimeout(1000);
        }
      }
    }
    
    // STEP 3: TRY REGULAR LOGIN BUTTON
    console.log('\n📍 STEP 3: TRYING REGULAR LOGIN BUTTON');
    
    const regularLoginButton = page.locator('button:has-text("Login")').first();
    if (await regularLoginButton.isVisible()) {
      console.log('✅ Found regular Login button - clicking...');
      await regularLoginButton.click();
      await page.waitForTimeout(5000);
      
      await page.screenshot({ path: 'screenshots/enhanced-05-regular-login.png', fullPage: true });
      
      const loginUrl = page.url();
      console.log('URL after regular login:', loginUrl);
      
      if (loginUrl.includes('Dashboard')) {
        console.log('✅ Regular login successful with ASHU001278400!');
      } else {
        console.log('⚠️ Regular login did not redirect to dashboard');
        
        // Check for error messages
        const errorMsg = page.locator('.error, .alert, .message').first();
        if (await errorMsg.isVisible()) {
          const errorText = await errorMsg.textContent();
          console.log('Error message:', errorText);
        }
      }
    }
    
    // STEP 4: TRY TMIBASL LOGIN
    console.log('\n📍 STEP 4: EXPLORING TMIBASL LOGIN OPTION');
    
    const tmibaslLogin = page.locator('text="Login with TMIBASL User"').first();
    if (await tmibaslLogin.isVisible()) {
      console.log('✅ Found "Login with TMIBASL User" button');
      
      // First, let's see if we need to fill credentials again
      await page.locator('input[placeholder*="User Name"]').fill('ASHU001278400');
      await page.locator('input[type="password"]').fill('Admin@123');
      
      await tmibaslLogin.click();
      await page.waitForTimeout(5000);
      
      await page.screenshot({ path: 'screenshots/enhanced-06-tmibasl-login.png', fullPage: true });
      
      const tmibaslUrl = page.url();
      console.log('URL after TMIBASL login:', tmibaslUrl);
      
      if (tmibaslUrl.includes('Dashboard')) {
        console.log('✅ TMIBASL login successful!');
      }
    }
    
    // STEP 5: FINAL STATUS
    console.log('\n🎯 ENHANCED LOGIN AS TEST RESULTS:');
    console.log('==================================');
    
    const finalUrl = page.url();
    const finalTitle = await page.title();
    
    console.log(`User ID Tested: ASHU001278400`);
    console.log(`Password: Admin@123`);
    console.log(`Final URL: ${finalUrl}`);
    console.log(`Final Title: ${finalTitle}`);
    
    if (finalUrl.includes('Dashboard')) {
      console.log(`✅ SUCCESS: Logged in successfully!`);
      console.log(`✅ Current page: Dashboard`);
      
      // Look for user info on dashboard
      const userInfo = page.locator('.user-info, .welcome, .username').first();
      if (await userInfo.isVisible()) {
        const userText = await userInfo.textContent();
        console.log(`User info on dashboard: ${userText}`);
      }
      
    } else {
      console.log(`⚠️ Status: Still on login page - may need different approach`);
    }
    
    await page.screenshot({ path: 'screenshots/enhanced-07-final-state.png', fullPage: true });
    
    console.log('\n🎉 ENHANCED LOGIN AS TEST COMPLETED!');
    console.log('📸 All screenshots saved in screenshots/ directory');
    
    // Keep browser open for observation
    await page.waitForTimeout(10000);
  });
  
  test('Direct approach - Test all login methods for ASHU001278400', async ({ page }) => {
    console.log('🚀 Direct Approach Test for ASHU001278400');
    
    await page.goto('https://uatlifekaplan.tmibasl.in/');
    await page.waitForLoadState('networkidle');
    
    // Method 1: Fill credentials and try each button
    console.log('\n📍 Testing Method 1: Regular Login Process');
    
    await page.locator('input[placeholder*="User Name"]').fill('ASHU001278400');
    await page.locator('input[type="password"]').fill('Admin@123');
    
    // Get all clickable elements
    const clickableElements = page.locator('button, input[type="submit"], input[type="button"], a[href]');
    const count = await clickableElements.count();
    
    console.log(`Found ${count} clickable elements on page`);
    
    for (let i = 0; i < count; i++) {
      try {
        const element = clickableElements.nth(i);
        const text = await element.textContent();
        const value = await element.getAttribute('value');
        const href = await element.getAttribute('href');
        
        const displayText = text || value || href || `Element ${i + 1}`;
        console.log(`${i + 1}. "${displayText.trim()}"`);
        
        // If this looks like a login button, try it
        if (displayText.toLowerCase().includes('login') && 
            !displayText.toLowerCase().includes('forget')) {
          console.log(`   → Trying to click: "${displayText.trim()}"`);
          
          // Re-fill credentials before each attempt
          await page.locator('input[placeholder*="User Name"]').fill('ASHU001278400');
          await page.locator('input[type="password"]').fill('Admin@123');
          
          await element.click();
          await page.waitForTimeout(3000);
          
          const currentUrl = page.url();
          console.log(`   → Result URL: ${currentUrl}`);
          
          if (currentUrl.includes('Dashboard')) {
            console.log(`   ✅ SUCCESS with: "${displayText.trim()}"`);
            await page.screenshot({ path: `screenshots/success-${i}.png`, fullPage: true });
            break;
          } else {
            console.log(`   → No redirect, continuing...`);
          }
        }
      } catch (error) {
        console.log(`   → Error with element ${i + 1}: ${error.message}`);
      }
    }
    
    console.log('\n✅ Direct approach test completed');
  });
});
