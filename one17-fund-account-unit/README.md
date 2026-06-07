# Company Account Unit (Vue 3 Modular Rewrite)

This project converts the vanilla HTML/JS single-file `fund-account-unit` template into a fully modularized Vue 3 application built with Vite.

## Requirements

- Node.js >= 18.0.0
- npm

## Setup & Installation

To run this application locally, follow these steps:

1. **Install dependencies**
   Navigate to this directory and install the necessary dependencies using npm:
   ```bash
   npm install
   ```

2. **Start the local development server**
   ```bash
   npm run dev
   ```
   This will start Vite's local dev server. You can visit the provided local URL (typically `http://localhost:5173`) in your browser to view the application.

3. **Build for Production**
   If you need to build the static files for production deployment:
   ```bash
   npm run build
   ```
   This will output the compiled application into the `dist/` directory.

## Project Structure

- `src/App.vue`: The main layout component containing the Sidebar, Header, and `<router-view>` for different pages.
- `src/components/`: Reusable components, including layout elements (`Sidebar.vue`, `Header.vue`) and `Modals.vue`.
- `src/views/`: Separate page views handling specific business logic (Dashboard, Financial Records, Capex, etc).
- `src/router/`: Vue Router configuration mappings.
- `src/style.css`: Contains the original application styles applied globally.
