const { request } = require('@playwright/test');

class ApiHelpers {
  constructor(baseURL = process.env.API_BASE_URL || 'http://localhost:3000/api') {
    this.baseURL = baseURL;
    this.defaultHeaders = {
      'Content-Type': 'application/json',
      'Accept': 'application/json'
    };
  }

  /**
   * Create API request context
   * @param {Object} options - Request context options
   * @returns {Promise<Object>} Request context
   */
  async createContext(options = {}) {
    return await request.newContext({
      baseURL: this.baseURL,
      extraHTTPHeaders: { ...this.defaultHeaders, ...options.headers },
      ...options
    });
  }

  /**
   * Make GET request
   * @param {Object} context - Request context
   * @param {string} endpoint - API endpoint
   * @param {Object} options - Request options
   * @returns {Promise<Object>} Response object
   */
  async get(context, endpoint, options = {}) {
    const response = await context.get(endpoint, options);
    return {
      status: response.status(),
      headers: response.headers(),
      body: await this.parseResponse(response)
    };
  }

  /**
   * Make POST request
   * @param {Object} context - Request context
   * @param {string} endpoint - API endpoint
   * @param {Object} data - Request data
   * @param {Object} options - Request options
   * @returns {Promise<Object>} Response object
   */
  async post(context, endpoint, data = {}, options = {}) {
    const response = await context.post(endpoint, {
      data: data,
      ...options
    });
    return {
      status: response.status(),
      headers: response.headers(),
      body: await this.parseResponse(response)
    };
  }

  /**
   * Make PUT request
   * @param {Object} context - Request context
   * @param {string} endpoint - API endpoint
   * @param {Object} data - Request data
   * @param {Object} options - Request options
   * @returns {Promise<Object>} Response object
   */
  async put(context, endpoint, data = {}, options = {}) {
    const response = await context.put(endpoint, {
      data: data,
      ...options
    });
    return {
      status: response.status(),
      headers: response.headers(),
      body: await this.parseResponse(response)
    };
  }

  /**
   * Make PATCH request
   * @param {Object} context - Request context
   * @param {string} endpoint - API endpoint
   * @param {Object} data - Request data
   * @param {Object} options - Request options
   * @returns {Promise<Object>} Response object
   */
  async patch(context, endpoint, data = {}, options = {}) {
    const response = await context.patch(endpoint, {
      data: data,
      ...options
    });
    return {
      status: response.status(),
      headers: response.headers(),
      body: await this.parseResponse(response)
    };
  }

  /**
   * Make DELETE request
   * @param {Object} context - Request context
   * @param {string} endpoint - API endpoint
   * @param {Object} options - Request options
   * @returns {Promise<Object>} Response object
   */
  async delete(context, endpoint, options = {}) {
    const response = await context.delete(endpoint, options);
    return {
      status: response.status(),
      headers: response.headers(),
      body: await this.parseResponse(response)
    };
  }

  /**
   * Parse response body
   * @param {Object} response - Playwright response
   * @returns {Promise<Object>} Parsed response body
   */
  async parseResponse(response) {
    const contentType = response.headers()['content-type'] || '';
    
    if (contentType.includes('application/json')) {
      try {
        return await response.json();
      } catch (error) {
        return await response.text();
      }
    }
    
    return await response.text();
  }

  /**
   * Authenticate user and get token
   * @param {Object} context - Request context
   * @param {string} email - User email
   * @param {string} password - User password
   * @returns {Promise<string>} Authentication token
   */
  async authenticate(context, email, password) {
    const response = await this.post(context, '/auth/login', {
      email: email,
      password: password
    });

    if (response.status === 200 && response.body.token) {
      return response.body.token;
    }

    throw new Error(`Authentication failed: ${response.status} - ${JSON.stringify(response.body)}`);
  }

