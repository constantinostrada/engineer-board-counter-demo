# Engineer Board Counter Demo

A production-ready Next.js application demonstrating clean architecture principles with TypeScript, PostgreSQL, and Prisma.

## 🏗️ Architecture

This project follows **Clean Architecture** principles, ensuring separation of concerns and maintainability.

### Layer Structure

```
src/
├── domain/         → Business logic core (entities, value objects, interfaces)
├── application/    → Use cases and application services
├── infrastructure/ → External integrations (database, APIs, etc.)
└── interfaces/     → Entry points (API routes, controllers)
```

### Dependency Rules

Dependencies flow **inward only**:

```
interfaces → application → domain
infrastructure → application → domain
```

- **Domain Layer**: Pure business logic. No external dependencies.
- **Application Layer**: Orchestrates domain objects. Depends only on domain.
- **Infrastructure Layer**: Implements interfaces from domain/application. Handles I/O.
- **Interfaces Layer**: Entry points that call use cases. Thin controllers.

### Why Clean Architecture?

- ✅ **Testability**: Business logic isolated from frameworks and databases
- ✅ **Flexibility**: Easy to swap databases, frameworks, or external services
- ✅ **Maintainability**: Clear boundaries and responsibilities
- ✅ **Scalability**: Add features without touching existing code

## 🚀 Tech Stack

- **Framework**: Next.js 14 (App Router)
- **Language**: TypeScript (strict mode)
- **Database**: PostgreSQL 16
- **ORM**: Prisma
- **Validation**: Zod
- **Containerization**: Docker & Docker Compose

## 📋 Prerequisites

- Node.js 18+
- Docker & Docker Compose
- pnpm/npm/yarn

## 🛠️ Setup Instructions

### 1. Clone and Install

```bash
# Install dependencies
npm install

# Or using pnpm
pnpm install
```

### 2. Environment Configuration

```bash
# Copy environment template
cp .env.example .env

# Edit .env with your configuration
```

### 3. Start Database

```bash
# Start PostgreSQL with Docker
npm run docker:up

# Verify database is running
docker ps
```

### 4. Database Migration

```bash
# Generate Prisma client
npm run prisma:generate

# Run migrations
npm run prisma:migrate

# (Optional) Seed database
npm run db:seed
```

### 5. Run Development Server

```bash
npm run dev
```

Visit [http://localhost:3000](http://localhost:3000)

## 📜 Available Scripts

| Command | Description |
|---------|-------------|
| `npm run dev` | Start development server |
| `npm run build` | Build for production |
| `npm start` | Start production server |
| `npm run lint` | Run ESLint |
| `npm run type-check` | Run TypeScript compiler check |
| `npm run format` | Format code with Prettier |
| `npm run prisma:generate` | Generate Prisma client |
| `npm run prisma:migrate` | Run database migrations |
| `npm run prisma:studio` | Open Prisma Studio (DB GUI) |
| `npm run docker:up` | Start Docker services |
| `npm run docker:down` | Stop Docker services |

## 🧪 Testing the Application

### Example API Endpoints

- `GET /api/engineers` - List all engineers
- `POST /api/engineers` - Create a new engineer
- `GET /api/engineers/:id` - Get engineer by ID
- `POST /api/engineers/:id/increment` - Increment engineer's counter

### Example Request

```bash
# Create an engineer
curl -X POST http://localhost:3000/api/engineers \
  -H "Content-Type: application/json" \
  -d '{"name": "John Doe", "email": "john@example.com"}'

# Increment counter
curl -X POST http://localhost:3000/api/engineers/1/increment
```

## 📁 Project Structure

```
engineer-board-counter-demo/
├── src/
│   ├── domain/              # Business logic core
│   │   ├── entities/        # Domain entities
│   │   ├── value-objects/   # Immutable value objects
│   │   ├── repositories/    # Repository interfaces
│   │   └── services/        # Domain services
│   ├── application/         # Use cases
│   │   ├── use-cases/       # Application use cases
│   │   ├── dtos/            # Data transfer objects
│   │   └── ports/           # Infrastructure interfaces
│   ├── infrastructure/      # External integrations
│   │   ├── database/        # Prisma client & repositories
│   │   └── config/          # Configuration
│   └── interfaces/          # Entry points
│       ├── http/            # API routes & controllers
│       └── middleware/      # Request middleware
├── prisma/
│   ├── schema.prisma        # Database schema
│   └── seed.ts              # Database seeding
├── docker-compose.yml       # Docker services
├── package.json
├── tsconfig.json
└── README.md
```

## 🔒 Architecture Contracts

Each layer has a `CLAUDE.md` file defining its rules:

- `src/domain/CLAUDE.md` - Domain layer rules
- `src/application/CLAUDE.md` - Application layer rules
- `src/infrastructure/CLAUDE.md` - Infrastructure layer rules
- `src/interfaces/CLAUDE.md` - Interfaces layer rules

These contracts are enforced through:
- ESLint rules (import restrictions)
- TypeScript paths configuration
- Code review guidelines

## 🤝 Contributing

When adding new features:

1. **Domain changes**: Start with entities and domain logic
2. **Use cases**: Create application use cases that orchestrate domain objects
3. **Infrastructure**: Implement repository interfaces
4. **Interfaces**: Add controllers/routes as thin wrappers

Always respect the dependency rule: dependencies point inward only.

## 📝 License

MIT

## 👥 Authors

Your Team
