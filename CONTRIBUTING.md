# Contributing to Engineer Board Counter Demo

Thank you for your interest in contributing! This document provides guidelines for maintaining the clean architecture principles of this project.

## Architecture Guidelines

### Layer Responsibilities

1. **Domain Layer** (`src/domain/`)
   - Contains pure business logic
   - No external dependencies
   - No imports from other layers
   - Focus: Entities, Value Objects, Repository Interfaces, Domain Services

2. **Application Layer** (`src/application/`)
   - Orchestrates domain objects
   - Contains use cases
   - Can import from domain only
   - Focus: Use Cases, DTOs, Application Services

3. **Infrastructure Layer** (`src/infrastructure/`)
   - Implements interfaces from domain/application
   - Handles all I/O operations
   - Can import from domain and application
   - Focus: Repository implementations, Database clients, External APIs

4. **Interfaces Layer** (`src/interfaces/`)
   - Entry points to the application
   - Thin controllers
   - Can import from application only (not domain)
   - Focus: HTTP handlers, CLI commands, Controllers

### Dependency Rule

**Dependencies must ONLY point inward:**

```
interfaces → application → domain
infrastructure → application → domain
```

### Adding New Features

#### 1. Start with Domain

- Define entities and value objects
- Create repository interfaces
- Add domain services if needed
- Write business rules and validations

#### 2. Create Use Cases

- Create a new use case in `application/use-cases/`
- Each use case should have a single `execute()` method
- Define input/output DTOs in `application/dtos/`
- Use cases should orchestrate domain objects

#### 3. Implement Infrastructure

- Create repository implementations
- Map database models to domain entities
- Handle all I/O and external dependencies

#### 4. Add Interface Handlers

- Create controllers in `interfaces/http/controllers/`
- Add route handlers in `src/app/api/`
- Keep controllers thin - delegate to use cases
- Handle HTTP-specific concerns (validation, status codes)

### Code Style

- Use TypeScript strict mode
- No `any` types
- Prefer immutability
- Use meaningful names
- Write self-documenting code
- Add comments for complex business rules

### Testing

- Test domain entities and value objects thoroughly
- Test use cases with mocked repositories
- Test repository implementations against a real database
- Test controllers with integration tests

### Pull Request Process

1. Ensure your code follows the clean architecture principles
2. Run linting: `npm run lint`
3. Run type checking: `npm run type-check`
4. Format code: `npm run format`
5. Update documentation if needed
6. Create a pull request with a clear description

### Common Mistakes to Avoid

❌ **Don't:**
- Import infrastructure in domain or application layers
- Put business logic in controllers
- Let use cases depend on other use cases
- Return domain entities from controllers (use DTOs)
- Use `console.log` in domain layer

✅ **Do:**
- Keep entities focused on business rules
- Make value objects immutable
- Use dependency injection
- Return DTOs from use cases
- Validate at layer boundaries

## Questions?

If you're unsure about where something belongs, ask! The architecture contracts in `CLAUDE.md` files and `architecture.json` are your guide.
