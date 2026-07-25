const axios = require('axios');
const fs = require('fs').promises;
const path = require('path');

const DATA_FILE = path.join(__dirname, '..', 'data', 'bounties.json');
const CONFIG = {
  platforms: [
    {
      name: 'HackerOne',
      url: 'https://hackerone.com/opportunities/all',
      api: null // Would need API key for real implementation
    },
    {
      name: 'Bugcrowd',
      url: 'https://bugcrowd.com/programs',
      api: null
    },
    {
      name: 'Intigriti',
      url: 'https://www.intigriti.com/programs',
      api: null
    }
  ]
};

class BountyScout {
  constructor() {
    this.previousBounties = [];
    this.newBounties = [];
  }

  async loadPreviousBounties() {
    try {
      const data = await fs.readFile(DATA_FILE, 'utf8');
      this.previousBounties = JSON.parse(data);
    } catch (error) {
      if (error.code === 'ENOENT') {
        this.previousBounties = [];
      } else {
        console.error('Error loading previous bounties:', error.message);
        this.previousBounties = [];
      }
    }
  }

  async saveBounties(bounties) {
    try {
      const dataDir = path.dirname(DATA_FILE);
      await fs.mkdir(dataDir, { recursive: true });
      await fs.writeFile(DATA_FILE, JSON.stringify(bounties, null, 2));
    } catch (error) {
      console.error('Error saving bounties:', error.message);
    }
  }

  async fetchGitHubBounties() {
    const bounties = [];
    try {
      const queries = [
        'label:"bounty" is:issue is:open',
        'label:"bug bounty" is:issue is:open',
        'label:"💰bounty" is:issue is:open',
        '"bug bounty" in:title is:issue is:open created:>=' + this.getDateDaysAgo(7)
      ];

      for (const query of queries) {
        const response = await axios.get('https://api.github.com/search/issues', {
          params: {
            q: query,
            sort: 'created',
            order: 'desc',
            per_page: 20
          },
          headers: {
            'Accept': 'application/vnd.github.v3+json',
            'Authorization': process.env.GITHUB_TOKEN ? `token ${process.env.GITHUB_TOKEN}` : undefined
          }
        });

        if (response.data && response.data.items) {
          for (const item of response.data.items) {
            const bounty = {
              id: `github-${item.id}`,
              title: item.title,
              url: item.html_url,
              platform: 'GitHub',
              repository: item.repository_url.replace('https://api.github.com/repos/', ''),
              createdAt: item.created_at,
              labels: item.labels.map(l => l.name),
              state: item.state
            };

            if (!bounties.find(b => b.id === bounty.id)) {
              bounties.push(bounty);
            }
          }
        }

        // Rate limiting
        await this.sleep(1000);
      }
    } catch (error) {
      console.error('Error fetching GitHub bounties:', error.message);
    }

    return bounties;
  }

  async fetchHackenProofBounties() {
    const bounties = [];
    try {
      // Mock implementation - would need real API
      console.log('Fetching HackenProof bounties...');
    } catch (error) {
      console.error('Error fetching HackenProof bounties:', error.message);
    }
    return bounties;
  }

  async fetchAllBounties() {
    const allBounties = [];
    
    const githubBounties = await this.fetchGitHubBounties();
    allBounties.push(...githubBounties);

    const hackenproofBounties = await this.fetchHackenProofBounties();
    allBounties.push(...hackenproofBounties);

    return allBounties;
  }

  findNewBounties(currentBounties) {
    const previousIds = new Set(this.previousBounties.map(b => b.id));
    return currentBounties.filter(bounty => !previousIds.has(bounty.id));
  }

