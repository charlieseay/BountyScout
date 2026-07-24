const fs = require('fs').promises;
const path = require('path');

class StorageService {
  constructor() {
    this.dataDir = path.join(process.cwd(), 'data');
    this.dataFile = path.join(this.dataDir, 'bounties.json');
  }

  async load() {
    try {
      await fs.mkdir(this.dataDir, { recursive: true });
      
      const data = await fs.readFile(this.dataFile, 'utf8');
      return JSON.parse(data);
    } catch (error) {
      if (error.code === 'ENOENT') {
        return [];
      }
      throw error;
    }
  }

  async save(bounties) {
    try {
      await fs.mkdir(this.dataDir, { recursive: true });
      
      const data = JSON.stringify(bounties, null, 2);
      await fs.writeFile(this.dataFile, data, 'utf8');
    } catch (error) {
      console.error('Error saving bounties:', error);
      throw error;
    }
  }
}

module.exports = StorageService;
