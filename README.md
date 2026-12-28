# Association Portal Frontend

Frontend application foundation for recreating the association website structure and functionality with replaceable association data and branding.

## Technology Stack

- React.js
- Vite
- JavaScript (ES Modules)
- Tailwind CSS v4 (`@tailwindcss/vite`)
- React Router DOM
- Lucide React

## Project Structure

```text
src/
  assets/
    images/         # Raster and static image assets
    icons/          # Custom SVG/icon assets
  components/
    common/         # Shared reusable UI components
    layout/         # Page layout shells (header, footer, containers)
    navigation/     # Navigation menus and links
  pages/
    PlaceholderPage.jsx  # Temporary route view for Milestone 01
  data/
    routes.js       # Centralized application route definitions
    siteConfig.js   # Centralized site metadata and placeholder copy
  hooks/            # Custom React hooks
  utils/            # Helper functions and formatters
  styles/           # Additional stylesheets and design tokens
  App.jsx           # Root router configuration
  main.jsx          # Application entry point
  index.css         # Tailwind CSS v4 entry import
```

## Configured Routes

| Path | Label |
| --- | --- |
| `/` | Home |
| `/about` | About |
| `/members` | Members |
| `/executives` | Executives |
| `/gallery` | Gallery |
| `/news` | News |
| `/impact` | Impact |
| `/businesses` | Businesses |
| `/donate` | Donate |
| `/contact` | Contact |
| `/login` | Login |
| `/register` | Register |

Unmatched paths fall back to a temporary not-found placeholder view.

## Getting Started

### Prerequisites

- Node.js (v18+ recommended; verified with v26.15.1)
- npm (verified with v11.21.3)

### Installation

```bash
npm install
```

### Development Server

Start the local Vite development server:

```bash
npm run dev
```

Open the local URL displayed in the terminal (typically `http://localhost:5173`).

### Production Build

Build the application into `dist/`:

```bash
npm run build
```

### Preview Production Build

Serve the built `dist/` directory locally:

```bash
npm run preview
```
