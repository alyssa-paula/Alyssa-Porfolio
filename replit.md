# Alyssa Paula Ponce Portfolio

## Overview

A personal portfolio website for Alyssa Paula Ponce, a Creative Designer & Multimedia Artist based in the Philippines. The site showcases design projects, creative skills, and provides contact functionality. Built as a pure static website with vanilla HTML, CSS, and JavaScript.

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Architecture
- **Technology**: Pure HTML5, CSS3, and vanilla JavaScript (no frameworks or TypeScript)
- **Styling Approach**: CSS custom properties (CSS variables) for theming with light/dark mode support
- **Typography**: Google Fonts (Inter for body text, Space Grotesk for headings)
- **Icons**: Font Awesome 6.5.1 via CDN
- **Layout**: Responsive design with mobile-first considerations

### Key Features
- **Theme Toggle**: Dark/light mode with localStorage persistence
- **Lightbox Gallery**: Custom-built image viewer for project showcase with keyboard navigation
- **Smooth Scrolling**: Native CSS scroll-behavior implementation
- **Back-to-Top Button**: Centered button that appears on scroll
- **Contact Form**: Client-side form validation with mailto functionality

### Backend Architecture
- **Server**: Minimal Node.js HTTP server using native `http` and `fs` modules
- **No Framework**: No Express or other server frameworks - pure Node.js
- **Static File Serving**: Custom MIME type handling for various file formats
- **Fallback Routing**: 404 requests fall back to index.html
- **Port Configuration**: Uses environment variable PORT or defaults to 5000

### File Structure
```
/
├── index.html      # Main HTML document with all sections
├── styles.css      # All styling with CSS variables and responsive breakpoints
├── script.js       # Client-side interactivity (theme, lightbox, form, scroll)
├── server.js       # Node.js static file server
└── assets/         # Images and media files
    ├── paula_*.jpg          # Profile photo
    ├── *_1766291052*.jpg    # Project images
    ├── *_1766291581*.jpg    # Skill icons
    └── *.pdf                # Resume
```

### Design Patterns
- **CSS Variables**: Centralized theming through `:root` and `.dark` class selectors
- **Progressive Enhancement**: Core content accessible without JavaScript
- **Single Page Layout**: All sections in one HTML file with anchor navigation
- **Responsive Grid**: CSS Grid with breakpoints at 640px, 768px, and 1024px

## Recent Changes

- **January 2025**: Converted from React/TypeScript to pure HTML/CSS/JS
- **January 2025**: Centered the back-to-top button
- **January 2025**: Set light mode as default theme

## External Dependencies

### CDN Resources
- **Font Awesome 6.5.1**: Icon library loaded from cdnjs.cloudflare.com
- **Google Fonts**: Inter and Space Grotesk font families

### Runtime Requirements
- **Node.js**: Required for running the static file server
- **No npm packages**: Server uses only Node.js built-in modules (http, fs, path)
