# Playwright Web Automation Framework

A comprehensive web automation framework built with Playwright and JavaScript, featuring page object model, utilities, CI/CD integration, and extensive test coverage.

## 🚀 Features

- **Cross-browser testing** - Chrome, Firefox, Safari, Edge
- **Page Object Model** - Maintainable and reusable page classes
- **Test utilities** - Data generation, helpers, API testing
- **CI/CD integration** - GitHub Actions workflow
- **Docker support** - Containerized test execution
- **Comprehensive reporting** - HTML reports, screenshots, videos
- **Authentication handling** - Pre-authenticated test states
- **Mobile testing** - Responsive design validation
- **API testing** - REST API validation utilities

## 📁 Project Structure

```
├── .github/
│   └── workflows/
│       └── playwright.yml          # CI/CD workflow
├── tests/
│   ├── auth/                       # Authentication state files
│   ├── pages/                      # Page Object Model classes
│   │   ├── BasePage.js
│   │   ├── LoginPage.js
│   │   └── HomePage.js
│   ├── utils/                      # Test utilities
│   │   ├── testData.js            # Test data generation
│   │   ├── helpers.js             # General helpers
│   │   └── apiHelpers.js          # API testing utilities
│   ├── example.spec.js            # Example test suite
│   ├── auth.spec.js               # Authentication tests
│   ├── global-setup.js            # Global test setup
│   └── global-teardown.js         # Global test cleanup
├── playwright.config.js           # Playwright configuration
├── package.json                   # Dependencies and scripts
├── docker-compose.yml             # Docker services
├── Dockerfile.playwright          # Playwright Docker image
└── .gitignore                     # Git ignore rules
```

## 🛠️ Installation

### Prerequisites

- Node.js 16+ 
- npm or yarn

### Setup

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd playwright-web-automation
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Install Playwright browsers**
   ```bash
   npx playwright install
   ```

4. **Install system dependencies (Linux/CI)**
   ```bash
   npx playwright install-deps
   ```

5. **Configure environment variables**
   ```bash
   cp .env.example .env
   # Edit .env with your configuration
   ```

## ⚙️ Configuration

### Environment Variables

Create a `.env` file in the root directory:

```env
# Application URLs
BASE_URL=http://localhost:3000
API_BASE_URL=http://localhost:3000/api

# Test credentials
TEST_USER_EMAIL=test@example.com
TEST_USER_PASSWORD=testpassword123
ADMIN_USER_EMAIL=admin@example.com
ADMIN_USER_PASSWORD=adminpassword123

# Test configuration
HEADLESS=true
SLOW_MO=0
DEFAULT_TIMEOUT=30000
```

### Playwright Configuration

The `playwright.config.js` file includes:

- **Multiple browsers** - Chrome, Firefox, Safari, Edge
- **Mobile devices** - iPhone, Android
- **Test reporters** - HTML, JSON, JUnit, Allure
- **Screenshots/Videos** - On failure
- **Parallel execution** - Configurable workers
- **Global setup/teardown** - Authentication, cleanup

## 🧪 Running Tests

### Basic Commands

```bash
# Run all tests
npm test

# Run tests in headed mode
npm run test:headed

# Run tests with UI mode
npm run test:ui

# Debug tests
npm run test:debug

# Generate test code
npm run test:codegen

# Show test report
npm run test:report
```

### Advanced Commands

```bash
# Run specific test file
npx playwright test tests/auth.spec.js

# Run tests on specific browser
npx playwright test --project=chromium

# Run tests with specific tag
npx playwright test --grep="@smoke"

# Run tests in parallel
npx playwright test --workers=4

# Run tests with custom timeout
npx playwright test --timeout=60000
```

## 📝 Writing Tests

### Basic Test Structure

```javascript
const { test, expect } = require('@playwright/test');
const HomePage = require('./pages/HomePage');

test.describe('Homepage Tests', () => {
  test('should load homepage', async ({ page }) => {
    const homePage = new HomePage(page);
    await homePage.goto();
    
    await expect(page).toHaveTitle(/Home/);
  });
});
```

### Using Page Objects

```javascript
const { test, expect } = require('@playwright/test');
const LoginPage = require('./pages/LoginPage');
const TestData = require('./utils/testData');

test('should login with valid credentials', async ({ page }) => {
  const loginPage = new LoginPage(page);
  const userData = TestData.generateUser();
  
  await loginPage.goto();
  await loginPage.login(userData.email, userData.password);
  await loginPage.waitForLoginSuccess();
});
```

### Using Test Data

