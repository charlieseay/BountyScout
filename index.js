const { sendBountyAlert } = require('./src/services/notificationService');
const { formatBountyAlertTitle } = require('./src/utils/notificationFormatter');

module.exports = {
  sendBountyAlert,
  formatBountyAlertTitle
};
