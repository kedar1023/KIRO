# Job Application Tracker

A modern web application to track your job applications across multiple companies. Keep track of application statuses, manage company information, and monitor your job search progress all in one place.

## Features

- ✅ **Add Job Applications** - Track company name, position title, and application date
- ✅ **Status Management** - Update application status through different phases:
  - Applied
  - Interviewing
  - Offered
  - Rejected
  - Accepted
  - Withdrawn
- ✅ **Search & Filter** - Find applications by company name or filter by status
- ✅ **Session Storage** - Data persists during your browser session
- ✅ **Clean UI** - Simple, intuitive interface for managing applications
- ✅ **Real-time Updates** - Instant feedback on all actions

## Tech Stack

- **Frontend**: React 18 with TypeScript
- **Build Tool**: Vite 4
- **Testing**: Vitest + fast-check (property-based testing)
- **Storage**: SessionStorage API
- **Architecture**: Layered architecture with separation of concerns
  - Storage Layer
  - Repository Layer
  - Service Layer
  - UI Layer

## Prerequisites

- Node.js 16.x or higher
- npm 8.x or higher

## Local Development

### Installation

1. Clone the repository:
```bash
git clone <repository-url>
cd KIRO
```

2. Install dependencies:
```bash
npm install
```

### Running the Application

Start the development server:
```bash
npm run dev
```

The application will be available at `http://localhost:5173/`

### Building for Production

Build the application:
```bash
npm run build
```

Preview the production build:
```bash
npm run preview
```

### Running Tests

Run all tests:
```bash
npm test
```

Run tests in watch mode:
```bash
npm run test:watch
```

Run tests with UI:
```bash
npm run test:ui
```

## Project Structure

```
src/
├── models/           # TypeScript interfaces and types
│   └── types.ts
├── storage/          # Storage adapter (SessionStorage)
│   └── StorageAdapter.ts
├── repositories/     # Data access layer
│   ├── ApplicationRepository.ts
│   └── CompanyRepository.ts
├── services/         # Business logic layer
│   ├── ApplicationService.ts
│   └── CompanyService.ts
├── components/       # React UI components
│   ├── ApplicationForm.tsx
│   └── ApplicationList.tsx
├── App.tsx          # Main application component
├── main.tsx         # Application entry point
└── index.css        # Global styles
```

## Usage

### Adding a New Application

1. Fill in the form at the top of the page:
   - **Company Name** (required)
   - **Position Title** (required)
   - **Application Date** (defaults to today)
2. Click "Add Application"

### Updating Application Status

- Use the dropdown in the "Status" column to change the phase of your application
- Changes are saved automatically

### Searching and Filtering

- **Search by Company**: Type in the company name search box
- **Filter by Status**: Select a status from the dropdown
- **Clear Filters**: Click "Clear Filters" to reset

### Viewing Details

- Click the "View" button next to any application to see full details

### Deleting Applications

- Click the "Delete" button next to any application
- Confirm the deletion in the popup dialog

## Data Persistence

This application uses **SessionStorage** for data persistence:
- Data is saved automatically after each action
- Data persists during your browser session
- Data is cleared when you close the browser tab/window
- Each browser tab has its own independent data

## Architecture

The application follows a clean layered architecture:

1. **Storage Layer** (`SessionStorageAdapter`)
   - Handles data serialization/deserialization
   - Manages SessionStorage operations
   - Handles Date object conversion

2. **Repository Layer** (`ApplicationRepository`, `CompanyRepository`)
   - Provides data access abstraction
   - Manages in-memory cache
   - Coordinates with storage layer

3. **Service Layer** (`ApplicationService`, `CompanyService`)
   - Contains business logic
   - Validates input data
   - Returns Result types for error handling

4. **UI Layer** (React Components)
   - Presents data to users
   - Handles user interactions
   - Manages component state

## Error Handling

The application uses a `Result` type pattern for explicit error handling:
- `ValidationError` - Invalid input data
- `NotFoundError` - Resource not found
- `DuplicateError` - Duplicate resource
- `StorageError` - Storage operation failed

## Development Notes

### TypeScript Configuration

The project uses strict TypeScript settings for type safety:
- Strict mode enabled
- No unused locals/parameters
- No fallthrough cases in switch statements

### Testing Strategy

The project includes:
- **Unit Tests** - Test specific functionality
- **Property-Based Tests** - Test universal properties with random inputs using fast-check

### Browser Compatibility

The application works in all modern browsers that support:
- ES2020
- SessionStorage API
- React 18

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Run tests to ensure everything works
5. Submit a pull request

## License

ISC

## Support

For issues or questions, please open an issue in the repository.

---

**Note**: This application stores data in SessionStorage, which means:
- Data is only available during the current browser session
- Closing the tab/window will clear all data
- Data is not shared between different tabs
- For persistent storage across sessions, consider using LocalStorage or a backend database
