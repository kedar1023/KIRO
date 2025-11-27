# Implementation Plan

- [x] 1. Set up project structure and dependencies
  - Initialize TypeScript project with React
  - Install dependencies: React, TypeScript, fast-check, Jest/Vitest
  - Configure TypeScript compiler options
  - Set up testing framework configuration
  - Create directory structure for models, services, repositories, storage, and components
  - _Requirements: All_

- [x] 2. Implement core data models and types
  - Define Application interface with all fields (id, companyName, positionTitle, applicationDate, status, notes, timestamps)
  - Define ApplicationStatus enum with all valid status values
  - Define Note interface with id, content, and timestamps
  - Define Company interface
  - Define Result type for error handling
  - Define error types (ValidationError, NotFoundError, DuplicateError, StorageError)
  - _Requirements: 1.1, 1.4, 1.5, 3.1, 3.4, 4.1, 7.1, 8.3_

- [ ] 3. Implement storage layer
  - [x] 3.1 Create StorageAdapter interface and LocalStorage implementation
    - Implement save, load, and delete methods
    - Add JSON serialization/deserialization with date handling
    - Implement error handling for storage failures
    - _Requirements: 8.1, 8.2, 8.3_
  
  - [ ] 3.2 Write property test for storage round-trip
    - **Property 16: Storage round-trip consistency**
    - **Validates: Requirements 8.1, 8.2**
  
  - [ ] 3.3 Write property test for storage validation
    - **Property 17: Storage data validation**
    - **Validates: Requirements 8.4**

- [ ] 4. Implement repository layer
  - [x] 4.1 Create ApplicationRepository with in-memory storage
    - Implement save, findById, findAll, delete, and findByCompanyName methods
    - Use StorageAdapter for persistence
    - _Requirements: 1.1, 2.1, 5.1, 6.1, 8.1_
  
  - [x] 4.2 Create CompanyRepository with in-memory storage
    - Implement save, findByName, findAll, delete, and updateName methods
    - Use StorageAdapter for persistence
    - _Requirements: 4.1, 4.2, 4.4_
  
  - [ ] 4.3 Write unit tests for repository operations
    - Test CRUD operations for ApplicationRepository
    - Test CRUD operations for CompanyRepository
    - Test persistence integration with StorageAdapter
    - _Requirements: 1.1, 2.1, 4.1, 5.1_

- [ ] 5. Implement ApplicationService
  - [x] 5.1 Implement createApplication method
    - Generate unique IDs for new applications
    - Validate required fields (company name, position title)
    - Set initial status to "Applied"
    - Set timestamps (createdAt, updatedAt)
    - Return Result type with ValidationError for invalid input
    - _Requirements: 1.1, 1.2, 1.3, 1.4, 1.5_
  
  - [ ] 5.2 Write property test for application creation
    - **Property 1: Application creation completeness**
    - **Validates: Requirements 1.1, 1.4, 1.5**
  
  - [x] 5.3 Implement getAllApplications and getApplication methods
    - Retrieve all applications from repository
    - Sort applications by date descending
    - Handle not found errors
    - _Requirements: 2.1, 2.2, 2.4_
  
  - [ ] 5.4 Write property test for application retrieval
    - **Property 2: Application retrieval completeness**
    - **Validates: Requirements 2.1, 2.2**
  
  - [ ] 5.5 Write property test for application sorting
    - **Property 3: Application sorting consistency**
    - **Validates: Requirements 2.4**
  
  - [x] 5.6 Implement updateApplicationStatus method
    - Validate status value against enum
    - Update status and timestamp
    - Handle not found errors
    - _Requirements: 3.1, 3.2, 3.3, 3.4_
  
  - [ ] 5.7 Write property test for status updates
    - **Property 4: Status update with timestamp**
    - **Validates: Requirements 3.1, 3.3**
  
  - [x] 5.8 Implement deleteApplication method
    - Delete application from repository
    - Handle not found errors
    - _Requirements: 5.1, 5.2_
  
  - [ ] 5.9 Write property test for application deletion
    - **Property 9: Application deletion**
    - **Validates: Requirements 5.1**

- [ ] 6. Implement search and filter functionality
  - [x] 6.1 Implement searchApplications method
    - Support filtering by company name
    - Support filtering by status
    - Support multiple simultaneous filters
    - Return empty array when no matches found
    - _Requirements: 6.1, 6.2, 6.3, 6.4_
  
  - [ ] 6.2 Write property test for company search
    - **Property 10: Company search accuracy**
    - **Validates: Requirements 6.1**
  
  - [ ] 6.3 Write property test for status filter
    - **Property 11: Status filter accuracy**
    - **Validates: Requirements 6.2**
  
  - [ ] 6.4 Write property test for multi-filter
    - **Property 12: Multi-filter intersection**
    - **Validates: Requirements 6.3**

