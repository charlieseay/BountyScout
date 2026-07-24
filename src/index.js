const axios = require('axios');
const fs = require('fs').promises;
const path = require('path');

const CONFIG = {
  GITHUB_TOKEN: process.env.GITHUB_TOKEN,
  TELEGRAM_BOT_TOKEN: process.env.TELEGRAM_BOT_TOKEN,
  TELEGRAM_CHAT_ID: process.env.TELEGRAM_CHAT_ID,
  DISCORD_WEBHOOK_URL: process.env.DISCORD_WEBHOOK_URL,
  DATA_FILE: path.join(__dirname, '..', 'data', 'bounties.json'),
  PLATFORMS: [
    {
      name: 'HackerOne',
      searchQuery: 'label:"bounty" OR label:"bug-bounty" state:open',
    },
    {
      name: 'GitHub',
      searchQuery: 'label:"bounty" OR label:"💰bounty" OR label:"bug-bounty" state:open sort:created-desc',
    }
  ]
};

class BountyScout {
  constructor() {
    this.seenBounties = new Set();
    this.newBounties = [];
  }

  async initialize() {
    try {
      const data = await fs.readFile(CONFIG.DATA_FILE, 'utf8');
      const parsed = JSON.parse(data);
      this.seenBounties = new Set(parsed.seenBounties || []);
      console.log(`Loaded ${this.seenBounties.size} previously seen bounties`);
    } catch (error) {
      console.log('No existing data file found, starting fresh');
      await this.ensureDataDirectory();
    }
  }

  async ensureDataDirectory() {
    const dataDir = path.dirname(CONFIG.DATA_FILE);
    try {
      await fs.mkdir(dataDir, { recursive: true });
    } catch (error) {
      console.error('Error creating data directory:', error.message);
    }
  }

  async searchGitHubIssues(query, page = 1) {
    try {
      const response = await axios.get('https://api.github.com/search/issues', {
        params: {
          q: query,
          per_page: 100,
          page: page
        },
        headers: {
          'Authorization': `token ${CONFIG.GITHUB_TOKEN}`,
          'Accept': 'application/vnd.github.v3+json',
          'User-Agent': 'BountyScout'
        }
      });
      return response.data.items || [];
    } catch (error) {
      console.error(`Error searching GitHub: ${error.message}`);
      if (error.response) {
        console.error(`Status: ${error.response.status}`);
        console.error(`Data: ${JSON.stringify(error.response.data)}`);
      }
      return [];
    }
  }

  extractBountyAmount(text) {
    if (!text) return null;
    
    const patterns = [
      /\$([0-9,]+(?:\.[0-9]{2})?)/,
      /([0-9,]+)\s*(?:USD|usd|dollars?)/i,
      /bounty[:\s]*\$?([0-9,]+)/i,
      /reward[:\s]*\$?([0-9,]+)/i
    ];

    for (const pattern of patterns) {
      const match = text.match(pattern);
      if (match) {
        return match[1].replace(/,/g, '');
      }
    }
    return null;
  }

  async scoutBounties() {
    console.log('Starting bounty scout...');
    
    const queries = [
      'label:bounty state:open',
      'label:"bug bounty" state:open',
      'label:💰bounty state:open',
      'bounty in:title state:open',
      'reward in:title state:open label:bounty',
      '"bug bounty" in:title state:open'
    ];

    const allIssues = [];
    const seenUrls = new Set();

    for (const query of queries) {
      console.log(`Searching with query: ${query}`);
      const issues = await this.searchGitHubIssues(query);
      
      for (const issue of issues) {
        if (!seenUrls.has(issue.html_url)) {
          seenUrls.add(issue.html_url);
          allIssues.push(issue);
        }
      }
      
      // Rate limiting
      await new Promise(resolve => setTimeout(resolve, 1000));
    }

    console.log(`Found ${allIssues.length} total issues`);

    for (const issue of allIssues) {
      const bountyId = `${issue.repository_url}#${issue.number}`;
      
      if (!this.seenBounties.has(bountyId)) {
        const bountyAmount = this.extractBountyAmount(issue.title + ' ' + issue.body);
        
        const bounty = {
          id: bountyId,
          title: issue.title,
          url: issue.html_url,
          repository: issue.repository_url.replace('https://api.github.com/repos/', ''),
          labels: issue.labels.map(l => l.name),
          createdAt: issue.created_at,
          amount: bountyAmount,
          state: issue.state
        };

        this.newBounties.push(bounty);
        this.seenBounties.add(bountyId);
      }
    }

    console.log(`Found ${this.newBounties.length} new bounties`);
    return this.newBounties;
  }

