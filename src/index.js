const BountyScout = require('./bountyScout');
const NotificationService = require('./notificationService');
const StorageService = require('./storageService');
const config = require('./config');

async function main() {
  try {
    console.log('🎯 Starting Bounty Scout...');
    
    const scout = new BountyScout(config);
    const notificationService = new NotificationService(config);
    const storageService = new StorageService();
    
    // Load previously found bounties
    const previousBounties = await storageService.load();
    console.log(`📦 Loaded ${previousBounties.length} previous bounties`);
    
    // Search for new bounties
    const allBounties = await scout.searchBounties();
    console.log(`🔍 Found ${allBounties.length} total bounties`);
    
    // Filter new bounties
    const previousIds = new Set(previousBounties.map(b => b.id));
    const newBounties = allBounties.filter(b => !previousIds.has(b.id));
    
    console.log(`✨ Discovered ${newBounties.length} new bounties`);
    
    if (newBounties.length > 0) {
      // Send notifications
      await notificationService.notify(newBounties);
      
      // Save updated bounty list
      await storageService.save(allBounties);
      
      console.log('✅ Notifications sent and data saved');
    } else {
      console.log('ℹ️ No new bounties found');
    }
    
  } catch (error) {
    console.error('❌ Error running Bounty Scout:', error);
    process.exit(1);
  }
}

if (require.main === module) {
  main();
}

module.exports = main;
