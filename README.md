# Interactive Data Manager

A beginner-friendly React + Vite app demonstrating state management, controlled forms, validation, API loading, search, edit and delete.

## Requirements
- Node.js 18 or newer
- npm

## Run locally
```bash
npm install
npm run dev
```
Open the local URL printed by Vite (usually http://localhost:5173).

## Build for production
```bash
npm run build
npm run preview
```

## Project structure
```text
state-management-forms-app/
├── index.html
├── package.json
├── vite.config.js
└── src/
    ├── App.jsx
    ├── main.jsx
    ├── styles.css
    ├── components/
    │   └── DataForm.jsx
    └── services/
        └── api.js
```

## Features
- React `useState`, `useEffect`, and `useMemo`
- Controlled form inputs
- Required-field and minimum-length validation
- Fetch records from JSONPlaceholder
- Add, edit, delete and search records
- Loading and error states
- Responsive layout

## API persistence note
JSONPlaceholder is a demo API. Its POST endpoint returns a simulated created record; changes are kept in the browser's React state for the current session and are not permanently stored by the remote service.
