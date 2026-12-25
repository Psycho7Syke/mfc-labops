# MFC LabOps

**A research workspace for managing microbial fuel cell (MFC) experiments and visualizing their performance.**

MFC LabOps is a frontend portfolio project built with React. It provides a dashboard for reviewing experiment summaries, managing experiment records, monitoring individual MFC cells, and comparing sample performance data.

> **Demo-data notice:** The values currently displayed in the application are static sample data for demonstration. The project is not connected to an MFC device, sensor, database, or live telemetry service. Creating, editing, and deleting experiments updates in-memory React state only; changes reset when the page is refreshed.

## Features

### Dashboard
- Summary cards for stack voltage, current, power, and active experiments.
- Voltage and current trend charts.
- Individual cell status overview.
- Recent experiment table.

### Experiment management
- View experiment records in a table.
- Add, edit, and delete experiments.
- Search by experiment name or ID.
- Filter records by status.
- Open an experiment details page.

### Cell monitoring
- View the sample status of eight MFC cells.
- Select a cell to inspect its voltage, current, and signed power.
- Review a sample voltage/current history chart.
- Status categories include Working, Low Voltage, and Reversing.

### Analytics
- Compare sample power values across substrate categories.
- Review sample voltage and current trends.
- View summary metrics calculated from the comparison dataset.

## Tech stack

- **React** — component-based user interface
- **Vite** — development server and production build
- **React Router** — client-side routing
- **Recharts** — charts and data visualization
- **Lucide React** — interface icons
- **CSS** — custom styling and desktop-responsive layouts

## Getting started

### Prerequisites

- Node.js **22.18 or later** recommended (some resolved dependencies declare this minimum).
- npm (included with Node.js).

Check your installed versions:

```bash
node --version
npm --version
```

### Installation

```bash
git clone https://github.com/<your-username>/mfc-labops.git
cd mfc-labops
npm install
```

### Run locally

```bash
npm run dev
```

Open the local URL printed by Vite, usually `http://localhost:5173`.

### Production build

```bash
npm run build
```

Preview the production build locally:

```bash
npm run preview
```

### Lint

```bash
npm run lint
```

## Project structure

```text
mfc-labops/
├── public/                         # Static public assets
├── docs/                           # Project and technical documentation
├── src/
│   ├── assets/                     # Imported application assets
│   ├── components/
│   │   ├── analytics/              # Analytics headers, metrics, charts
│   │   ├── common/                 # Reusable buttons, headers, badges, cards
│   │   ├── dashboard/              # Dashboard sections and charts
│   │   ├── experiments/            # Experiment table, filters, modal, actions
│   │   ├── layout/                 # App shell, sidebar, header, navigation
│   │   └── monitoring/             # Cell cards, grid, details, history chart
│   ├── context/                    # Shared experiment state
│   ├── data/                       # Static demo datasets
│   ├── pages/                      # Route-level page composition
│   ├── styles/                     # Page and component stylesheets
│   ├── App.jsx                     # Application routes
│   └── main.jsx                    # React entry point and providers
├── .gitignore
├── CONTRIBUTING.md
├── LICENSE
├── README.md
├── eslint.config.js
├── index.html
├── package-lock.json
├── package.json
└── vite.config.js
```

## Application routes

| Route | Page |
|---|---|
| `/` | Dashboard |
| `/experiments` | Experiments |
| `/experiments/:id` | Experiment details |
| `/monitoring` | Cell monitoring |
| `/analytics` | Analytics |

## Data and scientific interpretation

The sample datasets are kept in `src/data/`:

- `dashboardData.js`
- `experimentsData.js`
- `monitoringData.js`
- `analyticsData.js`

Power values use the relationship:

\[
P(\mu W) = V(V) \times I(\mu A)
\]

Cell power is displayed as **signed power**. A negative voltage under the assumed measurement polarity convention produces a negative signed result; it should not be interpreted as positive generated output. A low positive voltage is not, by itself, evidence of voltage reversal.

For real experimental reporting, voltage and current used in a power calculation must be measured at the same time and under the same load. Open-circuit voltage (OCV) should be distinguished from loaded voltage. The included sample values are illustrative and are not validated experimental results.

More detail is available in [`docs/SCIENTIFIC_NOTES.md`](docs/SCIENTIFIC_NOTES.md).

## Current limitations

- No hardware or sensor integration is included.
- No backend, authentication, or database is included.
- Experiment changes are shared across the routed pages while the app is running, but are not persisted after refresh.
- The monitoring history is a demonstration dataset, not a separate verified measurement history for every cell.
- CSV import/export and dedicated Data Management / Settings pages are not implemented in this repository version.
- The application is designed primarily for desktop and laptop use.

## Publishing to GitHub

See [`docs/GITHUB_PUBLISHING.md`](docs/GITHUB_PUBLISHING.md) for the repository creation and push commands.

## Screenshots

Add current screenshots of the running application to `docs/screenshots/` and link them here. Suggested captures:

1. Dashboard overview
2. Experiment list and add/edit modal
3. Experiment details
4. Cell monitoring
5. Analytics

Do not use screenshots containing real personal, institutional, or confidential data.

## Roadmap ideas

- Persist experiment records with LocalStorage or a backend database.
- Connect the interface to real sensor telemetry.
- Add per-cell time-series history and experiment-linked measurements.
- Implement CSV import/export and data management tools.
- Add validation, automated tests, and deployment workflow.

## License

This project is licensed under the MIT License. See [`LICENSE`](LICENSE).
