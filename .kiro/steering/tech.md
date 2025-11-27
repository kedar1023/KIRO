# Technology Stack

## Core Technologies

- **Frontend Framework**: React 18 with TypeScript
- **Build Tool**: Vite 4
- **Testing**: Vitest + fast-check (property-based testing)
- **Storage**: SessionStorage API (browser-native)
- **Language**: TypeScript with strict mode enabled

## Common Commands

```bash
# Development
npm run dev              # Start dev server at http://localhost:5173

# Building
npm run build            # TypeScript compile + Vite build
npm run preview          # Preview production build

# Testing
npm test                 # Run all tests once
npm run test:watch       # Run tests in watch mode
npm run test:ui          # Run tests with UI
```

## TypeScript Configuration

- Strict mode enabled
- No unused locals/parameters allowed
- No fallthrough cases in switch statements
- Target: ES2020

## Testing Strategy

- Unit tests for specific functionality
- Property-based tests using fast-check for universal properties with random inputs
- Use `vitest run` for CI/single execution (avoid watch mode in automation)
