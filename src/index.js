const BountyScout = require('./scout');
const Notifier = require('./notifier');
const Storage = require('./storage');

async function main() {
  try {
    console.log('🎯 Starting Bounty Scout...');
    
    const storage = new Storage();
    const scout = new BountyScout();
    const notifier = new Notifier();

    // Load previously found bounties
    const previousBounties = await storage.load();
    console.log(`📚 Loaded ${previousBounties.length} previous bounties`);

    // Scout for new bounties
    const currentBounties = await scout.findBounties();
    console.log(`🔍 Found ${currentBounties.length} total bounties`);

    // Find new opportunities
    const newBounties = scout.findNewBounties(previousBounties, currentBounties);
    console.log(`✨ Discovered ${newBounties.length} new opportunities`);

    if (newBounties.length > 0) {
      // Send notifications
      await notifier.notify(newBounties);
      console.log('📢 Notifications sent successfully');

      // Save updated bounty list
      await storage.save(currentBounties);
      console.log('💾 Bounty data saved');
    } else {
      console.log('ℹ️  No new bounties found');
    }

    console.log('✅ Bounty Scout completed successfully');
  } catch (error) {
    console.error('❌ Error running Bounty Scout:', error);
    process.exit(1);
  }
}

if (require.main === module) {
  main();
}

module.exports = main;
