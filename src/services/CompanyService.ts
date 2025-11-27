import {
  Company,
  Result,
  success,
  failure,
  ValidationError,
  DuplicateError,
} from '../models/types';
import { CompanyRepository } from '../repositories/CompanyRepository';
import { ApplicationRepository } from '../repositories/ApplicationRepository';

export class CompanyService {
  private companyRepository: CompanyRepository;
  private applicationRepository: ApplicationRepository;

  constructor(
    companyRepository: CompanyRepository,
    applicationRepository: ApplicationRepository
  ) {
    this.companyRepository = companyRepository;
    this.applicationRepository = applicationRepository;
  }

  addCompany(name: string): Result<Company, DuplicateError | ValidationError> {
    if (!name || name.trim() === '') {
      return failure(new ValidationError('Company name is required'));
    }

    const trimmedName = name.trim();
    const existing = this.companyRepository.findByName(trimmedName);
    if (existing) {
      return failure(new DuplicateError(`Company "${trimmedName}" already exists`));
    }

    const company: Company = {
      name: trimmedName,
      createdAt: new Date(),
    };

    this.companyRepository.save(company);
    return success(company);
  }

  updateCompanyName(oldName: string, newName: string): Result<void, Error> {
    if (!newName || newName.trim() === '') {
      return failure(new ValidationError('New company name is required'));
    }

    const trimmedNewName = newName.trim();
    const company = this.companyRepository.findByName(oldName);
    if (!company) {
      return failure(new ValidationError(`Company "${oldName}" not found`));
    }

    // Check if new name already exists
    const existing = this.companyRepository.findByName(trimmedNewName);
    if (existing && existing.name.toLowerCase() !== oldName.toLowerCase()) {
      return failure(new DuplicateError(`Company "${trimmedNewName}" already exists`));
    }

    // Update company name
    this.companyRepository.updateName(oldName, trimmedNewName);

    // Update all applications with this company name
    const applications = this.applicationRepository.findByCompanyName(oldName);
    applications.forEach(app => {
      app.companyName = trimmedNewName;
      app.updatedAt = new Date();
      this.applicationRepository.save(app);
    });

    return success(undefined);
  }

  deleteCompany(name: string): Result<void, Error> {
    const company = this.companyRepository.findByName(name);
    if (!company) {
      return failure(new ValidationError(`Company "${name}" not found`));
    }

    // Delete all applications for this company
    const applications = this.applicationRepository.findByCompanyName(name);
    applications.forEach(app => {
      this.applicationRepository.delete(app.id);
    });

    // Delete the company
    this.companyRepository.delete(name);
    return success(undefined);
  }

  getAllCompanies(): Company[] {
    return this.companyRepository.findAll().sort((a, b) =>
      a.name.localeCompare(b.name)
    );
  }
}
