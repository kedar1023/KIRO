# Project Structure & Architecture

## Layered Architecture

The application follows a clean layered architecture with strict separation of concerns:

```
UI Layer (React Components)
         ↓
Service Layer (Business Logic)
         ↓
Repository Layer (Data Access)
         ↓
Storage Layer (Persistence)
```

## Directory Structure

```
src/
├── models/           # TypeScript interfaces, types, enums, and error classes
├── storage/          # Storage adapters (SessionStorageAdapter)
├── repositories/     # Data access layer (ApplicationRepository, CompanyRepository)
├── services/         # Business logic layer (ApplicationService, CompanyService)
├── components/       # React UI components
├── App.tsx          # Main application component with service initialization
├── main.tsx         # Application entry point
└── index.css        # Global styles
```

## Key Patterns

### Result Type Pattern

All service and repository methods return `Result<T, E>` for explicit error handling:

```typescript
type Result<T, E> = 
  | { success: true; value: T }
  | { success: false; error: E };
```

### Error Types

- `ValidationError` - Invalid input data
- `NotFoundError` - Resource not found
- `DuplicateError` - Duplicate resource
- `StorageError` - Storage operation failed

### Service Initialization

Services are initialized once in `App.tsx` and passed down as needed:

```typescript
const storageAdapter = new SessionStorageAdapter();
const applicationRepository = new ApplicationRepository(storageAdapter);
const applicationService = new ApplicationService(applicationRepository);
```

## Conventions

- Use TypeScript interfaces for data models in `models/types.ts`
- Repositories manage in-memory cache and coordinate with storage
- Services contain validation and business logic
- Components handle UI state and user interactions
- Date objects are serialized/deserialized with custom replacer/reviver in StorageAdapter
