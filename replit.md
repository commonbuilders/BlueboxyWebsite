# BlueBoxy - AI-Powered Relationship Assistant

## Overview

BlueBoxy is a full-stack web application designed to help men manage relationship responsibilities through AI-powered assistance. The app handles sending thoughtful messages, planning dates, and providing reminders for important relationship milestones and events. It's built as a modern React application with a Node.js/Express backend and uses PostgreSQL for data persistence.

## System Architecture

### Frontend Architecture
- **Framework**: React with TypeScript
- **UI Library**: Radix UI components with shadcn/ui styling system
- **Styling**: Tailwind CSS with custom design tokens
- **Routing**: Wouter for client-side routing
- **State Management**: TanStack Query for server state management
- **Build Tool**: Vite for development and bundling

### Backend Architecture
- **Runtime**: Node.js with Express.js framework
- **Language**: TypeScript with ES modules
- **Database**: PostgreSQL with Drizzle ORM
- **Database Provider**: Neon serverless PostgreSQL
- **Session Management**: Express sessions with PostgreSQL storage

### Development Environment
- **Monorepo Structure**: Shared types and schemas between client and server
- **Hot Reloading**: Vite dev server with HMR
- **Build Process**: Separate client and server builds with esbuild

## Key Components

### Client Structure
- **Pages**: Landing page with comprehensive marketing sections
- **Components**: Reusable UI components built on Radix primitives
- **Hooks**: Custom React hooks for mobile detection and toast notifications
- **Utilities**: Query client setup and utility functions

### Server Structure
- **Routes**: RESTful API endpoints (to be implemented)
- **Storage**: Abstracted storage interface with in-memory implementation
- **Middleware**: Express middleware for logging, CORS, and error handling

### Shared Components
- **Schema**: Drizzle schema definitions for database tables
- **Types**: TypeScript type definitions shared between client and server

## Data Flow

1. **User Registration/Login**: Users authenticate through the web interface
2. **Profile Setup**: Users input partner information and preferences
3. **AI Processing**: Backend processes user data to generate personalized suggestions
4. **Notifications**: System sends timely reminders and suggestions
5. **Action Execution**: Users can execute suggested actions with one-tap interactions

## External Dependencies

### Database
- **Neon PostgreSQL**: Serverless PostgreSQL database
- **Drizzle ORM**: Type-safe database queries and migrations
- **Connection Pooling**: Built-in connection management

### UI Components
- **Radix UI**: Accessible, unstyled UI primitives
- **Tailwind CSS**: Utility-first CSS framework
- **Lucide React**: Icon library for consistent iconography

### Development Tools
- **Vite**: Fast development server and build tool
- **TypeScript**: Static type checking
- **ESBuild**: Fast JavaScript bundler for production

## Deployment Strategy

### Development
- **Local Development**: Vite dev server with hot reloading
- **Environment Variables**: DATABASE_URL for database connection
- **Build Commands**: 
  - `npm run dev` - Start development server
  - `npm run build` - Build for production
  - `npm run start` - Start production server

### Production
- **Client Build**: Static files served from `/dist/public`
- **Server Build**: Node.js server bundled with esbuild
- **Database Migrations**: Drizzle migrations in `/migrations` directory

### Database Setup
- **Migration Command**: `npm run db:push` to sync schema changes
- **Schema Location**: `./shared/schema.ts`
- **Migration Output**: `./migrations/`

## Changelog

- July 05, 2025: Initial setup with complete BlueBoxy marketing website
- July 05, 2025: Implemented dark mode theme provider and updated all sections for dark theme compatibility
- July 08, 2025: Added character illustrations throughout multiple sections (hero, benefits, social proof, how-it-works, final-cta)
- July 08, 2025: Applied glassmorphism effect to header with backdrop blur and transparency
- July 08, 2025: Implemented animated gradient border effect in problem-agitation section

## User Preferences

Preferred communication style: Simple, everyday language.