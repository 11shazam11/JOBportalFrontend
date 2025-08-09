# Job Board React Application

A modern, full-featured job board built with React, supporting job search, filtering, posting, and user profiles. This project is designed for both job seekers and employers, providing a seamless experience for discovering and managing job opportunities.

## Features

- **Job Listings**: Browse and search jobs with filters for location, type, and salary.
- **Job Details**: View detailed job descriptions, requirements, and company info.
- **Apply to Jobs**: Job seekers can apply to jobs and track their applications.
- **Post Jobs**: Employers can post new job opportunities with rich descriptions and requirements.
- **User Authentication**: Login and registration for job seekers and employers.
- **User Profile**: Manage profile, skills, experience, and view application history.
- **Responsive Design**: Fully responsive UI for desktop and mobile.
- **Newsletter Signup**: Users can subscribe to job alerts.
- **Modern UI**: Styled with CSS modules and Tailwind CSS for a clean, professional look.

## Folder Structure

```
project/
├── .bolt/                   # Project-specific configuration (Bolt)
├── public/                  # Static assets (e.g., vite.svg)
├── src/
│   ├── assets/              # Images and static assets
│   ├── components/          # Reusable React components
│   │   ├── Header/          # App header and navigation
│   │   ├── Home/            # Home page and job listings
│   │   ├── JobCard/         # Job card component for listings
│   │   ├── JobDetails/      # Detailed job view and application modal
│   │   ├── Login/           # Login form and styles
│   │   ├── PostJob/         # Job posting form for employers
│   │   ├── Profile/         # User profile and applications
│   │   ├── Register/        # Registration form
│   │   ├── SearchFilters/   # Job search and filter UI
│   │   └── UpdateJob/       # Job update form (if applicable)
│   ├── App.jsx              # Main React app component
│   ├── App.module.css       # Global app styles
│   ├── index.css            # Tailwind and global CSS
│   ├── main.tsx             # React entry point
│   └── ...                  # Other utilities and files
├── index.html               # Main HTML entry point
├── package.json             # Project dependencies and scripts
├── tailwind.config.js       # Tailwind CSS configuration
├── tsconfig.json            # TypeScript configuration
├── vite.config.ts           # Vite build configuration
└── README.md                # Project documentation
```

## Getting Started

1. **Install dependencies:**
   ```sh
   npm install
   ```

2. **Start the development server:**
   ```sh
   npm run dev
   ```

3. **Build for production:**
   ```sh
   npm run build
   ```

4. **Preview production build:**
   ```sh
   npm run preview
   ```

## Tech Stack

- [React](https://react.dev/)
- [Vite](https://vitejs.dev/)
- [Tailwind CSS](https://tailwindcss.com/)
- [TypeScript](https://www.typescriptlang.org/) (optional, supported)
- CSS Modules

