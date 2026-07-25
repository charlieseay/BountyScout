const axios = require('axios');

class BountyScout {
  constructor() {
    this.githubToken = process.env.GITHUB_TOKEN;
    this.headers = {
      'Accept': 'application/vnd.github.v3+json',
      'User-Agent': 'BountyScout'
    };
    
    if (this.githubToken) {
      this.headers['Authorization'] = `token ${this.githubToken}`;
    }
  }

  async findBounties() {
    const bounties = [];
    const queries = [
      'label:bounty state:open',
      'label:"bug bounty" state:open',
      'label:reward state:open',
      'label:"💰" state:open',
      'label:"💵" state:open',
      'label:"prize" state:open'
    ];

    for (const query of queries) {
      try {
        const issues = await this.searchGitHubIssues(query);
        bounties.push(...issues);
      } catch (error) {
        console.error(`Error searching for "${query}":`, error.message);
      }
    }

    // Remove duplicates based on issue URL
    const uniqueBounties = this.removeDuplicates(bounties);
    return uniqueBounties;
  }

  async searchGitHubIssues(query, page = 1, perPage = 30) {
    try {
      const url = `https://api.github.com/search/issues?q=${encodeURIComponent(query)}&per_page=${perPage}&page=${page}&sort=created&order=desc`;
      const response = await axios.get(url, { headers: this.headers });
      
      return response.data.items.map(issue => ({
        id: issue.id,
        url: issue.html_url,
        title: issue.title,
        repository: issue.repository_url.replace('https://api.github.com/repos/', ''),
        labels: issue.labels.map(l => l.name),
        createdAt: issue.created_at,
        updatedAt: issue.updated_at,
        body: issue.body || '',
        state: issue.state,
        user: issue.user.login
      }));
    } catch (error) {
      if (error.response?.status === 403) {
        console.warn('⚠️  GitHub API rate limit exceeded. Consider adding GITHUB_TOKEN.');
      }
      throw error;
    }
  }

  removeDuplicates(bounties) {
    const seen = new Set();
    return bounties.filter(bounty => {
      if (seen.has(bounty.id)) {
        return false;
      }
      seen.add(bounty.id);
      return true;
    });
  }

  findNewBounties(previousBounties, currentBounties) {
    const previousIds = new Set(previousBounties.map(b => b.id));
    return currentBounties.filter(bounty => !previousIds.has(bounty.id));
  }
}

module.exports = BountyScout;
