const axios = require('axios');

class BountyScout {
  constructor(config) {
    this.config = config;
    this.githubToken = process.env.GITHUB_TOKEN;
    this.searchQueries = config.searchQueries || [
      'label:bounty state:open',
      'label:"💰 bounty" state:open',
      'label:reward state:open',
      'label:"bug bounty" state:open',
      'bounty in:title state:open',
      'reward in:title state:open'
    ];
  }

  async findBounties() {
    const allBounties = [];
    const seenUrls = new Set();

    for (const query of this.searchQueries) {
      try {
        const bounties = await this.searchGitHub(query);
        
        for (const bounty of bounties) {
          if (!seenUrls.has(bounty.url)) {
            seenUrls.add(bounty.url);
            allBounties.push(bounty);
          }
        }
      } catch (error) {
        console.error(`Error searching for "${query}":`, error.message);
      }
    }

    return allBounties;
  }

  async searchGitHub(query) {
    const headers = {
      'Accept': 'application/vnd.github.v3+json',
      'User-Agent': 'BountyScout'
    };

    if (this.githubToken) {
      headers['Authorization'] = `token ${this.githubToken}`;
    }

    try {
      const response = await axios.get('https://api.github.com/search/issues', {
        headers,
        params: {
          q: query,
          sort: 'created',
          order: 'desc',
          per_page: 30
        }
      });

      return response.data.items.map(issue => this.formatBounty(issue));
    } catch (error) {
      if (error.response?.status === 403) {
        console.warn('GitHub API rate limit exceeded. Consider adding GITHUB_TOKEN.');
      }
      throw error;
    }
  }

  formatBounty(issue) {
    const bountyAmount = this.extractBountyAmount(issue);
    
    return {
      id: issue.id,
      url: issue.html_url,
      title: issue.title,
      repository: issue.repository_url.replace('https://api.github.com/repos/', ''),
      labels: issue.labels.map(l => l.name),
      createdAt: issue.created_at,
      updatedAt: issue.updated_at,
      state: issue.state,
      bountyAmount: bountyAmount,
      body: issue.body ? issue.body.substring(0, 500) : ''
    };
  }

  extractBountyAmount(issue) {
    const text = `${issue.title} ${issue.body || ''}`;
    
    // Common bounty patterns
    const patterns = [
      /\$([0-9,]+)/,
      /([0-9,]+)\s*USD/i,
      /([0-9,]+)\s*dollars?/i,
      /€([0-9,]+)/,
      /£([0-9,]+)/
    ];

    for (const pattern of patterns) {
      const match = text.match(pattern);
      if (match) {
        return match[0];
      }
    }

    return 'Not specified';
  }

  findNewBounties(previousBounties, currentBounties) {
    const previousIds = new Set(previousBounties.map(b => b.id));
    return currentBounties.filter(bounty => !previousIds.has(bounty.id));
  }
}

module.exports = BountyScout;
