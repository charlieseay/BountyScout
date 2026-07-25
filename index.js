/**
 * BountyScout - Main Entry Point
 */

const BountyNotifier = require('./src/services/bountyNotifier');
const { formatBountyNotification, sendNotification } = require('./src/utils/notificationHelper');

module.exports = {
  BountyNotifier,
  formatBountyNotification,
  sendNotification
};
