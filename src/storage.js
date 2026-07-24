const fs = require('fs').promises;
const path = require('path');
const logger = require('./utils/logger');

class StorageService {
  constructor() {
    this.dataDir = path.join(process.cwd(), 'data');
    this.filePath = path.join(this.dataDir, 'bounties.json');
  }

  async load() {
    try {
      await fs.mkdir(this.dataDir, { recursive: true });
      const data = await fs.readFile(this.filePath, 'utf8');
      return JSON.parse(data);
    } catch (error) {
      if (error.code === 'ENOENT') {
        logger.info('No previous bounty data found, starting fresh');
        return [];
      }
      logger.error('Error loading bounty data:', error.message);
      return [];
    }
  }

  async save(bounties) {
    try {
      await fs.mkdir(this.dataDir, { recursive: true });
      await fs.writeFile(
        this.filePath,
        JSON.stringify(bounties, null, 2),
        'utf8'
      );
      logger.info(`Saved ${bounties.length} bounties to storage`);
    } catch (error) {
      logger.error('Error saving bounty data:', error.message);
      throw error;
    }
  }
}

module.exports = StorageService;