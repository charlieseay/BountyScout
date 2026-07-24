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
      
      // Keep only the last 1000 bounties to prevent file from growing too large
      const dataToSave = bounties.slice(-1000);
      
      await fs.writeFile(
        this.dataFile,
        JSON.stringify(dataToSave, null, 2),
        'utf8'
      );
    } catch (error) {
      console.error('Error saving data:', error);
      throw error;
    }
  }
}

module.exports = StorageService;
