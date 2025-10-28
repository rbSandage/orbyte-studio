# Orbyte Studio - Agency Website

## Overview
A modern, animated agency website showcasing digital marketing, web development, and video editing services. Built with React, Framer Motion, and Tailwind CSS for a professional and engaging user experience.

## Tech Stack
- **Frontend**: React, TypeScript, Wouter (routing), Framer Motion (animations)
- **Styling**: Tailwind CSS, Shadcn UI components
- **Backend**: Express.js
- **State Management**: TanStack Query
- **Form Handling**: React Hook Form with Zod validation
- **Storage**: In-memory storage (MemStorage)

## Features
- Animated hero section with SVG icon grid
- Service showcase with hover effects
- Portfolio/project gallery with category filtering
- Animated statistics counter
- Process timeline section
- Client testimonials
- Contact form with backend integration
- Dark/light theme toggle
- Fully responsive design
- Smooth scroll animations

## Project Structure
```
client/
  src/
    components/       # Reusable components
    pages/           # Page components
    lib/             # Utilities and configurations
server/
  routes.ts          # API endpoints
  storage.ts         # Data storage interface
shared/
  schema.ts          # Shared types and schemas
```

## API Endpoints
- `POST /api/contact` - Submit contact form
- `GET /api/contact` - Retrieve contact submissions

## Design System
- **Primary Font**: Inter (body text)
- **Heading Font**: Space Grotesk
- **Color Scheme**: Modern purple primary (#A855F7) with blue and pink accents
- **Components**: Shadcn UI with custom theming
- **Animations**: Framer Motion for scroll-triggered and hover animations

## Development
The application runs on a single port with Vite serving the frontend and Express handling the backend API routes.

## Recent Changes
- Initial setup with complete agency website design
- Implemented contact form with backend validation
- Added Framer Motion animations throughout
- Created reusable component library
- Set up dark mode theming
