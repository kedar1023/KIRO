# Design Document

## Overview

The Job Application Tracker is a web-based application that helps users manage their job search by tracking applications across multiple companies. The system provides CRUD operations for applications and companies, status tracking, search/filter capabilities, and persistent storage. The application will be built using TypeScript with a React frontend and local storage for data persistence.

## Architecture

The application follows a layered architecture with clear separation of concerns:

```
┌─────────────────────────────────────┐
│         UI Layer (React)            │
│  - Components for display/input     │
│  - Form handling and validation     │
└─────────────────────────────────────┘
              ↓
┌─────────────────────────────────────┐
│      Application Service Layer      │
│  - Business logic                   │
│  - Validation rules                 │
│  - Data transformation              │
└─────────────────────────────────────┘
              ↓
┌─────────────────────────────────────┐
│       Repository Layer              │
│  - Data access abstraction          │
│  - CRUD operations                  │
└─────────────────────────────────────┘
              ↓
┌─────────────────────────────────────┐
│      Storage Layer (LocalStorage)   │
│  - Data persistence                 │
│  - Serialization/Deserialization    │
└─────────────────────────────────────┘
```

## Components and Interfaces

### Data Models

**Application**
```typescript
interface Application {
  id: string;
  companyName: string;
  positionTitle: string;
  applicationDate: Date;
  status: ApplicationStatus;
  notes: Note[];
  createdAt: Date;
  updatedAt: Date;
}

enum ApplicationStatus {
  Applied = "Applied",
  Interviewing = "Interviewing",
  Offered = "Offered",
  Rejected = "Rejected",
  Accepted = "Accepted",
  Withdrawn = "Withdrawn"
}

interface Note {
  id: string;
  content: string;
  createdAt: Date;
  updatedAt: Date;
}
```

**Company**
```typescript
interface Company {
  name: string;
  createdAt: Date;
}
```

### Service Layer

**ApplicationService**
```typescript
interface ApplicationService {
  createApplication(data: CreateApplicationData): Result<Application, ValidationError>;
  getApplication(id: string): Result<Application, NotFoundError>;
  getAllApplications(): Application[];
  updateApplicationStatus(id: string, status: ApplicationStatus): Result<Application, Error>;
  deleteApplication(id: string): Result<void, NotFoundError>;
  searchApplications(filters: SearchFilters): Application[];
  addNote(applicationId: string, content: string): Result<Note, Error>;
  updateNote(applicationId: string, noteId: string, content: string): Result<Note, Error>;
  deleteNote(applicationId: string, noteId: string): Result<void, Error>;
}
```

**CompanyService**
```typescript
interface CompanyService {
  addCompany(name: string): Result<Company, DuplicateError>;
  updateCompanyName(oldName: string, newName: string): Result<void, Error>;
  deleteCompany(name: string): Result<void, Error>;
  getAllCompanies(): Company[];
}
```

### Repository Layer

**ApplicationRepository**
```typescript
interface ApplicationRepository {
  save(application: Application): void;
  findById(id: string): Application | null;
  findAll(): Application[];
  delete(id: string): boolean;
  findByCompanyName(companyName: string): Application[];
}
```

**CompanyRepository**
```typescript
interface CompanyRepository {
  save(company: Company): void;
  findByName(name: string): Company | null;
  findAll(): Company[];
  delete(name: string): boolean;
  updateName(oldName: string, newName: string): void;
}
```

### Storage Layer

**StorageAdapter**
```typescript
interface StorageAdapter {
  save<T>(key: string, data: T): Result<void, StorageError>;
  load<T>(key: string): Result<T | null, StorageError>;
  delete(key: string): Result<void, StorageError>;
}
```

## Data Models

The system uses two primary entities:

1. **Application**: Represents a job application with all associated metadata including company, position, status, dates, and notes
2. **Company**: Represents a company entity to ensure consistent naming across applications

Applications have a one-to-many relationship with Notes, and many Applications can reference the same Company name.


## Correctness Properties

*A property is a characteristic or behavior that should hold true across all valid executions of a system—essentially, a formal statement about what the system should do. Properties serve as the bridge between human-readable specifications and machine-verifiable correctness guarantees.*

**Property 1: Application creation completeness**
*For any* valid application data (company name, position title, application date), creating a new application should result in a record with a unique ID, initial status set to "Applied", and all provided fields correctly stored.
**Validates: Requirements 1.1, 1.4, 1.5**

**Property 2: Application retrieval completeness**
*For any* set of applications stored in the system, retrieving all applications should return the complete set with all fields (company name, position title, application date, status) intact.
**Validates: Requirements 2.1, 2.2**

**Property 3: Application sorting consistency**
*For any* set of applications with different application dates, when displayed, the applications should be sorted by application date in descending order (most recent first).
**Validates: Requirements 2.4**

