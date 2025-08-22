# Overview

Stocks Reserve is a full-stack cryptocurrency investment web application built with a modern tech stack. The platform provides users with real-time market data, portfolio management, investment tracking, and secure authentication. It features a professional blue-themed interface with comprehensive trading capabilities across multiple asset classes including cryptocurrencies, real estate, forex, and commodities.

# User Preferences

Preferred communication style: Simple, everyday language.

# System Architecture

## Frontend Architecture
- **React 18** with TypeScript for the user interface
- **Vite** as the build tool and development server
- **Wouter** for client-side routing instead of React Router
- **TailwindCSS** for styling with custom brand colors (blue theme)
- **shadcn/ui** component library with Radix UI primitives
- **TanStack Query** for server state management and caching
- **React Hook Form** with Zod validation for form handling

## Backend Architecture
- **Express.js** server with TypeScript
- **Session-based authentication** using Replit Auth with OpenID Connect
- **RESTful API** design with error handling middleware
- **PostgreSQL** database with Neon serverless connection
- **Drizzle ORM** for database operations and schema management
- **Real-time cryptocurrency data** integration via CoinGecko API

## Database Design
The schema includes core entities:
- **Users** table (required for Replit Auth integration)
- **Sessions** table (required for session management)
- **Wallets** table for user balance tracking
- **Investments** table for portfolio management
- **Transactions** table for trade history

## Authentication & Security
- **Replit Auth** integration with OpenID Connect flow
- **Session-based authentication** with PostgreSQL session storage
- **Secure cookie configuration** with httpOnly and secure flags
- **Protected API routes** with authentication middleware
- **CSRF protection** through session validation

## External Integrations
- **CoinGecko API** for real-time cryptocurrency market data
- **Neon Database** for serverless PostgreSQL hosting
- **Replit hosting** environment with development tooling
- **Google Fonts** integration for typography

## Key Features
- Real-time market ticker with live price updates
- User wallet management with balance tracking
- Investment portfolio with multiple asset classes
- Responsive design with mobile support
- Live chat widget for customer support
- Multi-language support planning (Google Translate integration)
- Professional landing pages with hero sections

## Development Tooling
- **ESLint** and **TypeScript** for code quality
- **PostCSS** with Autoprefixer for CSS processing
- **Drizzle Kit** for database migrations
- **Development middleware** with hot module replacement
- **Error boundary** components for graceful error handling

# External Dependencies

## Core Dependencies
- **@neondatabase/serverless** - Serverless PostgreSQL database connection
- **drizzle-orm** - Type-safe ORM for database operations
- **express** - Web application framework
- **@tanstack/react-query** - Server state management
- **wouter** - Lightweight React router
- **zod** - Schema validation library

## UI & Styling
- **@radix-ui/react-*** - Accessible UI component primitives
- **tailwindcss** - Utility-first CSS framework
- **class-variance-authority** - Variant-based component styling
- **lucide-react** - Icon library

## Authentication & Session Management
- **openid-client** - OpenID Connect authentication
- **passport** - Authentication middleware
- **express-session** - Session management
- **connect-pg-simple** - PostgreSQL session store

## External APIs
- **CoinGecko API** - Cryptocurrency market data (https://api.coingecko.com/api/v3)
- **Google Translate** - Planned language localization support
- **Replit Auth** - Authentication service integration

## Development Tools
- **vite** - Build tool and development server
- **typescript** - Type checking and compilation
- **drizzle-kit** - Database migration toolkit
- **postcss** - CSS processing
- **esbuild** - JavaScript bundler for production