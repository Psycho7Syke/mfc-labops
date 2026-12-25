# Contributing

Thanks for considering a contribution.

## Local setup

1. Install Node.js 22.18 or later and npm.
2. Clone the repository.
3. Run `npm install`.
4. Start the app with `npm run dev`.

## Before submitting a change

Run:

```bash
npm run lint
npm run build
```

Please keep changes focused and follow the existing feature-based structure:

- Put route-level composition in `src/pages/`.
- Put reusable UI in `src/components/common/`.
- Put feature UI in the corresponding `src/components/<feature>/` folder.
- Put sample datasets in `src/data/` and label illustrative values clearly.
- Put related styles in `src/styles/`.

For scientific calculations, document units and measurement conditions. Do not present demo values as real MFC measurements.
