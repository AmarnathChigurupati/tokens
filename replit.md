# Dragon Booster

## Overview

Dragon Booster is a Web3 landing page application with a sci-fi/cyberpunk visual theme. It features wallet connection functionality for both EVM-compatible chains and Solana, with a futuristic UI design using custom fonts (Orbitron, Rajdhani, Share Tech Mono) and neon color schemes.

The application follows a full-stack architecture with a React frontend, Express backend, and PostgreSQL database for user persistence.

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Architecture
- **Framework**: React 18 with TypeScript
- **Build Tool**: Vite with HMR support
- **Routing**: Wouter (lightweight React router)
- **State Management**: TanStack Query for server state, React hooks for local state
- **Styling**: Tailwind CSS with custom sci-fi theme configuration
- **UI Components**: shadcn/ui (Radix UI primitives with custom styling)
- **Animations**: Framer Motion for sci-fi transitions and effects

### Backend Architecture
- **Runtime**: Node.js with Express
- **Language**: TypeScript with ESM modules
- **API Pattern**: RESTful endpoints defined in shared route schemas
- **Validation**: Zod schemas shared between frontend and backend

### Data Storage
- **Database**: PostgreSQL via Drizzle ORM
- **Schema Location**: `shared/schema.ts` - contains user table with wallet address and chain type
- **Migrations**: Drizzle Kit with `db:push` command

### Authentication Pattern
- Stateless wallet-based authentication
- Frontend stores wallet state in localStorage
- Backend creates/retrieves users by wallet address
- Supports EVS (EVM) and SOL (Solana) chain types

### Project Structure
```
client/           # React frontend
  src/
    components/   # UI components including shadcn/ui
    hooks/        # Custom React hooks (auth, toast, mobile)
    lib/          # Utilities and query client
    pages/        # Page components
server/           # Express backend
  routes.ts       # API route handlers
  storage.ts      # Database access layer
  db.ts           # Database connection
shared/           # Shared code between frontend/backend
  schema.ts       # Drizzle schema definitions
  routes.ts       # API route type definitions
```

### Build System
- Development: `tsx` for TypeScript execution
- Production: esbuild for server bundling, Vite for client
- Custom build script bundles frequently-used dependencies to reduce cold start time

## External Dependencies

### Database
- **PostgreSQL**: Primary data store, connected via `DATABASE_URL` environment variable
- **Drizzle ORM**: Type-safe database queries and schema management

### Frontend Libraries
- **@tanstack/react-query**: Server state management and caching
- **Radix UI**: Accessible component primitives (via shadcn/ui)
- **Framer Motion**: Animation library for sci-fi effects
- **Lucide React**: Icon library

### Development Tools
- **Vite**: Frontend build and development server
- **Drizzle Kit**: Database schema management and migrations
- **TypeScript**: Type checking across the entire codebase

### Replit-Specific
- `@replit/vite-plugin-runtime-error-modal`: Error overlay for development
- `@replit/vite-plugin-cartographer`: Replit-specific development tooling
- `@replit/vite-plugin-dev-banner`: Development environment indicator