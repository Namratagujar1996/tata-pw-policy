# TATA Insurance Automation Guide

## 🏢 Overview

This automation framework is specifically designed for testing the **TATA Insurance website** ([https://uatlifekaplan.tmibasl.in/](https://uatlifekaplan.tmibasl.in/)) using Playwright with JavaScript.

## 🔐 Credentials and Configuration

### Admin Credentials
- **Username**: `binaryadmin2`
- **Password**: `Admin@123`
- **Role**: Administrator

### Configuration Files
- **Credentials**: `tests/data/tataCredentials.json`
- **Environment**: UAT (User Acceptance Testing)
- **Base URL**: `https://uatlifekaplan.tmibasl.in/`

## 📁 TATA-Specific Files Structure

```
├── tests/
│   ├── data/
│   │   └── tataCredentials.json       # TATA credentials and configuration
│   ├── pages/
│   │   ├── TataLoginPage.js          # TATA login page object
│   │   └── TataDashboardPage.js      # TATA dashboard page object
│   ├── tata-login.spec.js            # Login functionality tests
│   ├── tata-dashboard.spec.js        # Dashboard interaction tests
│   └── tata-e2e.spec.js             # End-to-end workflow tests
├── run-tata-tests.js                 # Custom test runner for TATA tests
└── TATA_AUTOMATION_GUIDE.md         # This guide
```

## 🚀 Quick Start

### 1. Installation
```bash
# Install dependencies
npm install

# Install Playwright browsers
npx playwright install
```

### 2. Running TATA Tests

#### Using NPM Scripts (Recommended)
```bash
# Run all TATA tests
npm run tata:all

# Run only login tests
npm run tata:login

# Run only dashboard tests
npm run tata:dashboard

# Run end-to-end tests
npm run tata:e2e

# Run tests in headed mode (visible browser)
npm run tata:headed

# Run tests in debug mode
npm run tata:debug

# Run tests in Firefox
npm run tata:firefox

# Run tests in Safari
npm run tata:webkit

# Run tests and show report
npm run tata:report
```

#### Using Custom Test Runner
```bash
# Basic usage
node run-tata-tests.js

# Specific test types
node run-tata-tests.js --test login --headed
node run-tata-tests.js --test dashboard --browser firefox
node run-tata-tests.js --test e2e --debug

# Show help
node run-tata-tests.js --help
```

#### Using Playwright Directly
```bash
# Run specific test files
npx playwright test tests/tata-login.spec.js --headed
npx playwright test tests/tata-dashboard.spec.js --project chromium
npx playwright test tests/tata-e2e.spec.js --debug
```

## 🧪 Test Suites

### 1. Login Tests (`tata-login.spec.js`)

**Test Categories:**
- ✅ **Login Page Verification** - Validates page elements and company information
- ✅ **Valid Login Tests** - Tests successful login with admin credentials
- ✅ **Invalid Login Tests** - Tests various failure scenarios
- ✅ **Login Form Interactions** - Tests form clearing, special characters
- ✅ **Message Dialogs** - Handles data saved messages and notifications
- ✅ **Browser Conditions** - Tests slow network and responsive design

**Key Features:**
- Comprehensive credential validation
- Error message verification
- Form interaction testing
- Cross-browser compatibility
- Screenshot capture on failure

### 2. Dashboard Tests (`tata-dashboard.spec.js`)

**Test Categories:**
- ✅ **Dashboard Load and Navigation** - Verifies dashboard elements and navigation
- ✅ **Dashboard Widgets** - Tests widget display and functionality
- ✅ **User Menu and Profile** - Tests user menu interactions
- ✅ **Search and Filtering** - Tests dashboard search functionality
- ✅ **Data Operations** - Tests table interactions and data handling
- ✅ **Performance Testing** - Tests loading states and responsiveness
- ✅ **Security Testing** - Validates session persistence

**Key Features:**
- Widget and data table validation
- Navigation menu testing
- Responsive design verification
- Performance monitoring
- Security validation

### 3. End-to-End Tests (`tata-e2e.spec.js`)

**Test Categories:**
- ✅ **Complete User Journey** - Full login to dashboard workflow
- ✅ **Error Recovery** - Tests error scenarios and recovery
- ✅ **Cross-Browser Compatibility** - Tests across different browsers
- ✅ **Performance Testing** - Tests rapid interactions and load handling
- ✅ **Security Validation** - Tests XSS and SQL injection prevention
- ✅ **Accessibility Testing** - Tests keyboard navigation and usability

**Key Features:**
- Complete workflow validation
- Error scenario handling
- Security testing
- Performance validation
- Accessibility compliance

## 🎯 Page Object Models

### TataLoginPage.js

**Key Methods:**
```javascript
// Navigation
await loginPage.goto()
await loginPage.waitForLoginPageToLoad()

// Login Actions
await loginPage.loginAsAdmin()
await loginPage.login(username, password)
await loginPage.fillUsername(username)
await loginPage.fillPassword(password)
await loginPage.clickLogin()

// Verification
await loginPage.isLoginSuccessful()
await loginPage.verifyPageElements()
await loginPage.validateCompanyInfo()

// Error Handling
await loginPage.isErrorMessageVisible()
await loginPage.getErrorMessage()
await loginPage.testInvalidCredentials()

// Utilities
await loginPage.clearLoginForm()
await loginPage.takeScreenshotWithTimestamp(name)
```

### TataDashboardPage.js

**Key Methods:**
```javascript
// Navigation
await dashboardPage.waitForDashboardToLoad()
await dashboardPage.isOnDashboard()

// Dashboard Interactions
await dashboardPage.getWelcomeMessage()
await dashboardPage.clickUserMenu()
await dashboardPage.logout()
await dashboardPage.navigateToMenuItem(menuText)
await dashboardPage.searchInDashboard(searchTerm)

// Data Operations
await dashboardPage.getTableData()
await dashboardPage.clickTableRowAction(rowIndex, actionText)
await dashboardPage.getWidgetsCount()
await dashboardPage.isWidgetVisible(widgetText)

// Verification
await dashboardPage.verifyDashboardElements()
await dashboardPage.waitForDataTableToLoad()

// Utilities
await dashboardPage.handleNotifications()
await dashboardPage.takeDashboardScreenshot(name)
```

## 📊 Test Data and Configuration

### Credentials Structure (`tataCredentials.json`)
```json
{
  "environments": {
    "uat": {
      "baseUrl": "https://uatlifekaplan.tmibasl.in/",
      "name": "UAT Environment"
    }
  },
  "users": {
    "admin": {
      "username": "binaryadmin2",
      "password": "Admin@123",
      "role": "admin"
    }
  },
  "testData": {
    "validCredentials": [...],
    "invalidCredentials": [...],
    "loginMessages": {...}
  },
  "selectors": {
    "login": {...},
    "dashboard": {...}
  },
  "timeouts": {...},
  "companyInfo": {...}
}
```

### Test Data Features
- ✅ **Multiple User Types** - Admin, test users
- ✅ **Valid/Invalid Credentials** - Comprehensive test scenarios
- ✅ **Dynamic Selectors** - Flexible element identification
- ✅ **Configurable Timeouts** - Optimized wait times
- ✅ **Company Validation** - TATA-specific information verification

## 🔧 Configuration and Customization

### Playwright Configuration
The framework is pre-configured for TATA website with:
- **Base URL**: `https://uatlifekaplan.tmibasl.in/`
- **HTTPS Error Handling**: Enabled
- **Custom Headers**: User-Agent and Accept headers
- **Screenshots**: On failure
- **Videos**: On failure
- **Traces**: On retry

### Environment Variables
```bash
# Override base URL
BASE_URL=https://uatlifekaplan.tmibasl.in/

# Test credentials (optional - uses JSON file by default)
ADMIN_USERNAME=binaryadmin2
ADMIN_PASSWORD=Admin@123
```

## 📈 Reporting and Debugging

### Screenshots
Screenshots are automatically captured:
- ✅ On test failures
- ✅ At key test steps
- ✅ With timestamps for identification
- ✅ Saved in `test-results/screenshots/`

### Test Reports
```bash
# Generate and view HTML report
npm run test:report

# View after TATA tests
npm run tata:report
```

### Debug Mode
```bash
# Debug specific test
npm run tata:debug

# Debug with Playwright Inspector
npx playwright test tests/tata-login.spec.js --debug
```

## 🛠️ Troubleshooting

### Common Issues and Solutions

#### 1. Login Failures
```bash
# Check credentials in JSON file
cat tests/data/tataCredentials.json

# Run in headed mode to see browser
npm run tata:headed

# Enable debug mode
npm run tata:debug
```

#### 2. Selector Issues
```bash
# Use codegen to identify selectors
npx playwright codegen https://uatlifekaplan.tmibasl.in/

# Update selectors in tataCredentials.json
```

#### 3. Network Issues
```bash
# Check HTTPS configuration
# Verify ignoreHTTPSErrors: true in playwright.config.js

# Test network connectivity
curl -k https://uatlifekaplan.tmibasl.in/
```

#### 4. Timeout Issues
```bash
# Increase timeouts in tataCredentials.json
# Or use slower network simulation for testing
```

### Debug Information
Enable verbose logging:
```javascript
// Add to test files for debugging
console.log('Current URL:', await page.url());
console.log('Page title:', await page.title());
await page.screenshot({ path: 'debug.png' });
```

## 🔒 Security Considerations

### Test Security Features
- ✅ **XSS Prevention Testing** - Validates input sanitization
- ✅ **SQL Injection Testing** - Tests database query protection
- ✅ **Session Management** - Validates session persistence
- ✅ **Authentication Testing** - Comprehensive credential validation

### Credential Management
- ✅ **JSON Configuration** - Centralized credential storage
- ✅ **Environment Variables** - Optional secure credential override
- ✅ **gitignore Protection** - Credentials excluded from version control

## 📝 Best Practices

### Test Writing
1. **Use Page Objects** - Encapsulate page interactions
2. **Handle Waits** - Use explicit waits for reliability
3. **Screenshot Evidence** - Capture key test moments
4. **Error Handling** - Graceful failure management
5. **Cleanup** - Logout after test completion

### Maintenance
1. **Regular Updates** - Keep selectors updated with UI changes
2. **Credential Security** - Rotate test credentials regularly
3. **Performance Monitoring** - Monitor test execution times
4. **Cross-Browser Testing** - Regular testing across browsers

## 🚀 Advanced Usage

### Custom Test Scenarios
```javascript
// Add custom test scenarios to existing spec files
test('custom TATA workflow', async ({ page }) => {
  const loginPage = new TataLoginPage(page);
  const dashboardPage = new TataDashboardPage(page);
  
  // Your custom test logic here
});
```

### CI/CD Integration
The tests are ready for CI/CD with:
- ✅ GitHub Actions workflow
- ✅ Docker support
- ✅ Parallel execution
- ✅ Artifact collection

### Performance Testing
```bash
# Run tests with performance monitoring
npm run tata:all --reporter=html,json

# Analyze test duration and performance
```

## 📞 Support and Contact

For issues specific to TATA Insurance automation:

1. **Check Test Reports** - Review HTML reports for detailed failure information
2. **Enable Debug Mode** - Use headed/debug mode to see browser interactions
3. **Verify Credentials** - Ensure admin credentials are correct and valid
4. **Update Selectors** - Web page changes may require selector updates

---

## 🎉 Success Metrics

When properly configured, you should see:
- ✅ **Login Tests**: 100% pass rate with admin credentials
- ✅ **Dashboard Tests**: Successful navigation and interaction
- ✅ **E2E Tests**: Complete workflow validation
- ✅ **Screenshots**: Clear evidence of test execution
- ✅ **Reports**: Detailed HTML reports with test results

**Happy Testing! 🚀**
