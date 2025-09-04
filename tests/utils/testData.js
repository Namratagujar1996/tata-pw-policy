const faker = require('faker');

class TestData {
  /**
   * Generate random user data
   * @returns {Object} User data object
   */
  static generateUser() {
    return {
      firstName: faker.name.firstName(),
      lastName: faker.name.lastName(),
      email: faker.internet.email().toLowerCase(),
      password: 'Test123!@#',
      phone: faker.phone.phoneNumber(),
      dateOfBirth: faker.date.past(30, new Date('2000-01-01')),
      address: {
        street: faker.address.streetAddress(),
        city: faker.address.city(),
        state: faker.address.state(),
        zipCode: faker.address.zipCode(),
        country: faker.address.country()
      }
    };
  }

  /**
   * Generate random company data
   * @returns {Object} Company data object
   */
  static generateCompany() {
    return {
      name: faker.company.companyName(),
      email: faker.internet.email().toLowerCase(),
      phone: faker.phone.phoneNumber(),
      website: faker.internet.url(),
      industry: faker.company.bs(),
      description: faker.company.catchPhrase(),
      address: {
        street: faker.address.streetAddress(),
        city: faker.address.city(),
        state: faker.address.state(),
        zipCode: faker.address.zipCode(),
        country: faker.address.country()
      }
    };
  }

  /**
   * Generate random product data
   * @returns {Object} Product data object
   */
  static generateProduct() {
    return {
      name: faker.commerce.productName(),
      description: faker.commerce.productDescription(),
      price: parseFloat(faker.commerce.price()),
      category: faker.commerce.department(),
      sku: faker.random.alphaNumeric(8).toUpperCase(),
      inStock: faker.datatype.boolean(),
      quantity: faker.datatype.number({ min: 0, max: 1000 }),
      tags: [
        faker.commerce.productAdjective(),
        faker.commerce.productMaterial(),
        faker.commerce.color()
      ]
    };
  }

  /**
   * Generate random order data
   * @returns {Object} Order data object
   */
  static generateOrder() {
    const products = Array.from({ length: faker.datatype.number({ min: 1, max: 5 }) }, () => 
      this.generateProduct()
    );
    
    return {
      orderNumber: faker.random.alphaNumeric(10).toUpperCase(),
      customer: this.generateUser(),
      products: products,
      totalAmount: products.reduce((sum, product) => sum + product.price, 0),
      status: faker.random.arrayElement(['pending', 'processing', 'shipped', 'delivered', 'cancelled']),
      orderDate: faker.date.recent(30),
      shippingAddress: {
        street: faker.address.streetAddress(),
        city: faker.address.city(),
        state: faker.address.state(),
        zipCode: faker.address.zipCode(),
        country: faker.address.country()
      }
    };
  }

  /**
   * Generate test credentials
   * @param {string} role - User role (user, admin, manager)
   * @returns {Object} Credentials object
   */
  static generateCredentials(role = 'user') {
    const baseEmail = faker.internet.email().toLowerCase();
    const rolePrefix = role === 'user' ? 'user' : role;
    
    return {
      email: `${rolePrefix}.${baseEmail}`,
      password: 'Test123!@#',
      role: role
    };
  }

  /**
   * Generate form data for testing
   * @param {string} formType - Type of form (contact, feedback, survey)
   * @returns {Object} Form data object
   */
  static generateFormData(formType = 'contact') {
    const baseData = {
      name: faker.name.findName(),
      email: faker.internet.email().toLowerCase(),
      phone: faker.phone.phoneNumber()
    };

    switch (formType) {
      case 'contact':
        return {
          ...baseData,
          subject: faker.lorem.sentence(),
          message: faker.lorem.paragraphs(2)
        };
      
      case 'feedback':
        return {
          ...baseData,
          rating: faker.datatype.number({ min: 1, max: 5 }),
          feedback: faker.lorem.paragraphs(1),
          category: faker.random.arrayElement(['bug', 'feature', 'improvement', 'other'])
        };
      
      case 'survey':
        return {
          ...baseData,
          age: faker.datatype.number({ min: 18, max: 80 }),
          occupation: faker.name.jobTitle(),
          experience: faker.random.arrayElement(['beginner', 'intermediate', 'advanced']),
          satisfaction: faker.datatype.number({ min: 1, max: 10 })
        };
      
      default:
        return baseData;
    }
  }

  /**
   * Generate file data for upload testing
   * @returns {Object} File data object
   */
  static generateFileData() {
    return {
      fileName: `${faker.system.fileName()}.${faker.system.fileExt()}`,
      fileSize: faker.datatype.number({ min: 1024, max: 10485760 }), // 1KB to 10MB
      fileType: faker.system.mimeType(),
      uploadDate: faker.date.recent()
    };
  }

  /**
   * Generate search queries for testing
   * @returns {Array} Array of search queries
   */
  static generateSearchQueries() {
    return [
      faker.commerce.productName(),
      faker.company.companyName(),
      faker.lorem.word(),
      faker.random.alphaNumeric(5),
      faker.commerce.department(),
      faker.address.city()
    ];
  }

  /**
   * Generate invalid data for negative testing
   * @returns {Object} Invalid data object
   */
  static generateInvalidData() {
    return {
      invalidEmails: [
        'invalid-email',
        '@domain.com',
        'user@',
        'user..name@domain.com',
        'user name@domain.com'
      ],
      invalidPasswords: [
        '123', // too short
        'password', // no numbers/special chars
        '12345678', // no letters
        'Pass1', // too short
        '' // empty
      ],
      invalidPhones: [
        '123',
        'abc-def-ghij',
        '123-456-78901', // too long
        '12-34-56' // too short
      ],
      invalidDates: [
        '2025-13-01', // invalid month
        '2024-02-30', // invalid day
        'not-a-date',
        '01/32/2024' // invalid day
      ]
    };
  }

  /**
   * Get predefined test users
   * @returns {Object} Predefined test users
   */
  static getPredefinedUsers() {
    return {
      admin: {
        email: process.env.ADMIN_USER_EMAIL || 'admin@example.com',
        password: process.env.ADMIN_USER_PASSWORD || 'adminpassword123',
        role: 'admin'
      },
      user: {
        email: process.env.TEST_USER_EMAIL || 'test@example.com',
        password: process.env.TEST_USER_PASSWORD || 'testpassword123',
        role: 'user'
      },
      manager: {
        email: 'manager@example.com',
        password: 'managerpassword123',
        role: 'manager'
      }
    };
  }
}

module.exports = TestData;
