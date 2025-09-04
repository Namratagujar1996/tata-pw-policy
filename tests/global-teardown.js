async function globalTeardown(config) {
  console.log('🧹 Starting global teardown...');
  
  // You can perform global cleanup tasks here such as:
  // - Stopping test servers
  // - Cleaning up test databases
  // - Removing test data
  // - Cleaning up temporary files
  
  try {
    // Example: Clean up authentication files
    const fs = require('fs');
    const path = require('path');
    
    const authDir = path.join(__dirname, 'auth');
    if (fs.existsSync(authDir)) {
      const authFiles = fs.readdirSync(authDir);
      for (const file of authFiles) {
        if (file.endsWith('-auth.json')) {
          fs.unlinkSync(path.join(authDir, file));
          console.log(`🗑️  Removed ${file}`);
        }
      }
    }
    
    // Example: Clean up test data
    // await cleanupTestDatabase();
    
    // Example: Clean up uploaded files
    // await cleanupTestUploads();
    
    console.log('✅ Global teardown completed');
    
  } catch (error) {
    console.error('❌ Error during global teardown:', error.message);
  }
}

module.exports = globalTeardown;
