const BasePage = require('./BasePage');
const credentials = require('../data/tataCredentials.json');

class TataDashboardPage extends BasePage {
  constructor(page) {
    super(page);
    
    // Load selectors from credentials file
    this.selectors = credentials.selectors.dashboard;
    this.timeouts = credentials.timeouts;
    
    // Additional dashboard-specific selectors
    this.additionalSelectors = {
      mainContainer: '.main-content, .dashboard-container, .content',
      sidebar: '.sidebar, .navigation-menu, .left-menu',
      topNavigation: '.top-nav, .header-nav, .main-header',
      userProfile: '.user-profile, .profile-info',
      notifications: '.notifications, .alerts',
      breadcrumb: '.breadcrumb, .navigation-path',
      searchBox: '.search-box, input[type="search"]',
      menuItems: '.menu-item, .nav-item',
      subMenuItems: '.sub-menu, .dropdown-menu',
      dashboardWidgets: '.widget, .dashboard-card, .summary-card',
      dataTable: 'table, .data-table, .grid',
      actionButtons: '.action-btn, .btn-group button',
      statusIndicator: '.status, .indicator',
      loadingIndicator: '.loading, .spinner, .loading-overlay'
    };

    // Combine all selectors
    this.allSelectors = { ...this.selectors, ...this.additionalSelectors };
  }

  /**
   * Navigate to dashboard (after login)
   */
  async goto() {
    const baseUrl = credentials.environments.uat.baseUrl;
    await super.goto(`${baseUrl}dashboard`);
    await this.waitForPageLoad();
  }

  /**
   * Wait for dashboard to fully load
   */
  async waitForDashboardToLoad() {
    try {
      // Wait for main content area
      await this.waitForElement(this.additionalSelectors.mainContainer, this.timeouts.medium);
      
      // Wait for loading indicators to disappear
      if (await this.isElementVisible(this.additionalSelectors.loadingIndicator)) {
        await this.page.waitForSelector(this.additionalSelectors.loadingIndicator, { 
          state: 'hidden', 
          timeout: this.timeouts.long 
        });
      }
    } catch (error) {
      console.log('Dashboard loading wait completed with timeout');
    }
  }

  /**
   * Check if user is logged in to dashboard
   * @returns {Promise<boolean>} True if on dashboard
   */
  async isOnDashboard() {
    try {
      const currentUrl = await this.getCurrentUrl();
      const hasWelcomeMessage = await this.isElementVisible(this.selectors.welcomeMessage);
      const hasUserMenu = await this.isElementVisible(this.selectors.userMenu);
      const hasMainContent = await this.isElementVisible(this.additionalSelectors.mainContainer);
      
      return (currentUrl.includes('dashboard') || hasWelcomeMessage || hasUserMenu || hasMainContent);
    } catch (error) {
      return false;
    }
  }

  /**
   * Get welcome message text
   * @returns {Promise<string>} Welcome message
   */
  async getWelcomeMessage() {
    if (await this.isElementVisible(this.selectors.welcomeMessage)) {
      return await this.getTextContent(this.selectors.welcomeMessage);
    }
    return '';
  }

  /**
   * Click user menu
   */
  async clickUserMenu() {
    if (await this.isElementVisible(this.selectors.userMenu)) {
      await this.clickElement(this.selectors.userMenu);
    }
  }

  /**
   * Logout from dashboard
   */
  async logout() {
    try {
      // First try to find logout button directly
      if (await this.isElementVisible(this.selectors.logoutButton)) {
        await this.clickElement(this.selectors.logoutButton);
      } else {
        // Try to open user menu first, then logout
        await this.clickUserMenu();
        await this.page.waitForTimeout(1000); // Wait for menu to open
        
        if (await this.isElementVisible(this.selectors.logoutButton)) {
          await this.clickElement(this.selectors.logoutButton);
        }
      }
      
      // Wait for logout to complete
      await this.page.waitForTimeout(2000);
    } catch (error) {
      console.log('Logout error:', error.message);
    }
  }

  /**
   * Navigate using sidebar menu
   * @param {string} menuText - Text of menu item to click
   */
  async navigateToMenuItem(menuText) {
    const menuItem = this.page.locator(`${this.additionalSelectors.menuItems}:has-text("${menuText}")`);
    if (await menuItem.isVisible()) {
      await menuItem.click();
      await this.waitForPageLoad();
    }
  }

  /**
   * Search in dashboard
   * @param {string} searchTerm - Term to search for
   */
  async searchInDashboard(searchTerm) {
    if (await this.isElementVisible(this.additionalSelectors.searchBox)) {
      await this.fillInput(this.additionalSelectors.searchBox, searchTerm);
      await this.page.keyboard.press('Enter');
      await this.waitForPageLoad();
    }
  }

  /**
   * Get all navigation menu items
   * @returns {Promise<Array>} Array of menu item texts
   */
  async getNavigationMenuItems() {
    const menuItems = this.page.locator(this.additionalSelectors.menuItems);
    return await menuItems.allTextContents();
  }

