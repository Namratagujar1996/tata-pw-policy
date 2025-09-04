const { chromium } = require('@playwright/test');

async function globalSetup(config) {
  console.log('🚀 Starting global setup...');
  
  // You can perform global setup tasks here such as:
  // - Starting test servers
  // - Setting up test databases
  // - Creating test data
  // - Authenticating users and storing auth state
  
  const browser = await chromium.launch();
  const context = await browser.newContext();
  const page = await context.newPage();
  
  try {
    // Example: Pre-authenticate a user and save the authentication state
    if (process.env.TEST_USER_EMAIL && process.env.TEST_USER_PASSWORD) {
      console.log('🔐 Pre-authenticating test user...');
      
      // Navigate to login page
      await page.goto(`${process.env.BASE_URL || 'http://localhost:3000'}/login`);
      
      // Fill login form (adjust selectors based on your app)
      await page.fill('[data-testid="email"]', process.env.TEST_USER_EMAIL);
      await page.fill('[data-testid="password"]', process.env.TEST_USER_PASSWORD);
      await page.click('[data-testid="login-button"]');
      
      // Wait for successful login (adjust based on your app)
      await page.waitForURL('**/dashboard', { timeout: 10000 });
      
      // Save authentication state
      await context.storageState({ path: 'tests/auth/user-auth.json' });
      console.log('✅ User authentication state saved');
    }
    
    // Example: Setup admin user authentication
    if (process.env.ADMIN_USER_EMAIL && process.env.ADMIN_USER_PASSWORD) {
      console.log('🔐 Pre-authenticating admin user...');
      
      // Clear existing context and create new one for admin
      await context.close();
      const adminContext = await browser.newContext();
      const adminPage = await adminContext.newPage();
      
      await adminPage.goto(`${process.env.BASE_URL || 'http://localhost:3000'}/admin/login`);
      await adminPage.fill('[data-testid="email"]', process.env.ADMIN_USER_EMAIL);
      await adminPage.fill('[data-testid="password"]', process.env.ADMIN_USER_PASSWORD);
      await adminPage.click('[data-testid="login-button"]');
      
      await adminPage.waitForURL('**/admin/dashboard', { timeout: 10000 });
      await adminContext.storageState({ path: 'tests/auth/admin-auth.json' });
      
      await adminContext.close();
      console.log('✅ Admin authentication state saved');
    }
    
  } catch (error) {
    console.warn('⚠️  Authentication setup failed:', error.message);
    console.warn('Tests will run without pre-authentication');
  } finally {
    await browser.close();
  }
  
  console.log('✅ Global setup completed');
}

module.exports = globalSetup;
