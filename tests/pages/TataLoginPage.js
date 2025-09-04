const BasePage = require('./BasePage');
const credentials = require('../data/tataCredentials.json');

class TataLoginPage extends BasePage {
  constructor(page) {
    super(page);
    
    // Load selectors from credentials file
    this.selectors = credentials.selectors.login;
    this.timeouts = credentials.timeouts;
    
    // Additional selectors specific to TATA login page
    this.additionalSelectors = {
      pageTitle: 'h1, .page-title',
      welcomeText: 'text="Welcome!"',
      pleaseLoginText: 'text="Please login to access.."',
      returnToLoginLink: 'text="Return to login"',
      poweredByText: 'text="Powered By:"',
      licenseInfo: 'text="Composite Broker License"',
      companyInfo: '.company-info, .footer-info',
      messageDialog: '.message-dialog, #messageModal',
      ssoUsersTable: 'table, .sso-users-table',
      dataSavedMessage: 'text="Data Saved"'
    };

    // Combine all selectors
    this.allSelectors = { ...this.selectors, ...this.additionalSelectors };
  }

  /**
   * Navigate to TATA login page
   */
  async goto() {
    const baseUrl = credentials.environments.uat.baseUrl;
    await super.goto(baseUrl);
    await this.waitForPageLoad();
    await this.waitForLoginPageToLoad();
  }

  /**
   * Wait for login page to fully load
   */
  async waitForLoginPageToLoad() {
    // Wait for essential login elements
    await this.waitForElement(this.selectors.usernameField, this.timeouts.medium);
    await this.waitForElement(this.selectors.passwordField, this.timeouts.medium);
    await this.waitForElement(this.selectors.loginButton, this.timeouts.medium);
  }

  /**
   * Fill username field
   * @param {string} username - Username to fill
   */
  async fillUsername(username) {
    await this.waitForElement(this.selectors.usernameField);
    await this.fillInput(this.selectors.usernameField, username);
  }

  /**
   * Fill password field
   * @param {string} password - Password to fill
   */
  async fillPassword(password) {
    await this.waitForElement(this.selectors.passwordField);
    await this.fillInput(this.selectors.passwordField, password);
  }

  /**
   * Click login button
   */
  async clickLogin() {
    await this.waitForElement(this.selectors.loginButton);
    await this.clickElement(this.selectors.loginButton);
  }

  /**
   * Perform complete login with admin credentials
   */
  async loginAsAdmin() {
    const adminUser = credentials.users.admin;
    await this.login(adminUser.username, adminUser.password);
  }

  /**
   * Perform complete login flow
   * @param {string} username - Username
   * @param {string} password - Password
   */
  async login(username, password) {
    await this.fillUsername(username);
    await this.fillPassword(password);
    await this.clickLogin();
    
    // Wait for navigation or error message
    await this.page.waitForTimeout(2000); // Small wait for form submission
  }

  /**
   * Click forgot password link
   */
  async clickForgotPassword() {
    if (await this.isElementVisible(this.selectors.forgotPasswordLink)) {
      await this.clickElement(this.selectors.forgotPasswordLink);
    }
  }

  /**
   * Click "Login with TMIBASL User" button
   */
  async clickLoginWithTMIBASL() {
    if (await this.isElementVisible(this.selectors.loginWithTMIBASLButton)) {
      await this.clickElement(this.selectors.loginWithTMIBASLButton);
    }
  }

  /**
   * Check if login was successful
   * @returns {Promise<boolean>} True if login successful
   */
  async isLoginSuccessful() {
    try {
      // Check for URL change (away from login page)
      const currentUrl = await this.getCurrentUrl();
      const baseUrl = credentials.environments.uat.baseUrl;
      
      // If URL changed or contains success indicators
      if (!currentUrl.includes('login') || currentUrl !== baseUrl) {
        return true;
      }

      // Check for success messages
      const successMessages = credentials.testData.loginMessages.success;
      for (const message of successMessages) {
        if (await this.page.locator(`text="${message}"`).isVisible()) {
          return true;
        }
      }

      // Check if error message is NOT visible (indicates success)
      if (!(await this.isErrorMessageVisible())) {
        // Wait a bit more and check URL again
        await this.page.waitForTimeout(3000);
        const newUrl = await this.getCurrentUrl();
        return newUrl !== baseUrl;
      }

      return false;
    } catch (error) {
      console.log('Error checking login success:', error.message);
      return false;
    }
  }

