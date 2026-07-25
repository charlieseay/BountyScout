/**
 * Notification Helper
 * Handles formatting and sending notifications for bounty alerts
 */

const formatBountyNotification = (bounties) => {
  if (!bounties || !Array.isArray(bounties)) {
    throw new Error('Invalid bounties data');
  }

  const count = bounties.length;
  if (count === 0) {
    return null;
  }

  // Fix typo: "Opportunityies" -> "Opportunities"
  const title = `🎯 Bounty Alert: ${count} New ${count === 1 ? 'Opportunity' : 'Opportunities'} Found`;
  
  return {
    title,
    count,
    bounties
  };
};

const sendNotification = async (notificationData) => {
  if (!notificationData) {
    return;
  }

  try {
    // Log notification
    console.log(notificationData.title);
    
    // Additional notification logic can be added here
    // (e.g., email, Slack, Discord, etc.)
    
    return notificationData;
  } catch (error) {
    console.error('Error sending notification:', error);
    throw error;
  }
};

module.exports = {
  formatBountyNotification,
  sendNotification
};
