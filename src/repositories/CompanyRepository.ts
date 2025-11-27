import { Company } from '../models/types';
import { StorageAdapter } from '../storage/StorageAdapter';

const COMPANIES_KEY = 'job-companies';

export class CompanyRepository {
  private companies: Map<string, Company>;
  private storageAdapter: StorageAdapter;

  constructor(storageAdapter: StorageAdapter) {
    this.storageAdapter = storageAdapter;
    this.companies = new Map();
    this.loadFromStorage();
  }

  save(company: Company): void {
    this.companies.set(company.name.toLowerCase(), company);
    this.persistToStorage();
  }

  findByName(name: string): Company | null {
    return this.companies.get(name.toLowerCase()) || null;
  }

  findAll(): Company[] {
    return Array.from(this.companies.values());
  }

  delete(name: string): boolean {
    const deleted = this.companies.delete(name.toLowerCase());
    if (deleted) {
      this.persistToStorage();
    }
    return deleted;
  }

  updateName(oldName: string, newName: string): void {
    const company = this.findByName(oldName);
    if (company) {
      this.delete(oldName);
      company.name = newName;
      this.save(company);
    }
  }

  private loadFromStorage(): void {
    const result = this.storageAdapter.load<Company[]>(COMPANIES_KEY);
    if (result.success && result.value) {
      this.companies = new Map(
        result.value.map(company => [company.name.toLowerCase(), company])
      );
    }
  }

  private persistToStorage(): void {
    const companies = this.findAll();
    this.storageAdapter.save(COMPANIES_KEY, companies);
  }
}
