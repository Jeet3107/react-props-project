# WARP.md

This file provides guidance to WARP (warp.dev) when working with code in this repository.

## Project overview

This is a React application scaffolded with Vite. It renders a grid of job cards for various companies, using a single presentational `Card` component and global CSS for layout and styling.

The React Compiler is not enabled (per the default Vite React template README).

## Common commands

All commands are intended to be run from the project root.

- Install dependencies:
  - `npm install`
- Start the dev server with hot module reloading:
  - `npm run dev`
- Build for production:
  - `npm run build`
- Preview the production build locally:
  - `npm run preview`
- Lint the entire project using the flat ESLint config in `eslint.config.js`:
  - `npm run lint`
- Lint a specific file (useful while iterating on a component):
  - `npx eslint src/components/card.jsx`
  - or `npm run lint -- src/components/card.jsx`

### Testing

There is currently no test runner or test script configured (no `test` script in `package.json` and no `*.test.*` files). Add a test framework (for example, Vitest/RTL) and corresponding `npm test` script before expecting tests to run.

## Code architecture

### Tooling and entrypoints

- **Bundler/dev server:** Vite, configured in `vite.config.js` with the React plugin:
  - `defineConfig({ plugins: [react()] })`
- **HTML entrypoint:** `index.html` defines the root DOM node with `id="root"` that Vite uses to mount the React app.
- **React bootstrap:** `src/main.jsx`:
  - Imports global styles from `src/index.css`.
  - Uses `createRoot(document.getElementById('root'))` and wraps `<App />` in `React.StrictMode`.

### React components

- **`src/App.jsx`**
  - Defines a hard-coded `jobOpenings` array of objects, each describing a job (brand logo URL, company name, posting age, role, tags, pay, and location).
  - Renders a top-level `<div className="parent">` that serves as the card grid container.
  - Maps `jobOpenings` to `<Card />` instances, passing company, brand logo, datePosted, location, post, tag1, and tag2 as props.
  - Note: `App.jsx` imports `./components/user`, but no `user` component file exists in `src/components/` as of this snapshot.

- **`src/components/card.jsx`**
  - A presentational component that receives props from `App.jsx` and renders a single job card.
  - Uses the `Bookmark` icon from `lucide-react` inside a "Save" button.
  - Structure:
    - `.top` section with the company logo image and a "Save" button.
    - `.center` section with company name, posted date, job title, and two tag pills.
    - `.bottom` section with pay information and location plus an "Apply Now" button.
  - Notes:
    - `lucide-react` is imported, but it is not listed in `package.json` dependencies; install it with `npm install lucide-react` if builds fail due to a missing module.
    - The displayed pay (`$120/Hour`) is currently hard-coded and does not use the `pay` field from `jobOpenings`.

### Styling and layout

- **Global styles:** `src/index.css`
  - Resets margins/padding and sets `box-sizing: border-box`.
  - Applies a global font family.
  - Styles `.parent` as a full-viewport, dark background flex container with wrapping and gaps, forming the job card grid.
  - Styles `.card` as a fixed-size white card with rounded corners, internal padding, and vertical layout.
  - Defines layout and typography for `.top`, `.center`, `.bottom`, `.tag` elements, and buttons.
- **App-specific styles:** `src/App.css` currently exists but is effectively empty; component styles are primarily handled via `index.css`.

### Assets

- `public/vite.svg` and `src/assets/react.svg` are included from the default Vite template. The main UI instead uses external image URLs for company logos in `jobOpenings`.

## Linting configuration

- Lint config is defined in `eslint.config.js` using ESLint's flat config format.
- It applies to all `*.js` and `*.jsx` files, with:
  - Base rules from `@eslint/js`.
  - React Hooks rules from `eslint-plugin-react-hooks`.
  - React Fast Refresh integration via `eslint-plugin-react-refresh`.
  - Browser globals from the `globals` package.
- The `dist` directory is globally ignored.
- Custom rule: `'no-unused-vars'` is configured to ignore variables whose names match the regex `^[A-Z_]`, which is useful for things like constant-style values.
