import {
  Application,
  ApplicationStatus,
  Note,
  CreateApplicationData,
  SearchFilters,
  Result,
  success,
  failure,
  ValidationError,
  NotFoundError,
} from '../models/types';
import { ApplicationRepository } from '../repositories/ApplicationRepository';

export class ApplicationService {
  private repository: ApplicationRepository;

  constructor(repository: ApplicationRepository) {
    this.repository = repository;
  }

  createApplication(data: CreateApplicationData): Result<Application, ValidationError> {
    // Validate required fields
    if (!data.companyName || data.companyName.trim() === '') {
      return failure(new ValidationError('Company name is required'));
    }
    if (!data.positionTitle || data.positionTitle.trim() === '') {
      return failure(new ValidationError('Position title is required'));
    }

    const now = new Date();
    const application: Application = {
      id: this.generateId(),
      companyName: data.companyName.trim(),
      positionTitle: data.positionTitle.trim(),
      applicationDate: data.applicationDate,
      status: ApplicationStatus.Applied,
      notes: [],
      createdAt: now,
      updatedAt: now,
    };

    this.repository.save(application);
    return success(application);
  }

  getApplication(id: string): Result<Application, NotFoundError> {
    const application = this.repository.findById(id);
    if (!application) {
      return failure(new NotFoundError(`Application with id "${id}" not found`));
    }
    return success(application);
  }

  getAllApplications(): Application[] {
    const applications = this.repository.findAll();
    // Sort by application date descending (most recent first)
    return applications.sort((a, b) => 
      b.applicationDate.getTime() - a.applicationDate.getTime()
    );
  }

  updateApplicationStatus(
    id: string,
    status: ApplicationStatus
  ): Result<Application, Error> {
    const result = this.getApplication(id);
    if (!result.success) {
      return result;
    }

    const application = result.value;
    application.status = status;
    application.updatedAt = new Date();
    this.repository.save(application);
    return success(application);
  }

  deleteApplication(id: string): Result<void, NotFoundError> {
    const deleted = this.repository.delete(id);
    if (!deleted) {
      return failure(new NotFoundError(`Application with id "${id}" not found`));
    }
    return success(undefined);
  }

  searchApplications(filters: SearchFilters): Application[] {
    let applications = this.getAllApplications();

    if (filters.companyName) {
      applications = applications.filter(app =>
        app.companyName.toLowerCase().includes(filters.companyName!.toLowerCase())
      );
    }

    if (filters.status) {
      applications = applications.filter(app => app.status === filters.status);
    }

    return applications;
  }

  addNote(applicationId: string, content: string): Result<Note, Error> {
    if (!content || content.trim() === '') {
      return failure(new ValidationError('Note content is required'));
    }

    const result = this.getApplication(applicationId);
    if (!result.success) {
      return result;
    }

    const application = result.value;
    const now = new Date();
    const note: Note = {
      id: this.generateId(),
      content: content.trim(),
      createdAt: now,
      updatedAt: now,
    };

    application.notes.push(note);
    application.updatedAt = now;
    this.repository.save(application);
    return success(note);
  }

  updateNote(
    applicationId: string,
    noteId: string,
    content: string
  ): Result<Note, Error> {
    if (!content || content.trim() === '') {
      return failure(new ValidationError('Note content is required'));
    }

    const result = this.getApplication(applicationId);
    if (!result.success) {
      return result;
    }

    const application = result.value;
    const note = application.notes.find(n => n.id === noteId);
    if (!note) {
      return failure(new NotFoundError(`Note with id "${noteId}" not found`));
    }

    note.content = content.trim();
    note.updatedAt = new Date();
    application.updatedAt = new Date();
    this.repository.save(application);
    return success(note);
  }

  deleteNote(applicationId: string, noteId: string): Result<void, Error> {
    const result = this.getApplication(applicationId);
    if (!result.success) {
      return result;
    }

    const application = result.value;
    const noteIndex = application.notes.findIndex(n => n.id === noteId);
    if (noteIndex === -1) {
      return failure(new NotFoundError(`Note with id "${noteId}" not found`));
    }

    application.notes.splice(noteIndex, 1);
    application.updatedAt = new Date();
    this.repository.save(application);
    return success(undefined);
  }

  private generateId(): string {
    return `${Date.now()}-${Math.random().toString(36).substr(2, 9)}`;
  }
}
