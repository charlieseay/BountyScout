const BountyScout = require('./scout');
const NotificationService = require('./notifications');
const StorageService = require('./storage');
const logger = require('./utils/logger');

async function main() {
  try {
    logger.info('🎯 Starting Bounty Scout...');

    const scout = new BountyScout();
    const storage = new StorageService();
    const notifier = new NotificationService();

    // Load previously found bounties
    const previousBounties = await storage.load();
    logger.info(`Loaded ${previousBounties.length} previous bounties`);

    // Scout for new bounties
    const currentBounties = await scout.findBounties();
    logger.info(`Found ${currentBounties.length} total bounties`);

    // Find new bounties
    const newBounties = currentBounties.filter(
      (bounty) => !previousBounties.some((prev) => prev.id === bounty.id)
    );

    logger.info(`Discovered ${newBounties.length} new bounties`);

    if (newBounties.length > 0) {
      // Send notifications
      await notifier.notify(newBounties);

      // Save updated bounty list
      await storage.save(currentBounties);

      logger.info('✅ Bounty scout completed successfully');
    } else {
      logger.info('No new bounties found');
    }
  } catch (error) {
    logger.error('❌ Error running bounty scout:', error);
    process.exit(1);
  }
}

if (require.main === module) {
  main();
}

module.exports = main;