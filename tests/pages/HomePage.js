const BasePage = require('./BasePage');

class HomePage extends BasePage {
  constructor(page) {
    super(page);
    
    // Selectors
    this.selectors = {
      header: 'header, .header, [data-testid="header"]',
      navigation: 'nav, .navigation, [data-testid="navigation"]',
      logo: '.logo, [data-testid="logo"], .brand',
      searchInput: 'input[type="search"], input[placeholder*="search" i], [data-testid="search"]',
      searchButton: '.search-btn, [data-testid="search-button"], button[type="submit"]',
      userMenu: '.user-menu, .profile-dropdown, [data-testid="user-menu"]',
      loginButton: '.login-btn, [data-testid="login"], a[href*="login"]',
      registerButton: '.register-btn, [data-testid="register"], a[href*="register"]',
      heroSection: '.hero, .banner, [data-testid="hero"]',
      featuresSection: '.features, [data-testid="features"]',
      footer: 'footer, .footer, [data-testid="footer"]',
      mobileMenuToggle: '.mobile-menu-toggle, .hamburger, [data-testid="mobile-menu"]',
      mobileMenu: '.mobile-menu, .mobile-nav, [data-testid="mobile-navigation"]'
    };
  }

  /**
   * Navigate to home page
   */
  async goto() {
    await super.goto('/');
    await this.waitForPageLoad();
  }

  /**
   * Check if user is logged in
   * @returns {Promise<boolean>} True if user is logged in
   */
  async isUserLoggedIn() {
    return await this.isElementVisible(this.selectors.userMenu);
  }

  /**
   * Click login button
   */
  async clickLogin() {
    await this.clickElement(this.selectors.loginButton);
  }

  /**
   * Click register button
   */
  async clickRegister() {
    await this.clickElement(this.selectors.registerButton);
  }

  /**
   * Perform search
   * @param {string} query - Search query
   */
  async search(query) {
    await this.fillInput(this.selectors.searchInput, query);
    
    // Try to click search button, if not available press Enter
    if (await this.isElementVisible(this.selectors.searchButton)) {
      await this.clickElement(this.selectors.searchButton);
    } else {
      await this.page.keyboard.press('Enter');
    }
  }

  /**
   * Click on logo to go to home
   */
  async clickLogo() {
    await this.clickElement(this.selectors.logo);
  }

  /**
   * Open user menu
   */
  async openUserMenu() {
    if (await this.isElementVisible(this.selectors.userMenu)) {
      await this.clickElement(this.selectors.userMenu);
    }
  }

  /**
   * Toggle mobile menu
   */
  async toggleMobileMenu() {
    if (await this.isElementVisible(this.selectors.mobileMenuToggle)) {
      await this.clickElement(this.selectors.mobileMenuToggle);
    }
  }

  /**
   * Check if mobile menu is open
   * @returns {Promise<boolean>} True if mobile menu is visible
   */
  async isMobileMenuOpen() {
    return await this.isElementVisible(this.selectors.mobileMenu);
  }

  /**
   * Navigate to a section by clicking nav link
   * @param {string} linkText - Text of the navigation link
   */
  async navigateToSection(linkText) {
    const navLink = this.page.locator(`${this.selectors.navigation} a:has-text("${linkText}")`);
    if (await navLink.isVisible()) {
      await navLink.click();
    }
  }

  /**
   * Scroll to hero section
   */
  async scrollToHero() {
    if (await this.isElementVisible(this.selectors.heroSection)) {
      await this.scrollToElement(this.selectors.heroSection);
    }
  }

  /**
   * Scroll to features section
   */
  async scrollToFeatures() {
    if (await this.isElementVisible(this.selectors.featuresSection)) {
      await this.scrollToElement(this.selectors.featuresSection);
    }
  }

  /**
   * Scroll to footer
   */
  async scrollToFooter() {
    if (await this.isElementVisible(this.selectors.footer)) {
      await this.scrollToElement(this.selectors.footer);
    }
  }

  /**
   * Get all navigation links
   * @returns {Promise<Array>} Array of navigation link texts
   */
  async getNavigationLinks() {
    const navLinks = this.page.locator(`${this.selectors.navigation} a`);
    return await navLinks.allTextContents();
  }

  /**
   * Check if page has loaded completely
   * @returns {Promise<boolean>} True if page is fully loaded
   */
  async isPageLoaded() {
    return await this.isElementVisible(this.selectors.header) &&
           await this.isElementVisible(this.selectors.footer);
  }

  /**
   * Get hero section text
   * @returns {Promise<string>} Hero section text content
   */
  async getHeroText() {
    if (await this.isElementVisible(this.selectors.heroSection)) {
      return await this.getTextContent(this.selectors.heroSection);
    }
    return '';
  }

  /**
   * Check responsive behavior
   * @param {number} width - Viewport width
   * @param {number} height - Viewport height
   */
  async checkResponsive(width = 375, height = 667) {
    await this.page.setViewportSize({ width, height });
    await this.page.reload();
    await this.waitForPageLoad();
  }

  /**
   * Verify all essential elements are present
   * @returns {Promise<Object>} Status of essential elements
   */
  async verifyEssentialElements() {
    return {
      hasHeader: await this.isElementVisible(this.selectors.header),
      hasNavigation: await this.isElementVisible(this.selectors.navigation),
      hasLogo: await this.isElementVisible(this.selectors.logo),
      hasFooter: await this.isElementVisible(this.selectors.footer)
    };
  }
}

module.exports = HomePage;
