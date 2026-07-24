const axios = require('axios');
const fs = require('fs').promises;
const path = require('path');

const CONFIG = {
  githubToken: process.env.GITHUB_TOKEN,
  telegramBotToken: process.env.TELEGRAM_BOT_TOKEN,
  telegramChatId: process.env.TELEGRAM_CHAT_ID,
  discordWebhookUrl: process.env.DISCORD_WEBHOOK_URL,
  dataFile: path.join(__dirname, '../data/bounties.json'),
  platforms: [
    {
      name: 'HackerOne',
      url: 'https://api.hackerone.com/v1/hackers/opportunities',
      parser: 'parseHackerOne'
    },
    {
      name: 'GitHub',
      url: 'https://api.github.com/search/issues',
      parser: 'parseGitHub'
    }
  ]
};

class BountyScout {
  constructor() {
    this.existingBounties = new Set();
    this.newBounties = [];
  }

  async loadExistingBounties() {
    try {
      const data = await fs.readFile(CONFIG.dataFile, 'utf8');
      const bounties = JSON.parse(data);
      this.existingBounties = new Set(bounties.map(b => b.id));
      console.log(`Loaded ${this.existingBounties.size} existing bounties`);
    } catch (error) {
      if (error.code === 'ENOENT') {
        console.log('No existing bounties file found, starting fresh');
        await this.ensureDataDirectory();
      } else {
        console.error('Error loading existing bounties:', error.message);
      }
    }
  }

  async ensureDataDirectory() {
    const dataDir = path.dirname(CONFIG.dataFile);
    try {
      await fs.mkdir(dataDir, { recursive: true });
    } catch (error) {
      console.error('Error creating data directory:', error.message);
    }
  }

  async fetchGitHubBounties() {
    try {
      const queries = [
        'label:bounty is:open is:issue',
        'label:"bug bounty" is:open is:issue',
        'label:reward is:open is:issue',
        '"bounty" in:title is:open is:issue'
      ];

      const allBounties = [];

      for (const query of queries) {
        const response = await axios.get(CONFIG.platforms.find(p => p.name === 'GitHub').url, {
          params: {
            q: query,
            sort: 'created',
            order: 'desc',
            per_page: 30
          },
          headers: {
            'Authorization': `token ${CONFIG.githubToken}`,
            'Accept': 'application/vnd.github.v3+json'
          }
        });

        if (response.data && response.data.items) {
          allBounties.push(...response.data.items);
        }

        // Rate limiting
        await this.sleep(1000);
      }

      return this.parseGitHub(allBounties);
    } catch (error) {
      console.error('Error fetching GitHub bounties:', error.message);
      return [];
    }
  }

  parseGitHub(items) {
    const bounties = [];
    const seen = new Set();

    for (const item of items) {
      const id = `github-${item.id}`;
      
      if (seen.has(id)) continue;
      seen.add(id);

      const bounty = {
        id,
        title: item.title,
        url: item.html_url,
        platform: 'GitHub',
        repository: item.repository_url.split('/').slice(-2).join('/'),
        labels: item.labels.map(l => l.name),
        createdAt: item.created_at,
        state: item.state,
        description: item.body ? item.body.substring(0, 200) : 'No description'
      };

      if (!this.existingBounties.has(id)) {
        this.newBounties.push(bounty);
      }

      bounties.push(bounty);
    }

    return bounties;
  }

  async fetchBugBountyPlatforms() {
    // Placeholder for other platforms like HackerOne, Bugcrowd, etc.
    // These would require authentication and proper API access
    return [];
  }

  async saveBounties(bounties) {
    try {
      await this.ensureDataDirectory();
      await fs.writeFile(CONFIG.dataFile, JSON.stringify(bounties, null, 2));
      console.log(`Saved ${bounties.length} bounties to file`);
    } catch (error) {
      console.error('Error saving bounties:', error.message);
    }
  }

