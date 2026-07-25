const notifier = require('./src/notifier');
const config = require('./src/config');
const fs = require('fs');
const path = require('path');

// Ensure data directory exists
const dataDir = path.dirname(config.database.path);
if (!fs.existsSync(dataDir)) {
  fs.mkdirSync(dataDir, { recursive: true });
}

/**
 * Load previously found opportunities from database
 * @returns {Array} Array of previously found opportunities
 */
function loadDatabase() {
  try {
    if (fs.existsSync(config.database.path)) {
      const data = fs.readFileSync(config.database.path, 'utf8');
      return JSON.parse(data);
    }
  } catch (error) {
    console.error('Error loading database:', error.message);
  }
  return [];
}

/**
 * Save opportunities to database
 * @param {Array} opportunities - Array of opportunities to save
 */
function saveDatabase(opportunities) {
  try {
    fs.writeFileSync(config.database.path, JSON.stringify(opportunities, null, 2));
  } catch (error) {
    console.error('Error saving database:', error.message);
  }
}

/**
 * Scan for new bounty opportunities
 * @returns {Promise<Array>} Array of new opportunities found
 */
async function scanForOpportunities() {
  // This is a placeholder for the actual scanning logic
  // In a real implementation, this would scrape/API call various bug bounty platforms
  
  console.log('🔍 Scanning for new bounty opportunities...');
  
  // Simulate finding opportunities (replace with actual scanning logic)
  const mockOpportunities = [];
  
  // Example: You would implement actual scrapers/API clients here
  // for (const platform of config.scan.platforms) {
  //   const platformOpportunities = await scanPlatform(platform);
  //   mockOpportunities.push(...platformOpportunities);
  // }
  
  return mockOpportunities;
}

/**
 * Find new opportunities by comparing with database
 * @param {Array} currentOpportunities - Current opportunities found
 * @param {Array} previousOpportunities - Previously found opportunities
 * @returns {Array} New opportunities
 */
function findNewOpportunities(currentOpportunities, previousOpportunities) {
  const previousIds = new Set(previousOpportunities.map(opp => opp.id || opp.url));
  return currentOpportunities.filter(opp => {
    const id = opp.id || opp.url;
    return !previousIds.has(id);
  });
}

/**
 * Main function to run the bounty scout
 */
async function run() {
  try {
    console.log('🚀 BountyScout started');
    console.log(`Scanning platforms: ${config.scan.platforms.join(', ')}`);
    
    // Load previous opportunities
    const previousOpportunities = loadDatabase();
    console.log(`📊 Loaded ${previousOpportunities.length} previously found opportunities`);
    
    // Scan for current opportunities
    const currentOpportunities = await scanForOpportunities();
    console.log(`📊 Found ${currentOpportunities.length} total opportunities`);
    
    // Find new opportunities
    const newOpportunities = findNewOpportunities(currentOpportunities, previousOpportunities);
    
    if (newOpportunities.length > 0) {
      // Send notifications
      await notifier.notify(newOpportunities);
      
      // Update database
      const allOpportunities = [...previousOpportunities, ...newOpportunities];
      saveDatabase(allOpportunities);
      console.log(`💾 Database updated with ${newOpportunities.length} new opportunities`);
    } else {
      console.log('✅ No new opportunities found');
    }
    
  } catch (error) {
    console.error('❌ Error running BountyScout:', error.message);
    console.error(error.stack);
  }
}

/**
 * Schedule periodic scans
 */
function scheduleScans() {
  console.log(`⏰ Scheduling scans every ${config.scan.interval / 1000 / 60} minutes`);
  
  // Run immediately
  run();
  
  // Schedule periodic runs
  setInterval(run, config.scan.interval);
}

// Handle graceful shutdown
process.on('SIGINT', () => {
  console.log('\n👋 BountyScout shutting down...');
  process.exit(0);
});

process.on('SIGTERM', () => {
  console.log('\n👋 BountyScout shutting down...');
  process.exit(0);
});

// Start the application
if (require.main === module) {
  scheduleScans();
}

module.exports = { run, scanForOpportunities, findNewOpportunities };