- [ ] 7. Implement note management
  - [x] 7.1 Implement addNote, updateNote, and deleteNote methods
    - Generate unique IDs for notes
    - Validate note content
    - Update application's notes array
    - Handle not found errors
    - _Requirements: 7.1, 7.2, 7.3, 7.4_
  
  - [ ] 7.2 Write property test for note persistence
    - **Property 13: Note persistence with application**
    - **Validates: Requirements 7.1, 7.2**
  
  - [ ] 7.3 Write property test for note updates
    - **Property 14: Note update persistence**
    - **Validates: Requirements 7.3**
  
  - [ ] 7.4 Write property test for note deletion
    - **Property 15: Note deletion**
    - **Validates: Requirements 7.4**

- [ ] 8. Implement CompanyService
  - [x] 8.1 Implement addCompany method
    - Validate company name
    - Check for duplicates
    - Return DuplicateError if company exists
    - _Requirements: 4.1, 4.3_
  
  - [ ] 8.2 Write property test for company storage
    - **Property 5: Company storage and retrieval**
    - **Validates: Requirements 4.1**
  
  - [ ] 8.3 Write property test for company uniqueness
    - **Property 7: Company uniqueness constraint**
    - **Validates: Requirements 4.3**
  
  - [x] 8.4 Implement updateCompanyName method
    - Update company in repository
    - Update all associated applications
    - _Requirements: 4.2_
  
  - [ ] 8.5 Write property test for company name cascade
    - **Property 6: Company name cascade update**
    - **Validates: Requirements 4.2**
  
  - [x] 8.6 Implement deleteCompany method
    - Delete company from repository
    - Delete all associated applications
    - _Requirements: 4.4_
  
  - [ ] 8.7 Write property test for company cascade delete
    - **Property 8: Company cascade delete**
    - **Validates: Requirements 4.4**

- [ ] 9. Checkpoint - Ensure all tests pass
  - Ensure all tests pass, ask the user if questions arise.

- [ ] 10. Create React UI components
  - [x] 10.1 Create ApplicationList component
    - Display all applications in a table/list
    - Show company name, position, date, and status
    - Handle empty state
    - Implement sorting by date
    - _Requirements: 2.1, 2.2, 2.3, 2.4_
  
  - [x] 10.2 Create ApplicationForm component
    - Input fields for company name, position title, and date
    - Form validation
    - Submit handler to create new application
    - Display validation errors
    - _Requirements: 1.1, 1.2, 1.3_
  
  - [ ] 10.3 Create ApplicationDetail component
    - Display full application details
    - Status update dropdown
    - Notes section with add/edit/delete
    - Delete application button
    - _Requirements: 3.1, 5.1, 7.1, 7.2, 7.3, 7.4_
  
  - [ ] 10.4 Create SearchFilter component
    - Company name search input
    - Status filter dropdown
    - Clear filters button
    - _Requirements: 6.1, 6.2, 6.3_
  
  - [ ] 10.5 Create CompanyManager component
    - List all companies
    - Add new company
    - Edit company name
    - Delete company with confirmation
    - _Requirements: 4.1, 4.2, 4.3, 4.4_

- [ ] 11. Wire up React components with services
  - [x] 11.1 Create App component and routing
    - Set up main application layout
    - Initialize services and repositories
    - Pass services to components via props or context
    - _Requirements: All_
  
  - [x] 11.2 Connect ApplicationList to ApplicationService
    - Fetch and display applications on mount
    - Handle loading and error states
    - _Requirements: 2.1, 2.2, 2.4_
  
  - [x] 11.3 Connect ApplicationForm to ApplicationService
    - Handle form submission
    - Display success/error messages
    - Reset form after successful submission
    - _Requirements: 1.1, 1.2, 1.3_
  
  - [x] 11.4 Connect SearchFilter to ApplicationService
    - Update displayed applications based on filters
    - Handle filter changes
    - _Requirements: 6.1, 6.2, 6.3_
  
  - [ ] 11.5 Connect CompanyManager to CompanyService
    - Handle company CRUD operations
    - Display confirmation dialogs for destructive actions
    - _Requirements: 4.1, 4.2, 4.3, 4.4_

- [ ] 12. Add styling and polish
  - Apply CSS/styling framework (Tailwind, CSS modules, or styled-components)
  - Ensure responsive design
  - Add loading indicators
  - Improve error message display
  - Add confirmation dialogs for delete operations
  - _Requirements: All_

- [ ] 13. Final checkpoint - Ensure all tests pass
  - Ensure all tests pass, ask the user if questions arise.
