import { IDataRepository } from './IDataRepository';
import * as fs from 'fs/promises';
import * as path from 'path';

export class FileDataRepository<T extends { studentID?: string }> implements IDataRepository<T> {
  private filePath: string;

  constructor(fileName: string) {
    this.filePath = path.join(__dirname, '../../data', fileName);
  }

  async getAll(): Promise<T[]> {
    try {
      const data = await fs.readFile(this.filePath, 'utf-8');
      return JSON.parse(data) as T[];
    } catch (error) {
      if ((error as NodeJS.ErrnoException).code === 'ENOENT') {
        return [];
      }
      throw new Error(`Error reading file: ${(error as Error).message}`);
    }
  }

  async getById(id: string): Promise<T | null> {
    const items = await this.getAll();
    return items.find(item => item.studentID === id) || null;
  }

  async save(item: T): Promise<void> {
    const items = await this.getAll();
    items.push(item);
    await this.saveAll(items);
  }

  async saveAll(items: T[]): Promise<void> {
    try {
      await fs.mkdir(path.dirname(this.filePath), { recursive: true });
      await fs.writeFile(this.filePath, JSON.stringify(items, null, 2), 'utf-8');
    } catch (error) {
      throw new Error(`Error writing file: ${(error as Error).message}`);
    }
  }

  async delete(id: string): Promise<void> {
    const items = await this.getAll();
    const filteredItems = items.filter(item => item.studentID !== id);
    await this.saveAll(filteredItems);
  }

  async update(id: string, updatedItem: T): Promise<void> {
    const items = await this.getAll();
    const index = items.findIndex(item => item.studentID === id);
    
    if (index === -1) {
      throw new Error(`Item with ID ${id} not found`);
    }
    
    items[index] = updatedItem;
    await this.saveAll(items);
  }
}