**Property 4: Status update with timestamp**
*For any* application and any valid status value, updating the application status should change the status field and update the updatedAt timestamp to be later than the previous timestamp.
**Validates: Requirements 3.1, 3.3**

**Property 5: Company storage and retrieval**
*For any* valid company name, adding it to the system and then retrieving all companies should include that company name.
**Validates: Requirements 4.1**

**Property 6: Company name cascade update**
*For any* set of applications associated with a company name, updating that company name should result in all associated applications reflecting the new company name.
**Validates: Requirements 4.2**

**Property 7: Company uniqueness constraint**
*For any* company name already in the system, attempting to add the same company name again should be rejected with an error.
**Validates: Requirements 4.3**

**Property 8: Company cascade delete**
*For any* company with associated applications, deleting the company should result in both the company and all its associated applications being removed from the system.
**Validates: Requirements 4.4**

**Property 9: Application deletion**
*For any* application in the system, deleting it should result in that application no longer being retrievable.
**Validates: Requirements 5.1**

**Property 10: Company search accuracy**
*For any* set of applications and any company name, searching by that company name should return exactly the applications with that company name and no others.
**Validates: Requirements 6.1**

**Property 11: Status filter accuracy**
*For any* set of applications and any status value, filtering by that status should return exactly the applications with that status and no others.
**Validates: Requirements 6.2**

**Property 12: Multi-filter intersection**
*For any* set of applications and multiple filter criteria (company name and status), applying all filters should return only applications matching all criteria.
**Validates: Requirements 6.3**

**Property 13: Note persistence with application**
*For any* application and any note content, adding a note to the application and then retrieving the application should include that note in the application's notes list.
**Validates: Requirements 7.1, 7.2**

**Property 14: Note update persistence**
*For any* note attached to an application, updating the note content should result in the note having the new content when retrieved.
**Validates: Requirements 7.3**

**Property 15: Note deletion**
*For any* note attached to an application, deleting the note should result in that note no longer appearing in the application's notes list.
**Validates: Requirements 7.4**

**Property 16: Storage round-trip consistency**
*For any* application data, saving it to storage and then loading it back should produce equivalent application data with all fields preserved.
**Validates: Requirements 8.1, 8.2**

**Property 17: Storage data validation**
*For any* data loaded from storage, the system should validate the structure and reject invalid data with appropriate error handling.
**Validates: Requirements 8.4**

## Error Handling

The application uses a Result type pattern for error handling:

```typescript
type Result<T, E> = 
  | { success: true; value: T }
  | { success: false; error: E };
```

**Error Types:**
- `ValidationError`: Input data fails validation rules
- `NotFoundError`: Requested resource doesn't exist
- `DuplicateError`: Attempting to create duplicate resource
- `StorageError`: Storage operation failed

**Error Handling Strategy:**
1. All service methods return Result types to make errors explicit
2. Validation occurs at the service layer before data reaches repositories
3. Storage errors are caught and wrapped in StorageError types
4. UI layer displays user-friendly error messages based on error types
5. System maintains data integrity even when operations fail

## Testing Strategy

The application will use a dual testing approach combining unit tests and property-based tests.

### Unit Testing

Unit tests will verify:
- Specific examples of core functionality (e.g., creating an application with specific data)
- Edge cases like empty lists, missing data, and boundary conditions
- Error handling for invalid inputs and non-existent resources
- Integration between service and repository layers

Unit tests will use a standard testing framework (Jest or Vitest) and focus on concrete scenarios that demonstrate correct behavior.

### Property-Based Testing

Property-based tests will verify universal properties using **fast-check** (for TypeScript/JavaScript). Each property test will:
- Run a minimum of 100 iterations with randomly generated inputs
- Be tagged with a comment referencing the specific correctness property from this design document
- Use the format: `**Feature: job-application-tracker, Property {number}: {property_text}**`

Property tests will:
- Generate random valid and invalid application data
- Test that operations maintain invariants (e.g., unique IDs, proper sorting)
- Verify round-trip properties (e.g., save/load consistency)
- Test metamorphic properties (e.g., filtering reduces or maintains set size)
- Validate that error conditions are properly handled

Each correctness property listed above will be implemented as a single property-based test, ensuring comprehensive coverage of the system's behavioral requirements.

### Test Organization

```
src/
  services/
    ApplicationService.ts
    ApplicationService.test.ts
    ApplicationService.properties.test.ts
  repositories/
    ApplicationRepository.ts
    ApplicationRepository.test.ts
  storage/
    StorageAdapter.ts
    StorageAdapter.test.ts
    StorageAdapter.properties.test.ts
```

Property-based tests will be in separate `.properties.test.ts` files to distinguish them from unit tests.
