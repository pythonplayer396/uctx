# Organization Website

## Overview

This is a modern full-stack web application built as a professional organization website. The project uses a React frontend with TypeScript, shadcn/ui components, and Tailwind CSS for styling. The backend is powered by Express.js with TypeScript, and the application is configured to use PostgreSQL with Drizzle ORM for data persistence. The website includes standard organizational pages like Home, Staff directory, Updates, Contribution opportunities, Best Staff recognition, and Contact information.

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Architecture
- **Framework**: React 18 with TypeScript running on Vite for fast development and building
- **Routing**: Wouter for lightweight client-side routing with pages for Home, Staffs, Contribute, Updates, Best Staffs, Contact, and 404 handling
- **UI Components**: shadcn/ui component library built on Radix UI primitives providing a comprehensive set of accessible, customizable components
- **Styling**: Tailwind CSS with custom design system using CSS variables for theming, including neutral color palette and Inter font family
- **State Management**: TanStack React Query for server state management and data fetching
- **Form Handling**: React Hook Form with Zod validation via @hookform/resolvers

### Backend Architecture
- **Framework**: Express.js with TypeScript for the REST API server
- **Database Layer**: Drizzle ORM configured for PostgreSQL with type-safe database operations
- **Storage Interface**: Abstracted storage layer with both in-memory (MemStorage) and database implementations for flexible data persistence
- **Development Setup**: Integrated Vite development server with Express for seamless full-stack development experience
- **Request Logging**: Custom middleware for API request logging with response time tracking

### Data Storage Solutions
- **Primary Database**: PostgreSQL configured through Neon serverless database connection
- **ORM**: Drizzle ORM with automatic TypeScript type generation and schema validation
- **Schema Management**: Centralized schema definition in shared directory with Drizzle migrations support
- **Session Storage**: PostgreSQL-backed session storage using connect-pg-simple for user sessions
- **Development Fallback**: In-memory storage implementation for development and testing scenarios

### Authentication and Authorization
- **Session Management**: Express sessions with PostgreSQL storage backend for persistent user sessions
- **User Schema**: Basic user model with username/password authentication ready for implementation
- **Type Safety**: Zod schemas for runtime validation of user input and API requests
- **Security Headers**: Configured for secure cookie handling and session management

### External Dependencies
- **Database**: Neon PostgreSQL serverless database with connection pooling
- **UI Library**: Radix UI primitives for accessible component foundations
- **Validation**: Zod for runtime type validation and schema definition
- **Deployment**: Configured for production deployment with build optimization
- **Development Tools**: Replit integration with development banner and error overlay for enhanced development experience