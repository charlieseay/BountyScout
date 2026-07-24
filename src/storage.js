const fs = require('fs').promises;
const path = require('path');

class Storage {
  constructor(filePath = 'data/bounties.json') {
    this.filePath = filePath;
    this.dataDir = path.dirname(filePath);
  }

  async load() {
    try {
      await this.ensureDataDir();
      const data = await fs.readFile(this.filePath, 'utf8');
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
      await this.ensureDataDir();
      await fs.writeFile(
        this.filePath,
        JSON.stringify(bounties, null, 2),
        'utf8'
      );
    } catch (error) {
      console.error('Error saving bounties:', error);
      throw error;
    }
  }

  async ensureDataDir() {
    try {
      await fs.mkdir(this.dataDir, { recursive: true });
    } catch (error) {
      if (error.code !== 'EEXIST') {
        throw error;
      }
    }
  }
}

module.exports = Storage;
