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
  const title = `🎯 Bounty Alert: ${count} New ${count === 1 ? 'Opportunity' : 'Opportunities'} found`;
  
  return {
    title,
    count,
    bounties
  };
};

const sendNotification = async (title, message, options = {}) => {
  try {
    // Check if notifications are supported
    if (!('Notification' in window)) {
      console.warn('This browser does not support desktop notifications');
      return false;
    }

    // Request permission if needed
    if (Notification.permission === 'default') {
      await Notification.requestPermission();
    }

    // Send notification if permission granted
    if (Notification.permission === 'granted') {
      const notification = new Notification(title, {
        body: message,
        icon: options.icon || '/icon.png',
        badge: options.badge || '/badge.png',
        tag: options.tag || 'bounty-alert',
        requireInteraction: options.requireInteraction || false,
        ...options
      });

      if (options.onClick) {
        notification.onclick = options.onClick;
      }

      return true;
    }

    return false;
  } catch (error) {
    console.error('Error sending notification:', error);
    return false;
  }
};

module.exports = {
  formatBountyNotification,
  sendNotification
};
