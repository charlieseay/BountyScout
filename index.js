const { sendBountyAlert } = require('./src/services/notificationService');
const { formatBountyAlertTitle } = require('./src/utils/notificationFormatter');

// Example usage
async function main() {
  try {
    // Example: 14 new opportunities found
    const opportunities = [
      { title: 'XSS Vulnerability in Login Form', reward: '$500', platform: 'HackerOne' },
      { title: 'SQL Injection in Search', reward: '$1000', platform: 'Bugcrowd' },
      { title: 'CSRF Token Bypass', reward: '$750', platform: 'HackerOne' },
      { title: 'Authentication Bypass', reward: '$2000', platform: 'Synack' },
      { title: 'Remote Code Execution', reward: '$5000', platform: 'HackerOne' },
      { title: 'Information Disclosure', reward: '$300', platform: 'Bugcrowd' },
      { title: 'Privilege Escalation', reward: '$1500', platform: 'HackerOne' },
      { title: 'SSRF Vulnerability', reward: '$800', platform: 'Bugcrowd' },
      { title: 'Open Redirect', reward: '$200', platform: 'HackerOne' },
      { title: 'XML External Entity', reward: '$1200', platform: 'Synack' },
      { title: 'Insecure Direct Object Reference', reward: '$600', platform: 'Bugcrowd' },
      { title: 'Cross-Site Request Forgery', reward: '$400', platform: 'HackerOne' },
      { title: 'Security Misconfiguration', reward: '$350', platform: 'Bugcrowd' },
      { title: 'Broken Access Control', reward: '$900', platform: 'HackerOne' }
    ];

    await sendBountyAlert(14, opportunities);
  } catch (error) {
    console.error('Error in main:', error);
    process.exit(1);
  }
}

// Run if executed directly
if (require.main === module) {
  main();
}

module.exports = {
  sendBountyAlert,
  formatBountyAlertTitle
};
