# Books & Authors SPA

A single-page application for managing Books and Authors with a public marketing site and a protected admin dashboard.

## Features

- Public pages: Home, About, Books listing, Book details, Authors listing, Author details
- Admin dashboard: CRUD operations for Books and Authors
- Search and filter functionality
- Form validation
- Responsive design with Bootstrap
- Toast notifications

## Tech Stack

- Vue 3 (Composition API)
- Pinia (State Management)
- Vue Router
- Axios (HTTP Client)
- Bootstrap 5
- json-server (Mock API)

## Setup

1. Install dependencies:
```bash
npm install
```

2. Start the mock API server (in one terminal):
```bash
npm run api
```

3. Start the development server (in another terminal):
```bash
npm run dev
```

4. Open your browser to `http://localhost:5173`

## Project Structure

```
src/
├── assets/          # Static assets
├── components/      # Reusable components
├── composables/    # Composable functions
├── router/         # Vue Router configuration
├── stores/         # Pinia stores
├── views/          # Page components
├── App.vue         # Root component
└── main.js         # Application entry point
```

