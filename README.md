# FileSure — Smart Company Search

A responsive, frontend-only company directory that helps users find records in the supplied Indian company CSV using exact, partial and fuzzy search.

## Features

- Loads `public/companies.csv` dynamically with PapaParse (no hardcoded company records).
- Fuse.js fuzzy search across current name, previous name and company registration number.
- Exact and partial registration-number matching, including case-insensitive lookup.
- State and company-status filters that can be combined with search.
- Company cards with CIN, previous name, state, incorporation date, status and paid-up capital.
- Search highlighting for direct text matches, loading/error/empty states, responsive layout and keyboard-accessible controls.
- No backend, database, authentication or paid API.

## Technology

React 18, Vite 6, JavaScript, PapaParse, Fuse.js, Lucide React and CSS3.

## Folder structure

```text
company-search/
├── public/
│   └── companies.csv
├── src/
│   ├── assets/
│   ├── components/
│   │   ├── Navbar.jsx
│   │   ├── SearchBar.jsx
│   │   ├── FilterPanel.jsx
│   │   ├── CompanyCard.jsx
│   │   ├── ResultsSection.jsx
│   │   ├── EmptyState.jsx
│   │   └── LoadingState.jsx
│   ├── hooks/
│   │   └── useCompanies.js
│   ├── utils/
│   │   ├── searchUtils.js
│   │   └── formatUtils.js
│   ├── App.jsx
│   ├── App.css
│   ├── index.css
│   └── main.jsx
├── ai-chats/
│   └── README.md
├── index.html
├── vite.config.js
├── package.json
├── README.md
└── .gitignore
```

## Run locally

Requires Node.js 18 or newer.

```bash
npm install
npm run dev
```

Open the local URL printed by Vite (normally http://localhost:5173).

To create and preview a production build:

```bash
npm run build
npm run preview
```

## Search implementation

`useCompanies.js` fetches `/companies.csv` and parses it with PapaParse. It checks the required headers, trims cell values, ignores fully empty records and exposes the loaded records and dynamic filter values. `searchUtils.js` creates a Fuse index weighted toward registration number and current name, with previous name also searchable. A separate case-insensitive substring pass guarantees exact and partial CIN matching. Search results are deduplicated by `company_number` (the unique record key), ranked by Fuse relevance and then filtered by state/status. The UI shows a “close match” note when a result was found fuzzily rather than by a direct substring.

## Dataset

The supplied CSV is stored at `public/companies.csv`. The application does not modify it. Vite serves files in `public` at the site root, so the app fetches `/companies.csv`.

## Deploy to Vercel

1. Push this project folder to a GitHub repository.
2. In Vercel, choose **Add New → Project** and import that repository.
3. Keep the framework preset as **Vite**.
4. Use `npm run build` as the build command and `dist` as the output directory. No environment variables are required.
5. Deploy. Ensure `public/companies.csv` is committed to GitHub so it is included in the deployment.

## Notes

The directory is only as current and accurate as the CSV supplied to it. This project is a search interface for the provided dataset, not an official government company-record verification service.
