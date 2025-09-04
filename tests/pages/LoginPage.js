const BasePage = require('./BasePage');

class LoginPage extends BasePage {
  constructor(page) {
    super(page);
    
    // Selectors
    this.selectors = {
      emailInput: '[data-testid="email"], input[name="email"], input[type="email"]',
      passwordInput: '[data-testid="password"], input[name="password"], input[type="password"]',
      loginButton: '[data-testid="login-button"], button[type="submit"], .login-btn',
      errorMessage: '.error-message, .alert-danger, [data-testid="error"]',
      forgotPasswordLink: '[data-testid="forgot-password"], .forgot-password, a[href*="forgot"]',
      registerLink: '[data-testid="register-link"], .register-link, a[href*="register"]',
      rememberMeCheckbox: '[data-testid="remember-me"], input[name="remember"]',
      showPasswordButton: '[data-testid="show-password"], .show-password, .password-toggle'
    };
  }

  /**
   * Navigate to login page
   */
  async goto() {
    await super.goto('/login');
    await this.waitForPageLoad();
  }

  /**
   * Fill email field
   * @param {string} email - Email address
   */
  async fillEmail(email) {
    await this.fillInput(this.selectors.emailInput, email);
  }

  /**
   * Fill password field
   * @param {string} password - Password
   */
  async fillPassword(password) {
    await this.fillInput(this.selectors.passwordInput, password);
  }

  /**
   * Click login button
   */
  async clickLogin() {
    await this.clickElement(this.selectors.loginButton);
  }

  /**
   * Perform complete login flow
   * @param {string} email - Email address
   * @param {string} password - Password
   */
  async login(email, password) {
    await this.fillEmail(email);
    await this.fillPassword(password);
    await this.clickLogin();
  }

  /**
   * Login with environment credentials
   */
  async loginWithTestUser() {
    const email = process.env.TEST_USER_EMAIL || 'test@example.com';
    const password = process.env.TEST_USER_PASSWORD || 'password123';
    await this.login(email, password);
  }

  /**
   * Login with admin credentials
   */
  async loginWithAdmin() {
    const email = process.env.ADMIN_USER_EMAIL || 'admin@example.com';
    const password = process.env.ADMIN_USER_PASSWORD || 'adminpassword123';
    await this.login(email, password);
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
    return await this.getTextContent(this.selectors.errorMessage);
  }

  /**
   * Click forgot password link
   */
  async clickForgotPassword() {
    await this.clickElement(this.selectors.forgotPasswordLink);
  }

  /**
   * Click register link
   */
  async clickRegisterLink() {
    await this.clickElement(this.selectors.registerLink);
  }

  /**
   * Toggle remember me checkbox
   */
  async toggleRememberMe() {
    await this.clickElement(this.selectors.rememberMeCheckbox);
  }

  /**
   * Toggle password visibility
   */
  async togglePasswordVisibility() {
    if (await this.isElementVisible(this.selectors.showPasswordButton)) {
      await this.clickElement(this.selectors.showPasswordButton);
    }
  }

  /**
   * Verify login page is loaded
   * @returns {Promise<boolean>} True if login page is loaded
   */
  async isLoginPageLoaded() {
    return await this.isElementVisible(this.selectors.emailInput) &&
           await this.isElementVisible(this.selectors.passwordInput) &&
           await this.isElementVisible(this.selectors.loginButton);
  }

  /**
   * Clear login form
   */
  async clearForm() {
    await this.page.fill(this.selectors.emailInput, '');
    await this.page.fill(this.selectors.passwordInput, '');
  }

  /**
   * Wait for successful login redirect
   * @param {string} expectedUrl - Expected URL pattern after login
   */
  async waitForLoginSuccess(expectedUrl = '/dashboard') {
    await this.waitForNavigation(`*${expectedUrl}*`);
  }

  /**
   * Validate required field errors
   * @returns {Promise<Object>} Validation status for each field
   */
  async validateRequiredFields() {
    await this.clickLogin();
    
    const emailField = this.page.locator(this.selectors.emailInput);
    const passwordField = this.page.locator(this.selectors.passwordInput);
    
    return {
      emailInvalid: await emailField.evaluate(el => !el.validity.valid),
      passwordInvalid: await passwordField.evaluate(el => !el.validity.valid)
    };
  }
}

module.exports = LoginPage;