  async saveData() {
    await this.ensureDataDirectory();
    
    const data = {
      seenBounties: Array.from(this.seenBounties),
      lastUpdated: new Date().toISOString(),
      totalBounties: this.seenBounties.size
    };

    await fs.writeFile(CONFIG.DATA_FILE, JSON.stringify(data, null, 2));
    console.log('Data saved successfully');
  }

  async notifyTelegram(bounties) {
    if (!CONFIG.TELEGRAM_BOT_TOKEN || !CONFIG.TELEGRAM_CHAT_ID) {
      console.log('Telegram credentials not configured, skipping notification');
      return;
    }

    try {
      const message = this.formatTelegramMessage(bounties);
      
      await axios.post(
        `https://api.telegram.org/bot${CONFIG.TELEGRAM_BOT_TOKEN}/sendMessage`,
        {
          chat_id: CONFIG.TELEGRAM_CHAT_ID,
          text: message,
          parse_mode: 'Markdown',
          disable_web_page_preview: false
        }
      );
      
      console.log('Telegram notification sent successfully');
    } catch (error) {
      console.error('Error sending Telegram notification:', error.message);
    }
  }

  formatTelegramMessage(bounties) {
    if (bounties.length === 0) {
      return '🔍 No new bounties found in this scan.';
    }

    let message = `🎯 *Bounty Alert: ${bounties.length} New ${bounties.length === 1 ? 'Opportunity' : 'Opportunities'} Found*\n\n`;
    
    bounties.slice(0, 10).forEach((bounty, index) => {
      const amount = bounty.amount ? ` 💰 $${bounty.amount}` : '';
      message += `${index + 1}. *${this.escapeMarkdown(bounty.title)}*${amount}\n`;
      message += `   📦 ${this.escapeMarkdown(bounty.repository)}\n`;
      message += `   🔗 [View Issue](${bounty.url})\n\n`;
    });

    if (bounties.length > 10) {
      message += `_...and ${bounties.length - 10} more!_\n`;
    }

    return message;
  }

  escapeMarkdown(text) {
    return text.replace(/([_*\[\]()~`>#+\-=|{}.!])/g, '\\$1');
  }

  async notifyDiscord(bounties) {
    if (!CONFIG.DISCORD_WEBHOOK_URL) {
      console.log('Discord webhook not configured, skipping notification');
      return;
    }

    try {
      const embed = this.formatDiscordEmbed(bounties);
      
      await axios.post(CONFIG.DISCORD_WEBHOOK_URL, {
        embeds: [embed]
      });
      
      console.log('Discord notification sent successfully');
    } catch (error) {
      console.error('Error sending Discord notification:', error.message);
    }
  }

  formatDiscordEmbed(bounties) {
    if (bounties.length === 0) {
      return {
        title: '🔍 Bounty Scout Report',
        description: 'No new bounties found in this scan.',
        color: 3447003,
        timestamp: new Date().toISOString()
      };
    }

    const fields = bounties.slice(0, 10).map(bounty => {
      const amount = bounty.amount ? ` 💰 $${bounty.amount}` : '';
      return {
        name: `${bounty.title}${amount}`,
        value: `📦 ${bounty.repository}\n🔗 [View Issue](${bounty.url})`,
        inline: false
      };
    });

    return {
      title: `🎯 Bounty Alert: ${bounties.length} New ${bounties.length === 1 ? 'Opportunity' : 'Opportunities'} Found`,
      color: 5814783,
      fields: fields,
      footer: {
        text: bounties.length > 10 ? `Showing 10 of ${bounties.length} bounties` : `Total: ${bounties.length} bounties`
      },
      timestamp: new Date().toISOString()
    };
  }

  async run() {
    try {
      await this.initialize();
      const bounties = await this.scoutBounties();
      
      if (bounties.length > 0) {
        await this.notifyTelegram(bounties);
        await this.notifyDiscord(bounties);
        
        // Save summary
        const summaryPath = path.join(__dirname, '..', 'data', 'latest-bounties.json');
        await fs.writeFile(summaryPath, JSON.stringify(bounties, null, 2));
      }
      
      await this.saveData();
      
      console.log('\n✅ Bounty scout completed successfully!');
      console.log(`Total bounties tracked: ${this.seenBounties.size}`);
      console.log(`New bounties found: ${bounties.length}`);
    } catch (error) {
      console.error('Error running bounty scout:', error);
      process.exit(1);
    }
  }
}

// Run the scout
const scout = new BountyScout();
scout.run();
