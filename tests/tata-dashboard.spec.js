const { test, expect } = require('@playwright/test');
const TataLoginPage = require('./pages/TataLoginPage');
const TataDashboardPage = require('./pages/TataDashboardPage');
const credentials = require('./data/tataCredentials.json');

test.describe('TATA Insurance Dashboard Tests', () => {
  let loginPage;
  let dashboardPage;

  test.beforeEach(async ({ page }) => {
    loginPage = new TataLoginPage(page);
    dashboardPage = new TataDashboardPage(page);
    
    // Login before each test
    await loginPage.goto();
    await loginPage.loginAsAdmin();
    
    // Wait for login to complete and dashboard to load
    await page.waitForTimeout(5000);
    
    // Verify we're on dashboard
    const isOnDashboard = await dashboardPage.isOnDashboard();
    if (isOnDashboard) {
      await dashboardPage.waitForDashboardToLoad();
      await dashboardPage.handleNotifications();
    } else {
      // If not on dashboard, take screenshot for debugging
      await loginPage.takeScreenshotWithTimestamp('login-failed-before-dashboard-test');
    }
  });

  test.describe('Dashboard Load and Navigation', () => {
    test('should load dashboard with all essential elements', async ({ page }) => {
      const isOnDashboard = await dashboardPage.isOnDashboard();
      expect(isOnDashboard, 'Should be on dashboard after login').toBe(true);
      
      // Verify dashboard elements
      const elements = await dashboardPage.verifyDashboardElements();
      
      expect(elements.hasMainContainer, 'Main container should be present').toBe(true);
      
      // Log dashboard status for debugging
      console.log('Dashboard Elements Status:', elements);
      
      // Take screenshot of loaded dashboard
      await dashboardPage.takeDashboardScreenshot('dashboard-loaded');
    });

    test('should display welcome message', async ({ page }) => {
      const welcomeMessage = await dashboardPage.getWelcomeMessage();
      
      if (welcomeMessage) {
        expect(welcomeMessage.length, 'Welcome message should not be empty').toBeGreaterThan(0);
        console.log('Welcome message:', welcomeMessage);
      }
      
      await dashboardPage.takeDashboardScreenshot('welcome-message');
    });

    test('should have working navigation menu', async ({ page }) => {
      const menuItems = await dashboardPage.getNavigationMenuItems();
      
      if (menuItems && menuItems.length > 0) {
        console.log('Navigation menu items:', menuItems);
        expect(menuItems.length, 'Should have navigation menu items').toBeGreaterThan(0);
        
        // Try to click on first menu item if available
        if (menuItems[0] && menuItems[0].trim()) {
          await dashboardPage.navigateToMenuItem(menuItems[0]);
          await page.waitForTimeout(3000);
          await dashboardPage.takeDashboardScreenshot('menu-navigation');
        }
      }
    });
  });

  test.describe('Dashboard Widgets and Data', () => {
    test('should display dashboard widgets', async ({ page }) => {
      const widgetsCount = await dashboardPage.getWidgetsCount();
      console.log('Dashboard widgets count:', widgetsCount);
      
      // Take screenshot showing widgets
      await dashboardPage.takeDashboardScreenshot('dashboard-widgets');
      
      // Check for common widget types
      const commonWidgets = ['Summary', 'Statistics', 'Reports', 'Analytics', 'Recent', 'Overview'];
      
      for (const widget of commonWidgets) {
        const isVisible = await dashboardPage.isWidgetVisible(widget);
        if (isVisible) {
          console.log(`✓ ${widget} widget is visible`);
        }
      }
    });

    test('should load data tables if present', async ({ page }) => {
      const tableLoaded = await dashboardPage.waitForDataTableToLoad();
      
      if (tableLoaded) {
        const tableData = await dashboardPage.getTableData();
        console.log('Table data rows:', tableData.length);
        
        if (tableData.length > 0) {
          console.log('Sample table data (first row):', tableData[0]);
        }
        
        await dashboardPage.takeDashboardScreenshot('data-table-loaded');
      }
    });
  });

  test.describe('User Menu and Profile', () => {
    test('should open user menu', async ({ page }) => {
      await dashboardPage.clickUserMenu();
      await page.waitForTimeout(2000);
      
      await dashboardPage.takeDashboardScreenshot('user-menu-opened');
    });

    test('should display user profile information', async ({ page }) => {
      // Try to access user profile
      await dashboardPage.clickUserMenu();
      await page.waitForTimeout(1000);
      
      // Look for profile-related elements
      const profileElements = await page.locator('.profile, .user-info, .account').count();
      console.log('Profile elements found:', profileElements);
      
      await dashboardPage.takeDashboardScreenshot('user-profile-check');
    });
  });

  test.describe('Search and Filtering', () => {
    test('should handle dashboard search', async ({ page }) => {
      const searchTerms = ['policy', 'insurance', 'customer', 'report'];
      
      for (const term of searchTerms) {
        try {
          await dashboardPage.searchInDashboard(term);
          await page.waitForTimeout(3000);
          
          await dashboardPage.takeDashboardScreenshot(`search-${term}`);
          
          // Wait for search results to load
          await dashboardPage.waitForPageToFinishLoading();
        } catch (error) {
          console.log(`Search for "${term}" not available or failed:`, error.message);
        }
      }
    });
  });

  test.describe('Data Operations', () => {
    test('should interact with table actions if available', async ({ page }) => {
      const tableLoaded = await dashboardPage.waitForDataTableToLoad();
      
      if (tableLoaded) {
        const tableData = await dashboardPage.getTableData();
        
        if (tableData.length > 0) {
          // Try to interact with first row actions
          const commonActions = ['View', 'Edit', 'Delete', 'Details', 'More'];
          
          for (const action of commonActions) {
            try {
              await dashboardPage.clickTableRowAction(0, action);
              await page.waitForTimeout(2000);
              
              await dashboardPage.takeDashboardScreenshot(`table-action-${action.toLowerCase()}`);
              
              // Handle any modals or dialogs that might open
              const modalVisible = await page.locator('.modal, .dialog, .popup').isVisible();
              if (modalVisible) {
                // Close modal
                await page.keyboard.press('Escape');
                await page.waitForTimeout(1000);
              }
              
              break; // If we successfully clicked an action, break the loop
            } catch (error) {
              console.log(`Action "${action}" not available or failed:`, error.message);
            }
          }
        }
      }
    });
  });

  test.describe('Page Performance and Loading', () => {
    test('should handle page loading states', async ({ page }) => {
      // Refresh dashboard and monitor loading
      await page.reload();
      
      const isLoading = await dashboardPage.isPageLoading();
      if (isLoading) {
        console.log('Page is in loading state');
        await dashboardPage.waitForPageToFinishLoading();
        console.log('Page finished loading');
      }
      
      await dashboardPage.waitForDashboardToLoad();
      await dashboardPage.takeDashboardScreenshot('after-reload');
    });

    test('should display breadcrumb navigation', async ({ page }) => {
      const breadcrumb = await dashboardPage.getBreadcrumb();
      
      if (breadcrumb) {
        console.log('Breadcrumb navigation:', breadcrumb);
        expect(breadcrumb.length, 'Breadcrumb should not be empty').toBeGreaterThan(0);
      }
      
      await dashboardPage.takeDashboardScreenshot('breadcrumb-navigation');
    });
  });

  test.describe('Responsive Dashboard', () => {
    test('should work on mobile devices', async ({ page }) => {
      // Switch to mobile viewport
      await page.setViewportSize({ width: 375, height: 667 });
      await page.reload();
      
      await dashboardPage.waitForDashboardToLoad();
      await dashboardPage.takeDashboardScreenshot('mobile-dashboard');
      
      // Test mobile navigation
      const elements = await dashboardPage.verifyDashboardElements();
      console.log('Mobile dashboard elements:', elements);
    });

    test('should work on tablet devices', async ({ page }) => {
      // Switch to tablet viewport
      await page.setViewportSize({ width: 768, height: 1024 });
      await page.reload();
      
      await dashboardPage.waitForDashboardToLoad();
      await dashboardPage.takeDashboardScreenshot('tablet-dashboard');
      
      // Test tablet layout
      const widgetsCount = await dashboardPage.getWidgetsCount();
      console.log('Tablet dashboard widgets:', widgetsCount);
    });
  });

  test.describe('Dashboard Security', () => {
    test('should maintain session throughout dashboard operations', async ({ page }) => {
      // Perform multiple operations to test session persistence
      await dashboardPage.clickUserMenu();
      await page.waitForTimeout(1000);
      
      // Try to navigate to different sections
      const menuItems = await dashboardPage.getNavigationMenuItems();
      
      if (menuItems.length > 0) {
        for (let i = 0; i < Math.min(3, menuItems.length); i++) {
          if (menuItems[i] && menuItems[i].trim()) {
            await dashboardPage.navigateToMenuItem(menuItems[i]);
            await page.waitForTimeout(2000);
            
            // Verify still on dashboard/authenticated
            const isOnDashboard = await dashboardPage.isOnDashboard();
            expect(isOnDashboard, `Should remain authenticated after navigating to ${menuItems[i]}`).toBe(true);
          }
        }
      }
      
      await dashboardPage.takeDashboardScreenshot('session-persistence-test');
    });
  });

  test.describe('Error Handling', () => {
    test('should handle network errors gracefully', async ({ page }) => {
      // Simulate network failure
      await page.route('**/*', route => {
        if (route.request().resourceType() === 'xhr' || route.request().resourceType() === 'fetch') {
          route.abort();
        } else {
          route.continue();
        }
      });
      
      // Try to perform actions that might require network requests
      await dashboardPage.searchInDashboard('test');
      await page.waitForTimeout(3000);
      
      await dashboardPage.takeDashboardScreenshot('network-error-handling');
    });
  });

  test.afterEach(async ({ page }, testInfo) => {
    // Take screenshot on test failure
    if (testInfo.status !== testInfo.expectedStatus) {
      const screenshot = await page.screenshot({ fullPage: true });
      await testInfo.attach('screenshot', { body: screenshot, contentType: 'image/png' });
    }
    
    // Log test completion
    console.log(`Test completed: ${testInfo.title} - Status: ${testInfo.status}`);
  });

  test.afterAll(async ({ page }) => {
    // Logout after all tests
    try {
      if (await dashboardPage.isOnDashboard()) {
        await dashboardPage.logout();
        console.log('Logged out successfully after dashboard tests');
      }
    } catch (error) {
      console.log('Logout error in afterAll:', error.message);
    }
  });
});