```javascript
const TestData = require('./utils/testData');

// Generate random user
const user = TestData.generateUser();

// Generate form data
const contactForm = TestData.generateFormData('contact');

// Get predefined users
const testUsers = TestData.getPredefinedUsers();
```

### API Testing

```javascript
const ApiHelpers = require('./utils/apiHelpers');

test('should create user via API', async ({ request }) => {
  const api = new ApiHelpers();
  const context = await api.createContext();
  
  const userData = TestData.generateUser();
  const response = await api.createUser(context, userData);
  
  expect(response.status).toBe(201);
  expect(response.body.email).toBe(userData.email);
});
```

## 🔐 Authentication

The framework supports pre-authentication to speed up tests:

### Global Setup

Authentication states are created during global setup:

```javascript
// tests/global-setup.js
await page.goto('/login');
await page.fill('[data-testid="email"]', process.env.TEST_USER_EMAIL);
await page.fill('[data-testid="password"]', process.env.TEST_USER_PASSWORD);
await page.click('[data-testid="login-button"]');
await context.storageState({ path: 'tests/auth/user-auth.json' });
```

### Using Authentication State

```javascript
test.use({ storageState: 'tests/auth/user-auth.json' });

test('authenticated test', async ({ page }) => {
  // User is already logged in
  await page.goto('/dashboard');
});
```

## 🐳 Docker Support

### Run tests in Docker

```bash
# Build and run tests
docker-compose up playwright-tests

# Run with custom environment
BASE_URL=http://staging.example.com docker-compose up playwright-tests
```

### Docker Configuration

The `docker-compose.yml` includes:
- Playwright test service
- Application service
- Database service (optional)
- Redis service (optional)

## 🔄 CI/CD Integration

### GitHub Actions

The workflow includes:
- **Multi-browser testing** - Chrome, Firefox, Safari
- **Parallel execution** - Matrix strategy
- **Artifact upload** - Reports and screenshots
- **GitHub Pages** - Report deployment
- **Manual triggers** - Custom browser selection

### Secrets Configuration

Add these secrets to your GitHub repository:

```
BASE_URL=https://your-app.com
TEST_USER_EMAIL=test@example.com
TEST_USER_PASSWORD=secure_password
ADMIN_USER_EMAIL=admin@example.com
ADMIN_USER_PASSWORD=admin_password
```

## 📊 Reporting

### HTML Reports

```bash
npm run test:report
```

Features:
- Test results overview
- Screenshots and videos
- Error details and stack traces
- Timeline view
- Filterable results

### Allure Reports

```bash
# Generate Allure report
npx allure generate allure-results --clean
npx allure open allure-report
```

## 🎯 Best Practices

### Test Organization

1. **Use Page Objects** - Encapsulate page interactions
2. **Generate Test Data** - Use faker for dynamic data
3. **Implement Waits** - Use explicit waits for reliability
4. **Handle Authentication** - Pre-authenticate for speed
5. **Clean Up** - Remove test data after tests

### Selectors

1. **Use data-testid** - Preferred for test stability
2. **Avoid CSS selectors** - Fragile to UI changes
3. **Use text content** - When appropriate
4. **Implement fallbacks** - Multiple selector strategies

### Error Handling

1. **Take screenshots** - On test failures
2. **Log test steps** - For debugging
3. **Retry mechanisms** - For flaky tests
4. **Cleanup on failure** - Prevent test pollution

## 🔧 Troubleshooting

### Common Issues

1. **Browser not found**
   ```bash
   npx playwright install
   ```

2. **Tests timing out**
   - Increase timeout in config
   - Check network conditions
   - Verify selectors

3. **Authentication failures**
   - Check credentials in .env
   - Verify login flow
   - Update selectors

4. **Flaky tests**
   - Add explicit waits
   - Use retry mechanisms
   - Check for race conditions

### Debug Mode

```bash
# Run in debug mode
npm run test:debug

# Run with browser visible
npm run test:headed

# Use Playwright Inspector
npx playwright test --debug
```

## 📚 Resources

- [Playwright Documentation](https://playwright.dev/)
- [Playwright API Reference](https://playwright.dev/docs/api/class-playwright)
- [Best Practices Guide](https://playwright.dev/docs/best-practices)
- [Debugging Guide](https://playwright.dev/docs/debug)

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Write tests for new features
4. Ensure all tests pass
5. Submit a pull request

## 📄 License

This project is licensed under the MIT License - see the LICENSE file for details.

---

## 🚀 Quick Start

```bash
# Install and setup
npm install
npx playwright install

# Run example tests
npm test

# View results
npm run test:report
```

Happy testing! 🎉
