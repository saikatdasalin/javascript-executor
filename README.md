# JavaScript Executor

Interactive React app for learning JavaScript runtime behavior through demos and visual explainers.

## Overview

This project provides a small learning workspace with:

- A code playground that runs JavaScript and captures console output
- Visual demos for event loop, call stack, async flow, closures, hoisting, and React rendering
- A lightweight progress dashboard in the Learning Hub
- Responsive layout with sidebar navigation and dark/light theme toggle

## Current Routes

- `/` - Home
- `/playground` - Run snippets and inspect output
- `/event-loop` - Step through event loop phases and queues
- `/call-stack` - Factorial recursion stack simulation
- `/async` - setTimeout, Promise, async/await, and rAF demos
- `/closures` - Closure instances and scope behavior
- `/hoisting` - Hoisting examples with runtime output/errors
- `/react-render` - Render count demo with memoized vs regular child
- `/learning` - Course progress cards and simple streak tracking
- `/about` - Project summary and links

## Tech Stack

- React 19
- TypeScript
- Vite
- Redux Toolkit + React Redux
- React Router
- Tailwind CSS
- Framer Motion
- Lucide React

## Getting Started

### Prerequisites

- Node.js 18+
- npm

### Install and Run

```bash
npm install
npm run dev
```

Development server: `http://localhost:3000`  
Preview build server: `http://localhost:4000`

## Scripts

```bash
npm run dev         # Start Vite dev server
npm run build       # Type-check and build production bundle
npm run preview     # Serve built app locally
npm run lint        # Run ESLint
npm run lint:fix    # Auto-fix lint issues
npm run format      # Format src/**/*.{ts,tsx,css}
npm run type-check  # Run TypeScript checks without emit
```

## Project Structure

```text
src/
  components/shared/   # Header, sidebar, floating panel
  constants/           # Navigation, snippets, UI constants
  layouts/             # Main layout shell
  pages/               # Route pages
  store/               # Redux store and slices
  types/               # Shared TypeScript types
  App.tsx              # Route definitions
  main.tsx             # App entry (Provider + Router)
  index.css            # Global styles and theme tokens
```

## Notes

- The playground executes code in-browser using `new Function(...)` with a wrapped `console` object.
- This is intended for learning demos, not secure sandboxed execution.

## License

MIT. See `LICENSE`.
