const NotificationService = require('./src/services/notificationService');

/**
 * Main entry point for BountyScout
 */
class BountyScout {
  constructor() {
    this.notificationService = new NotificationService();
  }

  /**
   * Processes new bounty opportunities and sends notifications
   * @param {Array} opportunities - Array of new opportunities
   * @returns {Promise<Object>} Processing result
   */
  async processNewOpportunities(opportunities) {
    if (!Array.isArray(opportunities)) {
      throw new Error('Opportunities must be an array');
    }

    const count = opportunities.length;
    
    if (count === 0) {
      console.log('[BountyScout] No new opportunities to process');
      return { success: true, count: 0 };
    }

    // Send notification for new opportunities
    const result = await this.notificationService.sendBountyAlert(count, {
      opportunities: opportunities.map(opp => ({
        id: opp.id,
        title: opp.title,
        platform: opp.platform
      }))
    });

    return result;
  }
}

module.exports = BountyScout;

// Example usage
if (require.main === module) {
  const scout = new BountyScout();
  
  // Example: Process 12 new opportunities
  const exampleOpportunities = Array.from({ length: 12 }, (_, i) => ({
    id: i + 1,
    title: `Bounty Opportunity ${i + 1}`,
    platform: 'HackerOne'
  }));

  scout.processNewOpportunities(exampleOpportunities)
    .then(result => {
      console.log('Processing complete:', result);
    })
    .catch(error => {
      console.error('Error processing opportunities:', error);
    });
}
