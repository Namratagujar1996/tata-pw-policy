#!/usr/bin/env node

const { spawn } = require('child_process');
const path = require('path');
const fs = require('fs');

/**
 * TATA Insurance Test Runner
 * This script provides an easy way to run specific TATA insurance automation tests
 */

const TATA_TESTS = {
  login: 'tests/tata-login.spec.js',
  dashboard: 'tests/tata-dashboard.spec.js',
  e2e: 'tests/tata-e2e.spec.js',
  all: 'tests/tata-*.spec.js'
};

const BROWSERS = ['chromium', 'firefox', 'webkit'];

function printBanner() {
  console.log('\n🏢 TATA Insurance Automation Test Runner');
  console.log('==========================================');
  console.log('');
}

function printUsage() {
  console.log('Usage: node run-tata-tests.js [options]');
  console.log('');
  console.log('Options:');
  console.log('  --test <type>     Test type: login, dashboard, e2e, all (default: all)');
  console.log('  --browser <name>  Browser: chromium, firefox, webkit (default: chromium)');
  console.log('  --headed          Run tests in headed mode');
  console.log('  --debug           Run tests in debug mode');
  console.log('  --ui              Run tests with Playwright UI');
  console.log('  --report          Show test report after completion');
  console.log('  --help, -h        Show this help message');
  console.log('');
  console.log('Examples:');
  console.log('  node run-tata-tests.js --test login --headed');
  console.log('  node run-tata-tests.js --test e2e --browser firefox');
  console.log('  node run-tata-tests.js --test all --report');
  console.log('');
}

function parseArgs() {
  const args = process.argv.slice(2);
  const options = {
    test: 'all',
    browser: 'chromium',
    headed: false,
    debug: false,
    ui: false,
    report: false,
    help: false
  };

  for (let i = 0; i < args.length; i++) {
    const arg = args[i];
    
    switch (arg) {
      case '--test':
        if (i + 1 < args.length) {
          options.test = args[++i];
        }
        break;
      case '--browser':
        if (i + 1 < args.length) {
          options.browser = args[++i];
        }
        break;
      case '--headed':
        options.headed = true;
        break;
      case '--debug':
        options.debug = true;
        break;
      case '--ui':
        options.ui = true;
        break;
      case '--report':
        options.report = true;
        break;
      case '--help':
      case '-h':
        options.help = true;
        break;
    }
  }

  return options;
}

function validateOptions(options) {
  if (!TATA_TESTS[options.test]) {
    console.error(`❌ Invalid test type: ${options.test}`);
    console.error(`Available tests: ${Object.keys(TATA_TESTS).join(', ')}`);
    return false;
  }

  if (!BROWSERS.includes(options.browser)) {
    console.error(`❌ Invalid browser: ${options.browser}`);
    console.error(`Available browsers: ${BROWSERS.join(', ')}`);
    return false;
  }

  return true;
}

function buildPlaywrightCommand(options) {
  const cmd = 'npx';
  const args = ['playwright', 'test'];

  // Add test file
  args.push(TATA_TESTS[options.test]);

  // Add browser project
  args.push('--project', options.browser);

  // Add mode options
  if (options.headed) {
    args.push('--headed');
  }

  if (options.debug) {
    args.push('--debug');
  }

  if (options.ui) {
    args.push('--ui');
  }

  return { cmd, args };
}

function runTests(options) {
  return new Promise((resolve, reject) => {
    const { cmd, args } = buildPlaywrightCommand(options);
    
    console.log(`🚀 Running TATA ${options.test} tests on ${options.browser}...`);
    console.log(`Command: ${cmd} ${args.join(' ')}`);
    console.log('');

    const testProcess = spawn(cmd, args, {
      stdio: 'inherit',
      shell: true
    });

    testProcess.on('close', (code) => {
      if (code === 0) {
        console.log('');
        console.log('✅ Tests completed successfully!');
        resolve(code);
      } else {
        console.log('');
        console.log('❌ Tests failed!');
        reject(new Error(`Test process exited with code ${code}`));
      }
    });

    testProcess.on('error', (error) => {
      console.error('❌ Failed to start test process:', error.message);
      reject(error);
    });
  });
}

function showReport() {
  return new Promise((resolve, reject) => {
    console.log('📊 Opening test report...');
    
    const reportProcess = spawn('npx', ['playwright', 'show-report'], {
      stdio: 'inherit',
      shell: true
    });

    reportProcess.on('close', (code) => {
      resolve(code);
    });

    reportProcess.on('error', (error) => {
      console.error('❌ Failed to open report:', error.message);
      reject(error);
    });
  });
}

function checkPrerequisites() {
  // Check if credentials file exists
  const credentialsPath = path.join(__dirname, 'tests', 'data', 'tataCredentials.json');
  if (!fs.existsSync(credentialsPath)) {
    console.error('❌ Credentials file not found:', credentialsPath);
    console.error('Please ensure the credentials file exists with proper TATA login credentials.');
    return false;
  }

  // Check if page objects exist
  const loginPagePath = path.join(__dirname, 'tests', 'pages', 'TataLoginPage.js');
  if (!fs.existsSync(loginPagePath)) {
    console.error('❌ TataLoginPage.js not found:', loginPagePath);
    return false;
  }

  return true;
}

function printTestInfo(options) {
  console.log('🔧 Test Configuration:');
  console.log(`   Test Type: ${options.test}`);
  console.log(`   Browser: ${options.browser}`);
  console.log(`   Mode: ${options.headed ? 'Headed' : 'Headless'}`);
  console.log(`   Debug: ${options.debug ? 'Enabled' : 'Disabled'}`);
  console.log(`   UI: ${options.ui ? 'Enabled' : 'Disabled'}`);
  console.log('');
  
  if (options.test === 'all') {
    console.log('📋 Tests to run:');
    console.log('   • Login functionality tests');
    console.log('   • Dashboard interaction tests');
    console.log('   • End-to-end workflow tests');
    console.log('');
  }
}

async function main() {
  printBanner();

  const options = parseArgs();

  if (options.help) {
    printUsage();
    return;
  }

  if (!validateOptions(options)) {
    return process.exit(1);
  }

  if (!checkPrerequisites()) {
    return process.exit(1);
  }

  printTestInfo(options);

  try {
    await runTests(options);

    if (options.report) {
      console.log('');
      await showReport();
    }

  } catch (error) {
    console.error('Test execution failed:', error.message);
    process.exit(1);
  }
}

// Handle unhandled promise rejections
process.on('unhandledRejection', (reason, promise) => {
  console.error('Unhandled Rejection at:', promise, 'reason:', reason);
  process.exit(1);
});

// Handle uncaught exceptions
process.on('uncaughtException', (error) => {
  console.error('Uncaught Exception:', error);
  process.exit(1);
});

// Run main function
if (require.main === module) {
  main();
}

module.exports = { main, parseArgs, validateOptions };
