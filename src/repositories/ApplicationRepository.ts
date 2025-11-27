import { Application } from '../models/types';
import { StorageAdapter } from '../storage/StorageAdapter';

const APPLICATIONS_KEY = 'job-applications';

export class ApplicationRepository {
  private applications: Map<string, Application>;
  private storageAdapter: StorageAdapter;

  constructor(storageAdapter: StorageAdapter) {
    this.storageAdapter = storageAdapter;
    this.applications = new Map();
    this.loadFromStorage();
  }

  save(application: Application): void {
    this.applications.set(application.id, application);
    this.persistToStorage();
  }

  findById(id: string): Application | null {
    return this.applications.get(id) || null;
  }

  findAll(): Application[] {
    return Array.from(this.applications.values());
  }

  delete(id: string): boolean {
    const deleted = this.applications.delete(id);
    if (deleted) {
      this.persistToStorage();
    }
    return deleted;
  }

  findByCompanyName(companyName: string): Application[] {
    return this.findAll().filter(app => 
      app.companyName.toLowerCase() === companyName.toLowerCase()
    );
  }

  private loadFromStorage(): void {
    const result = this.storageAdapter.load<Application[]>(APPLICATIONS_KEY);
    if (result.success && result.value) {
      this.applications = new Map(
        result.value.map(app => [app.id, app])
      );
    }
  }

  private persistToStorage(): void {
    const applications = this.findAll();
    this.storageAdapter.save(APPLICATIONS_KEY, applications);
  }
}
