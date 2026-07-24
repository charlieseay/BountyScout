const { Octokit } = require('@octokit/rest');

class BountyScout {
  constructor(config) {
    this.config = config;
    this.octokit = new Octokit({
      auth: config.githubToken
    });
  }

  async searchBounties() {
    const bounties = [];
    
    try {
      // Search for issues with bounty-related labels
      const queries = [
        'label:bounty is:issue is:open',
        'label:"bug bounty" is:issue is:open',
        'label:reward is:issue is:open',
        'label:"good first issue" label:bounty is:issue is:open',
        '"bounty" in:title is:issue is:open',
        '"$" in:title label:bounty is:issue is:open'
      ];

      for (const query of queries) {
        try {
          const response = await this.octokit.search.issuesAndPullRequests({
            q: query,
            sort: 'created',
            order: 'desc',
            per_page: 30
          });

          for (const issue of response.data.items) {
            // Skip pull requests
            if (issue.pull_request) continue;

            const bounty = {
              id: issue.id,
              number: issue.number,
              title: issue.title,
              url: issue.html_url,
              repository: issue.repository_url.replace('https://api.github.com/repos/', ''),
              labels: issue.labels.map(l => l.name),
              state: issue.state,
              createdAt: issue.created_at,
              updatedAt: issue.updated_at,
              body: issue.body || '',
              author: issue.user.login
            };

            // Extract potential bounty amount from title or body
            bounty.amount = this.extractBountyAmount(issue.title, issue.body);

            // Avoid duplicates
            if (!bounties.find(b => b.id === bounty.id)) {
              bounties.push(bounty);
            }
          }

          // Rate limiting delay
          await this.sleep(1000);
        } catch (error) {
          console.error(`Error searching with query "${query}":`, error.message);
        }
      }

      // Sort by creation date (newest first)
      bounties.sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));

      return bounties;
    } catch (error) {
      console.error('Error searching for bounties:', error);
      throw error;
    }
  }

  extractBountyAmount(title, body) {
    const text = `${title} ${body || ''}`;
    
    // Match common bounty patterns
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

    return null;
  }

  sleep(ms) {
    return new Promise(resolve => setTimeout(resolve, ms));
  }
}

module.exports = BountyScout;
