/**
 * Notification Helper
 * Handles formatting and sending notifications for bounty alerts
 */

const NOTIFICATION_TEMPLATES = {
  BOUNTY_ALERT: {
    title: (count) => `🎯 Bounty Alert: ${count} New ${count === 1 ? 'Opportunity' : 'Opportunities'} Found`,
    message: (bounties) => {
      if (!bounties || bounties.length === 0) {
        return 'No new bounties found.';
      }
      
      const bountyList = bounties.map((bounty, index) => {
        const title = bounty.title || 'Untitled Bounty';
        const reward = bounty.reward ? ` - ${bounty.reward}` : '';
        const platform = bounty.platform ? ` (${bounty.platform})` : '';
        return `${index + 1}. ${title}${reward}${platform}`;
      }).join('\n');
      
      return `Found ${bounties.length} new ${bounties.length === 1 ? 'opportunity' : 'opportunities'}:\n\n${bountyList}`;
    }
  }
};

/**
 * Formats notification title with correct grammar
 * @param {number} count - Number of opportunities found
 * @returns {string} Formatted notification title
 */
function formatNotificationTitle(count) {
  if (typeof count !== 'number' || count < 0) {
    count = 0;
  }
  
  return NOTIFICATION_TEMPLATES.BOUNTY_ALERT.title(count);
}

/**
 * Formats notification message with bounty details
 * @param {Array} bounties - Array of bounty objects
 * @returns {string} Formatted notification message
 */
function formatNotificationMessage(bounties) {
  if (!Array.isArray(bounties)) {
    bounties = [];
  }
  
  return NOTIFICATION_TEMPLATES.BOUNTY_ALERT.message(bounties);
}

/**
 * Creates a complete notification object
 * @param {Array} bounties - Array of bounty objects
 * @returns {Object} Notification object with title and message
 */
function createBountyNotification(bounties) {
  if (!Array.isArray(bounties)) {
    bounties = [];
  }
  
  const count = bounties.length;
  
  return {
    title: formatNotificationTitle(count),
    message: formatNotificationMessage(bounties),
    count: count,
    timestamp: new Date().toISOString()
  };
}

/**
 * Validates bounty object structure
 * @param {Object} bounty - Bounty object to validate
 * @returns {boolean} True if valid, false otherwise
 */
function isValidBounty(bounty) {
  return bounty && typeof bounty === 'object' && (bounty.title || bounty.id);
}

/**
 * Filters out invalid bounties from array
 * @param {Array} bounties - Array of bounty objects
 * @returns {Array} Filtered array of valid bounties
 */
function filterValidBounties(bounties) {
  if (!Array.isArray(bounties)) {
    return [];
  }
  
  return bounties.filter(isValidBounty);
}

module.exports = {
  formatNotificationTitle,
  formatNotificationMessage,
  createBountyNotification,
  isValidBounty,
  filterValidBounties,
  NOTIFICATION_TEMPLATES
};