# FlavorFusion - Recipe Sharing App

Welcome to FlavorFusion, a complete web application for sharing and discovering recipes, built entirely on the Manifest platform.

## Features

- **User Authentication**: Secure sign-up and login for chefs and users.
- **Recipe Management**: Create, read, update, and delete your own recipes.
- **Image Uploads**: Add beautiful photos to your recipes using Manifest's built-in file storage.
- **Recipe Discovery**: Browse all publicly shared recipes.
- **Review System**: Users can rate and comment on recipes.
- **Admin Panel**: A complete backend interface at `/admin` for managing all users, recipes, and reviews.

## Tech Stack

- **Backend**: Manifest (YAML-based configuration)
- **Frontend**: React (Vite)
- **Styling**: Tailwind CSS
- **SDK**: `@mnfst/sdk` for all frontend-backend communication

## Getting Started

1.  **Install Dependencies**: `npm install`
2.  **Run the App**: `npm run dev`
3.  Access the app at `http://localhost:5173`.
4.  Access the Manifest Admin Panel at `http://localhost:5173/admin` (or your deployed URL + `/admin`).
    - **Default Admin**: `admin@manifest.build` / `admin`