  /**
   * Check if specific widget is present
   * @param {string} widgetText - Text or identifier of widget
   * @returns {Promise<boolean>} True if widget is visible
   */
  async isWidgetVisible(widgetText) {
    const widget = this.page.locator(`${this.additionalSelectors.dashboardWidgets}:has-text("${widgetText}")`);
    return await widget.isVisible();
  }

  /**
   * Get dashboard widgets count
   * @returns {Promise<number>} Number of widgets on dashboard
   */
  async getWidgetsCount() {
    const widgets = this.page.locator(this.additionalSelectors.dashboardWidgets);
    return await widgets.count();
  }

  /**
   * Verify essential dashboard elements
   * @returns {Promise<Object>} Status of dashboard elements
   */
  async verifyDashboardElements() {
    return {
      hasMainContainer: await this.isElementVisible(this.additionalSelectors.mainContainer),
      hasSidebar: await this.isElementVisible(this.additionalSelectors.sidebar),
      hasTopNavigation: await this.isElementVisible(this.additionalSelectors.topNavigation),
      hasUserMenu: await this.isElementVisible(this.selectors.userMenu),
      hasWelcomeMessage: await this.isElementVisible(this.selectors.welcomeMessage),
      hasNavigationMenu: await this.isElementVisible(this.selectors.navigationMenu),
      widgetsCount: await this.getWidgetsCount()
    };
  }

  /**
   * Wait for data table to load
   * @returns {Promise<boolean>} True if table loaded
   */
  async waitForDataTableToLoad() {
    try {
      await this.waitForElement(this.additionalSelectors.dataTable, this.timeouts.medium);
      
      // Wait for loading indicators in table to disappear
      const tableLoading = this.page.locator(`${this.additionalSelectors.dataTable} ${this.additionalSelectors.loadingIndicator}`);
      if (await tableLoading.isVisible()) {
        await tableLoading.waitFor({ state: 'hidden', timeout: this.timeouts.long });
      }
      
      return true;
    } catch (error) {
      console.log('Data table loading timeout:', error.message);
      return false;
    }
  }

  /**
   * Get table data
   * @returns {Promise<Array>} Array of table row data
   */
  async getTableData() {
    if (await this.isElementVisible(this.additionalSelectors.dataTable)) {
      const rows = this.page.locator(`${this.additionalSelectors.dataTable} tbody tr`);
      const rowCount = await rows.count();
      const tableData = [];

      for (let i = 0; i < rowCount; i++) {
        const row = rows.nth(i);
        const cells = row.locator('td');
        const cellCount = await cells.count();
        const rowData = [];

        for (let j = 0; j < cellCount; j++) {
          const cellText = await cells.nth(j).textContent();
          rowData.push(cellText?.trim() || '');
        }
        
        tableData.push(rowData);
      }

      return tableData;
    }
    return [];
  }

  /**
   * Click action button in table row
   * @param {number} rowIndex - Index of row (0-based)
   * @param {string} actionText - Text of action button
   */
  async clickTableRowAction(rowIndex, actionText) {
    const row = this.page.locator(`${this.additionalSelectors.dataTable} tbody tr`).nth(rowIndex);
    const actionButton = row.locator(`button:has-text("${actionText}"), a:has-text("${actionText}")`);
    
    if (await actionButton.isVisible()) {
      await actionButton.click();
      await this.page.waitForTimeout(1000);
    }
  }

  /**
   * Handle notifications if present
   */
  async handleNotifications() {
    if (await this.isElementVisible(this.additionalSelectors.notifications)) {
      // Click to dismiss notifications
      const closeButton = this.page.locator(`${this.additionalSelectors.notifications} .close, ${this.additionalSelectors.notifications} .dismiss`);
      if (await closeButton.isVisible()) {
        await closeButton.click();
      }
    }
  }

  /**
   * Get current page breadcrumb
   * @returns {Promise<string>} Breadcrumb text
   */
  async getBreadcrumb() {
    if (await this.isElementVisible(this.additionalSelectors.breadcrumb)) {
      return await this.getTextContent(this.additionalSelectors.breadcrumb);
    }
    return '';
  }

  /**
   * Check if page is loading
   * @returns {Promise<boolean>} True if page is loading
   */
  async isPageLoading() {
    return await this.isElementVisible(this.additionalSelectors.loadingIndicator);
  }

  /**
   * Wait for page to finish loading
   */
  async waitForPageToFinishLoading() {
    if (await this.isPageLoading()) {
      await this.page.waitForSelector(this.additionalSelectors.loadingIndicator, { 
        state: 'hidden', 
        timeout: this.timeouts.long 
      });
    }
  }

  /**
   * Take dashboard screenshot
   * @param {string} name - Screenshot name
   */
  async takeDashboardScreenshot(name = 'dashboard') {
    const timestamp = new Date().toISOString().replace(/[:.]/g, '-');
    const screenshotName = `${name}_${timestamp}`;
    await this.takeScreenshot(screenshotName);
    return screenshotName;
  }
}

module.exports = TataDashboardPage;
