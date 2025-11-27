// Core data models and types for the Job Application Tracker

export enum ApplicationStatus {
  Applied = "Applied",
  Interviewing = "Interviewing",
  Offered = "Offered",
  Rejected = "Rejected",
  Accepted = "Accepted",
  Withdrawn = "Withdrawn"
}

export interface Note {
  id: string;
  content: string;
  createdAt: Date;
  updatedAt: Date;
}

export interface Application {
  id: string;
  companyName: string;
  positionTitle: string;
  applicationDate: Date;
  status: ApplicationStatus;
  notes: Note[];
  createdAt: Date;
  updatedAt: Date;
}

export interface Company {
  name: string;
  createdAt: Date;
}

// Result type for error handling
export type Result<T, E> = 
  | { success: true; value: T }
  | { success: false; error: E };

// Error types
export class ValidationError extends Error {
  constructor(message: string) {
    super(message);
    this.name = "ValidationError";
  }
}

export class NotFoundError extends Error {
  constructor(message: string) {
    super(message);
    this.name = "NotFoundError";
  }
}

export class DuplicateError extends Error {
  constructor(message: string) {
    super(message);
    this.name = "DuplicateError";
  }
}

export class StorageError extends Error {
  constructor(message: string) {
    super(message);
    this.name = "StorageError";
  }
}

// Helper functions for Result type
export function success<T>(value: T): Result<T, never> {
  return { success: true, value };
}

export function failure<E>(error: E): Result<never, E> {
  return { success: false, error };
}

// Input types for creating entities
export interface CreateApplicationData {
  companyName: string;
  positionTitle: string;
  applicationDate: Date;
}

export interface SearchFilters {
  companyName?: string;
  status?: ApplicationStatus;
}
