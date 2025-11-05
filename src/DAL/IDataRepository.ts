export interface IDataRepository<T> {
  getAll(): Promise<T[]>;
  
  getById(id: string): Promise<T | null>;
  
  save(item: T): Promise<void>;
  
  saveAll(items: T[]): Promise<void>;
  
  delete(id: string): Promise<void>;
  
  update(id: string, item: T): Promise<void>;
}