  /**
   * Create authenticated context
   * @param {string} token - Authentication token
   * @param {Object} options - Additional options
   * @returns {Promise<Object>} Authenticated request context
   */
  async createAuthenticatedContext(token, options = {}) {
    return await this.createContext({
      ...options,
      headers: {
        ...this.defaultHeaders,
        'Authorization': `Bearer ${token}`,
        ...options.headers
      }
    });
  }

  /**
   * Create user via API
   * @param {Object} context - Request context
   * @param {Object} userData - User data
   * @returns {Promise<Object>} Created user response
   */
  async createUser(context, userData) {
    return await this.post(context, '/users', userData);
  }

  /**
   * Update user via API
   * @param {Object} context - Request context
   * @param {string} userId - User ID
   * @param {Object} userData - Updated user data
   * @returns {Promise<Object>} Updated user response
   */
  async updateUser(context, userId, userData) {
    return await this.put(context, `/users/${userId}`, userData);
  }

  /**
   * Delete user via API
   * @param {Object} context - Request context
   * @param {string} userId - User ID
   * @returns {Promise<Object>} Delete response
   */
  async deleteUser(context, userId) {
    return await this.delete(context, `/users/${userId}`);
  }

  /**
   * Get user by ID
   * @param {Object} context - Request context
   * @param {string} userId - User ID
   * @returns {Promise<Object>} User data response
   */
  async getUser(context, userId) {
    return await this.get(context, `/users/${userId}`);
  }

  /**
   * Get all users
   * @param {Object} context - Request context
   * @param {Object} params - Query parameters
   * @returns {Promise<Object>} Users list response
   */
  async getUsers(context, params = {}) {
    const queryString = new URLSearchParams(params).toString();
    const endpoint = queryString ? `/users?${queryString}` : '/users';
    return await this.get(context, endpoint);
  }

  /**
   * Upload file via API
   * @param {Object} context - Request context
   * @param {string} filePath - Path to file
   * @param {string} endpoint - Upload endpoint
   * @returns {Promise<Object>} Upload response
   */
  async uploadFile(context, filePath, endpoint = '/upload') {
    const response = await context.post(endpoint, {
      multipart: {
        file: filePath
      }
    });

    return {
      status: response.status(),
      headers: response.headers(),
      body: await this.parseResponse(response)
    };
  }

  /**
   * Validate API response structure
   * @param {Object} response - API response
   * @param {Object} expectedStructure - Expected response structure
   * @returns {boolean} True if structure matches
   */
  validateResponseStructure(response, expectedStructure) {
    const validateObject = (obj, structure) => {
      for (const key in structure) {
        if (!(key in obj)) {
          return false;
        }
        
        if (typeof structure[key] === 'object' && structure[key] !== null) {
          if (!validateObject(obj[key], structure[key])) {
            return false;
          }
        }
      }
      return true;
    };

    return validateObject(response.body, expectedStructure);
  }

  /**
   * Wait for API condition
   * @param {Function} conditionFn - Function that returns boolean
   * @param {number} timeout - Timeout in milliseconds
   * @param {number} interval - Check interval in milliseconds
   * @returns {Promise<boolean>} True if condition met within timeout
   */
  async waitForCondition(conditionFn, timeout = 30000, interval = 1000) {
    const startTime = Date.now();
    
    while (Date.now() - startTime < timeout) {
      if (await conditionFn()) {
        return true;
      }
      await new Promise(resolve => setTimeout(resolve, interval));
    }
    
    return false;
  }

  /**
   * Cleanup test data
   * @param {Object} context - Request context
   * @param {Array} resources - Array of resources to cleanup
   */
  async cleanupTestData(context, resources = []) {
    for (const resource of resources) {
      try {
        await this.delete(context, resource.endpoint);
        console.log(`Cleaned up: ${resource.type} - ${resource.id}`);
      } catch (error) {
        console.warn(`Failed to cleanup ${resource.type} - ${resource.id}:`, error.message);
      }
    }
  }
}

module.exports = ApiHelpers;
