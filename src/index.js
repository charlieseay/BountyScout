const BountyScout = require('./bountyScout');
const NotificationService = require('./notificationService');
const StorageService = require('./storageService');

async function main() {
  try {
    console.log('🎯 Starting Bounty Scout...');
    
    const scout = new BountyScout();
    const notificationService = new NotificationService();
    const storageService = new StorageService();
    
    // Load previously found bounties
    const previousBounties = await storageService.load();
    console.log(`📦 Loaded ${previousBounties.length} previous bounties`);
    
    // Fetch new bounties
    const currentBounties = await scout.fetchBounties();
    console.log(`🔍 Found ${currentBounties.length} total bounties`);
    
    // Find new opportunities
    const newBounties = scout.findNewBounties(previousBounties, currentBounties);
    console.log(`✨ Discovered ${newBounties.length} new opportunities`);
    
    // Send notifications if there are new bounties
    if (newBounties.length > 0) {
      await notificationService.notify(newBounties);
      console.log('📧 Notifications sent successfully');
      
      // Save updated bounty list
      await storageService.save(currentBounties);
      console.log('💾 Bounty data saved');
    } else {
      console.log('ℹ️  No new bounties found');
    }
    
    console.log('✅ Bounty Scout completed successfully');
  } catch (error) {
    console.error('❌ Error running Bounty Scout:', error.message);
    console.error(error.stack);
    process.exit(1);
  }
}

if (require.main === module) {
  main();
}

module.exports = main;
