require('dotenv').config();

module.exports = {
  // Email configuration
  email: {
    enabled: process.env.EMAIL_ENABLED === 'true',
    service: process.env.EMAIL_SERVICE || 'gmail',
    user: process.env.EMAIL_USER,
    password: process.env.EMAIL_PASSWORD,
    to: process.env.EMAIL_TO
  },
  
  // Scanning configuration
  scan: {
    interval: parseInt(process.env.SCAN_INTERVAL) || 3600000, // Default: 1 hour
    platforms: (process.env.PLATFORMS || 'hackerone,bugcrowd,intigriti').split(',').map(p => p.trim())
  },
  
  // Database configuration
  database: {
    path: process.env.DB_PATH || './data/bounties.json'
  },
  
  // Notification preferences
  notifications: {
    desktop: process.env.DESKTOP_NOTIFICATIONS === 'true',
    console: process.env.CONSOLE_NOTIFICATIONS !== 'false' // Default: true
  }
};