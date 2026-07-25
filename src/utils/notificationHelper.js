/**
 * Notification Helper
 * Handles formatting and sending notifications for bounty alerts
 */

const TYPO_FIXES = {
  'Opportunityies': 'Opportunities',
  'opportunityies': 'opportunities'
};

/**
 * Fixes common typos in notification messages
 * @param {string} message - The message to fix
 * @returns {string} - The corrected message
 */
function fixTypos(message) {
  if (!message || typeof message !== 'string') {
    return message;
  }
  
  let correctedMessage = message;
  for (const [typo, correction] of Object.entries(TYPO_FIXES)) {
    const regex = new RegExp(typo, 'gi');
    correctedMessage = correctedMessage.replace(regex, (match) => {
      // Preserve the case of the original match
      if (match[0] === match[0].toUpperCase()) {
        return correction;
      }
      return correction.toLowerCase();
    });
  }
  
  return correctedMessage;
}

/**
 * Formats bounty alert notification title
 * @param {number} count - Number of new opportunities
 * @returns {string} - Formatted notification title
 */
function formatBountyAlertTitle(count) {
  if (typeof count !== 'number' || count < 0) {
    throw new Error('Count must be a non-negative number');
  }
  
  const plural = count === 1 ? 'Opportunity' : 'Opportunities';
  return `🎯 Bounty Alert: ${count} New ${plural} found`;
}

/**
 * Creates a notification object for bounty alerts
 * @param {number} count - Number of new opportunities
 * @param {Array} opportunities - Array of opportunity objects
 * @returns {Object} - Notification object
 */
function createBountyNotification(count, opportunities = []) {
  if (typeof count !== 'number' || count < 0) {
    throw new Error('Count must be a non-negative number');
  }
  
  if (!Array.isArray(opportunities)) {
    throw new Error('Opportunities must be an array');
  }
  
  return {
    title: formatBountyAlertTitle(count),
    count,
    opportunities,
    timestamp: new Date().toISOString()
  };
}

module.exports = {
  fixTypos,
  formatBountyAlertTitle,
  createBountyNotification
};