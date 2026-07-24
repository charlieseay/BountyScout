const axios = require('axios');
const logger = require('./utils/logger');

class BountyScout {
  constructor() {
    this.platforms = [
      {
        name: 'GitHub',
        handler: this.searchGitHub.bind(this),
      },
      {
        name: 'Gitcoin',
        handler: this.searchGitcoin.bind(this),
      },
    ];
  }

  async findBounties() {
    const allBounties = [];

    for (const platform of this.platforms) {
      try {
        logger.info(`Searching ${platform.name}...`);
        const bounties = await platform.handler();
        allBounties.push(...bounties);
        logger.info(`Found ${bounties.length} bounties on ${platform.name}`);
      } catch (error) {
        logger.error(`Error searching ${platform.name}:`, error.message);
      }
    }

    return allBounties;
  }

  async searchGitHub() {
    const bounties = [];
    const queries = [
      'label:bounty state:open',
      'label:"bug bounty" state:open',
      'label:reward state:open',
      'label:"💰" state:open',
      'label:"$" state:open',
    ];

    const token = process.env.GITHUB_TOKEN;
    const headers = token
      ? { Authorization: `token ${token}` }
      : {};

    for (const query of queries) {
      try {
        const response = await axios.get(
          `https://api.github.com/search/issues`,
          {
            params: {
              q: query,
              sort: 'created',
              order: 'desc',
              per_page: 30,
            },
            headers,
          }
        );

        const issues = response.data.items || [];

        for (const issue of issues) {
          // Extract bounty amount from title or body
          const amount = this.extractBountyAmount(issue.title + ' ' + issue.body);

          bounties.push({
            id: `github-${issue.id}`,
            platform: 'GitHub',
            title: issue.title,
            url: issue.html_url,
            repository: issue.repository_url.split('/').slice(-2).join('/'),
            amount: amount,
            labels: issue.labels.map((l) => l.name),
            createdAt: issue.created_at,
            updatedAt: issue.updated_at,
          });
        }
      } catch (error) {
        logger.error(`Error with GitHub query "${query}":`, error.message);
      }

      // Rate limiting
      await this.sleep(1000);
    }

    // Remove duplicates
    const uniqueBounties = Array.from(
      new Map(bounties.map((b) => [b.id, b])).values()
    );

    return uniqueBounties;
  }

  async searchGitcoin() {
    const bounties = [];

    try {
      // Gitcoin API endpoint (if available)
      // Note: This is a placeholder as Gitcoin's API structure may vary
      const response = await axios.get(
        'https://gitcoin.co/api/v0.1/bounties/',
        {
          params: {
            network: 'mainnet',
            order_by: '-web3_created',
            idx_status: 'open',
          },
          timeout: 10000,
        }
      );

      const items = response.data || [];

      for (const item of items.slice(0, 30)) {
        bounties.push({
          id: `gitcoin-${item.id || item.pk}`,
          platform: 'Gitcoin',
          title: item.title,
          url: item.url || item.github_url,
          repository: item.github_url || '',
          amount: item.value_in_usdt || item.value_true || 0,
          labels: item.keywords ? item.keywords.split(',') : [],
          createdAt: item.web3_created,
          updatedAt: item.modified_on,
        });
      }
    } catch (error) {
      logger.error('Gitcoin search failed:', error.message);
    }

    return bounties;
  }

  extractBountyAmount(text) {
    if (!text) return null;

    // Match patterns like $100, $1,000, $1000, 100 USD, etc.
    const patterns = [
      /\$([0-9,]+)/,
      /([0-9,]+)\s*USD/i,
      /([0-9,]+)\s*dollars?/i,
      /€([0-9,]+)/,
      /([0-9,]+)\s*EUR/i,
    ];

    for (const pattern of patterns) {
      const match = text.match(pattern);
      if (match) {
        return match[1].replace(/,/g, '');
      }
    }

    return null;
  }

  sleep(ms) {
    return new Promise((resolve) => setTimeout(resolve, ms));
  }
}

module.exports = BountyScout;