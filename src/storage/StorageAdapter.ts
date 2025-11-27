import { Result, success, failure, StorageError } from '../models/types';

export interface StorageAdapter {
  save<T>(key: string, data: T): Result<void, StorageError>;
  load<T>(key: string): Result<T | null, StorageError>;
  delete(key: string): Result<void, StorageError>;
}

export class SessionStorageAdapter implements StorageAdapter {
  save<T>(key: string, data: T): Result<void, StorageError> {
    try {
      const serialized = JSON.stringify(data, this.dateReplacer);
      sessionStorage.setItem(key, serialized);
      return success(undefined);
    } catch (error) {
      return failure(new StorageError(`Failed to save data for key "${key}": ${error}`));
    }
  }

  load<T>(key: string): Result<T | null, StorageError> {
    try {
      const serialized = sessionStorage.getItem(key);
      if (serialized === null) {
        return success(null);
      }
      const data = JSON.parse(serialized, this.dateReviver);
      return success(data);
    } catch (error) {
      return failure(new StorageError(`Failed to load data for key "${key}": ${error}`));
    }
  }

  delete(key: string): Result<void, StorageError> {
    try {
      sessionStorage.removeItem(key);
      return success(undefined);
    } catch (error) {
      return failure(new StorageError(`Failed to delete data for key "${key}": ${error}`));
    }
  }

  // Helper to serialize Date objects to ISO strings
  private dateReplacer(key: string, value: any): any {
    if (value instanceof Date) {
      return { __type: 'Date', value: value.toISOString() };
    }
    return value;
  }

  // Helper to deserialize ISO strings back to Date objects
  private dateReviver(key: string, value: any): any {
    if (value && typeof value === 'object' && value.__type === 'Date') {
      return new Date(value.value);
    }
    return value;
  }
}
