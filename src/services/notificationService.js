const { formatBountyAlertTitle } = require('../utils/notificationFormatter');

/**
 * Sends bounty alert notifications
 * @param {number} opportunityCount - Number of new opportunities
 * @param {Array} opportunities - Array of opportunity objects
 * @returns {Promise<void>}
 */
async function sendBountyAlert(opportunityCount, opportunities = []) {
  try {
    if (!opportunityCount || opportunityCount === 0) {
      console.log('No new opportunities to notify about');
      return;
    }

    const title = formatBountyAlertTitle(opportunityCount);
    
    // Log the notification
    console.log(title);
    
    // If opportunities data is provided, log details
    if (opportunities.length > 0) {
      console.log('Opportunity details:');
      opportunities.forEach((opp, index) => {
        console.log(`${index + 1}. ${opp.title || 'Untitled'} - ${opp.reward || 'N/A'}`);
      });
    }
    
    // TODO: Integrate with actual notification service (email, Slack, Discord, etc.)
    // Example: await sendEmailNotification(title, opportunities);
    // Example: await sendSlackNotification(title, opportunities);
    
    return { success: true, title, count: opportunityCount };
  } catch (error) {
    console.error('Error sending bounty alert:', error.message);
    throw error;
  }
}

module.exports = {
  sendBountyAlert
};