  /**
   * Check if error message is displayed
   * @returns {Promise<boolean>} True if error message is visible
   */
  async isErrorMessageVisible() {
    return await this.isElementVisible(this.selectors.errorMessage);
  }

  /**
   * Get error message text
   * @returns {Promise<string>} Error message text
   */
  async getErrorMessage() {
    if (await this.isErrorMessageVisible()) {
      return await this.getTextContent(this.selectors.errorMessage);
    }
    return '';
  }

  /**
   * Verify page elements are present
   * @returns {Promise<Object>} Status of page elements
   */
  async verifyPageElements() {
    return {
      hasUsernameField: await this.isElementVisible(this.selectors.usernameField),
      hasPasswordField: await this.isElementVisible(this.selectors.passwordField),
      hasLoginButton: await this.isElementVisible(this.selectors.loginButton),
      hasForgotPasswordLink: await this.isElementVisible(this.selectors.forgotPasswordLink),
      hasWelcomeText: await this.isElementVisible(this.additionalSelectors.welcomeText),
      hasPoweredByText: await this.isElementVisible(this.additionalSelectors.poweredByText),
      hasCompanyInfo: await this.isElementVisible(this.additionalSelectors.companyInfo)
    };
  }

  /**
   * Get page title
   * @returns {Promise<string>} Page title
   */
  async getPageTitle() {
    return await this.getTitle();
  }

  /**
   * Check if "Data Saved" message appears
   * @returns {Promise<boolean>} True if data saved message is visible
   */
  async isDataSavedMessageVisible() {
    return await this.isElementVisible(this.additionalSelectors.dataSavedMessage);
  }

  /**
   * Handle message dialog if it appears
   */
  async handleMessageDialog() {
    if (await this.isElementVisible(this.additionalSelectors.messageDialog)) {
      // Look for OK button or close button
      const okButton = this.page.locator('button:has-text("OK")');
      if (await okButton.isVisible()) {
        await okButton.click();
      }
    }
  }

  /**
   * Clear login form
   */
  async clearLoginForm() {
    await this.page.fill(this.selectors.usernameField, '');
    await this.page.fill(this.selectors.passwordField, '');
  }

  /**
   * Validate company information on page
   * @returns {Promise<boolean>} True if company info is correct
   */
  async validateCompanyInfo() {
    const expectedInfo = credentials.companyInfo;
    const pageContent = await this.page.textContent('body');
    
    return pageContent.includes(expectedInfo.licenseNumber) &&
           pageContent.includes(expectedInfo.cin) &&
           pageContent.includes(expectedInfo.ibaiMembership);
  }

  /**
   * Test multiple invalid login attempts
   * @returns {Promise<Array>} Array of test results
   */
  async testInvalidCredentials() {
    const invalidCredentials = credentials.testData.invalidCredentials;
    const results = [];

    for (const testCase of invalidCredentials) {
      await this.clearLoginForm();
      await this.login(testCase.username, testCase.password);
      
      const isSuccessful = await this.isLoginSuccessful();
      const hasError = await this.isErrorMessageVisible();
      
      results.push({
        testCase: testCase.testCase,
        username: testCase.username,
        password: testCase.password,
        expectedResult: testCase.expectedResult,
        actualResult: isSuccessful ? 'success' : 'failure',
        hasErrorMessage: hasError,
        passed: (testCase.expectedResult === 'failure' && !isSuccessful)
      });
      
      // Wait between attempts
      await this.page.waitForTimeout(1000);
    }

    return results;
  }

  /**
   * Take screenshot with timestamp
   * @param {string} name - Screenshot name
   */
  async takeScreenshotWithTimestamp(name) {
    const timestamp = new Date().toISOString().replace(/[:.]/g, '-');
    const screenshotName = `${name}_${timestamp}`;
    await this.takeScreenshot(screenshotName);
    return screenshotName;
  }
}

module.exports = TataLoginPage;
