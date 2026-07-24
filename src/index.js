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
      searchTerms: ['bounty', 'bug bounty', 'security bounty'],
      labels: ['bounty', 'bug-bounty', 'security']
    },
    {
      name: 'GitHub',
      searchTerms: ['bounty', 'reward'],
      labels: ['bounty', 'good first issue', 'help wanted']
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
      this.seenBounties = new Set(parsed.seenIds || []);
      console.log(`Loaded ${this.seenBounties.size} previously seen bounties`);
    } catch (error) {
      console.log('No previous data found, starting fresh');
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

  async searchGitHubIssues() {
    const bounties = [];
    const queries = [
      'label:bounty is:open is:issue',
      'label:"bug bounty" is:open is:issue',
      'bounty in:title is:open is:issue',
      'reward in:title is:open is:issue label:bounty'
    ];

    for (const query of queries) {
      try {
        const response = await axios.get('https://api.github.com/search/issues', {
          params: {
            q: query,
            sort: 'created',
            order: 'desc',
            per_page: 30
          },
          headers: {
            'Authorization': `token ${CONFIG.GITHUB_TOKEN}`,
            'Accept': 'application/vnd.github.v3+json',
            'User-Agent': 'BountyScout'
          }
        });

        if (response.data && response.data.items) {
          for (const issue of response.data.items) {
            const bountyId = `github-${issue.id}`;
            if (!this.seenBounties.has(bountyId)) {
              bounties.push({
                id: bountyId,
                platform: 'GitHub',
                title: issue.title,
                url: issue.html_url,
                repository: issue.repository_url.split('/').slice(-2).join('/'),
                labels: issue.labels.map(l => l.name),
                createdAt: issue.created_at,
                state: issue.state,
                body: issue.body ? issue.body.substring(0, 200) : ''
              });
            }
          }
        }

        // Rate limiting
        await this.sleep(1000);
      } catch (error) {
        console.error(`Error searching GitHub with query "${query}":`, error.message);
      }
    }

    return bounties;
  }

  async searchGitLabIssues() {
    const bounties = [];
    try {
      const response = await axios.get('https://gitlab.com/api/v4/issues', {
        params: {
          search: 'bounty',
          state: 'opened',
          order_by: 'created_at',
          sort: 'desc',
          per_page: 20
        },
        headers: {
          'User-Agent': 'BountyScout'
        }
      });

      if (response.data) {
        for (const issue of response.data) {
          const bountyId = `gitlab-${issue.id}`;
          if (!this.seenBounties.has(bountyId)) {
            bounties.push({
              id: bountyId,
              platform: 'GitLab',
              title: issue.title,
              url: issue.web_url,
              repository: issue.references?.full || 'Unknown',
              labels: issue.labels || [],
              createdAt: issue.created_at,
              state: issue.state
            });
          }
        }
      }
    } catch (error) {
      console.error('Error searching GitLab:', error.message);
    }

    return bounties;
  }

  async scoutBounties() {
    console.log('🔍 Starting bounty scout...');
    
    const githubBounties = await this.searchGitHubIssues();
    const gitlabBounties = await this.searchGitLabIssues();
    
    this.newBounties = [...githubBounties, ...gitlabBounties];
    
    // Remove duplicates based on URL
    const uniqueBounties = [];
    const seenUrls = new Set();
    
    for (const bounty of this.newBounties) {
      if (!seenUrls.has(bounty.url)) {
        seenUrls.add(bounty.url);
        uniqueBounties.push(bounty);
      }
    }
    
    this.newBounties = uniqueBounties;
    
    console.log(`✅ Found ${this.newBounties.length} new bounties`);
    return this.newBounties;
  }

  async notifyTelegram() {
    if (!CONFIG.TELEGRAM_BOT_TOKEN || !CONFIG.TELEGRAM_CHAT_ID) {
      console.log('⚠️  Telegram credentials not configured');
      return;
    }

    if (this.newBounties.length === 0) {
      return;
    }

    try {
      const message = this.formatTelegramMessage();
      await axios.post(
        `https://api.telegram.org/bot${CONFIG.TELEGRAM_BOT_TOKEN}/sendMessage`,
        {
          chat_id: CONFIG.TELEGRAM_CHAT_ID,
          text: message,
          parse_mode: 'Markdown',
          disable_web_page_preview: true
        }
      );
      console.log('✅ Telegram notification sent');
    } catch (error) {
      console.error('Error sending Telegram notification:', error.message);
    }
  }

  async notifyDiscord() {
    if (!CONFIG.DISCORD_WEBHOOK_URL) {
      console.log('⚠️  Discord webhook not configured');
      return;
    }

    if (this.newBounties.length === 0) {
      return;
    }

    try {
      const embeds = this.newBounties.slice(0, 10).map(bounty => ({
        title: bounty.title,
        url: bounty.url,
        description: bounty.body ? bounty.body.substring(0, 200) + '...' : 'No description',
        color: 0x00ff00,
        fields: [
          {
            name: 'Platform',
            value: bounty.platform,
            inline: true
          },
          {
            name: 'Repository',
            value: bounty.repository,
            inline: true
          },
          {
            name: 'Labels',
            value: bounty.labels.slice(0, 3).join(', ') || 'None',
            inline: false
          }
        ],
        timestamp: bounty.createdAt
      }));

      await axios.post(CONFIG.DISCORD_WEBHOOK_URL, {
        content: `🎯 **Bounty Alert: ${this.newBounties.length} New ${this.newBounties.length === 1 ? 'Opportunity' : 'Opportunities'} Found**`,
        embeds: embeds
      });
      console.log('✅ Discord notification sent');
    } catch (error) {
      console.error('Error sending Discord notification:', error.message);
    }
  }

  formatTelegramMessage() {
    let message = `🎯 *Bounty Alert: ${this.newBounties.length} New ${this.newBounties.length === 1 ? 'Opportunity' : 'Opportunities'} Found*\n\n`;
    
    for (const bounty of this.newBounties.slice(0, 10)) {
      message += `*${bounty.platform}* - ${this.escapeMarkdown(bounty.title)}\n`;
      message += `📦 ${this.escapeMarkdown(bounty.repository)}\n`;
      message += `🔗 ${bounty.url}\n`;
      if (bounty.labels.length > 0) {
        message += `🏷️ ${bounty.labels.slice(0, 3).map(l => this.escapeMarkdown(l)).join(', ')}\n`;
      }
      message += '\n';
    }
    
    if (this.newBounties.length > 10) {
      message += `_...and ${this.newBounties.length - 10} more_\n`;
    }
    
    return message;
  }

  escapeMarkdown(text) {
    return text.replace(/[_*\[\]()~`>#+=|{}.!-]/g, '\\$&');
  }

  async saveData() {
    try {
      await this.ensureDataDirectory();
      
      // Add new bounties to seen set
      for (const bounty of this.newBounties) {
        this.seenBounties.add(bounty.id);
      }

      const data = {
        seenIds: Array.from(this.seenBounties),
        lastUpdated: new Date().toISOString(),
        totalBounties: this.seenBounties.size,
        latestBounties: this.newBounties.slice(0, 50)
      };

      await fs.writeFile(CONFIG.DATA_FILE, JSON.stringify(data, null, 2));
      console.log('✅ Data saved successfully');
    } catch (error) {
      console.error('Error saving data:', error.message);
    }
  }

  sleep(ms) {
    return new Promise(resolve => setTimeout(resolve, ms));
  }

  async run() {
    try {
      await this.initialize();
      await this.scoutBounties();
      
      if (this.newBounties.length > 0) {
        await this.notifyTelegram();
        await this.notifyDiscord();
        await this.saveData();
        
        console.log('\n📊 Summary:');
        console.log(`   New bounties found: ${this.newBounties.length}`);
        console.log(`   Total tracked: ${this.seenBounties.size}`);
      } else {
        console.log('\n✨ No new bounties found');
      }
    } catch (error) {
      console.error('Fatal error:', error);
      process.exit(1);
    }
  }
}

// Run the scout
const scout = new BountyScout();
scout.run();
