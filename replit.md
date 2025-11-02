# JMD Infinity Links Website - Replit Configuration

## Overview
Professional infrastructure solutions website for JMD Infinity Links Private Limited featuring:
- React 18 + React Router 6 SPA
- Express backend with MongoDB database
- TypeScript throughout
- Email notifications via Nodemailer
- Comprehensive UI component library (Radix UI + TailwindCSS)
- Modern development tooling

## Recent Changes

**October 28, 2025 - Admin Panel & Client Logo System**
- **Admin Panel**: Complete admin system with JWT authentication
  - Login page at `/admin/login` (Username: admin, Password: JMD@2025)
  - Dashboard showing enquiries and statistics
  - Portfolio Manager with full CRUD operations
- **Client Logo Management**: 
  - 10 client logos added to `public/clients/`
  - Portfolio projects now display client logos instead of serial numbers
  - Logo display integrated across all pages (homepage, portfolio section)
- **MongoDB Schema Updates**:
  - AdminUser model with bcrypt password hashing
  - Portfolio model extended with `client_name`, `logo_url`, `isFeatured`, `order` fields
- **Admin API Endpoints**:
  - POST `/api/admin/login` - Admin authentication
  - GET `/api/admin/portfolio` - Get all projects (protected)
  - POST `/api/admin/portfolio` - Create project (protected)
  - PUT `/api/admin/portfolio/:id` - Update project (protected)
  - DELETE `/api/admin/portfolio/:id` - Delete project (protected)
  - POST `/api/admin/portfolio/:id/upload` - Upload logo/image (protected)
  - GET `/api/admin/enquiries` - Get all enquiries (protected)
- **Database Seeding**: `npm run seed` command to create admin user and sample projects
- **Image Upload**: Multer integration for client logos and project images
- **Frontend Updates**: 
  - Client logos component fetches from API
  - Portfolio section displays logos on project cards
  - Filtering by category works with real database data

**October 27, 2025 - JMD Infinity Links Transformation**
- **MongoDB Integration**: Connected MongoDB database with models for Enquiries, Services, Portfolio, and Contact Info
- **Contact Information**: Updated all instances to +91 7419100032, jmdinfinitylinks@gmail.com, www.jmdil.in
- **Services Section**: Created "Our Services" dropdown with 4 service pages (Construction, CCTV, Street Light, Solar)
- **Homepage**: Updated hero tagline to "Delivering Energy, Security & Construction Excellence" with Call, WhatsApp, Email CTA buttons
- **Forms**: Integrated Contact and Get Quote forms with /api/enquiry endpoint and email notifications
- **Navigation**: Added services dropdown menu with all service categories
- **Footer**: Updated with legal page links (Privacy Policy, Terms & Conditions) and new contact info
- **Contact Page**: Added Google Maps integration and updated address to 1266, Sector 4 Extension, Rohtak - 124001, Haryana
- **Portfolio**: Renamed to "Our Projects" with updated categories
- **Floating Contact**: Updated with correct WhatsApp/phone numbers
- **Legal Pages**: Created Privacy Policy and Terms & Conditions pages
- Configured for Replit environment (port 5000, host 0.0.0.0, allowedHosts: true)
- Set up Dev Server workflow

## Project Architecture

### Frontend (client/)
- **Framework**: React 18 + TypeScript + Vite
- **Routing**: React Router 6 (SPA mode)
- **Styling**: TailwindCSS 3 + Radix UI components
- **State Management**: TanStack Query
- **Entry Point**: client/main.tsx
- **Pages**: client/pages/ directory
- **Components**: Pre-built UI library in client/components/ui/

### Backend (server/)
- **Framework**: Express.js
- **Integration**: Runs as middleware in Vite dev server during development
- **API Routes**: Prefixed with /api/
- **Entry Point**: server/index.ts
- **Routes**: server/routes/ directory

### Shared (shared/)
- TypeScript types and interfaces used by both client and server
- Ensures type safety across the full stack

## Development Workflow

### Running the Application
- The Dev Server workflow automatically runs `npm run dev`
- This starts both the frontend and backend on port 5000
- Hot reload is enabled for both client and server code

### Adding New Features

#### New Page Route
1. Create component in `client/pages/MyPage.tsx`
2. Add route in `client/main.tsx`:
   ```typescript
   <Route path="/my-page" element={<MyPage />} />
   ```

#### New API Endpoint
1. Create route handler in `server/routes/my-route.ts`
2. Register in `server/index.ts`
3. Use in React components with `fetch('/api/my-endpoint')`

### Path Aliases
- `@/*` - Maps to client/ directory
- `@shared/*` - Maps to shared/ directory

## Key Configuration Files
- **vite.config.ts**: Main Vite configuration (configured for Replit with port 5000, host 0.0.0.0, allowedHosts: true)
- **vite.config.server.ts**: Server build configuration for production
- **tailwind.config.ts**: TailwindCSS configuration
- **tsconfig.json**: TypeScript configuration

## Port Configuration
- **Development**: Port 5000 (frontend + backend on same port via Vite middleware)
- **Host**: 0.0.0.0 (required for Replit)
- **Proxy Support**: allowedHosts: true (required for Replit iframe preview)

## Production Build
```bash
npm run build       # Builds both client and server
npm run start       # Runs production server
```

## API Endpoints

### Public Endpoints
- **POST /api/enquiry** - Submit enquiry form (sends email notification)
- **GET /api/contact-info** - Get contact information
- **GET /api/services** - Get all active services
- **GET /api/projects** - Get all active projects

### Admin Endpoints
- **GET /api/enquiries** - Get all enquiries
- **POST /api/services** - Create new service
- **POST /api/projects** - Create new project

## Environment Variables
The following secrets are configured in Replit Secrets:
- **MONGODB_URI** - MongoDB connection string
- **EMAIL_USER** - Email account for sending notifications
- **EMAIL_PASSWORD** - Email password or app-specific password

## Contact Information
- **Company**: JMD Infinity Links Private Limited
- **Address**: 1266, Sector 4 Extension, Rohtak - 124001, Haryana
- **Phone**: +91 7419100032 (Main), +91 7419193002 (Enquiry)
- **Email**: jmdinfinitylinks@gmail.com
- **Website**: www.jmdil.in

## Services Offered
1. Construction Services - Complete infrastructure solutions
2. CCTV Camera Installation - Advanced security systems
3. Street Light Installation - LED and solar lighting
4. Solar Power Solutions - EPC services for solar installations

## User Preferences
- Modern, professional design with blue color scheme (#33BDFF, #105399)
- Easy-to-use contact forms with email notifications
- Mobile-responsive design
- Google Maps integration for location
