# 🎯 BountyScout

Automated bug bounty opportunity scanner and notifier that helps you stay updated with the latest bounty programs.

## Features

- 🔍 Automated scanning of multiple bug bounty platforms
- 📧 Email notifications for new opportunities
- 🖥️ Desktop notifications (optional)
- 💾 Local database to track opportunities
- ⚙️ Configurable scanning intervals
- 🎨 Beautiful HTML email templates

## Installation

```bash
npm install
```

## Configuration

1. Copy `.env.example` to `.env`:
```bash
cp .env.example .env
```

2. Edit `.env` with your configuration:

```env
# Email Configuration (optional)
EMAIL_ENABLED=true
EMAIL_SERVICE=gmail
EMAIL_USER=your-email@gmail.com
EMAIL_PASSWORD=your-app-password
EMAIL_TO=recipient@example.com

# Scanning Configuration
SCAN_INTERVAL=3600000  # 1 hour in milliseconds
PLATFORMS=hackerone,bugcrowd,intigriti

# Database Configuration
DB_PATH=./data/bounties.json

# Notification Preferences
DESKTOP_NOTIFICATIONS=true
CONSOLE_NOTIFICATIONS=true
```

### Email Setup (Gmail)

For Gmail, you need to use an App Password:

1. Enable 2-Factor Authentication on your Google account
2. Go to https://myaccount.google.com/apppasswords
3. Generate a new app password
4. Use this password in the `EMAIL_PASSWORD` field

## Usage

### Start the scanner

```bash
npm start
```

### Development mode (with auto-reload)

```bash
npm run dev
```

## Notification Format

When new opportunities are found, you'll receive notifications with:

- **Title**: "🎯 Bounty Alert: X New Opportunities Found"
- **Details**: Platform, reward, description, tags, and direct links
- **Formats**: Console output, email (HTML & plain text), and desktop notifications

### Example Notification

```
🎯 Bounty Alert: 15 New Opportunities Found

1. Example Bug Bounty Program
   Platform: HackerOne
   Reward: $500 - $10,000
   Description: Looking for security vulnerabilities...
   URL: https://example.com/bounty
   Tags: web, api, mobile
```

## Project Structure

```
bountyscout/
├── src/
│   ├── notifier.js      # Notification system
│   └── config.js        # Configuration management
├── data/
│   └── bounties.json    # Local database
├── index.js             # Main application
├── package.json         # Dependencies
├── .env.example         # Example configuration
└── README.md           # Documentation
```

## Extending the Scanner

To add support for new bug bounty platforms, implement a scanner function in `index.js`:

```javascript
async function scanPlatform(platformName) {
  // Implement platform-specific scanning logic
  // Return array of opportunities in this format:
  return [
    {
      id: 'unique-id',
      title: 'Program Name',
      platform: 'Platform Name',
      reward: '$500 - $10,000',
      description: 'Program description',
      url: 'https://...',
      tags: ['web', 'api']
    }
  ];
}
```

## Error Handling

The application includes comprehensive error handling:

- Failed email notifications won't crash the app
- Database errors are logged and handled gracefully
- Network errors during scanning are caught and reported

## Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

## License

MIT License - feel free to use this project for personal or commercial purposes.

## Disclaimer

This tool is for educational and legitimate bug bounty hunting purposes only. Always respect the terms of service of bug bounty platforms and programs.

## Support

If you encounter any issues or have questions, please open an issue on GitHub.