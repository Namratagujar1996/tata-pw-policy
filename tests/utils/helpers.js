const fs = require('fs');
const path = require('path');
const moment = require('moment');

class TestHelpers {
  /**
   * Wait for a specified amount of time
   * @param {number} ms - Milliseconds to wait
   */
  static async wait(ms) {
    return new Promise(resolve => setTimeout(resolve, ms));
  }

  /**
   * Generate a unique timestamp-based string
   * @param {string} prefix - Optional prefix
   * @returns {string} Unique string
   */
  static generateUniqueString(prefix = '') {
    const timestamp = Date.now();
    const random = Math.random().toString(36).substring(2, 8);
    return `${prefix}${timestamp}_${random}`;
  }

  /**
   * Format date for display
   * @param {Date} date - Date to format
   * @param {string} format - Moment.js format string
   * @returns {string} Formatted date
   */
  static formatDate(date, format = 'YYYY-MM-DD') {
    return moment(date).format(format);
  }

  /**
   * Get current date in specified format
   * @param {string} format - Moment.js format string
   * @returns {string} Current date formatted
   */
  static getCurrentDate(format = 'YYYY-MM-DD') {
    return moment().format(format);
  }

  /**
   * Get future date
   * @param {number} days - Number of days in the future
   * @param {string} format - Moment.js format string
   * @returns {string} Future date formatted
   */
  static getFutureDate(days, format = 'YYYY-MM-DD') {
    return moment().add(days, 'days').format(format);
  }

  /**
   * Get past date
   * @param {number} days - Number of days in the past
   * @param {string} format - Moment.js format string
   * @returns {string} Past date formatted
   */
  static getPastDate(days, format = 'YYYY-MM-DD') {
    return moment().subtract(days, 'days').format(format);
  }

  /**
   * Create test file for upload testing
   * @param {string} fileName - Name of the file
   * @param {string} content - File content
   * @param {string} directory - Directory to create file in
   * @returns {string} Full path to created file
   */
  static createTestFile(fileName, content = 'Test file content', directory = 'test-results/temp') {
    // Ensure directory exists
    if (!fs.existsSync(directory)) {
      fs.mkdirSync(directory, { recursive: true });
    }
    
    const filePath = path.join(directory, fileName);
    fs.writeFileSync(filePath, content);
    return filePath;
  }

  /**
   * Delete test file
   * @param {string} filePath - Path to file to delete
   */
  static deleteTestFile(filePath) {
    if (fs.existsSync(filePath)) {
      fs.unlinkSync(filePath);
    }
  }

  /**
   * Clean up test files in directory
   * @param {string} directory - Directory to clean up
   */
  static cleanupTestFiles(directory = 'test-results/temp') {
    if (fs.existsSync(directory)) {
      const files = fs.readdirSync(directory);
      files.forEach(file => {
        const filePath = path.join(directory, file);
        if (fs.statSync(filePath).isFile()) {
          fs.unlinkSync(filePath);
        }
      });
    }
  }

  /**
   * Generate random string
   * @param {number} length - Length of string
   * @param {string} charset - Character set to use
   * @returns {string} Random string
   */
  static generateRandomString(length = 10, charset = 'abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789') {
    let result = '';
    for (let i = 0; i < length; i++) {
      result += charset.charAt(Math.floor(Math.random() * charset.length));
    }
    return result;
  }

  /**
   * Generate random number within range
   * @param {number} min - Minimum value
   * @param {number} max - Maximum value
   * @returns {number} Random number
   */
  static generateRandomNumber(min = 0, max = 100) {
    return Math.floor(Math.random() * (max - min + 1)) + min;
  }

  /**
   * Validate email format
   * @param {string} email - Email to validate
   * @returns {boolean} True if valid email format
   */
  static isValidEmail(email) {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
  }

  /**
   * Validate phone number format
   * @param {string} phone - Phone number to validate
   * @returns {boolean} True if valid phone format
   */
  static isValidPhone(phone) {
    const phoneRegex = /^[\+]?[1-9][\d]{0,15}$/;
    return phoneRegex.test(phone.replace(/[\s\-\(\)]/g, ''));
  }

  /**
   * Convert string to slug format
   * @param {string} text - Text to convert
   * @returns {string} Slug formatted string
   */
  static toSlug(text) {
    return text
      .toLowerCase()
      .replace(/[^\w ]+/g, '')
      .replace(/ +/g, '-');
  }

  /**
   * Capitalize first letter of each word
   * @param {string} text - Text to capitalize
   * @returns {string} Capitalized text
   */
  static capitalizeWords(text) {
    return text.replace(/\w\S*/g, (txt) => 
      txt.charAt(0).toUpperCase() + txt.substr(1).toLowerCase()
    );
  }

  /**
   * Get environment variable with default value
   * @param {string} key - Environment variable key
   * @param {string} defaultValue - Default value if not found
   * @returns {string} Environment variable value or default
   */
  static getEnvVar(key, defaultValue = '') {
    return process.env[key] || defaultValue;
  }

  /**
   * Retry function with exponential backoff
   * @param {Function} fn - Function to retry
   * @param {number} maxRetries - Maximum number of retries
   * @param {number} baseDelay - Base delay in milliseconds
   * @returns {Promise} Promise that resolves when function succeeds
   */
  static async retryWithBackoff(fn, maxRetries = 3, baseDelay = 1000) {
    let lastError;
    
    for (let attempt = 0; attempt <= maxRetries; attempt++) {
      try {
        return await fn();
      } catch (error) {
        lastError = error;
        
        if (attempt === maxRetries) {
          throw lastError;
        }
        
        const delay = baseDelay * Math.pow(2, attempt);
        await this.wait(delay);
      }
    }
  }

  /**
   * Deep merge objects
   * @param {Object} target - Target object
   * @param {Object} source - Source object
   * @returns {Object} Merged object
   */
  static deepMerge(target, source) {
    const result = { ...target };
    
    for (const key in source) {
      if (source[key] && typeof source[key] === 'object' && !Array.isArray(source[key])) {
        result[key] = this.deepMerge(result[key] || {}, source[key]);
      } else {
        result[key] = source[key];
      }
    }
    
    return result;
  }

  /**
   * Log test step with timestamp
   * @param {string} step - Step description
   * @param {string} level - Log level (info, warn, error)
   */
  static logStep(step, level = 'info') {
    const timestamp = moment().format('YYYY-MM-DD HH:mm:ss');
    const prefix = level.toUpperCase();
    console.log(`[${timestamp}] ${prefix}: ${step}`);
  }

  /**
   * Take screenshot with timestamp
   * @param {Object} page - Playwright page object
   * @param {string} name - Screenshot name
   * @param {string} directory - Directory to save screenshot
   * @returns {string} Path to screenshot
   */
  static async takeTimestampedScreenshot(page, name, directory = 'test-results/screenshots') {
    if (!fs.existsSync(directory)) {
      fs.mkdirSync(directory, { recursive: true });
    }
    
    const timestamp = moment().format('YYYY-MM-DD_HH-mm-ss');
    const fileName = `${name}_${timestamp}.png`;
    const filePath = path.join(directory, fileName);
    
    await page.screenshot({ path: filePath, fullPage: true });
    return filePath;
  }
}

module.exports = TestHelpers;
