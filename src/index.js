const BountyScout = require('./scout');
const NotificationService = require('./notifications');
const StorageService = require('./storage');
const config = require('./config');

async function main() {
  try {
    console.log('🎯 Starting Bounty Scout...');
    
    const scout = new BountyScout(config);
    const notificationService = new NotificationService(config);
    const storageService = new StorageService();
    
    // Load previously found bounties
    const previousBounties = await storageService.load();
    console.log(`📚 Loaded ${previousBounties.length} previous bounties`);
    
    // Scout for new bounties
    const allBounties = await scout.findBounties();
    console.log(`🔍 Found ${allBounties.length} total bounties`);
    
    // Filter new bounties
    const newBounties = allBounties.filter(bounty => 
      !previousBounties.some(prev => prev.id === bounty.id)
    );
    
    if (newBounties.length > 0) {
      console.log(`🎉 Found ${newBounties.length} new bounties!`);
      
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
