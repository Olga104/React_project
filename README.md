# Marusya Movie Streaming Service

This is a responsive web application for a movie streaming service, built with React, TypeScript, and Vite. It allows users to browse, search, and discover movies, manage their accounts, and keep a list of their favorite films. The backend is powered by the Cinemaguide API.

## Features

*   **User Authentication**: Secure registration, login, and logout functionality.
*   **Movie Discovery**:
    *   A random movie suggestion on the homepage.
    *   A curated list of the Top 10 movies.
    *   Dynamic movie browsing by genre.
*   **Powerful Search**: Instant search with a dropdown of suggestions as you type.
*   **Detailed Movie Pages**: In-depth information for each movie, including plot, rating, release year, runtime, budget, revenue, and more.
*   **Trailer Previews**: An integrated modal to watch movie trailers directly, supporting both YouTube and video file formats.
*   **Personalization**: Logged-in users can add movies to their "Favorites" and manage their list.
*   **Account Management**: A dedicated profile page to view account details and access saved favorites.
*   **Responsive Design**: A seamless experience across desktop, tablet, and mobile devices.

## Tech Stack

*   **Frontend**: React (with Hooks) & TypeScript
*   **Build Tool**: Vite
*   **Routing**: React Router
*   **Data Fetching & State Management**: TanStack Query (React Query) for server state and React Context API for global user state.
*   **Forms**: React Hook Form with Zod for robust validation.
*   **Styling**: CSS with a component-based approach.
*   **Linting & Formatting**: ESLint and Prettier for code quality and consistency.
*   **Testing**: Vitest and React Testing Library.

## Project Structure

The project follows a feature-oriented structure to keep the codebase organized and scalable.

```
src/
├── api/          # API call functions and configuration
├── components/   # Reusable UI components (both generic and feature-specific)
├── contexts/     # React context for global state (UserContext)
├── hooks/        # Custom hooks for shared logic
├── pages/        # Top-level components for each application route
├── types/        # TypeScript type definitions and Zod schemas
└── utils/        # Utility and helper functions
```

## Local Development

To set up and run this project locally, follow these steps.

### Prerequisites

*   Node.js (v18.0.0 or higher)
*   npm (v8.0.0 or higher)

### Installation & Setup

1.  **Clone the repository:**
    ```sh
    git clone https://github.com/olga104/react_project.git
    cd react_project/Project
    ```

2.  **Install dependencies:**
    ```sh
    npm install
    ```

3.  **Start the development server:**
    ```sh
    npm run dev
    ```
    The application will automatically open in your default browser at `http://localhost:5173`.

## Available Scripts

The following scripts are available in the `package.json`:

*   `npm run dev`: Starts the Vite development server with Hot Module Replacement (HMR).
*   `npm start`: An alias for the `dev` script.
*   `npm run build`: Compiles and bundles the application for production into the `dist` directory.
*   `npm run preview`: Starts a local server to preview the production build.
*   `npm test`: Runs the test suite using Vitest.
*   `npm run lint`: Lints all ts/tsx files with ESLint.
*   `npm run format`: Formats all files with Prettier.