  async notifyTelegram() {
    if (!CONFIG.telegramBotToken || !CONFIG.telegramChatId || this.newBounties.length === 0) {
      return;
    }

    try {
      const message = this.formatTelegramMessage();
      
      await axios.post(
        `https://api.telegram.org/bot${CONFIG.telegramBotToken}/sendMessage`,
        {
          chat_id: CONFIG.telegramChatId,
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

  async notifyDiscord() {
    if (!CONFIG.discordWebhookUrl || this.newBounties.length === 0) {
      return;
    }

    try {
      const embed = this.formatDiscordEmbed();
      
      await axios.post(CONFIG.discordWebhookUrl, {
        embeds: [embed]
      });

      console.log('Discord notification sent successfully');
    } catch (error) {
      console.error('Error sending Discord notification:', error.message);
    }
  }

  formatTelegramMessage() {
    const count = this.newBounties.length;
    let message = `🎯 *Bounty Alert: ${count} New ${count === 1 ? 'Opportunity' : 'Opportunities'} Found*\n\n`;

    this.newBounties.slice(0, 10).forEach((bounty, index) => {
      message += `${index + 1}. *${this.escapeMarkdown(bounty.title)}*\n`;
      message += `   📍 Platform: ${bounty.platform}\n`;
      if (bounty.repository) {
        message += `   📦 Repo: ${this.escapeMarkdown(bounty.repository)}\n`;
      }
      message += `   🔗 [View Bounty](${bounty.url})\n\n`;
    });

    if (this.newBounties.length > 10) {
      message += `_...and ${this.newBounties.length - 10} more opportunities!_\n`;
    }

    return message;
  }

  formatDiscordEmbed() {
    const count = this.newBounties.length;
    
    return {
      title: `🎯 Bounty Alert: ${count} New ${count === 1 ? 'Opportunity' : 'Opportunities'} Found`,
      color: 0x00ff00,
      fields: this.newBounties.slice(0, 10).map(bounty => ({
        name: bounty.title.substring(0, 256),
        value: `**Platform:** ${bounty.platform}\n${bounty.repository ? `**Repo:** ${bounty.repository}\n` : ''}[View Bounty](${bounty.url})`,
        inline: false
      })),
      footer: {
        text: this.newBounties.length > 10 
          ? `...and ${this.newBounties.length - 10} more opportunities!` 
          : `Total: ${count} new ${count === 1 ? 'opportunity' : 'opportunities'}`
      },
      timestamp: new Date().toISOString()
    };
  }

  escapeMarkdown(text) {
    return text.replace(/([_*\[\]()~`>#+\-=|{}.!])/g, '\\$1');
  }

  async sleep(ms) {
    return new Promise(resolve => setTimeout(resolve, ms));
  }

  async run() {
    console.log('🔍 Starting Bounty Scout...');
    
    await this.loadExistingBounties();
    
    const allBounties = [];
    
    // Fetch from GitHub
    const githubBounties = await this.fetchGitHubBounties();
    allBounties.push(...githubBounties);
    
    // Fetch from other platforms (can be extended)
    const otherBounties = await this.fetchBugBountyPlatforms();
    allBounties.push(...otherBounties);
    
    console.log(`Found ${this.newBounties.length} new bounties out of ${allBounties.length} total`);
    
    if (this.newBounties.length > 0) {
      await this.notifyTelegram();
      await this.notifyDiscord();
      
      // Create GitHub issue
      await this.createGitHubIssue();
    }
    
    await this.saveBounties(allBounties);
    
    console.log('✅ Bounty Scout completed successfully');
  }

  async createGitHubIssue() {
    if (!CONFIG.githubToken) {
      console.log('No GitHub token provided, skipping issue creation');
      return;
    }

    try {
      const count = this.newBounties.length;
      const title = `🎯 Bounty Alert: ${count} New ${count === 1 ? 'Opportunity' : 'Opportunities'} Found`;
      
      let body = `## New Bounty Opportunities\n\n`;
      body += `Found **${count}** new bounty ${count === 1 ? 'opportunity' : 'opportunities'}!\n\n`;
      
      this.newBounties.forEach((bounty, index) => {
        body += `### ${index + 1}. ${bounty.title}\n\n`;
        body += `- **Platform:** ${bounty.platform}\n`;
        if (bounty.repository) {
          body += `- **Repository:** ${bounty.repository}\n`;
        }
        if (bounty.labels && bounty.labels.length > 0) {
          body += `- **Labels:** ${bounty.labels.join(', ')}\n`;
        }
        body += `- **URL:** ${bounty.url}\n`;
        body += `- **Created:** ${new Date(bounty.createdAt).toLocaleDateString()}\n\n`;
        if (bounty.description) {
          body += `${bounty.description}\n\n`;
        }
        body += `---\n\n`;
      });

      body += `\n_Generated by BountyScout on ${new Date().toLocaleString()}_`;

      console.log('GitHub issue would be created with title:', title);
      console.log('Issue body preview:', body.substring(0, 200) + '...');
      
      // Note: Actual issue creation would require repository context
      // This is a placeholder for the functionality
    } catch (error) {
      console.error('Error creating GitHub issue:', error.message);
    }
  }
}

// Main execution
if (require.main === module) {
  const scout = new BountyScout();
  scout.run().catch(error => {
    console.error('Fatal error:', error);
    process.exit(1);
  });
}

module.exports = BountyScout;