  async sendNotification(newBounties) {
    if (newBounties.length === 0) {
      console.log('No new bounties found.');
      return;
    }

    const count = newBounties.length;
    const title = `🎯 Bounty Alert: ${count} New ${count === 1 ? 'Opportunity' : 'Opportunities'} Found`;
    
    console.log(title);
    console.log('='.repeat(60));
    
    for (const bounty of newBounties) {
      console.log(`\n📌 ${bounty.title}`);
      console.log(`   Platform: ${bounty.platform}`);
      if (bounty.repository) {
        console.log(`   Repository: ${bounty.repository}`);
      }
      console.log(`   URL: ${bounty.url}`);
      console.log(`   Created: ${new Date(bounty.createdAt).toLocaleString()}`);
    }

    // Send to Telegram if configured
    if (process.env.TELEGRAM_BOT_TOKEN && process.env.TELEGRAM_CHAT_ID) {
      await this.sendTelegramNotification(title, newBounties);
    }

    // Send to Discord if configured
    if (process.env.DISCORD_WEBHOOK_URL) {
      await this.sendDiscordNotification(title, newBounties);
    }
  }

  async sendTelegramNotification(title, bounties) {
    try {
      let message = `*${this.escapeMarkdown(title)}*\n\n`;
      
      for (const bounty of bounties.slice(0, 10)) {
        message += `📌 *${this.escapeMarkdown(bounty.title)}*\n`;
        message += `Platform: ${bounty.platform}\n`;
        if (bounty.repository) {
          message += `Repo: ${this.escapeMarkdown(bounty.repository)}\n`;
        }
        message += `[View Bounty](${bounty.url})\n\n`;
      }

      if (bounties.length > 10) {
        message += `_...and ${bounties.length - 10} more bounties_`;
      }

      await axios.post(
        `https://api.telegram.org/bot${process.env.TELEGRAM_BOT_TOKEN}/sendMessage`,
        {
          chat_id: process.env.TELEGRAM_CHAT_ID,
          text: message,
          parse_mode: 'Markdown',
          disable_web_page_preview: true
        }
      );

      console.log('Telegram notification sent successfully');
    } catch (error) {
      console.error('Error sending Telegram notification:', error.message);
    }
  }

  async sendDiscordNotification(title, bounties) {
    try {
      const embeds = bounties.slice(0, 10).map(bounty => ({
        title: bounty.title,
        url: bounty.url,
        color: 0x00ff00,
        fields: [
          {
            name: 'Platform',
            value: bounty.platform,
            inline: true
          },
          ...(bounty.repository ? [{
            name: 'Repository',
            value: bounty.repository,
            inline: true
          }] : []),
          {
            name: 'Created',
            value: new Date(bounty.createdAt).toLocaleString(),
            inline: false
          }
        ],
        timestamp: bounty.createdAt
      }));

      await axios.post(process.env.DISCORD_WEBHOOK_URL, {
        content: title,
        embeds: embeds
      });

      console.log('Discord notification sent successfully');
    } catch (error) {
      console.error('Error sending Discord notification:', error.message);
    }
  }

  escapeMarkdown(text) {
    return text.replace(/[_*\[\]()~`>#+=|{}.!-]/g, '\\$&');
  }

  getDateDaysAgo(days) {
    const date = new Date();
    date.setDate(date.getDate() - days);
    return date.toISOString().split('T')[0];
  }

  sleep(ms) {
    return new Promise(resolve => setTimeout(resolve, ms));
  }

  async run() {
    try {
      console.log('🔍 Starting Bounty Scout...');
      console.log(`Timestamp: ${new Date().toISOString()}`);
      
      await this.loadPreviousBounties();
      console.log(`Loaded ${this.previousBounties.length} previous bounties`);

      const currentBounties = await this.fetchAllBounties();
      console.log(`Found ${currentBounties.length} total bounties`);

      this.newBounties = this.findNewBounties(currentBounties);
      console.log(`Identified ${this.newBounties.length} new bounties`);

      if (this.newBounties.length > 0) {
        await this.sendNotification(this.newBounties);
        await this.saveBounties(currentBounties);
      } else {
        console.log('No new bounties to report.');
      }

      console.log('✅ Bounty Scout completed successfully');
    } catch (error) {
      console.error('❌ Error running Bounty Scout:', error.message);
      process.exit(1);
    }
  }
}

if (require.main === module) {
  const scout = new BountyScout();
  scout.run();
}

module.exports = BountyScout;
