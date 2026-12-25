# Application architecture

## Runtime flow

`src/main.jsx` mounts the React application, global CSS, and `ExperimentsProvider`. `src/App.jsx` defines the React Router route tree and renders the shared `AppLayout` around each page.

## Main directories

- `components/layout/`: persistent sidebar, top header, navigation, and layout shell.
- `components/common/`: reusable UI primitives shared by multiple pages.
- `components/dashboard/`, `experiments/`, `monitoring/`, `analytics/`: feature-specific UI.
- `pages/`: route-level composition. Page components assemble feature components and manage page-level interaction state.
- `context/`: shared experiment state used by both the experiment list and experiment detail route.
- `data/`: static demo datasets. These are not an API layer.
- `styles/`: global variables and feature/layout stylesheets.

## Experiment state

`ExperimentsProvider` owns the in-memory experiment collection and exposes add, update, and delete operations through `useExperiments()`. This lets the list and details routes read the same records during one running application session. The provider does not persist data to disk or browser storage.

## Charts

Charts are rendered with Recharts. Their current inputs are imported from the static datasets in `src/data/`.
